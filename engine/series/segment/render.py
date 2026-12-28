"""Render a deterministic shot, sequence or contact sheet through the local stage."""

import base64, json, shutil, sys
from contextlib import contextmanager
import MULAI
import serial as core
import package as pack
import output, media
from . import source as src

# Long edge, intermediate scale, shadow resolution, contact-hardening shadows.
PROFILES = {
    "proof": (640, 0.75, 512, 0),
    "draft": (960, 1, 1024, 0),
    "master": (1920, 1, 2048, 1),
    "fine": (1920, 1.5, 4096, 1),
}


def dimensions(cut, quality):
    w = PROFILES[quality][0]
    return [w, w * 9 // 16] if cut == "wide" else [w * 9 // 16, w]


def selection(tl, ids):
    table = {s["id"].split("-")[-1]: s for s in tl["shots"]}
    if ids is None or ids == "all":
        return tl["shots"]
    keys = [x.strip().removeprefix(tl["id"] + "-") for x in ids.split(",")]
    core.require(
        len(set(keys)) == len(keys) and all(k in table for k in keys),
        "ID shot tidak ada atau berulang di cut ini.",
    )
    return [table[k] for k in keys]


def packet(tl, w, lang, cc, quality, notes):
    return {"world": w, "tl": tl, "lang": lang, "captions": cc, "quality": quality, "notes": notes,
            "visual": core.story.CAT["visual"]}


@contextmanager
def browser(files, job, software):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        raise ValueError(
            "Pasang Playwright untuk Python dan Chromium. Lihat panduan Segment Zero."
        ) from None
    quality = job["quality"]
    size = dimensions(job["tl"]["cut"], quality)
    _, scale, sm, pcss = PROFILES[quality]
    content = dict(files)
    content["core/post.js"] = src.tone(files["core/post.js"])
    content["core/stage.js"] = src.stage(files["core/stage.js"], size)
    content["plan.json"] = json.dumps(job, ensure_ascii=True).encode()
    content["timeline.json"] = json.dumps(src.clock(job["tl"], job["lang"])).encode()
    with sync_playwright() as api:
        flags = ["--enable-webgl"]
        if software:
            flags += ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        b = api.chromium.launch(executable_path=media.browser_path(), headless=True, args=flags)
        try:
            ctx = b.new_context(
                viewport={"width": size[0], "height": size[1]}, service_workers="block"
            )
            ctx.route("**/*", lambda req: src.route(req, content))
            tab = ctx.new_page()
            errors = []
            tab.on("pageerror", lambda e: errors.append(str(e)))
            tab.on("console", lambda m: errors.append(m.text[:900]) if m.type == "error" else None)
            tab.goto(f"{src.ORIGIN}/?s={scale}&sm={sm}&pcss={pcss}", timeout=90000)
            info = tab.evaluate("window.ready")
            core.require(
                info["size"] == size
                and info["buffer"] == [round(v * scale) for v in size]
                and abs(info["aspect"] - size[0] / size[1]) < 1e-6
                and info.get("visual") == core.story.CAT["visual"]["id"]
                and info["revision"] == src.LOCK["three"]
                and round(info["clock"] * 30) == job["tl"]["frames"],
                "Kamera, buffer atau versi renderer tidak sesuai",
            )

            def frame(number, still=False):
                data = tab.evaluate("([n,png])=>window.drawFrame(n,png)", [number, still])
                core.require(not errors, "Render WebGL gagal • " + " ".join(errors[:3]))
                return base64.b64decode(data.split(",", 1)[1], validate=True)

            yield frame, dict(info, chromium=b.version)
        finally:
            b.close()


def encode(dest, frame, tl, size, start, count, mix):
    tmp = dest.with_suffix(".part.mp4")
    proc = output.encode(tmp, dict(tl, size=size), count, True, mix)
    try:
        for n in range(start, start + count):
            proc.stdin.write(frame(n))
            if (n - start + 1) % 150 == 0:
                print(f"{dest.name} • {n-start+1}/{count}", file=sys.stderr, flush=True)
        proc.stdin.close()
        core.require(proc.wait() == 0, "FFmpeg gagal")
        output.validate_video(tmp, size, count, bool(mix))
        tmp.rename(dest)
    finally:
        if proc.poll() is None:
            proc.kill()
            proc.wait()
        tmp.unlink(missing_ok=True)


def reuse_clip(previous, shot, match, dest, size):
    ident = shot["id"]
    base = previous.resolve()
    core.require(
        base.is_relative_to((core.BASE / "runs").resolve()), "Gunakan folder run privat untuk --reuse"
    )
    proof = base / "progress" / (ident + ".json")
    if not proof.exists():
        return False
    prior = core.read(proof)
    if prior.get("match") != match:
        return False
    old = base / "clips" / dest.name
    core.require(
        old.resolve().is_relative_to(base)
        and old.is_file()
        and not old.is_symlink()
        and core.hash_file(old) == prior["sha256"],
        "Klip lama berubah • " + ident,
    )
    output.validate_video(old, size, shot["end"] - shot["start"], False)
    shutil.copyfile(old, dest)
    return True


def directions(doc):
    key = doc["id"]
    notes = {}
    path = core.SOURCE / "direction" / (key + ".json")
    if key != "demo":
        core.require(
            path.is_file(),
            "Pakai S01 privat dengan folder direction lengkap. Paket lama hanya mendukung animatik.",
        )
        notes = src.validate_notes(core.read(path), core.timeline(doc)["shots"])
    return notes


def run(a):
    MULAI.verify_engine()
    key = a.episode
    w, docs, _, plan = core.load(key != "demo")
    doc = next(x for x in docs if x["id"] == key)
    tl = core.timeline(doc, a.cut)
    files = src.resources(a.pack, a.three)
    selected = selection(tl, a.shots)
    quality = a.quality or ("draft" if a.op == "preview" else "master")
    size = dimensions(a.cut, quality)
    notes = directions(doc)
    job = packet(tl, w, a.lang, a.captions, quality, notes)
    details = dict(
        runtime=MULAI.PIN,
        op="segment-" + a.op,
        episode=key,
        cut=a.cut,
        lang=a.lang,
        captions=a.captions,
        profile=quality,
        visual=core.story.CAT["visual"]["id"],
        size=size,
        fps=30,
        lock=core.fingerprint(src.LOCK),
        segment=src.LOCK["segment"],
        continuity=core.chain(w, docs, plan)[key],
        direction=core.fingerprint(notes),
        mix=core.hash_file(a.mix) if a.mix else None,
    )
    details["software_requested"] = a.software
    details["classification"] = "stage-review"
    if a.op == "check":
        import importlib.util

        return dict(
            details,
            shots=len(tl["shots"]),
            frames=tl["frames"],
            modules_verified=True,
            playwright=bool(importlib.util.find_spec("playwright")),
            ffmpeg=bool(shutil.which("ffmpeg")),
            ffprobe=bool(shutil.which("ffprobe")),
            chromium=media.browser_path() or "Playwright default",
        )
    if a.op != "stills":
        core.require(shutil.which("ffmpeg") and shutil.which("ffprobe"), "Instal FFmpeg dan FFprobe")
    if a.op == "preview":
        start = a.start
        count = min(round(a.seconds * 30), tl["frames"] - start)
        core.require(0 <= start and count > 0, "Rentang preview di luar cut")
    if a.op in ["render", "clips"]:
        core.require(size == tl["size"], "Gunakan master atau fine untuk klip dan render")
    with browser(files, job, a.software) as (frame, info):
        out = pack.folder(f"segment-{key}-{a.cut}-{a.op}")
        details["device"] = info
        if a.op == "stills":
            frames = [s["start"] + int((s["end"] - s["start"] - 1) * a.at) for s in selected]
            for s, n in zip(selected, frames):
                (out / f"{s['id']}-{n:05d}.png").write_bytes(frame(n, True))
            details["frames"] = frames
        elif a.op == "clips":
            details["shots"] = []
            details["reused"] = []
            (out / "progress").mkdir()
            d = out / "clips"
            d.mkdir()
            for s in selected:
                dest = d / (s["id"] + ".mp4")
                match = core.fingerprint(
                    [
                        MULAI.PIN,
                        details["lock"],
                        details["continuity"],
                        s,
                        notes.get(s["id"]),
                        a.cut,
                        a.lang,
                        quality,
                        info,
                        a.software,
                    ]
                )
                if a.reuse and reuse_clip(a.reuse, s, match, dest, size):
                    details["reused"].append(s["id"])
                else:
                    encode(dest, frame, tl, size, s["start"], s["end"] - s["start"], None)
                core.save_new(
                    out / "progress" / (s["id"] + ".json"),
                    dict(match=match, runtime=MULAI.PIN, sha256=core.hash_file(dest)),
                )
                details["shots"].append(s["id"])
                print("OK • " + s["id"], file=sys.stderr, flush=True)
        else:
            if a.op == "render":
                start, count = 0, tl["frames"]
            encode(out / f"{key}-{a.cut}-{a.op}.mp4", frame, tl, size, start, count, a.mix)
            details.update(start=start, frames=count)
        MULAI.verify_engine()
        core.require(
            core.fingerprint(directions(doc)) == details["direction"], "Arahan berubah saat render"
        )
        return pack.receipt(out, details)

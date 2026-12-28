"""Reconstruct expected data and compare decoded output with fresh engine frames."""

import subprocess
from pathlib import Path
import MULAI
import serial as c
import package as packets
import output
from . import render, source


def pixels(media, size, n=None):
    """Decode one reference JPEG/PNG or a zero-based frame of a local 30 fps clip."""
    w, h = (128, 72) if size[0] > size[1] else (72, 128)
    cmd = ["ffmpeg", "-nostdin", "-loglevel", "error", "-xerror", "-threads", "1"]
    ref = n is None
    if not ref:
        cmd += ["-ss", f"{n/30:.8f}", "-noautorotate"]
    cmd += [
        "-i",
        "pipe:0" if ref else str(media),
        "-map",
        "0:v:0",
        "-frames:v",
        "1",
        "-vf",
        f"scale={w}:{h}:flags=area" + ("" if ref else ":in_color_matrix=bt709"),
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
        "pipe:1",
    ]
    data = subprocess.run(
        cmd, input=media if ref else None, stdout=subprocess.PIPE, check=True, timeout=90
    ).stdout
    c.require(len(data) == w * h * 3, "Frame gagal dibaca")
    return data


def compare(a, b, size):
    # Lossy codecs and different GPU backends introduce small color differences.
    # Check local regions too, so the background alone cannot dominate the score.
    w, h = (128, 72) if size[0] > size[1] else (72, 128)
    c.require(len(a) == len(b) == w * h * 3, "Sampel RGB tidak lengkap")
    cells = [0] * ((w // 8) * (h // 8))
    for i, (x, y) in enumerate(zip(a, b)):
        pixel = i // 3
        cells[(pixel // w // 8) * (w // 8) + (pixel % w) // 8] += abs(x - y)
    mean = sum(cells) / len(a)
    peak = max(cells) / 192
    c.require(
        mean <= 7 and peak <= 32,
        f"Gambar berbeda dari engine • rata-rata {mean:.2f}, area terburuk {peak:.2f}",
    )
    return round(mean, 3)


def times(tl, start, count):
    stop = start + count
    c.require(
        type(start) is int
        and type(count) is int
        and start >= 0
        and count > 0
        and stop <= tl["frames"],
        "Rentang tidak valid",
    )
    samples = {start, stop - 1}
    for s in tl["shots"]:
        a, b = max(s["start"], start), min(stop, s["end"])
        if a < b:
            samples.add(a + (b - a - 1) // 2)
    return sorted(samples)


def check_frame(video, size, index, jpeg):
    try:
        return compare(pixels(jpeg, size), pixels(video, size, index), size)
    except ValueError as exc:
        raise ValueError(f"{video.name} • frame {index} • {exc}") from exc


def manifest(out, *, key=None, cut=None, lang=None, ops=()):
    out = Path(out).absolute()
    c.require(
        out.resolve() == out
        and out.is_relative_to(c.BASE / "runs")
        and not (out / "receipt.json").is_symlink(),
        "Verifikasi memerlukan folder run asli di private/one-cat/runs",
    )
    r = packets.audit(out)
    c.require(
        r.get("runtime") == MULAI.PIN and r.get("canon") == c.KEYS["canon"],
        "Hasil berasal dari engine lain atau rilis lama",
    )
    op = r["op"]
    c.require(
        op in ("segment-render", "segment-preview", "segment-clips", "segment-stills", "assemble")
        and (not ops or op in ops),
        "Jenis hasil tidak sesuai",
    )
    episode = r["episode"]
    c.require(episode in ["demo"] + c.IDS and (not key or episode == key), "Episode berbeda")
    c.require(
        r["cut"] in ("wide", "short")
        and (not cut or cut == r["cut"])
        and r["lang"] in c.LANGS
        and (not lang or r["lang"] == lang),
        "Cut atau bahasa berbeda",
    )
    w, docs, _, plan = c.load(episode != "demo")
    doc = next(e for e in docs if e["id"] == episode)
    tl = c.timeline(doc, r["cut"])
    notes = render.directions(doc)
    quality = r["profile"]
    c.require(
        quality in render.PROFILES
        and type(r["captions"]) is bool
        and type(r["software_requested"]) is bool,
        "Profil render tidak valid",
    )
    expected = render.dimensions(tl["cut"], quality)
    c.require(
        r["size"] == expected
        and r["fps"] == 30
        and r["device"]["size"] == expected
        and r.get("visual") == r["device"].get("visual") == c.story.CAT["visual"]["id"]
        and r["device"]["revision"] == source.LOCK["three"],
        "Spesifikasi panggung tidak cocok",
    )
    c.require(
        r["continuity"] == c.chain(w, docs, plan)[episode] and r["direction"] == c.fingerprint(notes),
        "Naskah atau gerak telah berubah. Render ulang shot terkait.",
    )
    c.require(
        r["lock"] == c.fingerprint(source.LOCK) and r["segment"] == source.LOCK["segment"],
        "Versi Segment Zero berbeda",
    )
    if op not in ("segment-preview", "segment-stills"):
        c.require(r["size"] == tl["size"], "Hasil produksi harus sesuai resolusi cut")
    c.require(
        r.get("classification") == ("conformed-review" if op == "assemble" else "stage-review"),
        "Klasifikasi hasil salah",
    )
    job = render.packet(tl, w, r["lang"], r["captions"], quality, notes)
    return out, r, tl, job


def sources(out, r, tl, complete):
    """Only clips accompanied by the matching per-shot record can enter assembly."""
    ids = r["shots"]
    ordered = [s["id"] for s in tl["shots"]]
    c.require(
        ids
        and len(ids) == len(set(ids))
        and set(ids) <= set(ordered)
        and (not complete or set(ids) == set(ordered)),
        "Daftar klip kurang atau tidak sesuai",
    )
    c.require(not r["captions"] and not r["mix"], "Klip harus bersih")
    names = set()
    entries = []
    for s in tl["shots"]:
        if s["id"] not in ids:
            continue
        key = s["id"]
        path = "clips/" + key + ".mp4"
        log = "progress/" + key + ".json"
        proof = c.read(out / log)
        c.require(
            proof["sha256"] == r["files"][path]["sha256"] and proof["runtime"] == MULAI.PIN,
            "Catatan klip tidak cocok • " + key,
        )
        names.update((path, log))
        entries.append((out / path, s["start"], s["end"] - s["start"], False))
    c.require(names == set(r["files"]), "Isi folder klip tidak cocok")
    return entries


def videos(out, r, tl, complete):
    if r["op"] == "segment-clips":
        return sources(out, r, tl, complete)
    key, cut = r["episode"], r["cut"]
    if r["op"] == "assemble":
        name = f"{key}-{cut}-{r['lang']}-assemble.mp4"
        c.require(
            set(r["sources"]) == {s["id"] for s in tl["shots"]} and not r["captions"],
            "Sumber susunan tidak lengkap",
        )
    else:
        name = f"{key}-{cut}-{r['op'].removeprefix('segment-')}.mp4"
    c.require(set(r["files"]) == {name}, "Harus ada tepat satu video engine")
    a, n = r["start"], r["frames"]
    times(tl, a, n)
    if r["op"] != "segment-preview":
        c.require(a == 0 and n == tl["frames"], "Durasi bukan satu cut utuh")
    return [(out / name, a, n, bool(r.get("mix")))]


def verify(out, *, key=None, cut=None, lang=None, ops=(), complete=False, pack=None, three=None):
    MULAI.verify_engine()
    out, r, tl, job = manifest(out, key=key, cut=cut, lang=lang, ops=ops)
    entries = []
    pictures = []
    if r["op"] == "segment-stills":
        frames = r["frames"]
        c.require(frames and len(set(frames)) == len(frames), "Daftar still salah")
        for n in frames:
            c.require(type(n) is int and 0 <= n < tl["frames"], "Frame di luar cut")
            s = next(s for s in tl["shots"] if s["end"] > n)
            pictures.append((out / f"{s['id']}-{n:05d}.png", n))
        c.require({p.name for p, _ in pictures} == set(r["files"]), "Daftar still berbeda")
    else:
        entries = videos(out, r, tl, complete)
    comparisons = []
    files = source.resources(pack, three)
    with render.browser(files, job, r["software_requested"]) as (frame, device):
        for p, n in pictures:
            comparisons.append(
                compare(
                    pixels(frame(n, True), r["size"]), pixels(p.read_bytes(), r["size"]), r["size"]
                )
            )
        for video, start, count, sound in entries:
            output.validate_video(video, r["size"], count, sound)
            points = times(tl, start, count)
            if r["op"] == "segment-clips":
                points = [start + (count - 1) // 2]
            for n in points:
                comparisons.append(check_frame(video, r["size"], n - start, frame(n)))
    c.require(bool(comparisons) and packets.audit(out) == r, "Hasil berubah saat pemeriksaan")
    MULAI.verify_engine()
    return dict(
        verified=True,
        visual=r["visual"],
        runtime=MULAI.PIN,
        episode=r["episode"],
        cut=r["cut"],
        lang=r["lang"],
        op=r["op"],
        samples=len(comparisons),
        max_mean_error=max(comparisons),
        receipt_sha256=c.hash_file(out / "receipt.json"),
        published=False,
    )

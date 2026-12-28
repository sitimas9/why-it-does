#!/usr/bin/env python3
"""Why It Does Engine v2.0 • run from any directory. JSON on stdout, diagnostics on stderr."""
import argparse, importlib.util, os, shutil, sys, tempfile
from pathlib import Path

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "engine/wid/lib"))
from story import (
    ENGINE,
    PRIVATE,
    DEMO,
    BASE,
    J,
    O,
    CAT,
    CAST,
    ACTIONS,
    LANG,
    FPS,
    verify,
    require,
    compile_story,
    read,
    serialized,
    save_new,
    prior_path,
    check_carry,
    sync,
    normalized,
    digest,
    schema,
)
from import_v1 import source, migrate, actor
import media


def doctor(release):
    return dict(
        **BASE,
        release=release,
        python=sys.version.split()[0],
        playwright=importlib.util.find_spec("playwright") is not None,
        chromium=media.browser_path() or "Playwright default",
        ffmpeg=shutil.which("ffmpeg"),
        ffprobe=shutil.which("ffprobe"),
        boards="offline",
        commands=[
            "catalog",
            "status",
            "new",
            "import-v1",
            "sync",
            "check",
            "board",
            "refs",
            "stills",
            "preview",
            "render",
            "handoff",
            "audit",
            "test",
        ],
    )


def scaffold(n):
    plan = [
        ("hook", 84, "two_shot", J, "startle"),
        ("question", 165, "oren_close", O, "watch"),
        ("cause", 222, "counter", O, "paw"),
        ("path", 216, "push_in", J, "curious"),
        ("response", 237, "jules_close", J, "blink"),
        ("proof", 228, "oren_close", O, "judge"),
        ("payoff", 240, "two_shot", J, "curious"),
        ("loop", 168, "two_shot", O, "blink"),
    ]
    d = {
        **BASE,
        "ep": n,
        "stage": "draft",
        "topic": {"en": f"EP.{n}", "id": f"EP.{n}"},
        "entry": "[ISI pembuka]",
        "exit": "[ISI penutup]",
        "initial": {},
        "sources": [],
        "fact_check": "[ISI bukti dan batas klaim]",
        "beats": [
            dict(
                key=k,
                frames=frames,
                scene="kitchen_morning",
                camera=cam,
                characters=[actor(who, pose)],
                note="[ISI aksi " + k + "]",
                en="",
                id="",
            )
            for k, frames, cam, who, pose in plan
        ],
    }
    return sync(d)


def job_path(n):
    return PRIVATE / "episodes" / f"EP{n:02}.json"


def resolve(name):
    if name in ("demo", "contact"):
        return DEMO / (name + ".json")
    if name.isdigit():
        return job_path(int(name))
    return Path(name).resolve()


def report(data):
    return dict(
        episode=data["doc"]["ep"],
        stage=data["doc"]["stage"],
        canon=BASE["canon"],
        visual=CAT["visual"]["id"],
        frames=data["total"],
        seconds=data["total"] / FPS,
        beats=len(data["beats"]),
        cards={k: len(v) for k, v in data["cues"].items()},
        exit=data["final_props"],
        sha256=data["sha256"],
    )


def audit(folder, release):
    receipt = read(folder / "receipt.json")
    require(receipt.get("visual") == CAT["visual"]["id"], "Profil visual berbeda.")
    require(receipt["release"] == release, "Hasil menggunakan rilis berbeda.")
    for k in receipt["files"]:
        p = folder / k
        require(
            Path(k).name == k
            and p.is_file()
            and not p.is_symlink()
            and media.hash_file(p) == receipt["files"][k]["sha256"],
            "Hasil berubah: " + k,
        )
    data = compile_story(read(folder / "episode.json"))
    require(
        receipt["story"] == data["sha256"]
        and (folder / "Studio.html").read_bytes() == media.board(data).encode(),
        "Studio tidak sesuai dengan sumber.",
    )
    with tempfile.TemporaryDirectory() as tmp:
        media.write_plan(Path(tmp), data)
        for f in Path(tmp).iterdir():
            require(f.read_bytes() == (folder / f.name).read_bytes(), "Turunan berbeda: " + f.name)
    if "media" in receipt:
        videos = list(folder.glob("*.mp4"))
        require(len(videos) == 1 and videos[0].name in receipt["files"], "MP4 tidak cocok.")
        media.inspect(videos[0], receipt["media"]["frames"], receipt["media"]["audio"])
    return {"verified": True, **report(data)}


def run(a):
    release = verify()
    op = a.op
    if op == "doctor":
        return doctor(release)
    if op == "catalog":
        return {
            **CAT,
            "actions": ACTIONS,
            "cast": CAST["characters"],
            "schema": "engine/wid/episode.schema.json",
        }
    if op == "status":
        return dict(
            **BASE,
            public=read(ROOT / "worlds/body-on-autopilot/memori.json"),
            work=sorted(p.name for p in (PRIVATE / "episodes").glob("*.json")),
            continuity=sorted(p.name for p in (PRIVATE / "continuity").glob("*.json")),
        )
    if op == "audit":
        return audit(a.directory.resolve(), release)
    if op == "test":
        import unittest

        os.environ["WID_BROWSER_TEST"] = "1" if a.browser else "0"
        tests = unittest.defaultTestLoader.discover(str(ENGINE / "tests"))
        result = unittest.TextTestRunner(verbosity=2).run(tests)
        require(result.wasSuccessful(), "Uji gagal.")
        return dict(run=result.testsRun, skipped=len(result.skipped), browser=a.browser)
    if op in ("new", "import-v1"):
        require(1 <= a.ep <= 9999, "Nomor episode di luar batas.")
        doc = scaffold(a.ep) if op == "new" else migrate(source(a.input, a.ep))
        data = compile_story(doc)
        p = job_path(a.ep)
        save_new(p, doc)
        return {"created": str(p.relative_to(ROOT)), **report(data)}
    path = resolve(a.story)
    doc = read(path)
    if op == "sync":
        require(prior_path(doc["ep"] - 1).is_file(), "Penutup aktual sebelumnya belum tersedia.")
        sync(doc)
        data = compile_story(doc)
        check_carry(data)
        p = PRIVATE / "episodes" / f"EP{doc['ep']:02}-sync-{data['sha256'][:10]}.json"
        save_new(p, doc)
        return {"review": str(p.relative_to(ROOT)), **report(data)}
    data = compile_story(doc)
    check_carry(data)
    if op == "check":
        return {"verified": True, "release": release, **report(data)}
    if op == "handoff":
        require(
            doc.get("ep", 0) > 0 and doc.get("stage") != "test", "Demo tidak mengubah kesinambungan."
        )
        require(
            0 < len(a.actual.strip()) <= 900 and a.actual.isprintable(),
            "Catatan penutup tidak valid.",
        )
        props = data["final_props"]
        if a.props:
            from story import decode, structural

            props = decode(a.props.encode())
            structural(props, schema()["oneOf"][0]["properties"]["initial"])
            require(
                all(list(props.values()).count(k) <= 3 for k in ["counter", "floor"]),
                "Maksimal 3 benda per bidang.",
            )
        row = {
            **BASE,
            "ep": doc["ep"],
            "story": data["sha256"],
            "actual_exit": a.actual.strip(),
            "props": props,
            "note": "Catatan sambungan. Izin publikasi tetap terpisah.",
        }
        p = prior_path(doc["ep"])
        save_new(p, row)
        return {"created": str(p.relative_to(ROOT)), "digest": digest(normalized(row))}
    return media.export(data, a, release)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="op", required=True)
    for k in ("doctor", "catalog", "status"):
        sub.add_parser(k)
    sub.add_parser("test").add_argument("--browser", action="store_true")
    sub.add_parser("audit").add_argument("directory", type=Path)
    sub.add_parser("new").add_argument("ep", type=int)
    old = sub.add_parser("import-v1")
    old.add_argument("input", type=Path)
    old.add_argument("ep", type=int)
    for op in ("check", "board", "stills", "preview", "render", "refs", "sync", "handoff"):
        p = sub.add_parser(op)
        p.add_argument(
            "story",
            nargs=None if op in ["sync", "handoff", "render"] else "?",
            default="demo",
            help="demo, contact, nomor episode atau jalur .json",
        )
        if op == "handoff":
            p.add_argument(
                "--actual", required=True, help="Penutup hasil review yang benar-benar dipilih."
            )
            p.add_argument("--props", help="JSON keadaan benda sesudah review.")
        if op in ("preview", "render", "stills"):
            p.add_argument("--lang", choices=LANG, default="en")
            p.add_argument("--clean", action="store_true")
        if op in ("preview", "render"):
            p.add_argument("--vo", type=Path)
            p.add_argument("--offset-ms", type=int, default=0)
        if op == "preview":
            p.add_argument("--seconds", type=float, default=5)
        if op == "stills":
            p.add_argument("--shots")
    ap.set_defaults(clean=False, lang="en")
    args = ap.parse_args()
    require(sys.version_info >= (3, 9), "Perlu Python 3.9+")
    if args.op == "preview":
        require(0 < args.seconds <= 60, "Durasi preview di luar batas.")
    print(serialized(run(args)), end="")


if __name__ == "__main__":
    try:
        main()
    except FileExistsError as exc:
        print(
            "WID • Berkas sudah ada. Lanjutkan berkas itu atau simpan revisi lain.",
            exc.filename,
            file=sys.stderr,
        )
        sys.exit(2)
    except Exception as exc:
        print("WID •", str(exc)[:1000], file=sys.stderr)
        sys.exit(1)

#!/usr/bin/env python3
"""Why It Does Engine 3.0 · S01 production CLI · JSON stdout, errors on stderr."""
from pathlib import Path
import argparse, subprocess, shutil, sys, json, unittest, importlib.util

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import MULAI

MULAI.enforce()
HOME = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HOME / "engine/series"))
import serial as core
import package as pack
import output, media


def run(args):
    c = args.command
    if c == "test":
        suite = unittest.defaultTestLoader.discover(str(core.HERE / "tests"))
        r = unittest.TextTestRunner(verbosity=2).run(suite)
        core.require(r.wasSuccessful() and r.testsRun, "Pengujian gagal")
        return dict(passed=r.testsRun - len(r.skipped), skipped=len(r.skipped))
    if c == "doctor":
        return dict(
            **core.KEYS,
            release=core.verify(),
            python=sys.version.split()[0],
            playwright=bool(importlib.util.find_spec("playwright")),
            chromium=media.browser_path(),
            ffmpeg=shutil.which("ffmpeg"),
            ffprobe=shutil.which("ffprobe")
        )
    if c == "status":
        return pack.status()
    if c == "check":
        return pack.check(args.target)
    if c == "brief":
        return pack.brief(args.episode, args.shot, args.cut)
    if c == "demo":
        return pack.build("demo")
    if c == "build":
        return pack.build(args.target)
    if c == "playlist":
        core.verify()
        d = pack.folder("playlist")
        pack.playlist(d, core.catalog(), core.read(args.links) if args.links else None)
        return pack.receipt(d, dict(op="playlist"))
    if c == "audit":
        r = pack.audit(args.path)
        return dict(verified=True, scope="files-only", files=len(r["files"]), op=r["op"])
    if c == "handoff":
        return pack.handoff(args.path, args.episode, args.note, args.video, args.pack, args.three)
    if c != "assemble" and args.episode != "demo" and not args.animatic:
        core.require(
            False,
            "Render produksi memakai python3 MULAI.py "
            + args.episode
            + ". Untuk storyboard 2D sertakan --animatic.",
        )
    return output.export(args)


def parse():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="command", required=True)
    for cmd in ("status", "doctor", "demo", "test"):
        sub.add_parser(cmd)
    sub.add_parser("playlist").add_argument("--links", type=Path)
    sub.add_parser("audit").add_argument("path", type=Path)
    sub.add_parser("check").add_argument("target", nargs="?", choices=["all", "demo"], default="demo")
    sub.add_parser("build").add_argument("target", choices=["all", "demo"] + core.IDS)
    q = sub.add_parser("brief")
    q.add_argument("episode", choices=["demo"] + core.IDS)
    q.add_argument("shot")
    q.add_argument("--cut", choices=["wide", "short"], default="wide")
    a = sub.add_parser("handoff")
    a.add_argument("episode", choices=core.IDS)
    a.add_argument("path", type=Path)
    a.add_argument("--note", required=True)
    a.add_argument(
        "--video",
        required=True,
        type=Path,
        help="Folder render atau assemble wide yang sudah ditinjau",
    )
    a.add_argument("--pack", type=Path)
    a.add_argument("--three", type=Path)
    for cmd in ["stills", "preview", "render", "assemble"]:
        t = sub.add_parser(cmd)
        t.add_argument("episode", choices=["demo"] + core.IDS)
        t.add_argument("--cut", choices=["wide", "short"], default="wide")
        t.add_argument("--lang", choices=core.LANGS, default="en")
        if cmd == "preview":
            t.add_argument("--seconds", type=int, default=8)
            t.add_argument("--start", type=int, default=0)
        if cmd in ("render", "assemble"):
            t.add_argument("--mix", type=Path, help="Satu audio mix sepanjang video")
        if cmd == "assemble":
            t.add_argument("--shots", type=Path, required=True)
            t.add_argument("--pack", type=Path)
            t.add_argument("--three", type=Path)
        else:
            t.add_argument("--clean", action="store_true")
            t.add_argument(
                "--animatic",
                action="store_true",
                help="Sketsa 2D internal, tidak diterima sebagai hasil produksi",
            )
    return p.parse_args()


if __name__ == "__main__":
    try:
        print(json.dumps(run(parse()), indent=2, ensure_ascii=False))
    except (
        ValueError,
        KeyError,
        TypeError,
        IndexError,
        OSError,
        subprocess.SubprocessError,
        RuntimeError,
    ) as exc:
        print(json.dumps({"error": str(exc)}, ensure_ascii=False), file=sys.stderr)
        sys.exit(2)

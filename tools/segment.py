#!/usr/bin/env python3
"""Why It Does v3 • Segment Zero • offline wide / short."""
import sys, argparse, json
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import MULAI

MULAI.enforce()
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "engine/series"))
import serial as core
from segment import render


def parse(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="op", required=True)
    for op in ("check", "stills", "preview", "clips", "render"):
        s = sub.add_parser(op)
        s.add_argument("episode", choices=["demo"] + core.IDS)
        s.add_argument("--cut", choices=("wide", "short"), default="wide")
        s.add_argument("--lang", choices=core.LANGS, default="en")
        s.add_argument("--quality", choices=render.PROFILES)
        s.add_argument("--software", action="store_true", help="SwiftShader untuk mesin tanpa GPU")
        s.add_argument("--pack", type=Path)
        s.add_argument("--three", type=Path)
        s.set_defaults(shots=None, mix=None, captions=False)
        if op != "clips":
            s.add_argument("--captions", action="store_true")
        if op in ("stills", "clips"):
            s.add_argument(
                "--shots", help="01A,01B atau all", default="01A,01B,01C" if op == "stills" else "all"
            )
        if op == "clips":
            s.add_argument(
                "--reuse", type=Path, help="Direktori run clips lama, lengkap atau terputus"
            )
        if op == "stills":
            s.add_argument("--at", type=float, default=0.6)
        if op == "preview":
            s.add_argument("--start", type=int, default=0, help="Frame awal, dihitung dari nol")
            s.add_argument("--seconds", type=float, default=3)
        if op == "render":
            s.add_argument("--mix", type=Path)
    a = p.parse_args(argv)
    if a.op == "stills" and not 0 <= a.at <= 1:
        p.error("--at harus 0 sampai 1")
    return a


def main(argv=None):
    try:
        print(json.dumps(render.run(parse(argv)), ensure_ascii=False, indent=2))
    except Exception as exc:
        print(f"Segment Zero • {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

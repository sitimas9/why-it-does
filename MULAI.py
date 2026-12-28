#!/usr/bin/env python3
"""Why It Does • entry point for file-capable agents. No project imports before the pin check."""
import hashlib
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parent
PIN = "1569a2abfc902b0a32f1ca131e3a4b92b44e08f77fa89a0d9111b2aa047ae63e"
LOCK = "engine/series/runtime.lock.json"


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read_frozen(root, name):
    path = root / name
    if not path.is_file() or path.resolve() != path:
        raise ValueError("Berkas rilis hilang atau tertaut • " + name)
    data = path.read_bytes()
    if name == "MULAI.py":
        # Normalize only the embedded manifest ID to avoid a self-referential digest.
        data, count = re.subn(rb'(?m)^PIN = "[0-9a-f]{64}"$', b'PIN = "' + b"0" * 64 + b'"', data)
        if count != 1:
            raise ValueError("Identitas peluncur tidak valid")
    return data


def check_inputs(root):
    # Story fields are data. Only the engine can select which functions execute.
    for dirname in ("private/one-cat/S01", "private/wid/episodes"):
        folder = root / dirname
        if not folder.exists():
            continue
        if folder.resolve() != folder or not folder.is_dir():
            raise ValueError("Sumber harus berupa folder lokal • " + dirname)
        for path in folder.rglob("*"):
            name = path.relative_to(folder).as_posix()
            if path.is_symlink() or (not path.is_dir() and path.suffix.lower() != ".json"):
                raise ValueError("Folder episode khusus JSON • " + name)
            if dirname.endswith("S01") and not re.fullmatch(
                r"(?:world|canon\.lock|season)\.json|direction|(?:direction/)?S01E(?:0[1-9]|10)\.json",
                name,
            ):
                raise ValueError("Masukan S01 di luar daftar • " + name)


def verify_engine(root=ROOT):
    root = root.resolve()
    raw = read_frozen(root, LOCK)
    if digest(raw) != PIN:
        raise ValueError("Daftar berkas engine berubah. Pulihkan rilis resmi.")
    files = json.loads(raw)["files"]
    for name, want in files.items():
        if digest(read_frozen(root, name)) != want:
            raise ValueError("Kode atau aset berbeda • " + name)
    for scope in ("engine/series", "engine/wid"):
        for p in (root / scope).rglob("*"):
            key = p.relative_to(root).as_posix()
            if p.is_symlink():
                raise ValueError("Tautan di area terkunci • " + key)
            if p.is_dir() or key in files or key == LOCK:
                continue
            if "__pycache__" in p.parts and p.suffix == ".pyc":
                continue
            if p.suffix.lower() in (".md", ".txt") or p.name in (".gitignore", ".gitattributes"):
                continue
            raise ValueError("Berkas baru di area terkunci • " + key)
    check_inputs(root)
    look = json.loads(read_frozen(root, "engine/wid/catalog.json"))["visual"]["id"]
    return {"runtime": PIN, "locked_files": len(files), "engine": "3.1.0", "visual": look}


def enforce():
    try:
        return verify_engine()
    except (OSError, ValueError, KeyError, TypeError) as exc:
        print("WID LOCK • " + str(exc), file=sys.stderr)
        raise SystemExit(2) from None


if __name__ == "__main__":
    info = enforce()
    if sys.argv[1:] == ["--integrity"]:
        print(json.dumps(info))
    else:
        sys.path.insert(0, str(ROOT / "engine/series"))
        sys.modules["MULAI"] = sys.modules[__name__]
        from agent_entry import main

        try:
            main()
        except Exception as exc:
            print("WID • " + str(exc)[:1100], file=sys.stderr)
            raise SystemExit(1) from None

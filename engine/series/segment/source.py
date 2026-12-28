"""Load only fingerprinted runtime modules. Never extract, install or copy the user's pack."""

import hashlib, os, re, zipfile
from pathlib import Path
from urllib.parse import urlsplit

import serial as core

HERE = Path(__file__).resolve().parent
LOCK = core.read(HERE / "lock.json")
ORIGIN = "https://wid.invalid"
INDEX = b"""<!doctype html><meta charset=utf-8><link rel="icon" href="data:,">
<style>@font-face{font-family:Mont;src:url('/mont.woff2')}body{margin:0}</style>
<script type=importmap>{"imports":{"three":"/vendor/three.module.js","three/addons/":"/vendor/addons/"}}</script>
<script src="/cast.js"></script><script src="/guest.js"></script>
<body><script>window.ready=import('/film.mjs').then(m=>m.start())</script>"""


def normalized(data):
    return data.replace(b"\r\n", b"\n").rstrip(b"\n")


def verified(name, data, expected):
    clean = normalized(data)
    core.require(
        hashlib.sha256(clean).hexdigest() == expected,
        f"Versi atau isi tidak cocok • {name}. Gunakan berkas asli sesuai lock.json.",
    )
    return clean + b"\n"


def locate(value=None):
    if value or os.getenv("WID_SZ_PACK"):
        path = Path(value or os.environ["WID_SZ_PACK"]).expanduser().resolve()
        core.require(path.exists(), "Path --pack / WID_SZ_PACK tidak ditemukan")
        return path
    for directory in dict.fromkeys([core.ROOT, core.ROOT.parent, Path.cwd(), core.BASE / "runtime"]):
        matches = sorted(
            p
            for p in directory.glob("segment-zero-style*")
            if (p.is_file() and p.suffix.lower() == ".zip")
            or (p.is_dir() and (p / "plugin/skills/sz-visual/engine").is_dir())
        )
        core.require(len(matches) < 2, "Ada beberapa pack. Tentukan satu lewat --pack.")
        if matches:
            return matches[0]
    raise ValueError(
        "Butuh Segment Zero 1.2.0 asli. Taruh ZIP berdampingan dengan folder proyek atau berikan --pack PATH."
    )


def modules(path, pins):
    if path.is_dir():
        roots = [
            p
            for p in [
                path,
                path / "engine",
                path / "plugin/skills/sz-visual/engine",
                path / "segment-zero-style/plugin/skills/sz-visual/engine",
            ]
            if (p / "VERSION").is_file() and (p / "core/stage.js").is_file()
        ]
        core.require(len(roots) == 1, "Tunjuk folder engine Segment Zero atau ZIP aslinya.")
        return {k: verified(k, (roots[0] / k).read_bytes(), v) for k, v in pins.items()}
    with zipfile.ZipFile(path) as z:
        names = {}
        for info in z.infolist():
            key = info.filename.replace("\\", "/")
            names.setdefault(key, []).append(info)
        roots = [
            s[:-7]
            for s in names
            if s.endswith("/engine/VERSION") or s in ("engine/VERSION", "VERSION")
        ]
        core.require(len(roots) == 1, "ZIP harus berisi tepat satu engine Segment Zero.")
        out = {}
        for k, v in pins.items():
            entries = names.get(roots[0] + k, [])
            core.require(
                len(entries) == 1 and entries[0].file_size <= 2**21,
                "Modul tidak ada, ganda, atau terlalu besar • " + k,
            )
            out[k] = verified(k, z.read(entries[0]), v)
        return out


def three(path=None):
    base = Path(path or os.environ.get("WID_THREE") or core.BASE / "runtime/three").expanduser()
    out = {}
    for k, v in LOCK["vendor"].items():
        alt = (
            "build/three.module.min.js"
            if k == "three.module.js"
            else k.replace("addons/", "examples/jsm/")
        )
        p = base / k if (base / k).is_file() else base / alt
        core.require(
            p.is_file(),
            "Butuh Three.js r170 • gunakan runtime ZIP privat atau --three /path/node_modules/three.",
        )
        out["vendor/" + k] = verified(k, p.read_bytes(), v)
    return out


def tone(data):
    """Blend an ACES-style fitted curve on environment pixels in the verified shader.
    Keep the native transfer for puppet pixels, including alpha coverage.
    """
    weight = core.story.CAT["visual"]["acesMix"]
    core.require(0 <= weight <= 1, "Bobot tone mapping salah")
    patch = (
        "  vec3 widLinear = max(c * expo, vec3(0.));\n"
        "  vec3 widX = widLinear * 0.72;\n"
        "  vec3 widFilm = clamp((widX*(2.51*widX+0.03))/(widX*(2.43*widX+0.59)+0.14),0.,1.);\n"
        f"  c = mix(1.-exp(-widLinear), widFilm, {weight} * s.a);"
    )
    result, count = re.subn(r"(?m)^  c = 1\. - exp\(-c \* expo\);", patch, data.decode())
    core.require(count == 1, "Shader WID tidak cocok dengan pack")
    return result.encode()


def stage(data, size):
    width, height = size
    core.require(
        width > 0 and height > 0 and (width * 9 == height * 16 or width * 16 == height * 9),
        "Rasio panggung salah",
    )
    # Apply once to a verified in-memory source, before creation of the WebGL context.
    patched, n = re.subn(
        rb"\bW\s*=\s*1080,\s*H\s*=\s*1920\b", f"W = {width}, H = {height}".encode(), data
    )
    core.require(n == 1, "Dimensi stage tidak dikenali. Render dibatalkan.")
    return patched


def validate_notes(notes, shots):
    core.require(
        isinstance(notes, dict) and set(notes) == {s["id"] for s in shots},
        "Arahan gerak harus tepat satu per ID wide",
    )
    flags = {"reverse", "duplicate", "approach"}
    options = flags | {"enter", "focus", "number", "motion", "style", "beats", "headline"}
    for s in shots:
        d = notes[s["id"]]
        error = "Arahan gerak salah • " + s["id"]
        core.require(isinstance(d, dict) and set(d) <= options, error)
        core.require(all(isinstance(d[k], bool) for k in flags & set(d)), error)
        if "enter" in d:
            core.require(d["enter"] in s["cast"] and d["enter"] != "o", error)
        if "focus" in d:
            core.require(d["focus"] in [*s["cast"], "*", "+"], error)
        if "number" in d:
            core.require(
                isinstance(d["number"], str) and re.fullmatch("[0-9]{1,3}", d["number"]), error
            )
        if "style" in d:
            core.require(d["style"] == "shelves", error)
        if "motion" in d:
            core.require(d["motion"] in ("slide", "drop", "tap", "turn", "lift", "hold"), error)
        if "headline" in d:
            h = d["headline"]
            core.require(
                isinstance(h, dict)
                and set(h) == {"en", "id"}
                and all(
                    isinstance(v, str) and re.fullmatch("[A-Z0-9 ]{1,15}", v) for v in h.values()
                ),
                error,
            )
        beats = d.get("beats", [])
        core.require(
            isinstance(beats, list)
            and len(beats) <= 12
            and all(type(v) in (int, float) and 0 <= v <= 1 for v in beats)
            and beats == sorted(set(beats)),
            error,
        )
    return notes


def guest():
    # Reuse the original v3 guest path and its drawing helpers without running the 2D player.
    s = (core.HERE / "stage.js").read_text(encoding="utf-8")

    def section(a, b):
        return s[s.index(a) : s.index(b, s.index(a))]

    return (
        "'use strict';window.drawGuest=function(c,w,k,pose,phase,sec,u){const ink='#251e35',paper='#fff7e4';\n"
        + section("  const { sin,", "  function txt(")
        + section("  function guest(", "  function actor(")
        + "guest(k,pose,phase);\n}"
    ).encode()


def resources(pack=None, vendor=None):
    core.verify()
    core.require(core.VER == LOCK["wid"], "Versi WID tidak sesuai")
    files = modules(locate(pack), LOCK["modules"])
    files.update(three(vendor))
    for k, v in LOCK["bridge"].items():
        files[k] = verified(k, (HERE / k).read_bytes(), v)
    files.update(
        {
            "": INDEX,
            "cast.js": (core.story.ENGINE / "characters/cast.js").read_bytes(),
            "mont.woff2": (core.story.ENGINE / "style/Montserrat.woff2").read_bytes(),
            "guest.js": guest(),
        }
    )
    return files


def clock(tl, lang):
    lines = tl["cues"][lang]
    words = []
    for i, cue in enumerate(lines, 1):
        chunk = cue["text"].split()
        a = cue["start"]
        step = (cue["end"] - a) / len(chunk)
        for j, s in enumerate(chunk):
            words.append(
                dict(
                    w=s,
                    i=len(words),
                    line=f"l{i}",
                    t0=(a + j * step) / 30,
                    t1=(a + (j + 1) * step) / 30,
                )
            )
    return dict(words=words, lines=lines, dur=words[-1]["t1"], film_dur=tl["frames"] / 30)


def request_path(url):
    address = urlsplit(url)
    if address.scheme + "://" + address.netloc != ORIGIN:
        return None
    return address.path[1:]


def route(req, files):
    key = request_path(req.request.url)
    if key not in files:
        return req.abort()
    mime = {
        ".woff2": "font/woff2",
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".json": "application/json",
        "": "text/html",
    }[Path(key).suffix]
    return req.fulfill(body=files[key], content_type=mime)

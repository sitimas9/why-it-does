"""Data-only WID project files. No code, paths, layout or paint supplied by a shot."""

from pathlib import Path
import hashlib, json, math, re
from urllib.parse import urlsplit

ENGINE = Path(__file__).resolve().parents[1]
ROOT = ENGINE.parents[1]
PRIVATE = ROOT / "private/wid"
DEMO = ROOT / "episodes/body-on-autopilot"
LOCK = ENGINE / "release.json"


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def normalized(obj):
    return json.dumps(
        obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False
    ).encode()


def serialized(obj):
    return json.dumps(obj, indent=2, ensure_ascii=False, allow_nan=False) + "\n"


def unique(items):
    obj = {}
    for key, value in items:
        require(key not in obj, f"Kolom ganda {key}")
        obj[key] = value
    return obj


def decode(raw):
    require(len(raw) <= 1500000, "JSON lebih dari 1,5 MB.")
    return json.loads(
        raw.decode("utf-8-sig"),
        object_pairs_hook=unique,
        parse_constant=lambda _: (_ for _ in ()).throw(ValueError("Angka tidak valid")),
    )


def read(path):
    return decode(path.read_bytes())


def save_new(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("x", encoding="utf-8", newline="\n") as f:
        f.write(data if isinstance(data, str) else serialized(data))


def verify():
    lock = read(LOCK)
    require(
        lock["version"] == "2.0.0" and set(lock["files"]) == set(assets()), "Daftar rilis berbeda."
    )
    for name, expected in lock["files"].items():
        path = ROOT / name
        require(
            path.is_file() and not path.is_symlink() and digest(path.read_bytes()) == expected,
            "Aset atau kode berubah: " + name + ". Pulihkan dari commit rilis.",
        )
    require(CAT["canon"] == CAST["canon"] == lock["canon"], "Versi tokoh berbeda.")
    return digest(normalized(lock))


def assets():
    paths = [
        ENGINE / p
        for p in (
            "catalog.json",
            "characters/identity.json",
            "characters/cast.js",
            "style/Montserrat.woff2",
            "style/OFL-Montserrat.txt",
            "lib/story.py",
            "lib/media.py",
            "lib/import_v1.py",
            "studio/illustration.js",
            "studio/stage.js",
            "studio/motion.js",
            "studio/diagrams.js",
            "studio/compare.js",
            "studio/player.html",
            "studio/player.js",
            "episode.schema.json",
        )
    ]
    paths += [ROOT / "tools/wid.py"]
    return sorted(str(p.relative_to(ROOT).as_posix()) for p in paths)


CAT = read(ENGINE / "catalog.json")
CAST = read(ENGINE / "characters/identity.json")
BASE = {k: CAT[k] for k in ("engine", "canon", "world")}
FPS = CAT["format"]["fps"]
POSES = {c["id"]: c["poses"] for c in CAST["characters"]}
ACTIONS = {k: v + list(CAT["aliases"][k]) for k, v in POSES.items()}
LANG = ("en", "id")
J, O = POSES
KEY = r"[A-Za-z][A-Za-z0-9_-]{0,39}"
PROPS = CAT["props"]


def schema():
    """The same structural contract is exported for agents that generate structured output."""

    def obj(props, required=()):
        return dict(
            type="object", properties=props, required=list(required), additionalProperties=False
        )

    def array(item, n, m, unique=False):
        return dict(type="array", items=item, minItems=n, maxItems=m, uniqueItems=unique)

    def num(a, b, kind="number"):
        return dict(type=kind, minimum=a, maximum=b)

    def string(n=300, m=1):
        return dict(type="string", minLength=m, maxLength=n)

    def enum(lst):
        return {"enum": lst}

    props = obj({p: enum(["hidden", "counter", "floor"]) for p in PROPS})
    actor = []
    for ident, actions in ACTIONS.items():
        actor.append(
            obj(
                dict(
                    id={"const": ident},
                    action=enum(actions),
                    delay=num(0, 60),
                    amount=num(0, 1),
                    gaze=num(-1, 1),
                    lookY=num(-1, 1),
                    blink=num(0, 1),
                    hold={"enum": [False, True]},
                    after=enum(["start", "impact"]),
                    target=enum(CAT["push"]),
                ),
                ["id", "action"],
            )
        )
    shared = dict(
        scene=enum(CAT["scene"]),
        camera=enum(CAT["camera"]),
        characters=array({"oneOf": actor}, 1, 2),
        effects=array(enum(CAT["effects"]), 0, 3, True),
        props=props,
        diagram=enum(CAT["diagrams"]),
        experiment=obj(
            dict(
                kind=enum(["drop", "swing", "lever", "pulse", "echo", "shadow", "wheel", "fill"]),
                a=num(1, 9, "integer"),
                b=num(1, 9, "integer"),
                phase=enum(["predict", "run", "trace"]),
            ),
            ["kind", "a", "b", "phase"],
        ),
        frames=num(15, 1800, "integer"),
        note=string(800),
        en=string(800, 0),
        id=string(800, 0),
        still=num(0, 1799, "integer"),
        key={"type": "string", "pattern": "^" + KEY + "$"},
    )
    req = ["scene", "camera", "characters"]
    clip = obj(shared, req)
    title = obj({k: string(65) for k in LANG}, LANG)
    main = obj(
        dict(
            **{k: {"const": v} for k, v in BASE.items()},
            ep=num(0, 9999, "integer"),
            topic=title,
            stage=enum(["test", "draft", "ready"]),
            entry=string(900),
            exit=string(900),
            initial=props,
            carry={"type": "string", "pattern": "^[0-9a-f]{64}$"},
            sources=array(string(700), 0, 24, True),
            fact_check=string(1000),
            beats=array(obj(shared, req + ["frames", "key", "note", "en", "id"]), 1, 96),
        ),
        list(BASE) + ["ep", "topic", "stage", "entry", "exit", "initial", "sources", "beats"],
    )
    return {
        "$schema": "https://json-schema.org/draft/2020-12/schema",
        "title": "Why It Does 2.0",
        "oneOf": [main, clip],
    }


def structural(v, rule, loc="$"):
    # Small interpreter for the exact schema vocabulary above. No optional validation library.
    if "oneOf" in rule:
        choices = rule["oneOf"]
        if loc == "$":
            return structural(v, choices[int(isinstance(v, dict) and "scene" in v)], loc)
        require(type(v) is dict and v.get("id") in POSES, loc + " · ID tokoh tidak dikenal")
        return structural(v, choices[list(POSES).index(v["id"])], loc)
    if "const" in rule:
        return require(v == rule["const"], f"{loc} harus {rule['const']}")
    if "enum" in rule:
        return require(
            any(type(v) is type(x) and x == v for x in rule["enum"]), f"{loc} tidak ada dalam katalog"
        )
    typ = rule["type"]
    if typ == "object":
        require(type(v) is dict, loc + " harus berupa objek")
        allowed = rule["properties"]
        missing = set(rule["required"]) - v.keys()
        extra = set(v) - allowed.keys()
        require(not missing, f"{loc} kurang {sorted(missing)}")
        require(not extra, f"{loc} kolom tidak diizinkan {sorted(extra)}")
        for k, x in v.items():
            structural(x, allowed[k], loc + "." + k)
    elif typ == "array":
        require(
            type(v) is list and rule["minItems"] <= len(v) <= rule["maxItems"],
            loc + " jumlah entri salah",
        )
        if rule["uniqueItems"]:
            require(len({normalized(x) for x in v}) == len(v), loc + " entri ganda")
        for i, x in enumerate(v):
            structural(x, rule["items"], f"{loc}[{i}]")
    elif typ == "string":
        require(
            type(v) is str
            and rule.get("minLength", 0) <= len(v) <= rule.get("maxLength", 1000)
            and (not v or v.strip())
            and all(ch.isprintable() for ch in v),
            loc + " teks tidak valid",
        )
        if "pattern" in rule:
            require(re.fullmatch(rule["pattern"], v), loc + " format tidak valid")
    else:
        require(
            type(v) is int or (typ == "number" and type(v) is float and math.isfinite(v)),
            loc + " angka tidak valid",
        )
        require(rule["minimum"] <= v <= rule["maximum"], loc + " di luar batas")


def expand(doc):
    structural(doc, schema())
    if "scene" not in doc:
        return doc
    beat = {"key": "test", "frames": 150, "note": "Uji aksi", "en": "", "id": "", **doc}
    return {
        **BASE,
        "ep": 0,
        "stage": "test",
        "topic": {"en": "Motion test", "id": "Uji gerak"},
        "entry": "Uji",
        "exit": "Uji",
        "initial": {},
        "sources": [],
        "beats": [beat],
    }


def cues(txt, start, frames, where):
    if not txt:
        return []
    phrases = [" ".join(p.split()) for p in txt.split("|")]
    require(
        all(1 <= len(s.split()) <= 5 and len(s) <= 32 for s in phrases),
        where + " · pisahkan dengan |, 1–5 kata dan maksimal 32 karakter per kartu",
    )
    weights = [max(8, len(s) + len(s.split()) * 3) for s in phrases]
    marks = [
        start + round((frames - 3) * sum(weights[:j]) / sum(weights)) for j in range(len(weights) + 1)
    ]
    require(
        all(b - a >= 11 for a, b in zip(marks, marks[1:])), where + " · kartu kurang dari 11 frame"
    )
    return [dict(start=a, end=b, text=s) for a, b, s in zip(marks, marks[1:], phrases)]


def compile_story(raw):
    doc = expand(raw)
    ready = doc["stage"] == "ready"
    require(doc["stage"] == "test" or doc["ep"] > 0, "EP.0 khusus uji.")
    require(
        all(urlsplit(s).scheme in ["https", "http"] and urlsplit(s).hostname for s in doc["sources"]),
        "URL sumber salah.",
    )
    if ready:
        require(
            doc["sources"] and doc.get("fact_check") and "[ISI" not in serialized(doc),
            "Lengkapi sumber dan batas klaim.",
        )
    rows = []
    keys = set()
    timeline = {l: [] for l in LANG}
    offset = 0
    props = dict(sorted(doc["initial"].items()))
    floor_slots = {}
    for b in doc["beats"]:
        key = b["key"]
        n = b["frames"]
        seconds = n / FPS
        require(key not in keys, key + " ganda")
        keys.add(key)
        require(
            (b.get("diagram") == "compare") == ("experiment" in b),
            key + " · diagram compare dan experiment harus berpasangan",
        )
        require(b.get("still", 0) < n, key + " posisi still di luar adegan")
        if ready:
            require(
                all(b[l] for l in LANG) and "[ISI" not in str(b),
                key + " · lengkapi kedua bahasa dan aksi",
            )
        props.update(b.get("props", {}))
        visible = {k: v for k, v in props.items() if v != "hidden"}
        floor_slots = {k: v for k, v in floor_slots.items() if visible.get(k) == "floor"}
        for item in sorted(visible):
            if visible[item] == "floor" and item not in floor_slots:
                floor_slots[item] = next(
                    i for i in range(len(PROPS)) if i not in floor_slots.values()
                )
        actors = {a["id"]: dict(a) for a in b["characters"]}
        require(len(actors) == len(b["characters"]), key + " · satu entri per tokoh")
        cat = actors.get(O, {})
        drop = None
        if cat.get("action") == "push_object":
            p = cat.get("target")
            require(p in CAT["push"], key + " · push_object perlu target.")
            require(
                props.get(p, "counter") == "counter",
                key + " · benda tidak di meja. Tampilkan perpindahannya dulu.",
            )
            visible[p] = props[p] = "counter"
            phys = CAT["physics"]
            release = cat.get("delay", 0) + phys["release"]
            hit = release + math.sqrt(
                2 * (phys["floor"] + phys["landingOffset"] - phys["counter"]) / phys["gravity"]
            )
            require(hit + 0.32 <= seconds, key + " · tidak cukup waktu untuk jatuh dan memantul.")
            slot = next(i for i in range(len(PROPS)) if i not in floor_slots.values())
            drop = dict(prop=p, release=release, impact=hit, slot=slot)
        if cat.get("action") == "tap_radio":
            require(props.get("radio", "counter") == "counter", key + " · radio harus di meja.")
            visible["radio"] = props["radio"] = "counter"
        require(
            b["camera"] != "follow_falling_object" or drop, key + " · kamera perlu aksi push_object"
        )
        require(len(floor_slots) + bool(drop) <= 3, key + " · maksimal 3 properti di lantai.")
        require(
            sum(x == "counter" for x in visible.values()) <= 3,
            key + " · maksimal 3 properti di meja.",
        )
        for a in actors.values():
            action = a["action"]
            require(
                ("target" in a) == (action == "push_object"), key + " · target hanya untuk dorongan"
            )
            delay = a.get("delay", 0)
            if action in ("push_object", "tap_radio"):
                require(
                    not a.get("hold")
                    and a.get("amount", 1) == 1
                    and a.get("after", "start") == "start"
                    and delay + 1.1 <= seconds,
                    key + " · kaki tidak mencapai objek",
                )
            if a.get("after") == "impact":
                require(drop is not None, key + " · tidak ada benturan")
                delay += drop["impact"]
            require(delay + 0.25 <= seconds, key + " · reaksi melampaui adegan")
            a.update(offset=delay, pose=CAT["aliases"][a["id"]].get(action, action))
        for lang in LANG:
            timeline[lang] += cues(b[lang], offset, n, key + " " + lang)
        rows.append(
            {
                **b,
                "start": offset,
                "end": offset + n,
                "actors": actors,
                "items": dict(sorted(visible.items())),
                "slots": dict(floor_slots),
                "drop": drop,
                "sample": offset + b.get("still", round((n - 1) * 0.46)),
            }
        )
        if drop:
            props[drop["prop"]] = "floor"
            floor_slots[drop["prop"]] = drop["slot"]
        offset += n
    require(
        offset <= 60 * FPS and (not ready or offset >= 45 * FPS),
        "Durasi di luar rentang. Episode ready 45–60 detik.",
    )
    return dict(
        doc=doc,
        beats=rows,
        cues=timeline,
        total=offset,
        final_props=props,
        sha256=digest(normalized(doc)),
    )


def prior_path(ep):
    return PRIVATE / "continuity" / f"EP{ep:02}.json"


def get_prior(ep):
    path = prior_path(ep - 1)
    if not path.is_file():
        return None
    d = read(path)
    require(
        all(d[k] == v for k, v in BASE.items()) and d["ep"] == ep - 1 and d["actual_exit"].strip(),
        "Catatan episode sebelumnya tidak sesuai.",
    )
    return d


def check_carry(data):
    doc = data["doc"]
    if doc["ep"] <= 1 or doc["stage"] == "test":
        return
    prev = get_prior(doc["ep"])
    if not prev:
        require("carry" not in doc, "Pulihkan catatan penutup sebelumnya ke private/wid/continuity.")
        return
    require(
        doc.get("carry") == digest(normalized(prev))
        and doc["entry"] == prev["actual_exit"]
        and doc["initial"] == prev["props"],
        "Sambungan tidak cocok. Pakai perintah sync dan tinjau pembuka.",
    )


def sync(doc):
    d = get_prior(doc["ep"])
    if d:
        doc.update(entry=d["actual_exit"], initial=d["props"], carry=digest(normalized(d)))
    return doc

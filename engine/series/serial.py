"""Series 3.1 • validated season state and frame-exact edit decisions."""

from pathlib import Path
import hashlib, re, sys, json

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / "engine/wid/lib"))
import story
from story import read, require, digest, normalized, save_new
from media import hash_file, stamp

WORLD = ROOT / "worlds/one-cat"
PUBLIC = ROOT / "episodes/one-cat"
BASE = ROOT / "private/one-cat"
SOURCE = BASE / "S01"
FPS = 30
VER = "3.1.0"
LANGS = ("en", "id")
IDS = [f"S01E{i:02}" for i in range(1, 11)]
MODES = {
    "curious": ("curious", "watch"),
    "watch": ("curious", "watch"),
    "judge": ("blink", "judge"),
    "blink": ("blink", "blink"),
    "paw": ("curious", "paw"),
    "cold": ("cold", "cold"),
    "tears": ("tears", "blink"),
    "groove": ("groove", "groove"),
    "startle": ("startle", "startle"),
}
KEYS = {"version": VER, "canon": "WID-DUO-1.0.0"}


def fingerprint(o):
    return digest(normalized(o))


def verify():
    old = story.verify()
    lock = read(HERE / "release.json")
    require(
        lock["v2"] == old and lock["version"] == VER and lock["canon"] == story.CAST["canon"],
        "Versi rig atau engine tidak cocok",
    )
    for p, h in lock["files"].items():
        f = ROOT / p
        require(f.is_file() and not f.is_symlink() and hash_file(f) == h, "Rilis berubah • " + p)
    return fingerprint(lock)


def words(q):
    return isinstance(q, str) and bool(q.strip()) and all(ord(c) >= 32 for c in q)


def bilingual(obj):
    require(
        isinstance(obj, dict) and set(obj) == set(LANGS) and all(words(w) for w in obj.values()),
        "Teks EN/ID kosong atau tidak valid",
    )


def catalog():
    p = read(WORLD / "playlist.json")
    require(p["engine"] == VER and [x["id"] for x in p["items"]] == IDS, "Urutan playlist diubah")
    for item in [p] + p["items"]:
        bilingual(item["title"])
        bilingual(item.get("hook", item.get("description")))
    return p


def validate_world(w):
    cast = w["cast"]
    require(w["canon"] == KEYS["canon"] and w["id"] == "one-cat", "Canon salah")
    require([cast[k]["id"] for k in "jo"] == list(story.POSES), "Rig duo tidak cocok")
    require(len(set(v["id"] for v in cast.values())) == len(cast), "ID ganda")
    names = [v["claim"] for v in cast.values() if v["claim"]]
    require(
        len(names) == len(set(names)) == 12
        and w["claims"] == [k for k, v in cast.items() if v["claim"]],
        "Harus 12 klaim berbeda",
    )
    for k, v in cast.items():
        require(
            re.fullmatch("[a-z]", k)
            and v["style"] in ("rig", "bob", "cap", "visor", "bun", "chef", "curls")
            and len(v["colors"]) == 3
            and all(re.fullmatch("#[A-F0-9]{6}", x) for x in v["colors"]),
            "Desain tokoh tidak sah",
        )


def addr(s):
    return tuple(map(int, s.split(".")))


def validate_scene(s, n, w):
    require(
        set(s)
        == set(
            "n seconds location light cast prop reaction archive action sound vo plants pays block".split()
        ),
        "Kolom adegan salah. Tampilan terkunci.",
    )
    require(
        s["n"] == n
        and type(s["seconds"]) == int
        and 5 <= s["seconds"] <= 50
        and type(s["archive"]) == bool,
        "Nomor atau waktu adegan salah",
    )
    require(
        s["location"] in w["locations"]
        and s["light"] in ("day", "dusk", "dawn", "night")
        and s["prop"] in w["props"]
        and s["reaction"] in MODES,
        "Set atau gerak tak terdaftar",
    )
    require(s["block"] in ("regular", "lineup", "rhythm", "ensemble"), "Blocking tidak dikenal")
    c = s["cast"]
    require(
        isinstance(c, list) and 1 <= len(c) == len(set(c)) <= 4 and set(c) <= set(w["cast"]),
        "Tokoh ganda atau tak dikenal",
    )
    require(
        isinstance(s["action"], list)
        and len(s["action"]) == 3
        and all(words(t) for t in s["action"])
        and words(s["sound"]),
        "Tiga aksi dan catatan audio wajib",
    )
    bilingual(s["vo"])
    for v in s["vo"].values():
        require(
            max(map(len, v.split())) <= 24 and len(v.split()) * 60 <= 170 * (s["seconds"] - 1),
            "VO terlalu padat",
        )


def check_season(docs, w, plan):
    validate_world(w)
    require(plan["ordered"] == [d["id"] for d in docs] == IDS, "Urutan seri tidak cocok")
    state = plan["initial"]
    opened = set()
    paid = set()
    beats = plan["threads"]
    voices = set()
    for i, e in enumerate(docs, 1):
        key = e["id"]
        require(
            e["before"] == state and e["changes"] and set(e["changes"]) <= set(state),
            key + " • sambungan awal putus",
        )
        state = {**state, **e["changes"]}
        require(
            e["after"] == state and all(words(x) for x in state.values()),
            key + " • keadaan akhir tidak cocok",
        )
        require(
            len(e["scenes"]) == 12 and 360 <= sum(s["seconds"] for s in e["scenes"]) <= 720,
            key + " • durasi atau jumlah bab salah",
        )
        for t in ("turn", "question", "guard", "when"):
            require(words(e[t]), key + " • catatan kosong")
        bilingual(e["pin"])
        bilingual(e["tease"])
        bilingual(e["art"]["cover"])
        require(
            e["art"]["guest"] in w["cast"]
            and e["science"] in w["science"]
            and e["art"]["prop"] in w["props"],
            "Referensi sampul atau fakta salah",
        )
        for n, s in enumerate(e["scenes"], 1):
            pos = (i, n)
            try:
                validate_scene(s, n, w)
                for v in s["vo"].values():
                    require(v not in voices, "Narasi duplikat")
                    voices.add(v)
                for actor, gate in plan["visibility"].items():
                    if actor in s["cast"] or (
                        s["block"] in ("ensemble", "lineup") and actor in w["claims"]
                    ):
                        require(
                            pos >= addr(gate.get("first_cast", "1.1"))
                            and (s["archive"] or pos >= addr(gate.get("first_present", "1.1"))),
                            "Tokoh terlalu dini",
                        )
                        require(
                            not any(addr(a) <= pos <= addr(b) for a, b in gate.get("absent", [])),
                            "Tokoh seharusnya absen",
                        )
                    if gate.get("first_name") and pos < addr(gate["first_name"]):
                        require(
                            not re.search(
                                r"\b" + re.escape(gate["name"]) + r"\b",
                                " ".join(s["vo"].values()),
                                re.I,
                            ),
                            "Nama bocor di VO",
                        )
                for x in s["plants"]:
                    require(
                        x not in opened | paid and x in beats and addr(beats[x]["plant"]) == pos,
                        "Penanaman petunjuk tidak cocok",
                    )
                    opened.add(x)
                for x in s["pays"]:
                    require(
                        x in opened
                        and addr(beats[x]["pay"]) == pos
                        and addr(beats[x]["plant"]) < pos,
                        "Jawaban petunjuk tidak cocok",
                    )
                    opened.remove(x)
                    paid.add(x)
            except (ValueError, KeyError, TypeError) as ex:
                raise ValueError(f"{key} adegan {n} • {ex}") from ex
    require(not opened and paid == set(beats), "Petunjuk belum selesai")


def load(season):
    verify()
    pub = read(WORLD / "world.json")
    validate_world(pub)
    p = catalog()
    if not season:
        e = read(PUBLIC / "demo.json")
        for i, s in enumerate(e["scenes"], 1):
            validate_scene(s, i, pub)
        return pub, [e], p, {}
    require(
        (SOURCE / "season.json").is_file(),
        "Sumber S01 privat belum ada. Buka paket privat lengkap, atau salin private/one-cat/S01 ke akar checkout. Demo tetap bisa dijalankan.",
    )
    lock = read(SOURCE / "canon.lock.json")
    require(
        lock.get("engine") in (VER, "3.0.0")
        and lock == {
            "engine": lock["engine"],
            "world": hash_file(SOURCE / "world.json"),
            "plan": hash_file(SOURCE / "season.json"),
        },
        "Versi dunia privat berubah",
    )
    w = read(SOURCE / "world.json")
    plan = read(SOURCE / "season.json")
    docs = [read(SOURCE / (key + ".json")) for key in IDS]
    for k, a in pub["cast"].items():
        require(
            all(w["cast"][k][f] == a[f] for f in ("id", "name", "colors", "style", "claim")),
            "Perbedaan tokoh publik dan privat",
        )
    check_season(docs, w, plan)
    return w, docs, p, plan


def cards(line):
    # Avoid one-word orphans. Prefer punctuation at a break.
    from functools import lru_cache

    a = line.split()

    @lru_cache(None)
    def best(i):
        if i == len(a):
            return (0, [])
        candidates = []
        for j in range(i + 1, min(len(a), i + 4) + 1):
            text = " ".join(a[i:j])
            if len(text) > 26 and j > i + 1:
                break
            penalty = 10 if j - i == 1 else (4 - (j - i)) ** 2
            penalty += sum(7 for t in a[i : j - 1] if t.endswith((".", "!", "?")))
            score, tail = best(j)
            candidates.append(
                (score + penalty + (0 if text.endswith((".", ",", "!", "?")) else 2), [text] + tail)
            )
        return min(candidates)

    return best(0)[1]


def timeline(e, cut="wide"):
    demo = e["id"] == "demo"
    scenes = e["scenes"][:2] if cut == "short" else e["scenes"]
    pos = 0
    shots = []
    vo = {lang: [] for lang in LANGS}
    subs = {lang: [] for lang in LANGS}
    chapters = []
    for s in scenes:
        dur = FPS * s["seconds"]
        stop = pos + dur
        if s["n"] in (1, 4, 8, 11):
            chapters.append({"frame": pos, "scene": s["n"]})
        marks = [pos, pos + round(dur * 0.28), pos + round(dur * 0.67), stop]
        for j, name in enumerate(("establish", "detail", "reaction")):
            shots.append(
                dict(
                    id="%s-%02d%s" % (e["id"], s["n"], "ABC"[j]),
                    scene=s["n"],
                    start=marks[j],
                    end=marks[j + 1],
                    camera=name,
                    action=s["action"][j],
                    prop=s["prop"],
                    location=s["location"],
                    light=s["light"],
                    cast=s["cast"],
                    block=s["block"],
                    pose=s["reaction"],
                    rig=MODES[s["reaction"]],
                    archive=s["archive"],
                    sound=s["sound"] if j == 1 else "",
                )
            )
        for lang in LANGS:
            t = s["vo"][lang]
            chunks = cards(t)
            weights = [max(10, len(c)) for c in chunks]
            total = sum(weights)
            intro = 6 if s["n"] == 1 else min(27, dur // 10)
            target = min(
                dur - intro - 12,
                max(round(dur * 0.72), round(60 * FPS * len(t.split()) / 133), 24 * len(chunks)),
            )
            gap = min(max(0, dur - intro - target - 10), FPS * 2)
            pivot = (
                min(
                    range(1, len(chunks)),
                    key=lambda j: abs(j - len(chunks) * 0.5)
                    + (0 if chunks[j - 1][-1] in ".!?,’" else 4),
                )
                if len(chunks) > 1
                else 1
            )
            cum = 0
            segments = []
            for j, (c, k) in enumerate(zip(chunks, weights)):
                base = pos + intro + (gap if j >= pivot else 0)
                start = base + round(target * cum / total)
                cum += k
                end = base + round(target * cum / total)
                require(
                    pos <= start < end <= stop and (not subs[lang] or subs[lang][-1]["end"] <= start),
                    "Overlap subtitle",
                )
                subs[lang].append(dict(start=start, end=end, text=c))
                if j in (0, pivot):
                    segments.append(dict(start=start, end=end, text=c))
                else:
                    segments[-1].update(end=end, text=segments[-1]["text"] + " " + c)
            for v in segments:
                vo[lang].append(dict(scene=s["n"], **v))
        pos = stop
    if cut == "short" and not demo:
        for lang in LANGS:
            require(subs[lang][-1]["end"] <= pos - 75, "Butuh ruang untuk kartu akhir teaser")
            subs[lang].append(dict(start=pos - 75, end=pos, text=e["tease"][lang], kind="end_card"))
        require(45 <= pos / FPS <= 60, "Teaser wajib 45–60 detik")
    return dict(
        id=e["id"],
        fps=FPS,
        size=[1080, 1920] if cut == "short" else [1920, 1080],
        frames=pos,
        cut=cut,
        chapters=chapters,
        shots=shots,
        vo=vo,
        cues=subs,
    )


def srt(cues):
    return "\n".join(
        f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n"
        for i, c in enumerate(cues, 1)
    )


def chain(w, docs, plan):
    prev = fingerprint([verify(), w, plan])
    index = {}
    for e in docs:
        prev = fingerprint([prev, e])
        index[e["id"]] = prev
    return index

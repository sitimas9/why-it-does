"""Migrate dialogue-free pilot or blocking data, never execute scripts embedded in an archive."""

import zipfile
from story import BASE, CAT, FPS, J, O, compile_story, read, decode, require, sync

PILOT = "draft bumps follicle nerve pull wave cat air startle bigger sparse wiring loop".split()


def source(path, num):
    if path.is_dir():
        path = path / "story.json"
    if path.suffix.lower() == ".zip":
        with zipfile.ZipFile(path) as z:

            def meta(name):
                found = [
                    i for i in z.infolist() if i.filename.endswith("/" + name) or i.filename == name
                ]
                require(
                    len(found) == 1 and found[0].file_size <= 1500000,
                    "Metadata ZIP tidak cocok: " + name,
                )
                return decode(z.read(found[0]))

            if any(p.endswith("references/season-1.json") for p in z.namelist()):
                v = meta("references/season-1.json")[str(num)]
                if num == 29:
                    v.update(meta("assets/pilot/story.json"))
            else:
                v = meta("story.json")
    else:
        v = read(path)
    if v.get("episode") == "EP.29" and not v.get("ep"):
        v["ep"] = 29
    require(
        v["ep"] == num and v.get("canon", BASE["canon"]) == BASE["canon"], "Nomor atau tokoh berbeda."
    )
    return v


def actor(who, action, **kw):
    return dict(id=who, action=action, **kw)


def migrate(v):
    num = v["ep"]
    if num == 29:
        require([b["key"] for b in v["beats"]] == PILOT, "Periksa urutan 13 adegan pilot.")
    doc = {
        **BASE,
        "ep": num,
        "stage": "draft",
        "topic": v["topic"],
        "entry": v.get("from", "Cek pembuka proyek lama."),
        "exit": v.get("to", "Cek penutup proyek lama."),
        "initial": {},
        "sources": v.get("sources", []),
        "fact_check": v.get("fact_check", "Periksa sumber sebelum tayang."),
        "beats": [],
    }
    times = [round(b["at"] * FPS) for b in v["beats"]] + [round(v["seconds"] * FPS)]
    require(times[0] == 0, "Waktu pertama bukan nol.")
    for i, b in enumerate(v["beats"]):
        ident = b.get("focus", J)
        row = dict(
            key=b["key"],
            frames=times[i + 1] - times[i],
            scene="kitchen_morning",
            note=b["action"],
            en=b["en"],
            id=b["id"],
            camera="oren_close" if ident == O else "jules_close",
            characters=[actor(ident, b.get("pose", "idle"))],
        )
        if "still" in b:
            sample = round(b["still"] * FPS) - times[i]
            if 0 <= sample < row["frames"]:
                row["still"] = sample
        if num == 29:
            key = row["key"]
            diagram = {"bumps": "arm", "air": "warm_air", "sparse": "fine_hair"}.get(key, key)
            if diagram in CAT["diagrams"]:
                row["diagram"] = diagram
            row["camera"] = "oren_close" if 6 <= i <= 9 else ("arm" if 1 <= i <= 5 else "push_in")
            row["characters"] = [
                actor(J, "cold"),
                actor(O, "cold" if i < 8 else "startle" if i == 9 else "watch", hold=True),
            ]
            if i in (0, 6, 12):
                row["effects"] = ["wind"]
            if i == 8:
                # The pilot spoon drops by itself. Do not add a paw action to the story.
                row.update(
                    effects=["spoon_drop"], characters=[actor(O, "startle", delay=1.26)], still=42
                )
            if i == 9:
                row["props"] = {"spoon": "floor"}
        if num == 30:
            if i in (0, 2):
                row.update(
                    camera="follow_falling_object",
                    props={"pan": "counter"},
                    characters=[
                        actor(O, "push_object", target="pan"),
                        actor(J, "startle", after="impact", delay=0.08),
                    ],
                    effects=["sound"],
                    still=42 if not i else 20,
                )
            elif i == 3:
                row["diagram"] = "sound_path"
            elif i == 6:
                row.update(effects=["splash"], props={"glass": "counter"}, camera="two_shot")
        if num == 31:
            if i in (0, 2, 4):
                row["effects"] = ["splash"]
            if i == 3:
                row["diagram"] = "blink_guard"
            if i == 6:
                row.update(props={"towel": "counter", "flour": "counter"}, camera="counter")
        if num == 32:
            if i in (0, 1, 4, 5):
                row["effects"] = ["dust"]
            if i in (2, 3):
                row["diagram"] = "sneeze_path"
            if i == 6:
                row.update(props={"toast": "counter", "towel": "hidden"}, camera="counter")
        if num == 33:
            if i in (0, 1, 5):
                row["effects"] = ["hic"]
            if i in (3, 4):
                row["diagram"] = "diaphragm"
            if i == 6:
                row.update(camera="counter", props={"onion": "counter", "flour": "hidden"})
        if num == 34:
            if i in (0, 4, 5):
                row["effects"] = ["teardrop"]
            if i in (2, 3):
                row["diagram"] = "onion_cells"
            if i == 6:
                row.update(
                    characters=[actor(O, "tap_radio")], effects=["notes"], props={"toast": "hidden"}
                )
        if num == 35:
            if i in (0, 3):
                row.update(diagram="arm", camera="arm")
            if i == 4:
                row["diagram"] = "wiring"
            if i in (1, 2, 7):
                row.update(props={"radio": "counter"}, effects=["notes"])
            if i == 6:
                row.update(
                    camera="counter",
                    effects=["toast_pop"],
                    props={"toaster": "counter", "onion": "hidden"},
                )
        doc["beats"].append(row)
    sync(doc)
    compile_story(doc)
    return doc

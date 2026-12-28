"""Local production packets, review receipts and sequential handoff."""

import base64, csv, json, io, re
import MULAI
from pathlib import Path
from serial import (
    BASE,
    HERE,
    ROOT,
    IDS,
    VER,
    LANGS,
    KEYS,
    SOURCE,
    story,
    read,
    require,
    save_new,
    hash_file,
    fingerprint,
    timeline,
    chain,
    catalog,
    load,
    srt,
    stamp,
    verify,
)


def folder(name):
    root = BASE / "runs" / name
    root.mkdir(exist_ok=True, parents=True)
    for n in range(1, 10000):
        try:
            p = root / f"v{n:03d}"
            p.mkdir()
            return p
        except FileExistsError:
            pass
    raise ValueError("Folder revisi penuh")


def meta(ep, p):
    if ep == "demo":
        return dict(
            id="demo", title={"en": "Copy Cat", "id": "Kucing Fotokopi"}, hook=p["description"]
        )
    return p["items"][IDS.index(ep)]


def html(w, p, docs):
    def txt(n):
        return (HERE / n).read_text(encoding="utf-8")

    dataset = dict(
        world=w,
        episodes=[
            dict(meta=meta(e["id"], p), doc=e, wide=timeline(e), short=timeline(e, "short"))
            for e in docs
        ],
    )
    vals = dict(
        DATA=json.dumps(dataset, separators=(",", ":"), ensure_ascii=True).replace("<", r"\u003c"),
        FONT=base64.b64encode((story.ENGINE / "style/Montserrat.woff2").read_bytes()).decode(),
        CAST=(story.ENGINE / "characters/cast.js").read_text(encoding="utf-8"),
        DRAW=txt("stage.js"),
        PLAYER=txt("player.js"),
    )
    return re.sub("@@([A-Z]+)@@", lambda m: vals[m[1]], txt("studio.html"))


def table(file, rows):
    b = io.StringIO()
    writer = csv.DictWriter(b, fieldnames=list(rows[0]), lineterminator="\n")
    writer.writeheader()
    for row in rows:
        writer.writerow(
            {
                k: (
                    "'" + v
                    if isinstance(v, str) and v.lstrip().startswith(("=", "+", "-", "@"))
                    else v
                )
                for k, v in row.items()
            }
        )
    save_new(file, b.getvalue())


def listing(p, links=None):
    links = {} if links is None else links
    require(
        isinstance(links, dict)
        and set(links) <= set(IDS)
        and all(isinstance(v, str) and re.fullmatch("[A-Za-z0-9_-]{11}", v) for v in links.values())
        and len(set(links.values())) == len(links),
        "Gunakan ID video unik 11 karakter per episode",
    )

    def url(key):
        return "https://youtu.be/" + links[key] if key in links else ""

    result = []
    for i, x in enumerate(p["items"]):
        key = x["id"]
        prev = IDS[i - 1] if i else ""
        nxt = IDS[i + 1] if i < 9 else ""
        r = dict(
            order=i + 1,
            id=key,
            previous=prev,
            next=nxt,
            video=url(key),
            previous_url=url(prev),
            next_url=url(nxt),
        )
        for lang in LANGS:
            en = lang == "en"
            title = f"{x['title'][lang]} | {'One Cat, Twelve Owners' if en else 'Satu Kucing, Dua Belas Majikan'} • {key}"
            require(len(title) <= 100, "Judul terlalu panjang")
            text = x["hook"][lang]
            if url(prev):
                text += ("\nPrevious • " if en else "\nSebelumnya • ") + url(prev)
            if url(nxt):
                text += ("\nNext • " if en else "\nBerikutnya • ") + url(nxt)
            r["title_" + lang] = title
            r["description_" + lang] = text
        result.append(r)
    return result


def playlist(out, p, links=None):
    rows = listing(p, links)
    table(out / "playlist.csv", rows)
    save_new(
        out / "playlist.json",
        dict(title=p["title"], description=p["description"], items=rows, publish=False),
    )


def receipt(out, values):
    files = {
        p.relative_to(out).as_posix(): dict(bytes=p.stat().st_size, sha256=hash_file(p))
        for p in sorted(out.rglob("*"))
        if p.is_file()
    }
    save_new(
        out / "receipt.json", dict(**KEYS, release=verify(), published=False, files=files, **values)
    )
    return dict(output=out.relative_to(ROOT).as_posix(), files=len(files), **values)


def audit(out):
    out = Path(out).resolve()
    require(out.is_relative_to((BASE / "runs").resolve()), "Pilih direktori run")
    require(
        (out / "receipt.json").is_file()
        and not (out / "receipt.json").is_symlink()
        and not any(p.is_symlink() for p in out.rglob("*")),
        "Run tidak lengkap atau berisi tautan",
    )
    r = read(out / "receipt.json")
    require(
        r["version"] == VER and r["release"] == verify() and not r["published"],
        "Versi tanda terima salah",
    )
    files = {
        p.relative_to(out).as_posix(): p
        for p in out.rglob("*")
        if p.is_file() and p != out / "receipt.json"
    }
    require(files and files.keys() == r["files"].keys(), "Isi folder berubah")
    for key, p in files.items():
        require(
            not p.is_symlink()
            and p.stat().st_size == r["files"][key]["bytes"]
            and hash_file(p) == r["files"][key]["sha256"],
            "Hasil berubah • " + key,
        )
    return r


def instructions(w, e, t):
    """One portable JSON object per shot. Nothing in the brief is executable."""
    jobs = []
    for i, b in enumerate(t["shots"]):
        prev = t["shots"][i - 1]["action"] if i else None
        nxt = t["shots"][i + 1]["action"] if i + 1 < len(t["shots"]) else None
        ids = list(
            dict.fromkeys((w["claims"] if b["block"] in ("lineup", "ensemble") else []) + b["cast"])
        )
        chars = [w["cast"][k] for k in ids]
        place = w["locations"][b["location"]]
        group = " • ".join(a["name"] + " (" + a["id"] + ")" for a in chars)
        frames = b["end"] - b["start"]
        props = e["scenes"][b["scene"] - 1]
        cam = {
            "establish": "Tetapkan posisi dan arah pandang. Gerakkan pemicu dalam bidang sebelum kamera mengikuti.",
            "detail": "Penuhi bidang dengan benda atau titik kontak. Tahan dampak, lalu beri reaksi sekunder.",
            "reaction": "Kembali ke wajah atau siluet. Biarkan mata bereaksi sebelum tubuh. Akhiri gerak sekunder menjelang potongan.",
        }[b["camera"]]
        msg = f"{b['id']} • {t['size'][0]}×{t['size'][1]}, {frames} frame, 30 fps. Segment Zero 1.2.0 dengan set 3D dan rig vektor WID. Jalankan renderer yang tersedia. {group}. {place['title']['id']} • {b['light']}. {place['anchor']} {cam} {b['action']}. Properti fokus {b['prop']}. Sikap {b['pose']}. "
        if b["archive"]:
            msg += "Rekaman atau kilas balik berbingkai. "
        msg += (
            "Susun vertikal, sisakan area subtitle dan tombol sisi kanan. "
            if t["cut"] == "short"
            else "Susun horizontal, jaga garis pandang antar tokoh. "
        )
        msg += (
            "Pertahankan rig resmi. Hindari lip sync, aksesori baru, tulisan tertanam dan watermark."
        )
        jobs.append(
            dict(
                id=b["id"],
                output=b["id"] + ".mp4",
                size=t["size"],
                fps=30,
                frames=frames,
                cut=t["cut"],
                in_frame=b["start"],
                out_exclusive=b["end"],
                prompt=msg,
                renderer="segment-zero-1.2.0",
                command=f"python3 MULAI.py {e['id']} --mode clips --cut {t['cut']} --shots {b['id'].split('-')[-1]}",
                canon=KEYS["canon"],
                characters=[{k: a[k] for k in ("id", "style", "gesture", "colors")} for a in chars],
                previous_action=prev,
                next_action=nxt,
                source_pose=b["rig"],
                sound_intent=props["sound"],
                context_vo=props["vo"],
                review=[
                    "Kontak terbaca di kecepatan normal",
                    "Skala, saku, belang dan kostum konsisten",
                    "Orientasi, posisi properti dan cahaya tersambung",
                ],
            )
        )
    return jobs


def brief(ep, shot, cut):
    w, d, p, plan = load(ep != "demo")
    e = next(e for e in d if e["id"] == ep)
    jobs = instructions(w, e, timeline(e, cut))
    result = next((r for r in jobs if r["id"] == ep + "-" + shot), None)
    require(result is not None, "Shot tidak tersedia dalam cut ini")
    return result


def bundle(out, w, e, p, prior, rev, previous_note=None):
    key = e["id"]
    en = meta(key, p)["title"]["en"]
    listing_info = next((x for x in listing(p) if x["id"] == key), {})
    cast = w["cast"]
    save_new(out / "source.json", e)
    save_new(
        out / "handoff.json",
        dict(
            id=key,
            revision=rev,
            planned_entry=e["before"],
            planned_exit=e["after"],
            previous_episode=prior,
            actual_review=None,
            previous_editor_note=previous_note,
            published=False,
        ),
    )
    save_new(
        out / "publish-draft.json",
        dict(**listing_info, pinned=e["pin"], teaser=e["tease"], cover=e["art"], status="draft"),
    )
    lines = [
        f"# {key} · {en}",
        "",
        e["when"],
        "",
        f"**{e['question']}**",
        "",
        e["turn"],
        "",
        e["guard"],
        "",
        "## Sambungan",
        "",
        prior.get("turn", "Buka langsung dengan insiden."),
        "",
        "## Batas fakta",
        "",
        w["science"][e["science"]]["limit"],
        "",
        w["science"][e["science"]]["url"],
        "",
        "## Catatan sutradara",
        "",
        *w["rules"],
        "",
    ]
    for cut in ("wide", "short"):
        t = timeline(e, cut)
        dest = out / cut
        if cut == "short":
            t["last_card"] = e["tease"]
        save_new(dest / "timeline.json", t)
        save_new(
            dest / "jobs.jsonl",
            "".join(json.dumps(j, ensure_ascii=False) + "\n" for j in instructions(w, e, t)),
        )
        for lang in LANGS:
            save_new(dest / (lang + ".srt"), srt(t["cues"][lang]))
            save_new(
                dest / ("VO-" + lang + ".txt"),
                "\n\n".join(sc["vo"][lang] for sc in e["scenes"][: len(t["shots"]) // 3]) + "\n",
            )
            table(
                dest / ("cue-" + lang + ".csv"),
                [
                    dict(
                        scene=r["scene"],
                        time_in=stamp(r["start"]),
                        time_out=stamp(r["end"]),
                        text=r["text"],
                    )
                    for r in t["vo"][lang]
                ],
            )
        rows = []
        for b in t["shots"]:
            names = ", ".join(
                cast[k]["name"]
                for k in (
                    b["cast"]
                    if b["block"] not in ("lineup", "ensemble")
                    else list(dict.fromkeys(w["claims"] + b["cast"]))
                )
            )
            loc = w["locations"][b["location"]]
            rows.append(
                dict(
                    shot=b["id"],
                    start=b["start"],
                    stop=b["end"],
                    camera=b["camera"],
                    block=b["block"],
                    cast=names,
                    set=loc["title"]["id"],
                    light=b["light"],
                    prop=b["prop"],
                    action=b["action"],
                    reaction=b["pose"],
                    sound=b["sound"],
                    flashback=b["archive"],
                )
            )
            if cut == "wide" and b["camera"] == "establish":
                s = e["scenes"][b["scene"] - 1]
                lines += [
                    f"### {stamp(b['start'])[:-4]} · {loc['title']['id']} · {s['light']} · {names}"
                    + (" · ARSIP" if s["archive"] else ""),
                    "",
                    loc["anchor"],
                    "",
                    " → ".join(s["action"]),
                    "",
                    "**Audio** · " + s["sound"],
                    "",
                    "**EN** · " + s["vo"]["en"],
                    "",
                    "**ID** · " + s["vo"]["id"],
                    "",
                ]
        table(dest / "shots.csv", rows)
    save_new(out / "Director.md", "\n".join(lines))
    save_new(
        out / "MUSE.txt",
        f"""Kerjakan {key} · {en}. Baca Director.md dan handoff.json. Kunci versi {VER}, WID-DUO-1.0.0 dan daftar tokoh di world.json pada folder induk. Pakai rig dari engine/wid/characters/cast.js. Baca engine/series/SKILL.md. Jika ada penutup aktual dari kreator, cocokkan dulu dengan planned_entry.
Gunakan hanya peluncur resmi dari akar proyek. Input produksi berupa JSON yang tervalidasi. Pakai engine WID v3, Segment Zero 1.2.0 dan Three r170 yang sudah dipatok. Jangan tulis renderer, HTML atau rig pengganti. Jangan mengubah pin, kode, daftar hash atau receipt.
python3 MULAI.py {key} --check
python3 MULAI.py {key} --mode stills --shots 01A,01B,01C
python3 MULAI.py {key} --cut wide --lang en
Untuk klip per shot, gunakan command di jobs.jsonl. Untuk seluruh cut, gunakan --mode clips tanpa --shots. Perbaiki parameter gerak di salinan privat folder direction. Jika gerak belum didukung, laporkan shot yang perlu arahan tambahan. Jika dependensi tidak tersedia, berhenti dan laporkan kesalahan. Jangan mengganti renderer atau memalsukan tanda terima. Cocokkan kontak, tatapan dan transisi dengan Director.md. Takarir bersifat sementara hingga VO sinkron.
Sertakan MP4 atau PNG, receipt.json, SHA-256 dan hasil pemeriksaan peluncur. Studio.html hanya acuan. Jangan membelanjakan kredit atau mengunggah.
Serahkan preview, frame masalah dan catatan perubahan. Bila render diminta, periksa jumlah frame, bahasa, sinkron, ukuran dan SHA-256. Catat bagian yang belum ditinjau. Berhenti sebelum publikasi.
""",
    )


def build(target):
    w, docs, p, plan = load(target != "demo")
    revs = chain(w, docs, plan)
    picks = docs if target == "all" else [e for e in docs if e["id"] == target]
    require(picks, "Episode tidak terdaftar")
    out = folder("build-" + target)
    save_new(out / "Studio.html", html(w, p, picks))
    save_new(out / "world.json", w)
    if plan:
        playlist(out, p)
    summary = {}
    for e in picks:
        n = docs.index(e)
        key = e["id"]
        prev = {k: docs[n - 1][k] for k in ("id", "turn", "after")} if n else {}
        trail, stale = history(revs) if plan else ([], None)
        note = trail[n - 1]["editor_note"] if n and len(trail) >= n else None
        bundle(out / key, w, e, p, prev, revs[key], note)
        summary[key] = revs[key]
    return receipt(out, dict(op="build", revisions=summary))


def check(target):
    w, docs, p, plan = load(target != "demo")
    revs = chain(w, docs, plan)
    rows = []
    for d in docs:
        a = timeline(d)
        b = timeline(d, "short")
        rows.append(
            dict(
                id=d["id"],
                wide=a["frames"] / 30,
                short=b["frames"] / 30,
                shots=len(a["shots"]),
                revision=revs[d["id"]],
            )
        )
    return dict(
        **KEYS,
        episodes=rows,
        claims=len(w["claims"]),
        resolved=len(plan.get("threads", {})),
        publish=False,
    )


def history(revs):
    # Only contiguous, matching editorial handoffs advance the cursor.
    trail = []
    stale = None
    for key in IDS:
        path = BASE / "handoffs" / (key + ".json")
        if not path.exists():
            break
        rec = read(path)
        check = rec.get("media_check") or {}
        direction = SOURCE / "direction" / (key + ".json")
        if (
            not isinstance(check, dict)
            or check.get("verified") is not True
            or check.get("op") not in ("segment-render", "assemble")
            or check.get("episode") != key
            or check.get("cut") != "wide"
            or check.get("runtime") != MULAI.PIN
            or not re.fullmatch("[0-9a-f]{64}", str(check.get("receipt_sha256", "")))
            or not direction.is_file()
            or rec.get("direction") != fingerprint(read(direction))
            or rec["revision"] != revs[key]
            or rec["id"] != key
            or rec["parent"] != (fingerprint(trail[-1]) if trail else None)
        ):
            stale = key
            break
        trail.append(rec)
    return trail, stale


def status():
    private = (SOURCE / "season.json").is_file()
    if not private:
        return dict(
            **KEYS, season=False, public_demo=check("demo")["episodes"][0], next="demo", publish=False
        )
    w, d, p, plan = load(True)
    trail, stale = history(chain(w, d, plan))
    return dict(
        **KEYS,
        season=True,
        handed_off=len(trail),
        next=IDS[len(trail)] if len(trail) < 10 else None,
        previous=trail[-1] if trail else None,
        stale=stale,
        publish=False,
    )


def handoff(out, key, note, video=None, pack=None, three=None):
    w, d, p, plan = load(True)
    rev = chain(w, d, plan)
    trail, stale = history(rev)
    require(
        not stale and len(trail) < 10 and IDS[len(trail)] == key,
        "Urutan atau revisi serah terima tidak cocok. Periksa status.",
    )
    r = audit(out)
    require(
        r["op"] == "build"
        and r["revisions"].get(key) == rev[key]
        and read(Path(out) / key / "source.json") == d[len(trail)],
        "Paket tidak sesuai revisi",
    )
    require(note.strip() and len(note) <= 1500, "Isi catatan penutup aktual")
    require(video is not None, "Serah terima memerlukan folder video wide")
    from segment import evidence

    checked = evidence.verify(
        video, key=key, cut="wide", ops=("segment-render", "assemble"), pack=pack, three=three
    )
    record = dict(
        media_check=checked,
        direction=fingerprint(read(SOURCE / "direction" / (key + ".json"))),
        id=key,
        revision=rev[key],
        parent=fingerprint(trail[-1]) if trail else None,
        planned_exit=d[len(trail)]["after"],
        editor_note=note,
        receipt=hash_file(Path(out) / "receipt.json"),
        publish=False,
    )
    save_new(BASE / "handoffs" / (key + ".json"), record)
    return status()

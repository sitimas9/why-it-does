"""Use the exact offline board as the frame source. All outputs are private and revisioned."""

import base64, json, os, re, shutil, subprocess, sys
from pathlib import Path
from contextlib import contextmanager
from story import CAT, CAST, ENGINE, ROOT, FPS, LANG, PRIVATE, serialized, save_new, require, digest

MODULES = [
    "characters/cast.js",
    "studio/illustration.js",
    "studio/motion.js",
    "studio/stage.js",
    "studio/diagrams.js",
    "studio/compare.js",
]


def board(data):
    def text(name):
        return (ENGINE / name).read_text(encoding="utf-8")

    def inline(x):
        return json.dumps(x, ensure_ascii=True, sort_keys=True, allow_nan=False).replace(
            "<", "\\u003c"
        )

    # Replace only original tokens. Never process episode text as a template.
    values = {
        "FONT": base64.b64encode((ENGINE / "style/Montserrat.woff2").read_bytes()).decode(),
        "DATA": inline(data),
        "CATALOG": inline(CAT),
        "RUNTIME": "\n".join(text(k) for k in MODULES),
        "PLAYER": text("studio/player.js"),
    }
    return re.sub("@@([A-Z]+)@@", lambda m: values[m.group(1)], text("studio/player.html"))


def stamp(frame):
    ms = round(frame * 1000 / FPS)
    m, rest = divmod(ms, 60000)
    sec, ms = divmod(rest, 1000)
    return f"00:{m:02}:{sec:02},{ms:03}"


def new_folder(data, kind):
    name = "EP%02d" % data["doc"]["ep"]
    root = PRIVATE / "runs" / name
    root.mkdir(parents=True, exist_ok=True)
    for i in range(1, 10000):
        folder = root / f"{kind}-{i:03d}"
        try:
            folder.mkdir()
            return folder
        except FileExistsError:
            pass
    raise ValueError("Batas revisi folder terlampaui")


def write_plan(folder, data):
    path = folder / "Studio.html"
    save_new(path, board(data))
    save_new(folder / "episode.json", data["doc"])
    save_new(folder / "timeline.json", data)
    for lang in LANG:
        cards = data["cues"][lang]
        track = "\n".join(
            f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n"
            for i, c in enumerate(cards, 1)
        )
        save_new(folder / (lang + ".srt"), track)
        save_new(
            folder / (lang + ".txt"),
            "\n\n".join(b[lang].replace("|", " ") for b in data["beats"]) + "\n",
        )
    return path


def browser_path():
    if os.environ.get("WID_CHROME"):
        return os.environ["WID_CHROME"]
    for name in ("chromium", "chromium-browser", "google-chrome"):
        path = shutil.which(name)
        if path:
            try:
                if (
                    subprocess.run([path, "--version"], capture_output=True, timeout=6).returncode
                    == 0
                ):
                    return path
            except (OSError, subprocess.TimeoutExpired):
                pass
    return None


@contextmanager
def page(studio):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError as e:
        raise ValueError(
            "Pasang Playwright Python dan Chromium untuk mengambil frame. Studio.html tetap bisa dibuka."
        ) from e
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=browser_path(), headless=True)
        try:
            tab = browser.new_page(viewport=dict(width=1160, height=880))
            errors = []
            tab.on("pageerror", lambda err: errors.append(str(err)))
            tab.on("console", lambda x: errors.append(x.text) if x.type == "error" else None)
            tab.goto(studio.resolve().as_uri())
            require(
                tab.evaluate("window.WIDReady") and not errors, "Gagal memuat studio " + str(errors)
            )
            yield tab
            require(not errors, "Kesalahan runtime " + str(errors))
        finally:
            browser.close()


def frame(tab, f, lang, plain, jpeg=False):
    raw = tab.evaluate(
        "a=>window.WIDFrame(...a)", [f, lang, plain, "image/jpeg" if jpeg else "image/png"]
    )
    pic = base64.b64decode(raw, validate=True)
    require(
        pic.startswith(b"\xff\xd8" if jpeg else b"\x89PNG") and len(pic) > 5000,
        f"Gagal menangkap frame {f}.",
    )
    return pic


def export_refs(tab, folder):
    for person in CAST["characters"]:
        for pose in person["poses"]:
            result = tab.evaluate(
                "([id,p])=>WIDCast.plate(id,{pose:p,t:0.37}).toDataURL().split(',')[1]",
                [person["id"], pose],
            )
            name = person["ref"] if pose == "idle" else f"{person['id']}-{pose}.png"
            (folder / name).write_bytes(base64.b64decode(result, validate=True))
    save_new(folder / "identity.json", CAST)


def probe(p):
    return json.loads(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-of", "json", "-show_streams", "-show_format", str(p)]
        )
    )


def inspect(p, count, has_audio):
    out = probe(p)
    video = [x for x in out["streams"] if x["codec_type"] == "video"]
    audio = [x for x in out["streams"] if x["codec_type"] == "audio"]
    require(len(video) == 1 and len(audio) == int(has_audio), "Jumlah jalur audio/video salah.")
    v = video[0]
    require(
        [v[k] for k in ("codec_name", "width", "height", "pix_fmt", "avg_frame_rate")]
        == ["h264", 1080, 1920, "yuv420p", "30/1"],
        "Spesifikasi video salah.",
    )
    require(
        int(v["nb_frames"]) == count and abs(float(v["duration"]) - count / FPS) < 0.001,
        "Durasi atau frame meleset.",
    )
    if audio:
        require(
            audio[0]["codec_name"] == "aac" and abs(float(audio[0]["duration"]) - count / FPS) < 0.06,
            "Durasi audio meleset.",
        )
    subprocess.run(
        ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(p), "-f", "null", "-"], check=True
    )
    return dict(frames=count, seconds=count / FPS, codec="h264", audio=has_audio, decode=True)


def video(tab, folder, data, args):
    require(shutil.which("ffmpeg") and shutil.which("ffprobe"), "Butuh FFmpeg dan ffprobe.")
    n = data["total"]
    count = n if args.op == "render" else min(n, round(args.seconds * FPS))
    require(count > 0, "Lama preview tidak valid.")
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-v",
        "error",
        "-xerror",
        "-n",
        "-f",
        "image2pipe",
        "-framerate",
        "30",
        "-vcodec",
        "mjpeg",
        "-i",
        "pipe:0",
    ]
    if args.vo:
        info = probe(args.vo.resolve())
        audio = [s for s in info["streams"] if s["codec_type"] == "audio"]
        require(len(audio) == 1, "Sediakan satu jalur VO.")
        duration = float(audio[0].get("duration") or info["format"]["duration"])
        require(
            0 <= args.offset_ms / 1000 < count / FPS
            and duration + args.offset_ms / 1000 <= n / FPS + 0.005,
            "Durasi atau offset VO melewati akhir cerita.",
        )
        cmd += [
            "-i",
            str(args.vo.resolve()),
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-af",
            f"adelay={args.offset_ms}:all=1,apad,atrim=duration={count/FPS:.8f}",
            "-c:a",
            "aac",
            "-ar",
            "48000",
            "-b:a",
            "192k",
        ]
    else:
        require(not args.offset_ms, "Offset memerlukan VO.")
        cmd += ["-an"]
    name = f"EP{data['doc']['ep']:02}-{args.lang}-{args.op}" + ("-clean" if args.clean else "")
    tmp = folder / (name + ".part.mp4")
    cmd += [
        "-c:v",
        "libx264",
        "-threads",
        "4",
        "-preset",
        "veryfast" if args.op == "preview" else "medium",
        "-crf",
        "19" if args.op == "preview" else "16",
        "-vf",
        "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
        "-color_primaries",
        "bt709",
        "-color_trc",
        "bt709",
        "-colorspace",
        "bt709",
        "-movflags",
        "+faststart",
        str(tmp),
    ]
    try:
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        try:
            for f in range(count):
                proc.stdin.write(frame(tab, f, args.lang, args.clean, True))
                if f % 150 == 0:
                    print(f"{f+1}/{count}", file=sys.stderr)
            proc.stdin.close()
            require(proc.wait() == 0, "Enkode gagal.")
        finally:
            if proc.poll() is None:
                proc.terminate()
                proc.wait()
        receipt = inspect(tmp, count, args.vo is not None)
        tmp.rename(folder / (name + ".mp4"))
        return receipt
    finally:
        if tmp.exists():
            tmp.unlink()


def hash_file(path):
    import hashlib

    h = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1048576), b""):
            h.update(chunk)
    return h.hexdigest()


def export(data, args, release):
    if args.op == "render":
        require(
            data["doc"]["stage"] == "ready", "Final memerlukan episode siap produksi (stage ready)."
        )
    folder = new_folder(data, args.op)
    print("Output", folder.relative_to(ROOT), file=sys.stderr)
    studio = write_plan(folder, data)
    receipt = dict(
        engine=CAT["engine"],
        canon=CAT["canon"],
        visual=CAT["visual"]["id"],
        release=release,
        op=args.op,
        story=data["sha256"],
        estimated_subtitles=True,
        lang=args.lang,
        clean=args.clean,
    )
    if args.op != "board":
        with page(studio) as tab:
            receipt["chromium"] = tab.context.browser.version
            if args.op == "refs":
                export_refs(tab, folder)
            elif args.op == "stills":
                shots = (
                    [int(x) for x in args.shots.split(",")]
                    if args.shots
                    else list(range(1, len(data["beats"]) + 1))
                )
                require(
                    shots
                    and len(set(shots)) == len(shots)
                    and all(1 <= i <= len(data["beats"]) for i in shots),
                    "Nomor adegan tidak valid.",
                )
                for i in shots:
                    b = data["beats"][i - 1]
                    (folder / f"{i:02}-{b['key']}.png").write_bytes(
                        frame(tab, b["sample"], args.lang, args.clean)
                    )
            else:
                receipt["media"] = video(tab, folder, data, args)
                if args.vo:
                    receipt.update(audio_sha256=hash_file(args.vo), offset_ms=args.offset_ms)
    receipt["files"] = {
        p.name: dict(bytes=p.stat().st_size, sha256=hash_file(p)) for p in sorted(folder.iterdir())
    }
    save_new(folder / "receipt.json", receipt)
    return {
        "output": folder.relative_to(ROOT).as_posix(),
        "files": list(receipt["files"]),
        "media": receipt.get("media"),
    }

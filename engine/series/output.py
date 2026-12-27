"""Local exports. Render = timed animatic. Assemble = conform real shots."""

import shutil, subprocess
from fractions import Fraction
from pathlib import Path
from serial import load, timeline, require, save_new, hash_file, chain
from package import html, folder, receipt, bundle
import media


def validate_video(path, size, n, audio=None):
    streams = media.probe(path)["streams"]
    videos = [s for s in streams if s["codec_type"] == "video"]
    sound = [s for s in streams if s["codec_type"] == "audio"]
    require(len(videos) == 1, f"{path.name} • butuh satu trek video")
    v = videos[0]
    require(
        [v["width"], v["height"]] == size
        and Fraction(v["avg_frame_rate"]) == 30
        and Fraction(v["r_frame_rate"]) == 30
        and int(v.get("nb_frames", -1)) == n
        and abs(float(v["duration"]) - n / 30) < 0.001,
        f"{path.name} • periksa ukuran, 30 fps dan {n} frame",
    )
    if audio is not None:
        require(
            v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p" and len(sound) == int(audio),
            "Spesifikasi ekspor salah",
        )
        if audio:
            require(
                sound[0]["codec_name"] == "aac" and abs(float(sound[0]["duration"]) - n / 30) < 0.06,
                "Durasi audio salah",
            )
        subprocess.run(
            [
                "ffmpeg",
                "-nostdin",
                "-loglevel",
                "error",
                "-xerror",
                "-i",
                str(path),
                "-f",
                "null",
                "-",
            ],
            check=True,
        )


def encode(dest, tl, count, stream, mix=None):
    width, height = tl["size"]
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-n"]
    if stream:
        cmd += ["-f", "image2pipe", "-framerate", "30", "-vcodec", "mjpeg", "-i", "pipe:0"]
    else:
        cmd += [
            "-f",
            "rawvideo",
            "-pix_fmt",
            "yuv420p",
            "-s",
            f"{width}x{height}",
            "-r",
            "30",
            "-i",
            "pipe:0",
        ]
    if mix:
        aud = [a for a in media.probe(mix)["streams"] if a["codec_type"] == "audio"]
        require(
            len(aud) == 1 and abs(float(aud[0]["duration"]) - count / 30) < 0.04,
            "Mix harus satu trek sepanjang cut, termasuk jeda.",
        )
        cmd += [
            "-i",
            str(mix.resolve()),
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-c:a",
            "aac",
            "-ar",
            "48000",
            "-b:a",
            "192k",
        ]
    else:
        cmd += ["-an"]
    if stream:
        cmd += ["-vf", "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p"]
    cmd += [
        "-c:v",
        "libx264",
        "-threads",
        "4",
        "-preset",
        "veryfast",
        "-crf",
        "17",
        "-movflags",
        "+faststart",
        str(dest),
    ]
    return subprocess.Popen(cmd, stdin=subprocess.PIPE)


def export(args):
    season = args.episode != "demo"
    w, docs, p, plan = load(season)
    doc = next(e for e in docs if e["id"] == args.episode)
    key = doc["id"]
    tl = timeline(doc, args.cut)
    mode = args.command
    count = tl["frames"]
    first = 0
    lang = args.lang
    mix = getattr(args, "mix", None)
    if mode == "preview":
        first = args.start * 30
        require(0 <= first < count and args.seconds > 0, "Rentang preview tidak valid")
        count = min(count - first, args.seconds * 30)
    out = folder(key + "-" + mode)
    rev = chain(w, docs, plan)[key]
    info = dict(
        op=mode,
        id=key,
        cut=args.cut,
        revision=rev,
        lang=lang,
        frames=count,
        dimensions=tl["size"],
        first_frame=first,
        classification="animatic",
    )
    if mode == "stills":
        save_new(out / "Studio.html", html(w, p, [doc]))
        with media.page(out / "Studio.html") as tab:
            tab.evaluate("([id,cut])=>seriesSelect(id,cut)", [key, args.cut])
            for s in tl["shots"]:
                (out / (s["id"] + ".png")).write_bytes(
                    media.frame(tab, (s["start"] + s["end"]) // 2, lang, True)
                )
            if args.cut == "wide":
                for l in ("en", "id"):
                    result = tab.evaluate(
                        """l=>{let c=document.createElement('canvas');paintFrame(c,project(),timeline(),72,l,true,true);return c.toDataURL().split(',')[1]}""",
                        l,
                    )
                    import base64

                    (out / f"cover-{l}.png").write_bytes(base64.b64decode(result, validate=True))
        return receipt(out, info)
    require(shutil.which("ffprobe") and shutil.which("ffmpeg"), "Butuh FFmpeg dan FFprobe")
    if mode == "assemble":
        require(season, "Pilih episode produksi")
        info["classification"] = "conformed-review"
        info["sources"] = {}
        for b in tl["shots"]:
            path = args.shots / (b["id"] + ".mp4")
            require(path.is_file(), f"Klip belum tersedia • {path.name}")
            validate_video(path, tl["size"], b["end"] - b["start"])
            info["sources"][b["id"]] = hash_file(path)
        info["burned_captions"] = False
    else:
        save_new(out / "Studio.html", html(w, p, [doc]))
        info["burned_captions"] = not args.clean
    if mix:
        info["mix_sha256"] = hash_file(mix)
    tmp = out / "partial.mp4"
    proc = encode(tmp, tl, count, mode != "assemble", mix)
    try:
        if mode == "assemble":
            for b in tl["shots"]:
                path = args.shots / (b["id"] + ".mp4")
                subprocess.run(
                    [
                        "ffmpeg",
                        "-nostdin",
                        "-v",
                        "error",
                        "-xerror",
                        "-noautorotate",
                        "-i",
                        str(path.resolve()),
                        "-map",
                        "0:v:0",
                        "-an",
                        "-pix_fmt",
                        "yuv420p",
                        "-fps_mode",
                        "passthrough",
                        "-f",
                        "rawvideo",
                        "pipe:1",
                    ],
                    stdout=proc.stdin,
                    check=True,
                )
        else:
            with media.page(out / "Studio.html") as tab:
                tab.evaluate("([id,cut])=>seriesSelect(id,cut)", [key, args.cut])
                for frame in range(first, first + count):
                    proc.stdin.write(media.frame(tab, frame, lang, args.clean, True))
                    if (frame - first) % 300 == 0:
                        import sys

                        print(f"{frame-first+1}/{count}", file=sys.stderr)
        proc.stdin.close()
        require(proc.wait() == 0, "Enkode gagal")
        validate_video(tmp, tl["size"], count, mix is not None)
        video = out / f"{key}-{args.cut}-{lang}-{mode}.mp4"
        tmp.rename(video)
        info.update(
            video=video.name, bytes=video.stat().st_size, sha256=hash_file(video), decode=True
        )
        return receipt(out, info)
    finally:
        if proc.poll() is None:
            proc.terminate()
            proc.wait()
        if tmp.exists():
            tmp.unlink()

"""Run WID from a typed request and return a machine-readable report."""

from pathlib import Path
import argparse, json, re, subprocess, sys
import MULAI
import serial as c
import media
from segment import evidence


def cli(tool, *args):
    p = subprocess.run(
        [sys.executable, "-I", "-B", str(c.ROOT / "tools" / (tool + ".py")), *map(str, args)],
        cwd=c.ROOT,
        stdout=subprocess.PIPE,
        text=True,
    )
    if p.returncode:
        raise SystemExit(p.returncode)
    return json.loads(p.stdout)


def opts(argv=None):
    p = argparse.ArgumentParser(description="Why It Does • JSON → renderer WID → verifikasi")
    p.add_argument(
        "episode", nargs="?", help="S01E01–S01E10, demo, atau EP30 untuk proyek WID v2 terpisah"
    )
    p.add_argument("--mode", choices=["preview", "stills", "clips", "render", "assemble"])
    p.add_argument("--cut", choices=["wide", "short"])
    p.add_argument("--lang", choices=c.LANGS)
    p.add_argument("--quality", choices=["proof", "draft", "master", "fine"])
    p.add_argument("--seconds", type=float, default=3)
    p.add_argument("--start", type=int, default=0, help="Frame awal")
    p.add_argument("--shots", help="Daftar ID pada stills atau clips")
    p.add_argument("--from-clips", type=Path, help="Folder run lengkap dari --mode clips")
    p.add_argument("--mix", type=Path)
    p.add_argument("--reuse", type=Path)
    p.add_argument("--pack", type=Path)
    p.add_argument("--three", type=Path)
    p.add_argument("--clean", action="store_true", help="Tanpa takarir pada pratinjau dan render")
    p.add_argument("--gpu", action="store_true", help="Biarkan Chromium memilih GPU")
    p.add_argument("--integrity", action="store_true", help="Periksa kode dan aset terkunci saja")
    g = p.add_mutually_exclusive_group()
    g.add_argument("--check", action="store_true")
    g.add_argument("--verify", type=Path, help="Verifikasi folder run atau MP4 pada folder run asli")
    a = p.parse_args(argv)
    if not a.verify and not a.mode:
        a.mode = "preview"
    if a.integrity:
        p.error("Untuk memeriksa rilis, jalankan MULAI.py --integrity")
    if (
        a.episode
        and a.episode not in ["demo", *c.IDS]
        and not re.fullmatch(r"EP[0-9]{2,4}", a.episode)
    ):
        p.error("Kode episode tidak dikenali")
    if a.shots is not None and a.mode not in ("stills", "clips"):
        p.error("--shots untuk stills/ clips")
    if a.mix and a.mode not in ("render", "assemble"):
        p.error("--mix untuk render/assemble")
    if a.reuse and a.mode != "clips":
        p.error("--reuse hanya untuk clips")
    if bool(a.from_clips) != (a.mode == "assemble" and not a.verify):
        p.error("--mode assemble memerlukan --from-clips RUN")
    for name in ("pack", "three", "reuse", "mix", "verify", "from_clips"):
        path = getattr(a, name)
        if path is not None:
            setattr(a, name, path.expanduser().absolute())
    return a


def summary(out, check):
    r = c.read(out / "receipt.json")
    selected = {k: info for k, info in r["files"].items() if k.endswith((".png", ".mp4"))}
    c.require(bool(selected), "Tidak ada gambar atau video")
    folder = out.relative_to(c.ROOT)
    result = {
        **check,
        "output": folder.as_posix(),
        "receipt": (folder / "receipt.json").as_posix(),
        "status": "REVIEW",
        "published": False,
        "files": selected,
    }
    if len(selected) == 1 and next(iter(selected)).endswith(".mp4"):
        name = next(iter(selected))
        result.update(
            video=(folder / name).as_posix(),
            fps=30,
            size=r.get("size", [1080, 1920]),
            frames=r.get("frames", r.get("media", {}).get("frames")),
            audio=bool(r.get("mix") or r.get("media", {}).get("audio")),
            **selected[name],
        )
    return result


def classic_verify(out, a):
    c.require(
        out.is_relative_to(c.story.PRIVATE / "runs") and out.resolve() == out, "Pilih run WID v2"
    )
    checked = cli("wid", "audit", out)
    code = f"EP{checked['episode']:02d}"
    r = c.read(out / "receipt.json")
    c.require(
        (not a.episode or code == a.episode)
        and r["op"] in ("preview", "render", "stills")
        and (not a.lang or a.lang == r["lang"])
        and a.cut in (None, "short"),
        "Episode, tahap atau bahasa WID v2 berbeda",
    )
    current = cli("wid", "check", str(checked["episode"]))
    c.require(current["sha256"] == checked["sha256"], "Sumber WID v2 berubah")
    c.require(
        set(r["files"]) == {p.name for p in out.iterdir() if p.name != "receipt.json"},
        "Isi run v2 berubah",
    )
    errors = []
    with media.page(out / "Studio.html") as tab:
        if r["op"] == "stills":
            data = c.story.compile_story(c.read(out / "episode.json"))
            for picture in out.glob("*.png"):
                beat = data["beats"][int(picture.name[:2]) - 1]
                expected = media.frame(tab, beat["sample"], r["lang"], r["clean"])
                size = [1080, 1920]
                errors.append(
                    evidence.compare(
                        evidence.pixels(expected, size),
                        evidence.pixels(picture.read_bytes(), size),
                        size,
                    )
                )
        else:
            video = next(out.glob("*.mp4"))
            n = r["media"]["frames"]
            c.require(
                0 < n <= current["frames"] and (r["op"] != "render" or n == current["frames"]),
                "Rentang v2 salah",
            )
            for index in sorted({0, n // 2, n - 1}):
                jpeg = media.frame(tab, index, r["lang"], r["clean"], True)
                errors.append(evidence.check_frame(video, [1080, 1920], index, jpeg))
    c.require(bool(errors), "Tidak ada frame WID v2")
    return dict(
        episode=code,
        op=r["op"],
        cut="short",
        lang=r["lang"],
        verified=True,
        visual=r["visual"],
        runtime=MULAI.PIN,
        receipt_sha256=c.hash_file(out / "receipt.json"),
        samples=len(errors),
        max_mean_error=max(errors),
    )


def review(path, a):
    path = path.absolute()
    out = path.parent if path.is_file() else path
    c.require(
        out.is_relative_to(c.ROOT / "private") and out.resolve() == out and not path.is_symlink(),
        "Pilih folder run asli atau MP4 di dalamnya",
    )
    if path != out:
        c.require(
            path.suffix == ".mp4" and path.name in c.read(out / "receipt.json")["files"],
            "Video tidak terdaftar",
        )
    if out.is_relative_to(c.story.PRIVATE / "runs"):
        checked = classic_verify(out, a)
    else:
        checked = evidence.verify(
            out, key=a.episode, cut=a.cut, lang=a.lang, pack=a.pack, three=a.three
        )
    if a.mode:
        c.require(checked["op"].removeprefix("segment-") == a.mode, "Tahap tidak sesuai permintaan")
    MULAI.verify_engine()
    return summary(out, checked)


def classic(a):
    c.require(
        a.cut in (None, "short")
        and a.mode in ("preview", "render", "stills")
        and not a.quality
        and not a.start,
        "EP memakai WID v2 vertikal. Pilih S01E untuk Segment Zero.",
    )
    num = str(int(a.episode[2:]))
    source = c.story.PRIVATE / "episodes" / f"EP{int(num):02d}.json"
    c.require(
        source.is_file(),
        f"Sumber WID v2 tidak ditemukan • {source.relative_to(c.ROOT)}. HTML bukan masukan produksi.",
    )
    report = cli("wid", "check", num)
    c.require(report["episode"] == int(num), "Nomor episode dan data tidak cocok")
    if a.check:
        return {**report, "runtime": MULAI.PIN, "route": "wid-v2"}
    cmd = [a.mode, num, "--lang", a.lang or "en"]
    if a.shots:
        cmd += ["--shots", a.shots]
    if a.mode == "preview":
        cmd += ["--seconds", str(a.seconds)]
    if a.clean:
        cmd.append("--clean")
    if a.mix:
        cmd += ["--vo", a.mix]
    return review(c.ROOT / cli("wid", *cmd)["output"], a)


def run(a):
    if a.verify:
        return review(a.verify, a)
    if not a.episode:
        a.episode = "S01E01"
    if a.episode.startswith("EP"):
        return classic(a)
    mode = a.mode
    shared = [a.episode, "--cut", a.cut or "wide", "--lang", a.lang or "en"]
    paths = []
    if a.pack:
        paths += ["--pack", a.pack]
    if a.three:
        paths += ["--three", a.three]
    if a.check:
        return cli("segment", "check", *shared, *paths)
    if mode == "assemble":
        cmd = [mode, *shared, *paths, "--shots", a.from_clips / "clips"]
        if a.mix:
            cmd += ["--mix", a.mix]
        result = cli("series", *cmd)
    else:
        cmd = [mode, *shared, *paths]
        if not a.gpu:
            cmd.append("--software")
        if a.quality:
            cmd += ["--quality", a.quality]
        if mode == "preview":
            cmd += ["--seconds", str(a.seconds), "--start", str(a.start)]
        if mode != "clips" and not a.clean:
            cmd.append("--captions")
        if a.reuse:
            cmd += ["--reuse", a.reuse]
        if a.shots:
            cmd += ["--shots", a.shots]
        if a.mix:
            cmd += ["--mix", a.mix]
        result = cli("segment", *cmd)
    print("Periksa ulang frame dari engine • " + result["output"], file=sys.stderr, flush=True)
    return review(c.ROOT / result["output"], a)


def main():
    print(json.dumps(run(opts()), indent=2, ensure_ascii=False))

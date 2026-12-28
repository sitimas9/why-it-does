"""Public checks use synthetic modules. A local opt-in smoke test exercises the real pack."""

import hashlib, os, sys, tempfile, unittest, zipfile
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import serial as c
import package as pack
from segment import render, source


class Stage(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.world, docs, _, _ = c.load(False)
        cls.demo = docs[0]
        cls.tl = c.timeline(cls.demo)

    def test_stage_dimensions_before_boot(self):
        sample = b"const W=1080, H=1920, x=1"
        self.assertIn(b"W = 1920, H = 1080", source.stage(sample, [1920, 1080]))
        self.assertIn(b"W = 1080, H = 1920", source.stage(sample, [1080, 1920]))
        self.assertEqual(render.dimensions("wide", "master"), [1920, 1080])
        self.assertEqual(render.dimensions("short", "fine"), [1080, 1920])
        for data, size in [(sample * 2, [640, 360]), (sample, [640, 480]), (b"", [960, 540])]:
            with self.assertRaises(ValueError):
                source.stage(data, size)

    def test_jobs_route_through_renderer(self):
        for cut in ("wide", "short"):
            timeline = c.timeline(self.demo, cut)
            tasks = pack.instructions(self.world, self.demo, timeline)
            for s, job in zip(timeline["shots"], tasks, strict=True):
                self.assertEqual(
                    job["command"],
                    f"python3 tools/segment.py clips demo --cut {cut} --shots {s['id'][-3:]}",
                )
                self.assertEqual(job["renderer"], "segment-zero-1.2.0")
                self.assertEqual(job["frames"], s["end"] - s["start"])
                self.assertEqual(job["source_pose"], s["rig"])

    def test_locked_visual_modules(self):
        files = source.LOCK["bridge"]
        self.assertEqual(set(files), {p.name for p in source.HERE.glob("*.mjs")})
        for k, v in files.items():
            source.verified(k, (source.HERE / k).read_bytes(), v)
        self.assertIn(b"function guest(", source.guest())

    def test_clock(self):
        for lang in c.LANGS:
            tl = source.clock(self.tl, lang)
            self.assertEqual(tl["film_dur"], 15)
            self.assertEqual(round(tl["words"][0]["t0"] * 30), self.tl["cues"][lang][0]["start"])
            self.assertEqual(round(tl["words"][-1]["t1"] * 30), self.tl["cues"][lang][-1]["end"])
            self.assertTrue(all(w["t0"] < w["t1"] <= tl["film_dur"] for w in tl["words"]))

    def test_shot_selector(self):
        self.assertEqual(render.selection(self.tl, "demo-01A,01B"), self.tl["shots"][:2])
        for bad in ("", "01A,01A", "13A", "other-01B"):
            with self.assertRaises(ValueError):
                render.selection(self.tl, bad)

    def test_read_only_zip(self):
        data = {"VERSION": b"test", "core/example.js": b"42"}
        lock = {k: hashlib.sha256(v).hexdigest() for k, v in data.items()}
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "segment-zero-style-v1.2.0(1).zip"
            with zipfile.ZipFile(path, "w") as z:
                for k, v in data.items():
                    z.writestr("offline\\engine\\" + k.replace("/", "\\"), v + b"\r\n")
                z.writestr("../unrelated", "must stay in the archive")
            self.assertEqual(set(source.modules(path, lock)), set(data))
            self.assertEqual(list(Path(tmp).iterdir()), [path])
            with self.assertRaises(ValueError):
                source.modules(path, dict(lock, VERSION="0" * 64))
            with zipfile.ZipFile(path, "a") as z:
                z.writestr("offline/engine/core/example.js", b"42")
            with self.assertRaises(ValueError):
                source.modules(path, lock)

    def test_no_network(self):
        self.assertEqual(source.request_path(source.ORIGIN + "/plan.json?a"), "plan.json")
        self.assertIsNone(source.request_path("https://example.org/plan.json"))
        self.assertIsNone(source.request_path("file:///plan.json"))

    def test_private_direction_contract(self):
        shot = self.tl["shots"][0]

        def use(opts):
            source.validate_notes({shot["id"]: opts}, [shot])

        use(dict(focus="j", beats=[0, 0.34, 0.58, 1]))
        for close in [
            dict(beats=[0.9, 0.2]),
            dict(beats=[False]),
            dict(focus="other"),
            dict(motion="new"),
            dict(tint="pink"),
            dict(enter="o"),
        ]:
            with self.assertRaises(ValueError):
                use(close)
        with self.assertRaises(ValueError):
            source.validate_notes({}, [shot])

    def test_resume_revalidates_matching_source(self):
        s = self.tl["shots"][0]
        name = s["id"]
        with tempfile.TemporaryDirectory() as tmp, patch.object(c, "BASE", Path(tmp)):
            old = Path(tmp) / "runs/v01"
            (old / "clips").mkdir(parents=True)
            (old / "progress").mkdir()
            src = old / "clips" / (name + ".mp4")
            src.write_bytes(b"fake")
            dest = Path(tmp) / src.name
            c.save_new(
                old / "progress" / (name + ".json"), dict(match="same", sha256=c.hash_file(src))
            )
            args = [dest, [1920, 1080]]
            self.assertFalse(render.reuse_clip(old, s, "new", *args))
            with patch.object(render.output, "validate_video") as check:
                self.assertTrue(render.reuse_clip(old, s, "same", *args))
                check.assert_called_once_with(src, [1920, 1080], s["end"] - s["start"], False)
            self.assertEqual(dest.read_bytes(), src.read_bytes())
            src.write_bytes(b"modified")
            with self.assertRaises(ValueError):
                render.reuse_clip(old, s, "same", *args)

    @unittest.skipUnless(os.environ.get("WID_SZ_SMOKE") == "1", "Local Segment Zero smoke test")
    def test_render_real_stage(self):
        files = source.resources()
        for cut in ("wide", "short"):
            tl = c.timeline(self.demo, cut)
            job = render.packet(tl, self.world, "en", True, "proof", {})
            with render.browser(files, job, True) as (frame, info):
                self.assertEqual(info["size"], render.dimensions(cut, "proof"))
                first = frame(16, True)
                self.assertTrue(first.startswith(b"\x89PNG") and len(first) > 3000)
                self.assertNotEqual(first, frame(tl["frames"] - 1, True))
                self.assertEqual(first, frame(16, True))

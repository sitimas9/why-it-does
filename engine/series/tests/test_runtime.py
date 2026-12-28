"""Checks against copies. The test fixtures contain no private stories or proprietary runtime."""

from pathlib import Path
from unittest.mock import patch
import json, shutil, tempfile, unittest
import MULAI
import agent_entry as agent
import serial as core
from segment import evidence, source


class Runtime(unittest.TestCase):
    def test_pin_covers_both_routes(self):
        info = MULAI.verify_engine()
        frozen = core.read(core.ROOT / MULAI.LOCK)["files"]
        self.assertEqual(info["locked_files"], len(frozen))
        self.assertTrue(
            {
                "MULAI.py",
                "tools/segment.py",
                "tools/series.py",
                "tools/wid.py",
                "engine/series/segment/lock.json",
                "engine/series/segment/look.mjs",
                "engine/wid/catalog.json",
                "engine/wid/studio/compare.js",
                "engine/wid/characters/cast.js",
                "engine/series/segment/evidence.py",
            }
            <= set(frozen)
        )
        self.assertFalse(any(p.startswith("private/") for p in frozen))

    def test_visual_contract(self):
        self.assertEqual(MULAI.verify_engine()["visual"], "WID-3.1.0")
        doc = core.story.read(core.story.DEMO / "demo.json")
        shot = doc["beats"][-1]
        shot["diagram"] = "compare"
        with self.assertRaises(ValueError):
            core.story.compile_story(doc)
        trial = shot["experiment"] = dict(a=1, b=9, kind="wheel", phase="trace")
        core.story.compile_story(doc)
        for patch in (dict(a=0), dict(b=10), dict(kind="anything"), dict(phase="paint"),
                      dict(tint="#ff00ff"), dict(a=True)):
            shot["experiment"] = {**trial, **patch}
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                core.story.compile_story(doc)
        del shot["experiment"]
        del shot["diagram"]
        shot["visual"] = {"sat": 1.2}
        with self.assertRaises(ValueError):
            core.story.compile_story(doc)
        with self.assertRaises(ValueError):
            source.tone(b"")

    def test_rewrites_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            entries = core.read(core.ROOT / MULAI.LOCK)["files"]
            for name in [*entries, MULAI.LOCK]:
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(core.ROOT / name, root / name)
            MULAI.verify_engine(root)
            for name in (
                "MULAI.py",
                "engine/series/segment/lock.json",
                "engine/series/segment/look.mjs",
                "engine/wid/catalog.json",
                "engine/wid/studio/compare.js",
                "engine/wid/characters/cast.js",
                "engine/series/segment/render.py",
                "tools/segment.py",
                MULAI.LOCK,
            ):
                path = root / name
                original = path.read_bytes()
                path.write_bytes(original + b"\n")
                with self.subTest(name=name), self.assertRaises(ValueError):
                    MULAI.verify_engine(root)
                path.write_bytes(original)
            for name in (
                "engine/series/replace.js",
                "private/one-cat/S01/direction/extra.py",
                "private/wid/episodes/Storyboard.html",
            ):
                path = root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text("unregistered")
                with self.subTest(name=name), self.assertRaises(ValueError):
                    MULAI.verify_engine(root)
                path.unlink()
            d = root / "private/one-cat/S01/direction/S01E01.json"
            d.write_text("{}")
            MULAI.verify_engine(root)
            with self.assertRaises(ValueError):
                source.validate_notes({"demo-01A": {"script": "custom"}}, [{"id": "demo-01A"}])

    def test_preview_does_not_count_as_production(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            out = root / "runs" / "preview"
            out.mkdir(parents=True)
            for op in ("build", "render", "segment-preview", "segment-stills"):
                r = {"op": op, "runtime": MULAI.PIN, "canon": core.KEYS["canon"]}
                with patch.object(core, "BASE", root), patch.object(
                    evidence.packets, "audit", return_value=r
                ), self.assertRaisesRegex(ValueError, "Jenis hasil"):
                    evidence.manifest(out, ops=("segment-render", "assemble"))

    def test_missing_receipt_and_html_blocked(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            out = root / "runs" / "foreign"
            out.mkdir(parents=True)
            file = out / "Storyboard.html"
            file.write_text("not a video")
            with patch.object(core, "BASE", root), patch.object(
                evidence.packets, "BASE", root
            ), self.assertRaisesRegex(ValueError, "Run tidak lengkap"):
                evidence.verify(out)

    def test_frames_span_all_shots(self):
        _, docs, _, _ = core.load(False)
        tl = core.timeline(docs[0])
        indices = evidence.times(tl, 0, tl["frames"])
        for shot in tl["shots"]:
            self.assertTrue(any(shot["start"] <= n < shot["end"] for n in indices))
        self.assertEqual(evidence.times(tl, 8, 1), [8])
        for interval in [(0, 0), (-1, 10), (0, tl["frames"] + 1)]:
            with self.assertRaises(ValueError):
                evidence.times(tl, *interval)

    def test_decoded_pixel_gate(self):
        size = [1920, 1080]
        ref = bytes([77]) * (128 * 72 * 3)
        self.assertEqual(evidence.compare(ref, ref, size), 0)
        self.assertTrue(evidence.compare(ref, bytes([79]) * len(ref), size) < 3)
        with self.assertRaises(ValueError):
            evidence.compare(ref, bytes(len(ref)), size)
        altered = bytearray(ref)
        for y in range(8):
            altered[y * 384 : y * 384 + 24] = bytes(24)
        with self.assertRaises(ValueError):
            evidence.compare(ref, altered, size)

    def test_clip_set_and_bindings(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "progress").mkdir()
            tl = {
                "shots": [
                    {"id": "demo-01A", "start": 0, "end": 45},
                    {"id": "demo-01B", "start": 45, "end": 90},
                ]
            }
            r = {
                "shots": ["demo-01A"],
                "mix": None,
                "captions": False,
                "files": {"clips/demo-01A.mp4": {"sha256": "a"}, "progress/demo-01A.json": {}},
            }
            with self.assertRaises(ValueError):
                evidence.sources(root, r, tl, True)
            f = root / "progress/demo-01A.json"
            f.write_text(json.dumps(dict(runtime=MULAI.PIN, sha256="b")))
            with self.assertRaises(ValueError):
                evidence.sources(root, r, tl, False)
            f.write_text(json.dumps(dict(runtime=MULAI.PIN, sha256="a")))
            self.assertEqual(len(evidence.sources(root, r, tl, False)), 1)

    def test_no_silent_demo_fallback(self):
        with patch.object(agent, "cli", side_effect=ValueError("private input required")) as call:
            with self.assertRaisesRegex(ValueError, "private input required"):
                agent.run(agent.opts([]))
            self.assertEqual(call.call_args.args[:3], ("segment", "preview", "S01E01"))

    def test_reject_foreign_cut(self):
        with self.assertRaisesRegex(ValueError, "vertikal"):
            agent.run(agent.opts(["EP30", "--cut", "wide"]))

    def test_explicit_review_requires_requested_stage(self):
        opts = agent.opts(["S01E01", "--mode", "render", "--verify", "input"])
        run = core.BASE / "runs" / "sample"
        with patch.object(evidence, "verify", return_value={"op": "segment-preview"}):
            with self.assertRaisesRegex(ValueError, "Tahap"):
                agent.run(agent.opts(["S01E01", "--mode", "render", "--verify", str(run)]))
        self.assertEqual(opts.mode, "render")
        self.assertIsNone(agent.opts(["--verify", "run"]).mode)

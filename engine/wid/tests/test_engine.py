"""Offline acceptance tests for the public demo, the CLI and data-only episode files."""

from pathlib import Path
from copy import deepcopy
import os, sys, tempfile, unittest, subprocess, json, zipfile, shutil
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
import story as st
import media
from import_v1 import migrate, source, PILOT


def sample(name="demo"):
    return st.read(st.DEMO / (name + ".json"))


class Contract(unittest.TestCase):
    def test_release_and_legacy_identity(self):
        self.assertEqual(len(st.verify()), 64)
        self.assertEqual(st.read(st.ENGINE / "episode.schema.json"), st.schema())
        self.assertEqual(
            st.digest((st.ENGINE / "characters/cast.js").read_bytes()),
            "7922950282262aa174420cdf5463e01a28fcf130bd9626d1b230db252084a42e",
        )
        self.assertEqual(sum(map(len, st.POSES.values())), 17)

    def test_agent_snippet(self):
        b = st.compile_story(sample("contact"))
        hit = b["beats"][0]["drop"]["impact"]
        self.assertGreater(hit, 1)
        self.assertAlmostEqual(b["beats"][0]["actors"][st.J]["offset"], hit + 0.20)
        self.assertEqual(b["final_props"], dict(pan="floor"))

    def test_combo_timeline(self):
        d = st.compile_story(sample())
        self.assertEqual(d["total"], 330)
        self.assertEqual(d["beats"][-1]["items"]["pan"], "floor")
        for lang, cards in d["cues"].items():
            self.assertEqual(cards[0]["start"], 0)
            self.assertTrue(all(c["end"] - c["start"] >= 11 for c in cards))
            self.assertTrue(all(a["end"] <= b["start"] for a, b in zip(cards, cards[1:])))
        self.assertEqual(media.stamp(1800), "00:01:00,000")

    def test_invalid_appearance_and_contact(self):
        for a in [
            dict(color="red"),
            dict(id="GINGER_02"),
            dict(action="cold", target="pan"),
            dict(target="knives"),
            dict(amount=0.9),
            dict(delay=3.1),
            dict(hold=True),
            dict(gaze=3),
            dict(after="impact"),
            dict(delay=True),
            dict(blink=float("nan")),
        ]:
            x = sample()
            x["beats"][0]["characters"][0].update(a)
            with self.subTest(a=a), self.assertRaises(ValueError):
                st.compile_story(x)

    def test_duplicate_and_timing(self):
        for change in [
            dict(scene="roof"),
            dict(frames=15),
            dict(still=120),
            dict(key="reaction"),
            dict(note=""),
            dict(en="must fit within five words or fail"),
            dict(id="a||b"),
            dict(props={"pan": "floor"}),
            dict(effects=["splash", "splash"]),
            dict(characters=[{"id": st.J, "action": "idle"}] * 2),
        ]:
            x = sample()
            x["beats"][0].update(change)
            with self.subTest(change=change), self.assertRaises(ValueError):
                st.compile_story(x)
        with self.assertRaises(ValueError):
            st.decode(b'{"id":"j","id":"c"}')
        for change in [
            dict(stage="ready", ep=21),
            dict(canon="bad"),
            dict(world="after-iv"),
            dict(fps=4),
        ]:
            with self.assertRaises(ValueError):
                st.compile_story({**sample(), **change})

    def test_all_registered_inputs(self):
        for name in st.CAT["scene"]:
            for cam in st.CAT["camera"]:
                for prop in st.CAT["push"]:
                    doc = sample("contact")
                    doc.update(scene=name, camera=cam)
                    doc["characters"][0]["target"] = prop
                    self.assertEqual(st.compile_story(doc)["final_props"][prop], "floor")

    def test_carry(self):
        with tempfile.TemporaryDirectory() as t, patch.object(st, "PRIVATE", Path(t)):
            prev = dict(**st.BASE, ep=14, actual_exit="Sendok di lantai.", props={"spoon": "floor"})
            st.save_new(st.prior_path(14), prev)
            d = {**sample(), "ep": 15, "stage": "draft"}
            with self.assertRaises(ValueError):
                st.check_carry(st.compile_story(d))
            st.sync(d)
            st.check_carry(st.compile_story(d))
            self.assertEqual(d["entry"], prev["actual_exit"])
            self.assertEqual(st.compile_story(d)["final_props"]["spoon"], "floor")
            d["initial"] = {}
            with self.assertRaises(ValueError):
                st.check_carry(st.compile_story(d))

    def test_import_only_data(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "pilot.zip"
            old = {
                "ep": 29,
                "topic": {"id": "Uji", "en": "Test"},
                "seconds": 52,
                "beats": [dict(key=k, at=i * 4, action=k, en=k, id=k) for i, k in enumerate(PILOT)],
            }
            with zipfile.ZipFile(p, "w") as z:
                z.writestr("demo/story.json", json.dumps(old))
                z.writestr("../ignored.txt", "ignore me")
            d = migrate(source(p, 29))
            self.assertEqual(st.compile_story(d)["total"], 1560)
            self.assertEqual(d["stage"], "draft")
            self.assertEqual(d["beats"][4]["diagram"], "pull")
            with self.assertRaises(ValueError):
                source(p, 30)

    def test_escaping_and_reproducibility(self):
        doc = sample()
        doc["beats"][0]["note"] = "</script><script>throw Error(1)</script> @@FONT@@"
        x = media.board(st.compile_story(doc))
        self.assertNotIn("</script><script>throw", x)
        self.assertEqual(x, media.board(st.compile_story(st.decode(st.normalized(doc)))))
        self.assertNotIn('src="https:', x)
        self.assertIn("@@FONT@@", x)

    def test_new_job_and_drift_in_clean_checkout(self):
        with tempfile.TemporaryDirectory() as t:
            tmp = Path(t)
            for key in st.assets() + ["engine/wid/release.json"]:
                (tmp / key).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(st.ROOT / key, tmp / key)

            def run(*args, ok=True):
                r = subprocess.run(
                    [sys.executable, "-B", str(tmp / "tools/wid.py"), *args],
                    capture_output=True,
                    text=True,
                    cwd=tmp,
                )
                self.assertEqual(r.returncode == 0, ok, r.stderr)
                return json.loads(r.stdout) if ok else r.stderr

            run("new", "29")
            run("new", "29", ok=False)
            run("render", "29", ok=False)
            run("handoff", "29", "--actual", "Jules melirik bangku.", "--props", '{"pan":"counter"}')
            run("new", "30")
            run("check", "30")
            self.assertEqual(
                st.read(tmp / "private/wid/episodes/EP30.json")["entry"], "Jules melirik bangku."
            )
            folder = tmp / run("board", "30")["output"]
            run("audit", str(folder))
            (folder / "en.srt").write_text("changed")
            run("audit", str(folder), ok=False)
            cast = tmp / "engine/wid/characters/cast.js"
            cast.write_bytes(cast.read_bytes().replace(b"#087780", b"#ff22aa"))
            self.assertIn("cast.js", run("check", "30", ok=False))


@unittest.skipUnless(os.environ.get("WID_BROWSER_TEST") == "1", "Gunakan test --browser")
class Studio(unittest.TestCase):
    def test_playback_and_poses(self):
        with tempfile.TemporaryDirectory() as t:
            path = media.write_plan(Path(t), st.compile_story(sample()))
            with media.page(path) as tab:
                before = media.frame(tab, 20, "en", False)
                self.assertNotEqual(before, media.frame(tab, 20, "id", False))
                self.assertEqual(media.frame(tab, 63, "id", True), media.frame(tab, 63, "en", True))
                self.assertEqual(before, media.frame(tab, 20, "en", False))
                self.assertEqual(
                    tab.evaluate(
                        """()=>{let hashes=new Set();for(const [id,poses] of Object.entries(WIDCast.POSES))for(const pose of poses)hashes.add(WIDCast.plate(id,{pose,t:.37},128).toDataURL());return hashes.size}"""
                    ),
                    17,
                )
                tab.set_viewport_size(dict(width=375, height=810))
                self.assertLessEqual(tab.evaluate("document.documentElement.scrollWidth"), 375)
                for item in ["id", "clean", "en", "prev", "next", "play", "play"]:
                    tab.locator("#" + item).click()
                self.assertEqual(tab.locator("#play").text_content(), "Putar")
                self.assertEqual(
                    tab.evaluate(
                        """()=>{for(let i=0;i<PROJECT.total;i++){let s=WIDMotion.sample(PROJECT,CATALOG,i);if(!s.camera.every(Number.isFinite))throw Error('camera');}return PROJECT.total}"""
                    ),
                    330,
                )

    def test_experiments(self):
        cases = []
        for i, kind in enumerate(("swing", "pulse", "drop", "wheel", "lever", "shadow", "echo", "fill")):
            shot = dict(sample()["beats"][-1])
            shot.update(key="proof" + str(i), frames=105, diagram="compare",
                        experiment=dict(kind=kind, a=1, b=9, phase="trace"))
            cases.append(shot)
        data = st.compile_story({**sample(), "beats": cases})
        with tempfile.TemporaryDirectory() as tmp:
            with media.page(media.write_plan(Path(tmp), data)) as tab:
                for beat in data["beats"]:
                    a = media.frame(tab, beat["sample"], "en", False)
                    b = media.frame(tab, beat["sample"] + 21, "en", False)
                    self.assertNotEqual(a, b)
                    self.assertEqual(a, media.frame(tab, beat["sample"], "en", False))

    def test_gallery(self):
        cases = []

        def clip(**values):
            return dict(
                scene="kitchen_morning",
                characters=[dict(id=st.J, action="idle")],
                camera="two_shot",
                **values
            )

        for i, diagram in enumerate(st.CAT["diagrams"]):
            shot = clip(diagram=diagram)
            if diagram == "compare":
                shot.update(experiment=dict(kind="drop", a=2, b=4, phase="run"))
            shot.update(
                scene=st.CAT["scene"][i % 3],
                frames=60,
                key="d" + str(i),
                note="Diagram",
                en="",
                id="",
            )
            cases.append(shot)
        for i, effect in enumerate(st.CAT["effects"]):
            shot = clip(effects=[effect])
            shot.update(
                props={p: ("counter" if j == i else "hidden") for j, p in enumerate(st.PROPS)},
                frames=54,
                key="v" + str(i),
                note="VFX",
                en="",
                id="",
            )
            cases.append(shot)
        data = st.compile_story({**sample(), "beats": cases, "initial": {}})
        with tempfile.TemporaryDirectory() as t:
            with media.page(media.write_plan(Path(t), data)) as tab:
                result = tab.evaluate(
                    """()=>{let thumbs=new Set();let c=document.createElement('canvas');c.width=70;c.height=124;for(let b of PROJECT.beats){let a=document.getElementById('screen');WIDRender.draw(a.getContext('2d'),PROJECT,CATALOG,b.sample,'id',false);c.getContext('2d').drawImage(a,0,0,70,124);thumbs.add(c.toDataURL())}return thumbs.size}"""
                )
                self.assertEqual(result, len(cases))


if __name__ == "__main__":
    unittest.main()

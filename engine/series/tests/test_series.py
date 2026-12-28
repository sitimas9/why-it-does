"""Works in a public checkout with no production material."""

from copy import deepcopy
from pathlib import Path
import sys, unittest, tempfile
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import MULAI
import serial as c
import package as p


def dummy():
    w, base, _, _ = c.load(False)
    state = {"stage": "entry"}
    plan = {
        "initial": state,
        "ordered": c.IDS,
        "visibility": {"o": {"absent": [["2.1", "2.2"]]}},
        "threads": {"a": {"plant": "1.1", "pay": "2.3"}},
    }
    docs = []
    for index, key in enumerate(c.IDS, 1):
        e = deepcopy(base[0])
        e.update(id=key, before=state)
        state = {"stage": key}
        e.update(after=state, changes=state, scenes=[])
        for n in range(1, 13):
            s = deepcopy(base[0]["scenes"][0])
            s.update(
                n=n,
                seconds=25 if n <= 2 else 32,
                cast=["j"],
                vo={l: f"Test {index} {n} {l}." for l in c.LANGS},
            )
            e["scenes"].append(s)
        docs.append(e)
    docs[0]["scenes"][0]["plants"] = ["a"]
    docs[1]["scenes"][2]["pays"] = ["a"]
    return w, docs, plan


class Series(unittest.TestCase):
    def test_rig(self):
        self.assertEqual(c.story.verify(), c.read(c.HERE / "release.json")["v2"])
        self.assertEqual(c.verify(), c.verify())
        w, docs, plan = dummy()
        self.assertEqual(len(w["claims"]), 12)
        w["cast"]["o"]["id"] = "OTHER"
        with self.assertRaises(ValueError):
            c.validate_world(w)

    def test_demo(self):
        w, d, pub, _ = c.load(False)
        self.assertEqual(c.timeline(d[0])["frames"], 450)
        self.assertEqual(len(c.timeline(d[0])["shots"]), 6)
        self.assertNotIn("@@DATA@@", p.html(w, pub, d))

    def test_html_text(self):
        w, d, pl, _ = c.load(False)
        d[0]["guard"] = "</script><bogus>@@FONT@@"
        self.assertNotIn("</script><bogus>", p.html(w, pl, d))

    def test_playlist(self):
        pl = c.catalog()
        rows = p.listing(pl, {"S01E02": "x" * 11})
        self.assertEqual(rows[0]["next_url"], rows[2]["previous_url"])
        self.assertEqual(rows[0]["previous"], "")
        self.assertEqual(rows[-1]["next"], "")
        self.assertEqual([e["id"] for e in rows], c.IDS)
        self.assertNotIn("https://", rows[5]["description_en"])
        for bad in [{"bad": "x" * 11}, {"S01E01": "!"}, dict.fromkeys(c.IDS, "a" * 11)]:
            with self.assertRaises(ValueError):
                p.listing(pl, bad)

    def test_scene_rejects_drift(self):
        w, docs, plan = dummy()
        s = docs[0]["scenes"][0]
        for bad in [
            dict(cast=["j", "j"]),
            dict(cast=["z"]),
            dict(color="red"),
            dict(vo={"id": "teks"}),
            dict(seconds=0),
            dict(reaction="morph"),
            dict(location="nowhere"),
            dict(block="unknown"),
        ]:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                c.validate_scene(dict(s, **bad), 1, w)

    def test_season(self):
        w, docs, plan = dummy()
        c.check_season(docs, w, plan)
        r = c.chain(w, docs, plan)
        docs[1]["guard"] = "Revised"
        b = c.chain(w, docs, plan)
        self.assertEqual(r[c.IDS[0]], b[c.IDS[0]])
        self.assertNotEqual(r[c.IDS[-1]], b[c.IDS[-1]])

    def test_bad_entry(self):
        w, d, pl = dummy()
        d[3]["before"] = {"stage": "no"}
        with self.assertRaises(ValueError):
            c.check_season(d, w, pl)

    def test_bad_exit(self):
        w, d, pl = dummy()
        d[1]["after"] = {"stage": "error"}
        with self.assertRaises(ValueError):
            c.check_season(d, w, pl)

    def test_visibility(self):
        w, d, pl = dummy()
        d[1]["scenes"][0]["cast"] = ["o"]
        with self.assertRaises(ValueError):
            c.check_season(d, w, pl)

    def test_missing_payoff(self):
        w, d, pl = dummy()
        d[1]["scenes"][2]["pays"] = []
        with self.assertRaises(ValueError):
            c.check_season(d, w, pl)

    def test_late_setup(self):
        w, d, pl = dummy()
        pl["threads"]["a"]["plant"] = "3.2"
        with self.assertRaises(ValueError):
            c.check_season(d, w, pl)

    def test_cuts(self):
        w, docs, plan = dummy()
        for cut, count, size in [("short", 6, [1080, 1920]), ("wide", 36, [1920, 1080])]:
            t = c.timeline(docs[0], cut)
            self.assertEqual(t["size"], size)
            self.assertEqual(len(t["shots"]), count)
            self.assertEqual(t["shots"][0]["start"], 0)
            self.assertEqual(t["shots"][-1]["end"], t["frames"])
            for a, b in zip(t["shots"], t["shots"][1:]):
                self.assertEqual(a["end"], b["start"])
            for l, cues in t["cues"].items():
                self.assertTrue(all(a["end"] <= b["start"] for a, b in zip(cues, cues[1:])))
                self.assertTrue(cues[-1]["end"] <= t["frames"])
                self.assertEqual(
                    " ".join(q["text"] for q in cues if not q.get("kind")),
                    " ".join(s["vo"][l] for s in docs[0]["scenes"][: count // 3]),
                )

    def test_audit(self):
        with tempfile.TemporaryDirectory() as root, patch.object(p, "BASE", Path(root)), patch.object(
            p, "ROOT", Path(root)
        ):
            result = p.build("demo")
            out = Path(root) / result["output"]
            p.audit(out)
            (out / "Studio.html").write_text("modified", encoding="utf-8")
            with self.assertRaises(ValueError):
                p.audit(out)

    def test_handoff(self):
        w, d, plan = dummy()
        with tempfile.TemporaryDirectory() as root, patch.object(p, "BASE", Path(root)), patch.object(
            p, "ROOT", Path(root)
        ), patch.object(p, "SOURCE", Path(root)), patch.object(
            p, "load", return_value=(w, d, c.catalog(), plan)
        ):
            c.save_new(Path(root) / "season.json", plan)
            r = p.build("S01E01")
            path = Path(root) / r["output"]
            with self.assertRaises(ValueError):
                p.handoff(path, "S01E02", "out of order")
            with self.assertRaisesRegex(ValueError, "video wide"):
                p.handoff(path, "S01E01", "editor note")
            direction = Path(root) / "direction" / "S01E01.json"
            direction.parent.mkdir(exist_ok=True)
            c.save_new(direction, {})
            valid = dict(
                verified=True,
                op="assemble",
                episode="S01E01",
                cut="wide",
                runtime=MULAI.PIN,
                receipt_sha256="1" * 64,
            )
            with patch("segment.evidence.verify", return_value=valid) as verify:
                self.assertEqual(p.handoff(path, "S01E01", "editor note", "video")["next"], "S01E02")
                verify.assert_called_once_with(
                    "video",
                    key="S01E01",
                    cut="wide",
                    ops=("segment-render", "assemble"),
                    pack=None,
                    three=None,
                )
            with self.assertRaises(ValueError):
                p.handoff(path, "S01E01", "duplicate")
            saved = Path(root) / "handoffs" / "S01E01.json"
            record = c.read(saved)
            saved.write_text("{}", encoding="utf-8")
            self.assertEqual(p.status()["stale"], "S01E01")
            saved.unlink()
            c.save_new(saved, record)
            direction.write_text('{"S01E01-01A": {"reverse": true}}')
            self.assertEqual(p.status()["stale"], "S01E01")
            direction.write_text("{}")
            self.assertIsNone(p.status()["stale"])
            d[0]["guard"] = "changed"
            self.assertEqual(p.status()["stale"], "S01E01")

    def test_no_placeholder_season(self):
        with tempfile.TemporaryDirectory() as r, patch.object(c, "SOURCE", Path(r)):
            with self.assertRaisesRegex(ValueError, "privat"):
                c.load(True)


if __name__ == "__main__":
    unittest.main()

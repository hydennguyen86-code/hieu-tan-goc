"""Family mode: PIN file, sign-in, sessions, progress scope and the server-held Claude key."""
import http.client
import importlib.util
import io
import json
import tempfile
import threading
import unittest
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("serve_learning", ROOT / "serve-learning.py")
origin = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(origin)
family = origin.family
ORIGIN = "https://learn.example.com"
PINS = "# comment\nKali | 7 | 1111\nSoda | lớp 3 | 2222\nBố mẹ | bố mẹ | 9999\n"


class Clock:
    def __init__(self):
        self.now = 1_000_000.0

    def __call__(self):
        return self.now


class FakeOpener:
    def __init__(self, reply=None, error=None):
        self.reply, self.error, self.requests = reply, error, []

    def open(self, request, timeout):
        self.requests.append(request)
        if self.error:
            raise self.error
        body = io.BytesIO(json.dumps(self.reply).encode())
        body.__enter__ = lambda: body
        body.__exit__ = lambda *a: False
        return body


class FamilyMode(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.dir.cleanup)
        base = Path(self.dir.name)
        self.pin_file, self.key_file, self.state = base / "MA-PIN.txt", base / "API-KEY.txt", base / "state"
        self.pin_file.write_text(PINS, encoding="utf-8")
        self.key_file.write_text(family.KEY_TEMPLATE, encoding="utf-8")
        self.clock = Clock()
        self.fam = family.Family(self.pin_file, self.key_file, self.state, clock=self.clock)
        self.server = SimpleNamespace(relay=None, family=self.fam, public_origin=ORIGIN, app_root=ROOT,
                                      analysis_lock=threading.Lock(), model=None, providers={})

    def request(self, method, path, headers=None, body=None):
        headers = dict(headers or {})
        raw = (body if isinstance(body, str) else json.dumps(body) if body is not None else "").encode()
        headers.setdefault("Host", "learn.example.com")
        if method in ("POST", "PUT"):
            headers.setdefault("Origin", ORIGIN)
        if raw:
            headers.setdefault("Content-Length", str(len(raw)))
            headers.setdefault("Content-Type", "application/json")
        lines = "".join(f"{k}: {v}\r\n" for k, v in headers.items())
        stream = io.BytesIO(f"{method} {path} HTTP/1.1\r\n{lines}\r\n".encode() + raw)
        out = io.BytesIO()
        origin.LearningHandler(SimpleNamespace(makefile=lambda *_: stream, settimeout=lambda *_: None, sendall=out.write),
                               ("127.0.0.1", 1), self.server)
        out.seek(0)
        response = http.client.HTTPResponse(SimpleNamespace(makefile=lambda *_: out), method=method)
        response.begin()
        data = response.read()
        return response.status, (json.loads(data) if data and data[:1] in b"{[" else data)

    def login(self, who, pin):
        status, body = self.request("POST", "/api/login", body={"who": who, "pin": pin})
        self.assertEqual(status, 200, body)
        return {"Authorization": "Bearer " + body["token"]}

    def empty_progress(self, pid, revision=0):
        profile = {field: cls() for field, cls in origin.PROFILE_FIELDS.items()}
        return {"revision": revision, "profile": profile, "summary": {"id": pid, "target": 3, "days": {}}}

    def test_pin_file_parsing_and_stable_ids(self):
        people, problems = family.parse_pins(PINS + "Bad line\nAn | 10 | 1234\nBé | 3 | 12\nCi | 0 | 1234\n")
        self.assertEqual(len(problems), 4, "grades outside 1-9 are refused")
        self.assertEqual({p["name"]: p["grade"] for p in people.values()}, {"Kali": 7, "Soda": 3, "Bố mẹ": None})
        people, problems = family.parse_pins(PINS + "Tư | lớp 4 | 4444\nNăm | 5 | 5555\nChín | 9 | 6666\n")
        self.assertEqual((problems, {p["name"]: p["grade"] for p in people.values() if p["grade"] not in (3, 7, None)}),
                         ([], {"Tư": 4, "Năm": 5, "Chín": 9}))
        self.assertEqual(family.GRADE_PREFIXES[4], ("m1-", "s1-", "m2-", "s2-", "m3-", "s3-", "m4-", "s4-", "p4-", "c4-", "b4-"), "grade 4 keeps grade 1-3 medals")
        self.assertEqual(family.GRADE_PREFIXES[3], ("m1-", "s1-", "m2-", "s2-", "m3-", "s3-"), "grade 3 keeps its exact lesson prefixes and grades 1-2")
        self.assertEqual(family.GRADE_PREFIXES[1], ("m1-", "s1-"), "grade 1 accepts only grade-1 lessons")
        people, problems = family.parse_pins(PINS + "Bin | 1 | 1212\nNa | lớp 2 | 2121\n")
        self.assertEqual((problems, {p["name"]: p["grade"] for p in people.values() if p["grade"] in (1, 2)}), ([], {"Bin": 1, "Na": 2}))
        self.assertTrue({"p7-", "c7-", "m7-", "m3-", "m4-"} <= set(family.GRADE_PREFIXES[8]), "grade 8 keeps every lower grade")
        self.assertIn("b7-", family.GRADE_PREFIXES[7], "grade 7 Sinh medals (b7-) are accepted")
        self.assertTrue({"b7-", "b8-"} <= set(family.GRADE_PREFIXES[8]), "grade 8 accepts Sinh 7 and Sinh 8 medals")
        import os, pathlib
        ids = {d.name.split("-")[0] for d in pathlib.Path(__file__).resolve().parent.parent.joinpath("lessons").iterdir() if d.is_dir()}
        for lesson_prefix in ids:
            grade = int(lesson_prefix[-1])
            self.assertIn(lesson_prefix + "-", family.GRADE_PREFIXES[grade], f"every lesson folder prefix is accepted for its grade: {lesson_prefix}")
        self.assertEqual(self.fam.learners(), [{"id": "p7", "name": "Kali", "grade": 7}, {"id": "p3", "name": "Soda", "grade": 3}])
        self.pin_file.write_text(PINS + "Minh Anh | 7 | 3333\n", encoding="utf-8")
        self.fam._mtime = None
        self.assertEqual(self.fam.learners()[-1], {"id": "u1", "name": "Minh Anh", "grade": 7})
        again = family.Family(self.pin_file, self.key_file, self.state)
        self.assertEqual(again.learners()[-1]["id"], "u1", "a new friend keeps the same id after restart")

    def test_create_files_never_overwrites(self):
        base = Path(self.dir.name) / "new"
        created = family.create_files(base / "MA-PIN.txt", base / "API-KEY.txt")
        self.assertEqual(len(created), 2)
        people, problems = family.parse_pins((base / "MA-PIN.txt").read_text(encoding="utf-8"))
        self.assertEqual((problems, len({p["pin"] for p in people.values()})), ([], 3))
        self.assertEqual((base / "MA-PIN.txt").stat().st_mode & 0o777, 0o600)
        self.assertEqual(family.create_files(base / "MA-PIN.txt", base / "API-KEY.txt"), [])

    def test_public_roster_has_no_pins(self):
        status, body = self.request("GET", "/api/family")
        self.assertEqual(status, 200)
        self.assertEqual(body, {"learners": self.fam.learners(), "ai": False, "aiLocal": False})
        self.assertNotIn("1111", json.dumps(body))

    def test_login_wrong_pin_lockout_and_origin(self):
        self.assertEqual(self.request("POST", "/api/login", body={"who": "p7", "pin": "1111"},
                                      headers={"Origin": "https://evil.example"})[0], 403)
        self.assertEqual(self.request("POST", "/api/login", body={"who": "zz", "pin": "1111"})[0], 404)
        for _ in range(family.MAX_FAILS):
            self.assertEqual(self.request("POST", "/api/login", body={"who": "p7", "pin": "0000"})[0], 401)
        status, body = self.request("POST", "/api/login", body={"who": "p7", "pin": "1111"})
        self.assertEqual(status, 423, "the right PIN is refused while locked")
        self.clock.now += family.LOCK_SECONDS + 1
        self.login("p7", "1111")
        self.assertEqual(self.request("POST", "/api/login", body={"who": "p3", "pin": 2222})[0], 401, "PIN must be text")

    def test_learner_pin_rotation(self):
        first, other = self.login("p7", "1111"), self.login("p7", "1111")
        parent = self.login("parent", "9999")
        route = "/api/learner-pin"
        data = {"current": "1111", "new": "028501"}
        self.assertEqual(self.request("POST", route, parent, data)[0], 403)
        self.assertEqual(self.request("POST", route, first, dict(data, who="p3"))[0], 400)
        self.assertEqual(self.request("POST", route, first, dict(data, current="8888"))[0], 401)
        self.assertEqual(self.request("POST", route, first, dict(data, new="1111"))[0], 400)
        before = self.fam.learners()
        status, reply = self.request("POST", route, first, data)
        self.assertEqual(status, 200)
        self.assertEqual(self.fam.learners(), before)
        self.assertEqual(self.fam.whoami("Bearer " + reply["token"]), "p7")
        self.assertIsNone(self.fam.whoami(other["Authorization"]))
        self.assertEqual(self.fam.login("p7", "1111")[0], 401)
        self.login("p3", "2222")
        self.login("p7", "028501")
        self.assertEqual(self.fam.whoami(parent["Authorization"]), "parent")

    def test_progress_scope(self):
        kali, soda, parent = self.login("p7", "1111"), self.login("p3", "2222"), self.login("parent", "9999")
        self.assertEqual(self.request("GET", "/api/progress/p7")[0], 401)
        self.assertEqual(self.request("PUT", "/api/progress/p7", soda, self.empty_progress("p7"))[0], 401)
        self.assertEqual(self.request("PUT", "/api/progress/p7", parent, self.empty_progress("p7"))[0], 401)
        self.assertEqual(self.request("PUT", "/api/progress/p7", kali, self.empty_progress("p7"))[0], 200)
        self.assertEqual(self.request("PUT", "/api/progress/p7", kali, self.empty_progress("p7"))[0], 200)
        changed = self.empty_progress("p7")
        changed["profile"]["lessons"]["p7-friction"] = {"stepsDone": ["hook"]}
        self.assertEqual(self.request("PUT", "/api/progress/p7", kali, changed)[0], 409)
        changed["revision"] = 1
        self.assertEqual(self.request("PUT", "/api/progress/p7", kali, changed)[0], 200)
        self.assertEqual(self.request("GET", "/api/progress/p7", soda)[0], 401, "children cannot read each other")
        status, body = self.request("GET", "/api/progress/p7", parent)
        self.assertEqual((status, body["revision"], body["profile"]["lessons"]), (200, 2, {"p7-friction": {"stepsDone": ["hook"]}}))
        self.assertEqual(self.request("GET", "/api/progress/parent", parent)[0], 404)
        medal = self.empty_progress("p3")
        medal["summary"]["days"] = {"2026-11-29": {"steps": 1, "reviews": 0, "lessons": 1, "answers": 3, "medals": ["p7-friction"]}}
        self.assertEqual(self.request("PUT", "/api/progress/p3", soda, medal)[0], 400, "grade-3 learner cannot claim a grade-7 medal")
        self.assertEqual(self.request("GET", "/api/gold", soda)[0], 401)
        status, body = self.request("GET", "/api/gold", parent)
        self.assertEqual((status, [p["grade"] for p in body["profiles"]]), (200, [7]))

    def test_moving_up_a_grade_keeps_old_medals(self):
        def with_medals(medals):
            body = self.empty_progress("p3")
            body["summary"]["days"] = {"2026-11-29": {"steps": 1, "reviews": 0, "lessons": 1, "answers": 3, "medals": medals}}
            return body
        soda = self.login("p3", "2222")
        self.assertEqual(self.request("PUT", "/api/progress/p3", soda, with_medals(["m4-fractions"]))[0], 400,
                         "a grade-3 learner cannot claim a grade-4 medal")
        self.pin_file.write_text(PINS.replace("Soda | lớp 3", "Soda | lớp 4"), encoding="utf-8")   # fake roster: Soda moves up to grade 4
        self.fam._mtime = None
        soda = self.login("p3", "2222")
        status, body = self.request("PUT", "/api/progress/p3", soda, with_medals(["m3-mul-div", "m4-fractions"]))
        self.assertEqual(status, 200, body)
        status, body = self.request("PUT", "/api/progress/p3", soda, dict(with_medals(["m3-mul-div", "p7-friction"]), revision=1))
        self.assertEqual(status, 400, "grade 4 still cannot claim a grade-7 medal")

    def test_changing_or_removing_a_pin_signs_out_that_person_only(self):
        kali, soda = self.login("p7", "1111"), self.login("p3", "2222")
        self.pin_file.write_text(PINS.replace("1111", "4444"), encoding="utf-8")
        self.fam._mtime = None
        self.assertEqual(self.request("GET", "/api/progress/p7", kali)[0], 401)
        self.assertEqual(self.request("GET", "/api/progress/p3", soda)[0], 200)
        self.pin_file.write_text(PINS.replace("Soda | lớp 3 | 2222\n", ""), encoding="utf-8")
        self.fam._mtime = None
        self.assertEqual(self.request("GET", "/api/progress/p3", soda)[0], 401)

    def test_new_friend_signs_in_and_syncs(self):
        self.pin_file.write_text(PINS + "Bin | 3 | 5555\n", encoding="utf-8")
        self.fam._mtime = None
        status, body = self.request("POST", "/api/login", body={"who": "u1", "pin": "5555"})
        self.assertEqual(status, 200)
        bin_ = {"Authorization": "Bearer " + body["token"]}
        self.assertEqual(self.request("PUT", "/api/progress/u1", bin_, self.empty_progress("u1"))[0], 200)

    def test_ai_uses_server_key_and_needs_a_session(self):
        kali = self.login("p7", "1111")
        ask = {"system": "s", "user": "u", "max_tokens": 50}
        self.assertEqual(self.request("POST", "/api/ai", body=ask)[0], 401)
        status, body = self.request("POST", "/api/ai", kali, ask)
        self.assertEqual((status, body), (503, {"error": "nokey"}))
        self.key_file.write_text(family.KEY_TEMPLATE + "sk-ant-api03-" + "x" * 40 + "\n", encoding="utf-8")
        self.assertEqual(self.request("GET", "/api/family")[1]["ai"], True)
        self.assertEqual(self.request("POST", "/api/ai", kali, {**ask, "max_tokens": 5000})[0], 400)
        opener = FakeOpener({"content": [{"type": "text", "text": "OK"}]})
        status, body = self.fam.ai_call("s", "u", 50, opener=opener)
        self.assertEqual((status, body), (200, {"text": "OK", "engine": "claude"}))
        sent = opener.requests[0]
        self.assertEqual(sent.get_header("X-api-key"), "sk-ant-api03-" + "x" * 40)
        self.assertEqual(json.loads(sent.data)["model"], family.AI_MODEL)
        self.fam.ai_count = family.AI_DAILY_LIMIT
        self.assertEqual(self.fam.ai_call("s", "u", 50, opener=opener)[0], 429)

    def test_local_model_answers_first_and_claude_is_the_fallback(self):
        kali = self.login("p7", "1111")
        ask = {"system": "s", "user": "u", "max_tokens": 50}
        self.assertEqual(self.request("GET", "/api/family")[1]["aiLocal"], False)
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="local"), (503, {"error": "nolocal"}))
        self.fam.local_model = "qwen4:35b-a3b-nvfp4"
        family_body = self.request("GET", "/api/family")[1]
        self.assertEqual((family_body["ai"], family_body["aiLocal"]), (True, True), "a local model alone turns the AI on")
        self.assertEqual(self.request("POST", "/api/ai", kali, {**ask, "engine": "gpt"})[0], 400)
        local = FakeOpener({"message": {"content": "<think>x</think>Con **giỏi** lắm.\n\n\n## Ý thiếu"}})
        status, body = self.fam.ai_call("s", "u", 50, engine="auto", local_opener=local)
        self.assertEqual((status, body), (200, {"text": "Con giỏi lắm.\n\nÝ thiếu", "engine": "local"}), "markdown and think blocks are removed")
        sent = json.loads(local.requests[0].data)
        self.assertEqual(local.requests[0].full_url, family.LOCAL_AI_URL)
        self.assertEqual((sent["model"], sent["stream"], sent["think"], sent["options"]["num_predict"]), ("qwen4:35b-a3b-nvfp4", False, False, 50))
        self.assertEqual(self.fam.ai_count, 0, "local calls do not use the Claude daily quota")
        broken = FakeOpener(error=OSError("ollama stopped"))
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="local", local_opener=broken), (502, {"error": "local"}))
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="auto", local_opener=broken), (503, {"error": "nokey"}), "no key: nothing to fall back to")
        self.key_file.write_text(family.KEY_TEMPLATE + "sk-ant-api03-" + "x" * 40 + "\n", encoding="utf-8")
        claude = FakeOpener({"content": [{"type": "text", "text": "OK"}]})
        self.assertEqual(self.fam.ai_call("s", "u", 50, opener=claude, engine="auto", local_opener=broken), (200, {"text": "OK", "engine": "claude"}))
        self.assertEqual(self.fam.ai_call("s", "u", 50, opener=claude, engine="claude", local_opener=local)[1]["engine"], "claude")

    def test_local_answer_with_chinese_is_retried_then_falls_back(self):
        self.fam.local_model = "qwen4:35b-a3b-nvfp4"
        chinese = FakeOpener({"message": {"content": "Bé giỏi lắm,妈妈 tự hào về con!"}})
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="local", local_opener=chinese), (502, {"error": "local"}))
        self.assertEqual(len(chinese.requests), 2, "one retry, then give up")
        self.key_file.write_text(family.KEY_TEMPLATE + "sk-ant-api03-" + "x" * 40 + "\n", encoding="utf-8")
        claude = FakeOpener({"content": [{"type": "text", "text": "Con giỏi lắm!"}]})
        self.assertEqual(self.fam.ai_call("s", "u", 50, opener=claude, engine="auto", local_opener=chinese),
                         (200, {"text": "Con giỏi lắm!", "engine": "claude"}), "auto falls back to Claude")

        class SecondTryClean(FakeOpener):
            def open(self, request, timeout):
                self.reply = {"message": {"content": "Con giỏi lắm!" if self.requests else "好 con"}}
                return super().open(request, timeout)
        retry = SecondTryClean()
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="local", local_opener=retry),
                         (200, {"text": "Con giỏi lắm!", "engine": "local"}))
        clean = FakeOpener({"message": {"content": "Đười ươi ăn 5 phần bằng nhau, ữ ự ỗ."}})
        self.assertEqual(self.fam.ai_call("s", "u", 50, engine="local", local_opener=clean)[0], 200, "Vietnamese passes")

    def test_static_files_still_served(self):
        self.assertEqual(self.request("GET", "/")[0], 200)
        self.assertEqual(self.request("GET", "/family.py")[0], 404, "server code is never served")


if __name__ == "__main__":
    unittest.main()

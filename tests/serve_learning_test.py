import argparse
import http.client
import importlib.util
import io
import json
import re
import tempfile
import threading
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("serve_learning", ROOT / "serve-learning.py")
origin = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(origin)
ORIGIN = "https://learn.example.com"


class AssetPaths(unittest.TestCase):
    def test_claude_defaults_to_sonnet_55(self):
        with tempfile.TemporaryDirectory() as directory:
            file = Path(directory) / "ai.json"
            file.write_text(json.dumps({"claude": {"api_key": "fake"}}), encoding="utf-8")
            file.chmod(0o600)
            self.assertEqual(origin.provider_settings(file)["claude"]["model"], "claude-sonnet-5-5")

    def test_approved_assets_only(self):
        self.assertEqual(origin.asset_path(ROOT, "/"), ROOT / "index.html")
        self.assertEqual(origin.asset_path(ROOT, "/css/app.css?v=2"), ROOT / "css/app.css")
        self.assertIsNotNone(origin.asset_path(ROOT, "/lessons/p7-magnet/lesson.js"))
        self.assertIsNotNone(origin.asset_path(ROOT, "/exams/toan3-t1.js"))
        # every script index.html loads must be served in hosted mode (drills/toan7-skills.js was missing once)
        import re as _re
        for src in _re.findall(r'<script src="([^"]+)"', (ROOT / "index.html").read_text(encoding="utf-8")):
            self.assertIsNotNone(origin.asset_path(ROOT, "/" + src), src)
        # every stylesheet and every font file it points to must be served too (Be Vietnam Pro, PR font)
        for href in _re.findall(r'<link rel="stylesheet" href="([^"]+)"', (ROOT / "index.html").read_text(encoding="utf-8")):
            self.assertIsNotNone(origin.asset_path(ROOT, "/" + href), href)
        fonts = _re.findall(r"url\(\.\./(fonts/[^)]+)\)", (ROOT / "css/fonts.css").read_text(encoding="utf-8"))
        self.assertEqual(len(fonts), 18)
        for font in fonts:
            self.assertIsNotNone(origin.asset_path(ROOT, "/" + font), font)
        for path in (
            "/.git/config", "/docs/BRIEF.md", "/gold-relay.py", "/js/", "/package.json",
            "/tests/core.test.js", "/js/../gold-relay.py", "/js/%2e%2e/gold-relay.py",
            "/vendor/ts-fsrs.LICENSE", "/fonts/be-vietnam-pro-OFL.txt", "/fonts/", "/lessons/p7-magnet/../../gold-relay.py", "/exams/../gold-relay.py",
        ):
            with self.subTest(path=path):
                self.assertIsNone(origin.asset_path(ROOT, path))

    def test_every_monthly_exam_file_is_served(self):
        # app.js loads exams/<name>.js for every name in KL.mockExams.FILES; hosted mode must serve them all.
        files = re.search(r"var FILES = \[([^\]]*)\]", (ROOT / "js" / "mock-exams.js").read_text(encoding="utf-8")).group(1)
        names = re.findall(r"'([^']+)'", files)
        self.assertTrue(names)
        for name in names:
            with self.subTest(name=name):
                self.assertIsNotNone(origin.asset_path(ROOT, "/exams/" + name + ".js"))

    def test_profile_fields_match_the_app(self):
        # js/gold-sync.js sends exactly PROGRESS_FIELDS; the server refuses any other key set (400 "Invalid progress").
        source = (ROOT / "js" / "gold-sync.js").read_text(encoding="utf-8")
        fields = re.findall(r"'([A-Za-z]+)'", re.search(r"var PROGRESS_FIELDS = \[([^\]]*)\]", source).group(1))
        self.assertEqual(set(fields), set(origin.PROFILE_FIELDS))
        self.assertEqual(len(fields), len(set(fields)))
        store = (ROOT / "js" / "store.js").read_text(encoding="utf-8")
        start = store.index("function newProfile")
        new_profile = store[start:store.index("\n  }", start)]
        for field in fields:
            with self.subTest(field=field):
                self.assertIn(field + ":", new_profile, "every new profile carries " + field)

    def test_symlinks_to_private_files_are_excluded(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory).resolve()
            (root / "js").mkdir()
            private = root / "private.json"
            private.write_text("{}", encoding="utf-8")
            (root / "js" / "candidate.js").symlink_to(private)
            self.assertIsNone(origin.asset_path(root, "/js/candidate.js"))

    def test_exact_https_origin(self):
        self.assertEqual(origin.public_origin(ORIGIN + "/"), ORIGIN)
        self.assertEqual(origin.public_origin(ORIGIN + ":443"), ORIGIN)
        self.assertEqual(origin.public_origin(ORIGIN + ":8443"), ORIGIN + ":8443")
        for value in ("http://learn.example.com", ORIGIN + "/page", ORIGIN + "?x=1",
                      "https://user@learn.example.com", ORIGIN + ":99999"):
            with self.subTest(value=value), self.assertRaises(argparse.ArgumentTypeError):
                origin.public_origin(value)


class HostedRequests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.config = Path(self.directory.name) / "relay.json"
        self.tokens = {"p3": "a" * 43, "p7": "b" * 43, "parent": "c" * 43}
        self.config.write_text(json.dumps(self.tokens), encoding="utf-8")
        self.server = SimpleNamespace(
            relay=origin.gold.GoldRelay(self.config), public_origin=ORIGIN, app_root=ROOT,
        )

    def request(self, method, path, headers=None, body=None):
        headers = dict(headers or {})
        body = (body or "").encode()
        headers.setdefault("Host", "learn.example.com")
        if body:
            headers.setdefault("Content-Length", str(len(body)))
        raw_headers = "".join(f"{key}: {value}\r\n" for key, value in headers.items())
        stream = io.BytesIO(f"{method} {path} HTTP/1.1\r\n{raw_headers}\r\n".encode() + body)
        output = io.BytesIO()
        # Feed a complete HTTP request to the real handler without opening a port.
        request = SimpleNamespace(
            makefile=lambda *_: stream, settimeout=lambda *_: None, sendall=output.write,
        )
        origin.LearningHandler(request, ("127.0.0.1", 1234), self.server)
        output.seek(0)
        response = http.client.HTTPResponse(SimpleNamespace(makefile=lambda *_: output), method=method)
        response.begin()
        return response.status, dict(response.getheaders()), response.read()

    def test_static_get_head_and_methods(self):
        status, headers, body = self.request("GET", "/")
        self.assertEqual(status, 200)
        self.assertEqual(headers["Cache-Control"], "private, no-cache")
        self.assertRegex(headers["ETag"], r'^"[0-9a-f]{24}"$')
        self.assertIn(b"js/app.js", body)
        status_idx, headers_idx, _ = self.request("GET", "/index.html")
        self.assertEqual((status_idx, headers_idx["Cache-Control"], headers_idx["ETag"]),
                         (200, "private, no-cache", headers["ETag"]))
        for asset in ("/js/app.js", "/css/app.css", "/fonts/be-vietnam-pro-vietnamese-400-normal.woff2"):
            with self.subTest(asset=asset):
                st, hdrs, data = self.request("GET", asset)
                self.assertEqual(st, 200)
                self.assertEqual(hdrs["Cache-Control"], "private, max-age=0, must-revalidate")
                self.assertRegex(hdrs["ETag"], r'^"[0-9a-f]{24}"$')
                self.assertGreater(len(data), 0)
        head_status, head_headers, head_body = self.request("HEAD", "/")
        self.assertEqual((head_status, head_headers["ETag"], head_body), (200, headers["ETag"], b""))
        self.assertEqual(self.request("GET", "/.git/config")[0], 404)
        self.assertEqual(self.request("GET", "/docs/")[0], 404)
        self.assertEqual(self.request("PUT", "/index.html")[0], 404)

    def test_etag_304_revalidation_weak_multi_and_invalidation(self):
        for path, expected_cc in (("/", "private, no-cache"),
                                  ("/index.html", "private, no-cache"),
                                  ("/js/app.js", "private, max-age=0, must-revalidate"),
                                  ("/css/app.css", "private, max-age=0, must-revalidate")):
            status, headers, full_body = self.request("GET", path)
            self.assertEqual(status, 200)
            etag = headers["ETag"]
            weak_etag = "W/" + etag
            for method in ("GET", "HEAD"):
                for inm in (etag, weak_etag, f'"other0000000000000000000", {weak_etag}, "third"', "*"):
                    with self.subTest(path=path, method=method, inm=inm):
                        st304, h304, b304 = self.request(method, path, {"If-None-Match": inm})
                        self.assertEqual(st304, 304)
                        self.assertEqual(b304, b"")
                        self.assertEqual(h304["ETag"], etag)
                        self.assertEqual(h304["Cache-Control"], expected_cc)
                        self.assertEqual(h304["X-Content-Type-Options"], "nosniff")
                        self.assertEqual(h304["X-Frame-Options"], "DENY")
                        self.assertNotIn("Content-Type", h304)
                        self.assertNotIn("Content-Length", h304)
                for miss in ('"000000000000000000000000"', 'W/"000000000000000000000000"', "W/*"):
                    with self.subTest(path=path, method=method, miss=miss):
                        st200, h200, b200 = self.request(method, path, {"If-None-Match": miss})
                        self.assertEqual(st200, 200)
                        self.assertEqual(h200["ETag"], etag)
                        self.assertEqual(b200, full_body if method == "GET" else b"")

        # Modifying a static file changes its ETag so stale If-None-Match returns 200 with updated content.
        with tempfile.TemporaryDirectory() as tmp:
            temp_root = Path(tmp).resolve()
            (temp_root / "js").mkdir()
            js_file = temp_root / "js" / "app.js"
            js_file.write_text("window.KL_V = 1;\n", encoding="utf-8")
            self.server.app_root = temp_root
            try:
                st1, h1, b1 = self.request("GET", "/js/app.js")
                self.assertEqual((st1, b1), (200, b"window.KL_V = 1;\n"))
                etag1 = h1["ETag"]
                self.assertEqual(self.request("GET", "/js/app.js", {"If-None-Match": etag1})[0], 304)

                js_file.write_text("window.KL_V = 2;\n", encoding="utf-8")
                st2, h2, b2 = self.request("GET", "/js/app.js", {"If-None-Match": etag1})
                self.assertEqual((st2, b2), (200, b"window.KL_V = 2;\n"))
                etag2 = h2["ETag"]
                self.assertNotEqual(etag1, etag2)
                self.assertEqual(self.request("GET", "/js/app.js", {"If-None-Match": "W/" + etag1})[0], 200)
                self.assertEqual(self.request("GET", "/js/app.js", {"If-None-Match": "W/" + etag2})[0], 304)
            finally:
                self.server.app_root = ROOT

    def test_error_pages_and_api_are_never_cached(self):
        # a lesson file that is not deployed yet: a cache in front of the server must not keep this 404
        for method, path in (("GET", "/lessons/chua-co/lesson.js"), ("HEAD", "/lessons/chua-co/lesson.js"),
                             ("GET", "/.git/config"), ("OPTIONS", "/")):
            status, headers, _ = self.request(method, path, {"If-None-Match": "*"})
            self.assertGreaterEqual(status, 400, path)
            self.assertNotEqual(status, 304, path)
            self.assertEqual(headers.get("Cache-Control"), "no-store", method + " " + path)
            self.assertNotIn("ETag", headers, method + " " + path)
        status, headers, _ = self.request("GET", "/")
        self.assertEqual((status, headers["Cache-Control"]), (200, "private, no-cache"))

        # /api/* endpoints always return no-store, have no ETag, and ignore If-None-Match: *
        self.server.relay = origin.HostedRelay(self.config)
        parent = {"Authorization": "Bearer " + self.tokens["parent"], "Origin": ORIGIN, "If-None-Match": "*"}
        for api_path in ("/api/gold", "/api/progress/p3", "/api/unknown"):
            with self.subTest(api_path=api_path):
                api_status, api_headers, _ = self.request("GET", api_path, parent)
                self.assertNotEqual(api_status, 304)
                self.assertEqual(api_headers.get("Cache-Control"), "no-store")
                self.assertNotIn("ETag", api_headers)

        # Family mode /api/* endpoints also strictly return no-store with no ETag and never 304.
        with tempfile.TemporaryDirectory() as fam_tmp:
            base = Path(fam_tmp)
            pin_file, key_file, state_dir = base / "MA-PIN.txt", base / "API-KEY.txt", base / "state"
            pin_file.write_text("Kali | 7 | 1111\nSoda | 3 | 2222\nBố mẹ | bố mẹ | 9999\n", encoding="utf-8")
            key_file.write_text(origin.family.KEY_TEMPLATE, encoding="utf-8")
            self.server.family = origin.family.Family(pin_file, key_file, state_dir)
            try:
                fam_status, fam_headers, _ = self.request("GET", "/api/family", {"If-None-Match": "*"})
                self.assertEqual(fam_status, 200)
                self.assertEqual(fam_headers.get("Cache-Control"), "no-store")
                self.assertNotIn("ETag", fam_headers)
            finally:
                self.server.family = None

    def test_gold_scope_and_exact_same_origin(self):
        data = json.dumps({"id": "p3", "target": 3, "days": {}})
        child = {
            "Authorization": "Bearer " + self.tokens["p3"], "Origin": ORIGIN,
            "Content-Type": "application/json", "Sec-Fetch-Site": "same-origin",
        }
        foreign = {**child, "Origin": "https://other.example.com"}
        null = {**child, "Origin": "null"}
        self.assertEqual(self.request("PUT", "/api/gold/p3", foreign, data)[0], 403)
        self.assertEqual(self.request("PUT", "/api/gold/p3", null, data)[0], 403)
        self.assertEqual(self.request("PUT", "/api/gold/p7", child, data)[0], 401)
        status, headers, _ = self.request("PUT", "/api/gold/p3", child, data)
        self.assertEqual(status, 200)
        self.assertNotIn("Access-Control-Allow-Origin", headers)
        self.assertEqual(self.request("GET", "/api/gold", child)[0], 401)
        parent = {"Authorization": "Bearer " + self.tokens["parent"]}
        status, _, body = self.request("GET", "/api/gold", parent)
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["profiles"][0]["id"], "p3")

    def test_missing_config_disables_gold_routes(self):
        self.server.relay = None
        self.assertEqual(self.request("GET", "/api/gold")[0], 404)
        self.assertEqual(self.request("GET", "/")[0], 200)

    def test_progress_handoff_conflict_and_scoped_access(self):
        self.server.relay = origin.HostedRelay(self.config)
        child = {"Authorization": "Bearer " + self.tokens["p3"], "Origin": ORIGIN,
                 "Content-Type": "application/json"}
        parent = {"Authorization": "Bearer " + self.tokens["parent"], "Origin": ORIGIN}
        path = "/api/progress/p3"
        profile = {field: cls() for field, cls in origin.PROFILE_FIELDS.items()}
        summary = {"id": "p3", "target": 3, "days": {}}
        payload = {"revision": 0, "profile": profile, "summary": summary}
        # The parent token reads a child's progress but can never write it; children cannot read each other.
        status, _, body = self.request("GET", path, parent)
        self.assertEqual((status, json.loads(body)), (200, {"revision": 0, "profile": None}))
        self.assertEqual(self.request("PUT", path, {**parent, "Content-Type": "application/json"}, json.dumps(payload))[0], 401)
        self.assertEqual(self.request("GET", path, {"Authorization": "Bearer " + "z" * 43, "Origin": ORIGIN})[0], 401)
        self.assertEqual(self.request("GET", "/api/progress/p7", child)[0], 401)
        self.assertEqual(self.request("PUT", path, {**child, "Origin": "https://other.example.com"}, json.dumps(payload))[0], 403)
        self.assertEqual(self.request("PUT", path, child, json.dumps(payload))[0], 200)
        self.assertEqual(self.request("PUT", path, child, json.dumps(payload))[0], 200)
        profile["lessons"]["m3-data-tables"] = {"stepsDone": ["hook"]}
        self.assertEqual(self.request("PUT", path, child, json.dumps(payload))[0], 409)
        payload["revision"] = 1
        self.assertEqual(self.request("PUT", path, child, json.dumps(payload))[0], 200)
        self.server.relay = origin.HostedRelay(self.config)
        status, _, body = self.request("GET", path, child)
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body), {"revision": 2, "profile": profile})
        status, _, body = self.request("GET", path, parent)
        self.assertEqual((status, json.loads(body)), (200, {"revision": 2, "profile": profile}))
        self.server.relay.put("p3", {**summary, "target": 5})
        self.assertEqual(self.server.relay.get()["profiles"], [summary])

    def test_analysis_requires_parent_token_and_exact_origin(self):
        self.server.model = "local:model"
        self.server.analysis_lock = threading.Lock()
        parent = {"Authorization": "Bearer " + self.tokens["parent"], "Origin": ORIGIN}
        child = {**parent, "Authorization": "Bearer " + self.tokens["p3"]}
        foreign = {**parent, "Origin": "https://other.example.com"}
        with patch.object(origin.local_analysis, "analyze", return_value={"summary": "Đã học", "actions": []}) as analyze:
            self.assertEqual(self.request("POST", "/api/analysis", foreign)[0], 403)
            self.assertEqual(self.request("POST", "/api/analysis", child)[0], 401)
            self.assertEqual(self.request("POST", "/api/analysis", parent, "{}")[0], 400)
            analyze.assert_not_called()
            status, _, body = self.request("POST", "/api/analysis", parent)
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["summary"], "Đã học")
        analyze.assert_called_once_with({"profiles": [], "updatedAt": {}}, "local:model")


if __name__ == "__main__":
    unittest.main()

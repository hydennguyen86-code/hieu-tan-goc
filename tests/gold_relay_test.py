import copy
import http.client
import importlib.util
import json
import stat
import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import patch

SCRIPT = Path(__file__).resolve().parents[1] / "gold-relay.py"
SPEC = importlib.util.spec_from_file_location("gold_relay", SCRIPT)
relay = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(relay)

TOKENS = {"parent": "a" * 43, "p3": "b" * 43, "p7": "c" * 43}
P7 = {
    "id": "p7",
    "target": 3,
    "days": {
        "2026-11-28": {"medals": ["p7-sound", "c7-atom"], "steps": 14,
                       "reviews": 2, "lessons": 2, "answers": 24},
    },
}
P3 = {
    "id": "p3",
    "target": 5,
    "days": {
        "2026-11-28": {"medals": [], "steps": 2,
                       "reviews": 0, "lessons": 0, "answers": 1},
    },
}


class DataTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.config = Path(folder.name) / "private.json"
        relay.write_private_json(self.config, TOKENS, exclusive=True)
        self.state = relay.GoldRelay(self.config)

    def test_new_files_are_private_and_reinitialize_refused(self):
        self.state.put("p7", P7)
        for file in (self.config, self.state.data_path):
            self.assertEqual(stat.S_IMODE(file.stat().st_mode), 0o600)
        with self.assertRaises(FileExistsError):
            relay.write_private_json(self.config, {}, exclusive=True)
        self.assertEqual(json.loads(self.config.read_text()), TOKENS)

    def test_persistence_idempotency_and_failed_write(self):
        first = self.state.put("p7", P7)
        self.assertEqual(self.state.put("p7", copy.deepcopy(P7)), first)
        self.assertEqual(relay.GoldRelay(self.config).get("p7"), first)
        with patch.object(relay, "write_private_json", side_effect=OSError("test")):
            with self.assertRaises(OSError):
                self.state.put("p7", {**P7, "target": 5})
        self.assertEqual(self.state.get("p7"), first)

    def test_validation_limits_and_excludes_private_fields(self):
        entry = P7["days"]["2026-11-28"]
        invalid = [
            {**P7, "name": "student"},
            {**P7, "target": True},
            {**P7, "id": "p3"},
            {**P7, "days": {"2026-02-30": entry}},
            {**P7, "days": {"20261128": entry}},
            {**P7, "days": {"2026-11-28": {**entry, "answers": -1}}},
            {**P7, "days": {"2026-11-28": {**entry, "reviews": True}}},
            {**P7, "days": {"2026-11-28": {**entry, "medals": ["m3-fractions"]}}},
            {**P7, "days": {"2026-11-28": {**entry, "medals": ["p7bad"]}}},
            {**P7, "days": {"2026-11-28": entry, "2026-11-27": entry}},
        ]
        for snapshot in invalid:
            with self.subTest(snapshot=snapshot), self.assertRaises(ValueError):
                self.state.put("p7", snapshot)
        self.assertEqual(self.state.get(), {"profiles": [], "updatedAt": {}})


class NetworkTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        config = Path(folder.name) / "private.json"
        relay.write_private_json(config, TOKENS, exclusive=True)
        self.server = relay.create_server(relay.GoldRelay(config), 0)
        self.addCleanup(self.server.server_close)
        thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        thread.start()
        self.addCleanup(thread.join)
        self.addCleanup(self.server.shutdown)

    def request(self, method, path, *, token=None, body=None, origin="null", mime="application/json"):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        headers = {"Origin": origin} if origin else {}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        if body is not None:
            headers["Content-Type"] = mime
            if isinstance(body, dict):
                body = json.dumps(body)
        try:
            connection.request(method, path, body, headers)
            response = connection.getresponse()
            data = response.read()
            return response.status, dict(response.getheaders()), json.loads(data) if data else None
        finally:
            connection.close()

    def test_local_file_preflight_and_reject_other_origin(self):
        status, headers, _ = self.request("OPTIONS", "/api/gold/p7")
        self.assertEqual(status, 204)
        self.assertEqual(headers["Access-Control-Allow-Origin"], "null")
        self.assertIn("Authorization", headers["Access-Control-Allow-Headers"])
        self.assertNotIn("Access-Control-Allow-Credentials", headers)
        status, headers, _ = self.request("GET", "/api/gold", token=TOKENS["parent"], origin="https://example.org")
        self.assertEqual(status, 403)
        self.assertNotIn("Access-Control-Allow-Origin", headers)

    def test_roles_and_reporting(self):
        self.assertEqual(self.request("GET", "/api/gold")[0], 401)
        self.assertEqual(self.request("GET", "/api/gold", token=TOKENS["p7"])[0], 401)
        self.assertEqual(self.request("GET", "/api/gold/p3", token=TOKENS["p7"])[0], 401)
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["parent"], body=P7)[0], 401)
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["p3"], body=P7)[0], 401)
        self.assertEqual(self.request("GET", "/api/gold/p7", token=TOKENS["p7"])[0], 404)
        status, headers, result = self.request("PUT", "/api/gold/p7", token=TOKENS["p7"], body=P7)
        self.assertEqual(status, 200)
        self.assertEqual(headers["Cache-Control"], "no-store")
        self.assertEqual(self.request("GET", "/api/gold/p7", token=TOKENS["p7"])[2],
                         {"snapshot": P7, "updatedAt": result["updatedAt"]})
        status, _, second = self.request("PUT", "/api/gold/p3", token=TOKENS["p3"], body=P3)
        self.assertEqual(status, 200)
        self.assertEqual(self.request("GET", "/api/gold", token=TOKENS["parent"], origin=None)[2],
                         {"profiles": [P3, P7], "updatedAt": {"p3": second["updatedAt"], "p7": result["updatedAt"]}})

    def test_invalid_payloads(self):
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["p7"], body="x")[0], 400)
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["p7"], body=P7, mime="text/plain")[0], 415)
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["p7"], body={**P7, "secret": "x"})[0], 400)
        self.assertEqual(self.request("PUT", "/api/gold/p7", token=TOKENS["p7"], body=" " * (relay.MAX_BODY + 1))[0], 413)


if __name__ == "__main__":
    unittest.main()

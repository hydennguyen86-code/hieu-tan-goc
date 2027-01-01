import io
import json
import sys
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import Mock, patch
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import local_analysis


class LocalAnalysisTest(unittest.TestCase):
    def records(self):
        today = datetime.now(ZoneInfo("Asia/Ho_Chi_Minh")).date().isoformat()
        return {"profiles": [{"id": "p3", "target": 3, "name": "Private Name", "days": {
            today: {"medals": ["m3-data-tables"], "steps": 2, "reviews": 1, "lessons": 1, "answers": 4}
        }}]}

    def test_calls_only_installed_local_model_and_sends_aggregate(self):
        client = Mock()
        client.open.side_effect = [
            io.BytesIO(json.dumps({"models": [{"name": "qwen:latest", "size": 1000}]}).encode()),
            io.BytesIO(json.dumps({"message": {"content": '{"summary":"Đã học","actions":["Ôn lại"]}'}}).encode()),
        ]
        with patch.object(local_analysis, "build_opener", return_value=client):
            report = local_analysis.analyze(self.records(), "qwen")
        self.assertEqual(report["actions"], ["Ôn lại"])
        request = client.open.call_args.args[0]
        self.assertEqual(request.full_url, "http://127.0.0.1:11434/api/chat")
        data = json.loads(request.data)["messages"][1]["content"]
        self.assertNotIn("Private Name", data)
        self.assertNotIn("m3-data-tables", data)
        self.assertEqual(json.loads(data)[0]["goldMedals"], 1)

    def test_chinese_in_local_report_is_retried_then_refused(self):
        tags = lambda: io.BytesIO(json.dumps({"models": [{"name": "qwen:latest", "size": 1000}]}).encode())
        chat = lambda text: io.BytesIO(json.dumps({"message": {"content": json.dumps(
            {"summary": text, "actions": ["Ôn lại"]}, ensure_ascii=False)}}).encode())
        client = Mock()
        client.open.side_effect = [tags(), chat("Bé học tốt，妈妈 vui"), tags(), chat("Bé học tốt, cả nhà vui")]
        with patch.object(local_analysis, "build_opener", return_value=client):
            self.assertEqual(local_analysis.analyze(self.records(), "qwen")["summary"], "Bé học tốt, cả nhà vui")
        client = Mock()
        client.open.side_effect = [tags(), chat("Bé 很好"), tags(), chat("Bé 很好")]
        with patch.object(local_analysis, "build_opener", return_value=client):
            with self.assertRaises(RuntimeError):
                local_analysis.analyze(self.records(), "qwen")

    def test_declines_remote_model_before_inference(self):
        client = Mock()
        client.open.return_value = io.BytesIO(b'{"models":[{"name":"fake:latest","size":100,"remote_host":"example.org"}]}')
        with patch.object(local_analysis, "build_opener", return_value=client):
            with self.assertRaises(RuntimeError):
                local_analysis.analyze(self.records(), "fake")
        self.assertEqual(client.open.call_count, 1)

    def test_empty_input_never_calls_model(self):
        with patch.object(local_analysis, "build_opener") as connect:
            with self.assertRaisesRegex(ValueError, "empty"):
                local_analysis.analyze({"profiles": []}, "qwen")
            connect.assert_not_called()

    def test_cloud_providers_send_only_aggregate_and_parse_report(self):
        report = '{"summary":"Đã học","actions":["Ôn lại"]}'
        cases = {
            "claude": ("https://api.anthropic.com/v1/messages", {"content": [{"type": "text", "text": report}]}),
            "openrouter": ("https://openrouter.ai/api/v1/chat/completions", {"choices": [{"message": {"content": report}}]}),
        }
        for provider, (url, response) in cases.items():
            with self.subTest(provider=provider):
                client = Mock()
                client.open.return_value = io.BytesIO(json.dumps(response).encode())
                with patch.object(local_analysis, "build_opener", return_value=client):
                    self.assertEqual(local_analysis.analyze(self.records(), "model-id", provider, "fake")["actions"],
                                     ["Ôn lại"])
                request = client.open.call_args.args[0]
                self.assertEqual(request.full_url, url)
                self.assertNotIn(b"Private Name", request.data)
                self.assertNotIn(b"m3-data-tables", request.data)


if __name__ == "__main__":
    unittest.main()

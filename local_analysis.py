"""Generate a short family report using a model installed in local Ollama."""
import json
import re
from datetime import datetime, timedelta
from urllib.request import HTTPRedirectHandler, Request, ProxyHandler, build_opener
from zoneinfo import ZoneInfo

URL = "http://127.0.0.1:11434"
# Vietnamese is written in Latin letters only; Chinese, Japanese, Korean, Cyrillic or Thai means a broken answer.
FOREIGN_SCRIPT = re.compile("[\\u0400-\\u04ff\\u0e00-\\u0e7f\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff"
                            "\\uac00-\\ud7af\\uf900-\\ufaff\\uff00-\\uffef]")
REPORT_SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "actions": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["summary", "actions"],
    "additionalProperties": False,
}


def recent_summary(records, today):
    first = (today - timedelta(days=6)).isoformat()
    last = today.isoformat()
    profiles = []
    for profile in records["profiles"]:
        days = [row for key, row in profile["days"].items() if first <= key <= last]
        profiles.append({
            "grade": profile.get("grade") or int(profile["id"][1:]),
            "daysWithActivity": sum(bool(row["medals"] or any(row[field] for field in
                                    ("steps", "reviews", "lessons", "answers"))) for row in days),
            "goldMedals": sum(len(row["medals"]) for row in days),
            "reviews": sum(row["reviews"] for row in days),
            "latestDailyGoal": profile["target"],
        })
    return profiles


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def analyze(records, model, provider="ollama", api_key=None):
    today = datetime.now(ZoneInfo("Asia/Ho_Chi_Minh")).date()
    metrics = recent_summary(records, today)
    if not any(profile["daysWithActivity"] for profile in metrics):
        raise ValueError("empty")
    client = build_opener(ProxyHandler({}), NoRedirect())
    system = ("Viết tiếng Việt. Tóm tắt hoạt động trong bảy ngày và gợi ý tối đa ba việc ngắn. "
              "Chỉ dùng số liệu có sẵn. Ngày thiếu dữ liệu chỉ là chưa nhận được dữ liệu. "
              "Không suy diễn năng lực, ngộ nhận hay so sánh hai bé.")
    data = json.dumps(metrics)
    messages = [{"role": "system", "content": system}, {"role": "user", "content": data}]
    if provider == "claude":
        result = send(client, "https://api.anthropic.com/v1/messages", {
            "model": model, "max_tokens": 600, "system": system, "messages": messages[1:],
            "output_config": {"effort": "low", "format": {"type": "json_schema", "schema": REPORT_SCHEMA}},
        }, {"x-api-key": api_key, "anthropic-version": "2023-06-01"})
        content = "".join(block["text"] for block in result["content"] if block["type"] == "text")
    elif provider == "openrouter":
        result = send(client, "https://openrouter.ai/api/v1/chat/completions", {
            "model": model, "max_tokens": 600, "messages": messages,
            "response_format": {"type": "json_schema", "json_schema": {
                "name": "weekly_report", "strict": True, "schema": REPORT_SCHEMA,
            }},
            "provider": {"require_parameters": True, "data_collection": "deny"},
        }, {"Authorization": "Bearer " + api_key})
        content = result["choices"][0]["message"]["content"]
    elif provider == "ollama":
        content = run_ollama(client, model, messages)
        if FOREIGN_SCRIPT.search(json.dumps(json.loads(content), ensure_ascii=False)):
            content = run_ollama(client, model, messages)  # one more try when Chinese etc. slipped in
    else:
        raise ValueError("invalid provider")
    value = json.loads(content)
    if provider == "ollama" and FOREIGN_SCRIPT.search(json.dumps(value, ensure_ascii=False)):
        raise RuntimeError("Report mixes in another script")
    if (not isinstance(value, dict) or not isinstance(value.get("summary"), str)
            or not value["summary"].strip() or not isinstance(value.get("actions"), list)
            or any(not isinstance(action, str) for action in value["actions"])):
        raise RuntimeError("Invalid report")
    return {"summary": value["summary"].strip()[:1000],
            "actions": [item.strip()[:300] for item in value["actions"][:3] if item.strip()]}


def send(client, url, data, headers):
    request = Request(url, data=json.dumps(data).encode(),
                      headers={"Content-Type": "application/json", **headers})
    with client.open(request, timeout=75) as response:
        return json.loads(response.read(128 * 1024))


def run_ollama(client, model, messages):
    with client.open(URL + "/api/tags", timeout=5) as response:
        models = json.loads(response.read(256 * 1024))["models"]
    tag = model if ":" in model else model + ":latest"
    if not any(item["name"] == tag and not item.get("remote_model") and not item.get("remote_host")
               and item.get("size", 0) > 0 for item in models) or "cloud" in tag.lower():
        raise RuntimeError("Model unavailable locally")
    result = send(client, URL + "/api/chat", {
        "model": tag, "stream": False, "think": False, "format": REPORT_SCHEMA,
        "options": {"temperature": 0, "num_predict": 340}, "messages": messages,
    }, {})
    return result["message"]["content"]

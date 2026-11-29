"""Generate a short family report using a model installed in local Ollama."""
import json
from datetime import datetime, timedelta
from urllib.request import Request, ProxyHandler, build_opener
from zoneinfo import ZoneInfo

URL = "http://127.0.0.1:11434"
SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "actions": {"type": "array", "items": {"type": "string"}, "maxItems": 3},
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
            "grade": int(profile["id"][1:]),
            "daysWithActivity": sum(bool(row["medals"] or any(row[field] for field in
                                    ("steps", "reviews", "lessons", "answers"))) for row in days),
            "goldMedals": sum(len(row["medals"]) for row in days),
            "reviews": sum(row["reviews"] for row in days),
            "latestDailyGoal": profile["target"],
        })
    return profiles


def analyze(records, model):
    today = datetime.now(ZoneInfo("Asia/Ho_Chi_Minh")).date()
    metrics = recent_summary(records, today)
    if not any(profile["daysWithActivity"] for profile in metrics):
        raise ValueError("empty")
    client = build_opener(ProxyHandler({}))
    with client.open(URL + "/api/tags", timeout=5) as response:
        models = json.loads(response.read(256 * 1024))["models"]
    tag = model if ":" in model else model + ":latest"
    if not any(item["name"] == tag and not item.get("remote_model") and not item.get("remote_host")
               and item.get("size", 0) > 0 for item in models) or "cloud" in tag.lower():
        raise RuntimeError("Model unavailable locally")
    prompt = {
        "model": tag, "stream": False, "think": False, "format": SCHEMA,
        "options": {"temperature": 0, "num_predict": 340},
        "messages": [
            {"role": "system", "content": "Viết tiếng Việt. Tóm tắt hoạt động trong bảy ngày "
             "và gợi ý tối đa ba việc ngắn. Chỉ dùng số liệu có sẵn. Ngày thiếu dữ liệu chỉ là "
             "chưa nhận được dữ liệu. Không suy diễn năng lực, ngộ nhận hay so sánh hai bé."},
            {"role": "user", "content": json.dumps(metrics)},
        ],
    }
    request = Request(URL + "/api/chat", data=json.dumps(prompt).encode(),
                      headers={"Content-Type": "application/json"})
    with client.open(request, timeout=75) as response:
        result = json.loads(response.read(128 * 1024))
    value = json.loads(result["message"]["content"])
    if (not isinstance(value, dict) or not isinstance(value.get("summary"), str)
            or not isinstance(value.get("actions"), list)
            or any(not isinstance(action, str) for action in value["actions"])):
        raise RuntimeError("Invalid report")
    return {"summary": value["summary"].strip()[:1000],
            "actions": [item.strip()[:300] for item in value["actions"][:3] if item.strip()]}

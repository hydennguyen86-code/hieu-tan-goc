"""Family accounts for the hosted app: one PIN per learner, read from a plain-text file the parent edits.

Files (all on the server Mac, never served to browsers):
  ~/Smartlearn/MA-PIN.txt     lines "Name | grade | PIN"; grade 1 to 9, or "bố mẹ" for the parent row
  ~/Smartlearn/API-KEY.txt    the parent pastes a Claude API key (sk-ant-...) anywhere in this file
  ~/.config/hieu-tan-goc/     learner ids, sessions and synced progress (private, 0600)

A device signs in once per learner with that learner's PIN and keeps a random session token. Changing a PIN in the
file, or deleting a line, signs out every device of that person. The parent PIN reads every learner (never writes).
"""

import hashlib
import hmac
import json
import re
import secrets
import threading
import time
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener

HOME = Path.home()
DEFAULT_PIN_FILE = HOME / "Smartlearn" / "MA-PIN.txt"
DEFAULT_KEY_FILE = HOME / "Smartlearn" / "API-KEY.txt"
DEFAULT_STATE_DIR = HOME / ".config" / "hieu-tan-goc"
GRADES = range(1, 10)   # lớp 1 đến lớp 9
# Lesson-id prefixes of each grade's own lessons ("m4-fractions" belongs to grade 4).
_OWN = {grade: tuple(f"{subject}{grade}-" for subject in "mspcb") for grade in GRADES}   # b = Sinh học
_OWN.update({1: ("m1-", "s1-"), 2: ("m2-", "s2-"), 3: ("m3-", "s3-"), 7: ("p7-", "c7-", "m7-", "b7-")})
# A learner keeps the medals of earlier grades: moving from 3 to 4 in MA-PIN.txt must not make old m3- medals fail the sync.
GRADE_PREFIXES = {grade: tuple(p for lower in GRADES if lower <= grade for p in _OWN[lower]) for grade in GRADES}
PARENT = "parent"
LEGACY_IDS = {"kali": "p7", "soda": "p3"}
MAX_FAILS, LOCK_SECONDS = 5, 15 * 60
AI_DAILY_LIMIT = 80
AI_MODEL = "claude-sonnet-5-5"
AI_MAX_BODY = 48 * 1024
LOCAL_AI_URL = "http://127.0.0.1:11434/api/chat"   # Ollama on this Mac: the child's words never leave the machine
AI_ENGINES = ("auto", "local", "claude")
KEY_PATTERN = re.compile(r"sk-ant-[A-Za-z0-9_\-]{20,}")

PIN_TEMPLATE = """# Hiểu Tận Gốc · danh sách người học và mã PIN
# Mỗi dòng: Tên | lớp (1 đến 9) | mã PIN (4 đến 6 chữ số)
# Muốn thêm bạn học: thêm một dòng mới rồi lưu (Cmd+S). Không cần khởi động lại gì.
# Đổi PIN của ai thì các máy của người đó phải nhập lại PIN mới.
# Dòng "Bố mẹ" mở trang Bố mẹ và xem kết quả của tất cả các bé.

Kali | 7 | {p7}
Soda | 3 | {p3}
Bố mẹ | bố mẹ | {parent}
"""

KEY_TEMPLATE = """Dán API key Claude (bắt đầu bằng sk-ant-) vào dòng trống bên dưới, rồi lưu (Cmd+S).
Không gửi file này cho ai. Xoá key khỏi file thì app tự tắt phần phân tích AI.

"""


def write_private(path, text):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    temporary = path.with_name(path.name + ".tmp")
    temporary.write_text(text, encoding="utf-8")
    temporary.chmod(0o600)
    temporary.replace(path)


def fold(name):
    """Name key: lower case, no accents, single spaces ("Bố mẹ" -> "bo me")."""
    text = unicodedata.normalize("NFD", name.strip().lower()).replace("đ", "d")
    return re.sub(r"\s+", " ", "".join(ch for ch in text if unicodedata.category(ch) != "Mn"))


def create_files(pin_file=DEFAULT_PIN_FILE, key_file=DEFAULT_KEY_FILE):
    """First run: write both editable files (random distinct PINs). Existing files are never overwritten."""
    created = []
    if not pin_file.exists():
        pins = set()
        while len(pins) < 3:
            pins.add("".join(secrets.choice("0123456789") for _ in range(4)))
        p7, p3, parent = sorted(pins, key=lambda _: secrets.randbits(16))
        write_private(pin_file, PIN_TEMPLATE.format(p7=p7, p3=p3, parent=parent))
        created.append(pin_file)
    if not key_file.exists():
        write_private(key_file, KEY_TEMPLATE)
        created.append(key_file)
    return created


def parse_pins(text):
    """Returns (people, problems). people: {name_key: {name, grade|None, pin}}; grade None = parent."""
    people, problems = {}, []
    for number, raw in enumerate(text.splitlines(), 1):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = [part.strip() for part in line.split("|")]
        if len(parts) != 3:
            problems.append(f"Dòng {number}: cần dạng Tên | lớp | PIN")
            continue
        name, grade_text, pin = parts
        key, grade_key = fold(name), fold(grade_text)
        if not name or len(name) > 24:
            problems.append(f"Dòng {number}: tên trống hoặc dài quá 24 ký tự")
            continue
        if not re.fullmatch(r"[0-9]{4,6}", pin):
            problems.append(f"Dòng {number}: PIN phải là 4 đến 6 chữ số")
            continue
        if grade_key in ("bo me", "parent", "phu huynh"):
            grade = None
        elif re.fullmatch(r"(lop )?[1-9]", grade_key):
            grade = int(grade_key[-1])
        else:
            problems.append(f"Dòng {number}: lớp phải từ 1 đến 9 (hoặc bố mẹ)")
            continue
        if key in people:
            problems.append(f"Dòng {number}: tên {name} bị trùng")
            continue
        people[key] = {"name": name, "grade": grade, "pin": pin}
    if sum(1 for person in people.values() if person["grade"] is None) > 1:
        problems.append("Chỉ được một dòng Bố mẹ")
        people = {k: v for k, v in people.items() if v["grade"] is not None}
    return people, problems


def read_key(key_file):
    try:
        match = KEY_PATTERN.search(key_file.read_text(encoding="utf-8"))
    except OSError:
        return None
    return match.group(0) if match else None


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class Family:
    def __init__(self, pin_file=DEFAULT_PIN_FILE, key_file=DEFAULT_KEY_FILE, state_dir=DEFAULT_STATE_DIR, clock=time.time):
        self.pin_file, self.key_file, self.state_dir, self.clock = Path(pin_file), Path(key_file), Path(state_dir), clock
        self.lock = threading.RLock()
        self.ids_path = self.state_dir / "learners.json"
        self.sessions_path = self.state_dir / "sessions.json"
        self.progress_path = self.state_dir / "gold-relay.json.progress"
        self.ids = self._load(self.ids_path, dict(LEGACY_IDS))
        self.sessions = self._load(self.sessions_path, {})
        self.progress = self._load(self.progress_path, {})
        self.fails = {}
        self.ai_day, self.ai_count = None, 0
        self._mtime, self._people, self.problems = None, {}, []

    @staticmethod
    def _load(path, default):
        try:
            value = json.loads(path.read_text(encoding="utf-8"))
            return value if isinstance(value, dict) else default
        except (OSError, ValueError):
            return default

    # ----- people -----
    def people(self):
        """Reloads the PIN file when it changed. Returns {id: {id, name, grade, pin}} (parent under "parent")."""
        with self.lock:
            try:
                stamp = self.pin_file.stat().st_mtime_ns
            except OSError:
                self._mtime, self._people, self.problems = None, {}, ["Chưa có file mã PIN"]
                return {}
            if stamp == self._mtime:
                return self._people
            parsed, self.problems = parse_pins(self.pin_file.read_text(encoding="utf-8"))
            people, changed = {}, False
            for key, person in parsed.items():
                if person["grade"] is None:
                    people[PARENT] = {"id": PARENT, **person}
                    continue
                pid = self.ids.get(key)
                if pid is None:
                    used = set(self.ids.values())
                    pid = next(f"u{n}" for n in range(1, 10000) if f"u{n}" not in used)
                    self.ids[key], changed = pid, True
                people[pid] = {"id": pid, **person}
            if changed:
                write_private(self.ids_path, json.dumps(self.ids, ensure_ascii=False, indent=1))
            self._mtime, self._people = stamp, people
            return people

    def learners(self):
        return [{"id": p["id"], "name": p["name"], "grade": p["grade"]}
                for p in self.people().values() if p["grade"] is not None]

    def add_learner(self, name, grade, pin):
        if not isinstance(name, str) or type(grade) is not int or grade not in GRADES:
            raise ValueError("invalid")
        if not isinstance(pin, str) or not re.fullmatch(r"[0-9]{4,6}", pin):
            raise ValueError("invalid")
        name = name.strip()
        if not name or len(name) > 24 or "|" in name or "#" == name[0] or any(not ch.isprintable() for ch in name):
            raise ValueError("invalid")
        key = fold(name)
        if not key or key in ("parent", "bo me", "phu huynh"):
            raise ValueError("invalid")
        with self.lock:
            current = self.pin_file.read_text(encoding="utf-8")
            people, problems = parse_pins(current)
            if problems:
                raise OSError("Invalid roster")
            if key in people:
                raise ValueError("duplicate")
            write_private(self.pin_file, current.rstrip("\n") + f"\n{name} | {grade} | {pin}\n")
            self._mtime = None
            return self.learners()

    def grade_of(self, pid):
        person = self.people().get(pid)
        return person["grade"] if person else None

    @staticmethod
    def _pin_mark(person):
        return hashlib.sha256(("pin|" + person["id"] + "|" + person["pin"]).encode()).hexdigest()[:16]

    # ----- sign in -----
    def change_pin(self, authorization, body):
        """Rotate only the signed-in learner's PIN and revoke even sessions from older PINs."""
        with self.lock:
            who = self.whoami(authorization)
            if not who or who == PARENT:
                return 403, {"error": "Forbidden"}
            if not isinstance(body, dict) or set(body) != {"current", "new"}:
                return 400, {"error": "Invalid"}
            new = body["new"]
            if not isinstance(new, str) or not re.fullmatch(r"[0-9]{4,6}", new) or new == body["current"]:
                return 400, {"error": "Invalid"}
            person = self.people()[who]
            status, result = self._verify_pin(who, body["current"])
            if status != 200:
                return status, result
            lines = self.pin_file.read_text(encoding="utf-8").splitlines(keepends=True)
            if self.problems or self.pin_file.stat().st_mtime_ns != self._mtime:
                return 409, {"error": "Reload"}
            for i, line in enumerate(lines):
                if line.lstrip().startswith("#") or "|" not in line:
                    continue
                if fold(line.split("|")[0].strip()) == fold(person["name"]):
                    lines[i] = line.rsplit("|", 1)[0] + "| " + new + ("\n" if line.endswith("\n") else "")
                    break
            else:
                return 409, {"error": "Reload"}
            remaining = {k: v for k, v in self.sessions.items() if v["who"] != who}
            write_private(self.sessions_path, json.dumps(remaining))
            self.sessions = remaining
            write_private(self.pin_file, "".join(lines))
            self._mtime = None
            return self.login(who, new)

    def _verify_pin(self, who, pin):
        """Returns (status, payload). 200 internal person record; 401 wrong; 423 locked {seconds}; 404 unknown person."""
        with self.lock:
            person = self.people().get(who) if isinstance(who, str) else None
            if person is None:
                return 404, {"error": "Unknown"}
            now = self.clock()
            fails, until = self.fails.get(who, (0, 0))
            if until > now:
                return 423, {"error": "Locked", "seconds": int(until - now) + 1}
            if not isinstance(pin, str) or not hmac.compare_digest(pin.encode(), person["pin"].encode()):
                fails += 1
                self.fails[who] = (0, now + LOCK_SECONDS) if fails >= MAX_FAILS else (fails, 0)
                return 401, {"error": "Wrong PIN", "left": max(0, MAX_FAILS - fails) if fails < MAX_FAILS else 0}
            self.fails.pop(who, None)
            return 200, person

    def login(self, who, pin):
        with self.lock:
            status, person = self._verify_pin(who, pin)
            if status != 200:
                return status, person
            token = secrets.token_urlsafe(32)
            digest = hashlib.sha256(token.encode()).hexdigest()
            self.sessions = {**self.sessions, digest: {"who": who, "mark": self._pin_mark(person),
                                                       "since": datetime.now(timezone.utc).isoformat()}}
            write_private(self.sessions_path, json.dumps(self.sessions))
            return 200, {"token": token, "who": who}

    def whoami(self, authorization):
        """Person id behind a Bearer session token, or None (unknown token, PIN changed, line removed)."""
        if not authorization or not authorization.startswith("Bearer "):
            return None
        token = authorization[7:]
        if not re.fullmatch(r"[A-Za-z0-9_-]{43}", token):
            return None
        with self.lock:
            row = self.sessions.get(hashlib.sha256(token.encode()).hexdigest())
            person = row and self.people().get(row["who"])
            if not person or not hmac.compare_digest(row["mark"], self._pin_mark(person)):
                return None
            return person["id"]

    def can_read(self, who, pid):
        return who is not None and (who == pid or who == PARENT)

    # ----- progress -----
    def get_progress(self, pid):
        with self.lock:
            return self.progress.get(pid, {"revision": 0, "profile": None})

    def save_progress(self, pid, payload, profile_fields, validate_snapshot):
        if (not isinstance(payload, dict) or payload.keys() != {"revision", "profile", "summary"}
                or type(payload["revision"]) is not int or payload["revision"] < 0
                or not isinstance(payload["profile"], dict) or payload["profile"].keys() != profile_fields.keys()
                or any(type(payload["profile"][k]) is not t for k, t in profile_fields.items())):
            raise ValueError("Invalid progress")
        validate_snapshot(pid, payload["summary"], GRADE_PREFIXES[self.grade_of(pid)])
        with self.lock:
            previous = self.progress.get(pid, {"revision": 0})
            if previous.get("profile") == payload["profile"] and previous.get("snapshot") == payload["summary"]:
                return previous
            if payload["revision"] != previous["revision"]:
                return None
            record = {"revision": previous["revision"] + 1, "profile": payload["profile"],
                      "snapshot": payload["summary"], "updatedAt": datetime.now(timezone.utc).isoformat()}
            records = {**self.progress, pid: record}
            write_private(self.progress_path, json.dumps(records))
            self.progress = records
            return record

    def summaries(self):
        """Gold day summaries of current learners, with their grade, for the weekly report."""
        with self.lock:
            out = []
            for learner in self.learners():
                row = self.progress.get(learner["id"])
                if row and row.get("snapshot"):
                    out.append({**row["snapshot"], "grade": learner["grade"]})
            return {"profiles": out,
                    "updatedAt": {k: v["updatedAt"] for k, v in self.progress.items() if "updatedAt" in v}}

    # ----- Claude API (key stays on this Mac) -----
    local_model = None                  # exact tag of an installed Ollama model (serve-learning.py --model), or None
    local_gate = threading.Semaphore(1)  # one local generation at a time: the Mac also serves the site

    def ai_ready(self):
        return self.local_model is not None or read_key(self.key_file) is not None

    # Qwen sometimes slips Chinese (or other non-Latin) words into a Vietnamese answer, e.g. "Bé giỏi lắm,妈妈 tự hào".
    # Vietnamese uses only Latin letters, so any of these scripts means the answer is broken: retry once, then fail.
    FOREIGN_SCRIPT = re.compile("[\u0400-\u04ff\u0e00-\u0e7f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff"
                                "\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]")
    LOCAL_TRIES = 2

    @staticmethod
    def clean_local(text):
        """Small local models add markdown and sometimes a <think> block; the app shows plain text."""
        text = re.sub(r"<think>.*?</think>", "", text, flags=re.S)
        text = re.sub(r"\*\*|__|^#+\s*", "", text, flags=re.M)
        text = re.sub(r"\n{3,}", "\n\n", text).strip()
        return text[:1].upper() + text[1:]

    def local_call(self, system, user, max_tokens, opener=None):
        if not self.local_model:
            return 503, {"error": "nolocal"}
        if not self.local_gate.acquire(timeout=60):
            return 429, {"error": "rate"}
        try:
            body = {"model": self.local_model, "stream": False, "think": False, "keep_alive": "30m",
                    "options": {"temperature": 0.3, "num_predict": max_tokens},
                    "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}]}
            request = Request(LOCAL_AI_URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            client = opener or build_opener(ProxyHandler({}), NoRedirect())
            for _ in range(self.LOCAL_TRIES):
                with client.open(request, timeout=120) as response:
                    result = json.loads(response.read(256 * 1024))
                text = self.clean_local(str((result.get("message") or {}).get("content", "")))
                if not self.FOREIGN_SCRIPT.search(text):
                    break
            else:
                text = ""  # every try mixed in another script: "auto" falls back to Claude, "local" reports an error
        except Exception:  # Ollama stopped, model missing, timeout
            return 502, {"error": "local"}
        finally:
            self.local_gate.release()
        return (200, {"text": text, "engine": "local"}) if text else (502, {"error": "local"})

    def ai_call(self, system, user, max_tokens, opener=None, engine="auto", local_opener=None):
        """engine: "local" = Ollama only, "claude" = Claude only, "auto" = Ollama first, Claude if it fails."""
        if engine in ("auto", "local") and self.local_model:
            status, payload = self.local_call(system, user, max_tokens, opener=local_opener)
            if status == 200 or engine == "local":
                return status, payload
        elif engine == "local":
            return 503, {"error": "nolocal"}
        key = read_key(self.key_file)
        if not key:
            return 503, {"error": "nokey"}
        with self.lock:
            day = datetime.now().date().isoformat()
            if self.ai_day != day:
                self.ai_day, self.ai_count = day, 0
            if self.ai_count >= AI_DAILY_LIMIT:
                return 429, {"error": "limit"}
            self.ai_count += 1
        body = {"model": AI_MODEL, "max_tokens": max_tokens, "system": system,
                "messages": [{"role": "user", "content": user}]}
        request = Request("https://api.anthropic.com/v1/messages", data=json.dumps(body).encode(), headers={
            "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01"})
        client = opener or build_opener(ProxyHandler({}), NoRedirect())
        try:
            with client.open(request, timeout=75) as response:
                result = json.loads(response.read(256 * 1024))
        except Exception as error:  # urllib raises HTTPError (with .code) or URLError
            code = getattr(error, "code", None)
            return 502, {"error": "auth" if code in (401, 403) else "rate" if code == 429 else "upstream"}
        text = "".join(b.get("text", "") for b in result.get("content", []) if b.get("type") == "text")
        return 200, {"text": text, "engine": "claude"}

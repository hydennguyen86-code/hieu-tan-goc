#!/usr/bin/env python3
"""Serve the learning app on loopback for a Cloudflare Access-protected tunnel."""

import argparse
import hashlib
import importlib.util
import json
import re
import threading
from datetime import datetime, timezone
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


APP_ROOT = Path(__file__).resolve().parent
DEFAULT_CLAUDE_MODEL = "claude-sonnet-5-5"
DEFAULT_GOLD_CONFIG = Path.home() / ".config" / "hieu-tan-goc" / "gold-relay.json"
GOLD_SPEC = importlib.util.spec_from_file_location("gold_relay", APP_ROOT / "gold-relay.py")
gold = importlib.util.module_from_spec(GOLD_SPEC)
GOLD_SPEC.loader.exec_module(gold)
ANALYSIS_SPEC = importlib.util.spec_from_file_location("local_analysis", APP_ROOT / "local_analysis.py")
local_analysis = importlib.util.module_from_spec(ANALYSIS_SPEC)
ANALYSIS_SPEC.loader.exec_module(local_analysis)
FAMILY_SPEC = importlib.util.spec_from_file_location("family", APP_ROOT / "family.py")
family = importlib.util.module_from_spec(FAMILY_SPEC)
FAMILY_SPEC.loader.exec_module(family)

ASSETS = re.compile(
    r"/(?:css/[a-z0-9-]+\.css|js/(?:labs/)?[a-z0-9-]+\.js|js/synthesis/(?:index|g(?:[1-9]|1[0-2]))\.js|lessons/(?:manifest|meta|offline-versions)\.js|"
    r"lessons/[a-z0-9]+(?:-[a-z0-9]+)*/(?:lesson|widgets)\.js|exams/[a-z0-9]+(?:-[a-z0-9]+)*\.js|drills/[a-z0-9]+(?:-[a-z0-9]+)*\.js|"
    r"img/(?:ai|commons)/[a-z0-9]+(?:-[a-z0-9]+)*/[a-z0-9]+(?:-[a-z0-9]+)*\.jpg|"
    r"img/tranh/[a-z0-9]+(?:-[a-z0-9]+)*/[a-z0-9]+(?:-[a-z0-9]+)*-[0-9]{3,4}\.webp|"
    r"vendor/ts-fsrs\.umd\.js|fonts/be-vietnam-pro-(?:latin|latin-ext|vietnamese)-[0-9]{3}-normal\.woff2)"
)
CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".woff2": "font/woff2",
    ".jpg": "image/jpeg",
    ".webp": "image/webp",
}
GOLD_PATHS = {gold.SUMMARY_PATH, *gold.PROFILE_PATHS}
PROGRESS_PATHS = {"/api/progress/" + profile: profile for profile in gold.PROFILES}
PROFILE_FIELDS = {
    "unlockAll": bool, "lessons": dict, "cards": dict, "days": dict, "log": list,
    "guard": dict, "mistakes": list, "badges": dict, "pending": dict, "drill": dict,
    "mock": dict,   # monthly mock exams (js/mock-exams.js); must match PROGRESS_FIELDS in js/gold-sync.js
    "today": dict,  # "Hôm nay học gì?" follow-ups (js/today.js)
}
PROGRESS_LIMIT = 1024 * 1024


class HostedRelay(gold.GoldRelay):
    def __init__(self, config_path):
        super().__init__(config_path)
        self.progress_path = config_path.with_name(config_path.name + ".progress")
        self.progress = json.loads(self.progress_path.read_text(encoding="utf-8")) if self.progress_path.exists() else {}

    def get_progress(self, profile):
        with self.lock:
            return self.progress.get(profile, {"revision": 0, "profile": None})

    def save_progress(self, profile, payload):
        if (not isinstance(payload, dict) or payload.keys() != {"revision", "profile", "summary"}
            or type(payload["revision"]) is not int or payload["revision"] < 0
            or not isinstance(payload["profile"], dict) or payload["profile"].keys() != PROFILE_FIELDS.keys()
            or any(type(payload["profile"][key]) is not expected for key, expected in PROFILE_FIELDS.items())):
            raise ValueError("Invalid progress")
        gold.validate_snapshot(profile, payload["summary"])
        with self.lock:
            previous = self.progress.get(profile, {"revision": 0})
            if previous.get("profile") == payload["profile"] and previous.get("snapshot") == payload["summary"]:
                return previous
            if payload["revision"] != previous["revision"]:
                return None
            record = {"revision": previous["revision"] + 1, "profile": payload["profile"],
                      "snapshot": payload["summary"], "updatedAt": datetime.now(timezone.utc).isoformat()}
            records = {**self.progress, profile: record}
            gold.write_private_json(self.progress_path, records)
            self.progress = records
            return record

    def get(self, profile_id=None):
        with self.lock:
            records = {**self.records, **self.progress}
            if profile_id:
                row = records.get(profile_id)
                return {key: row[key] for key in ("snapshot", "updatedAt")} if row else None
            return {"profiles": [records[key]["snapshot"] for key in gold.PROFILES if key in records],
                    "updatedAt": {key: row["updatedAt"] for key, row in records.items()}}


def reject_constant(value):
    raise ValueError("Invalid JSON constant")


def public_origin(value):
    url = urlsplit(value)
    authority = r"[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?"
    if (
        url.scheme != "https"
        or not re.fullmatch(authority, url.netloc)
        or url.path not in ("", "/")
        or url.query
        or url.fragment
        or any(ch.isspace() for ch in value)
    ):
        raise argparse.ArgumentTypeError("Use an HTTPS origin, such as https://learn.example.com")
    try:
        port = url.port
    except ValueError as error:
        raise argparse.ArgumentTypeError("Invalid HTTPS port") from error
    return f"https://{url.hostname}" + (f":{port}" if port and port != 443 else "")


def etag_matches(header_values, etag):
    """Weak ETag comparison for If-None-Match (RFC 9110 §13.1.2), including Cloudflare W/ tags."""
    target = etag.removeprefix("W/")
    for raw in header_values:
        for part in raw.split(","):
            token = part.strip()
            if token == "*":
                return True
            if target.startswith('"') and token.removeprefix("W/") == target:
                return True
    return False


def asset_path(root, request_target):
    request_path = request_target.partition("?")[0]
    if request_path == "/":
        request_path = "/index.html"
    if request_path != "/index.html" and ASSETS.fullmatch(request_path) is None:
        return None
    candidate = root / request_path[1:]
    try:
        # Only serve the declared folder entries. Refuse symlinks anywhere in their path.
        return candidate if candidate.resolve(strict=True) == candidate and candidate.is_file() else None
    except (OSError, RuntimeError):
        return None


class LearningHandler(gold.GoldHandler):
    # ----- family mode: one PIN per person, sessions, server-held API key (family.py) -----
    def family_route(self):
        """Handles /api/* when the server runs in family mode. Returns False for non-API paths."""
        fam = self.server.family
        path = self.path.partition("?")[0]
        if not path.startswith("/api/"):
            return False
        origins = self.headers.get_all("Origin", [])
        if ((origins and origins != [self.server.public_origin])
                or self.headers.get("Sec-Fetch-Site") not in (None, "same-origin")
                or (self.command != "GET" and origins != [self.server.public_origin])):
            self.respond(403, {"error": "Origin refused"})
            return True
        if path == "/api/family" and self.command == "GET":
            self.respond(200, {"learners": fam.learners(), "ai": fam.ai_ready(), "aiLocal": fam.local_model is not None})
            return True
        if path == "/api/login" and self.command == "POST":
            body = self.json_body(1024)
            if body is None:
                return True
            if not isinstance(body, dict):
                self.respond(400, {"error": "Invalid body"})
                return True
            status, payload = fam.login(body.get("who"), body.get("pin"))
            self.respond(status, payload)
            return True
        who = fam.whoami(self.headers.get("Authorization"))
        if who is None:
            self.respond(401, {"error": "Unauthorized"})
            return True
        if path == "/api/learner-pin" and self.command == "POST":
            body = self.json_body(1024)
            if body is not None:
                try:
                    self.respond(*fam.change_pin(self.headers.get("Authorization"), body))
                except OSError:
                    self.respond(503, {"error": "PIN change unavailable"})
            return True
        if path == "/api/learners" and self.command == "POST":
            if who != family.PARENT:
                self.respond(403, {"error": "Unauthorized"})
                return True
            body = self.json_body(1024)
            if body is None:
                return True
            if not isinstance(body, dict):
                self.respond(400, {"error": "invalid"})
                return True
            try:
                roster = fam.add_learner(body.get("name"), body.get("grade"), body.get("pin"))
            except ValueError as error:
                code = str(error)
                self.respond(409 if code == "duplicate" else 400, {"error": code})
            except OSError:
                self.respond(503, {"error": "unavailable"})
            else:
                self.respond(201, {"learners": roster})
            return True
        if path.startswith("/api/progress/") and self.command in ("GET", "PUT"):
            pid = path[len("/api/progress/"):]
            if pid == family.PARENT or pid not in fam.people():
                self.respond(404, {"error": "Not found"})
            elif self.command == "GET":
                if not fam.can_read(who, pid):
                    self.respond(401, {"error": "Unauthorized"})
                else:
                    record = fam.get_progress(pid)
                    self.respond(200, {key: record[key] for key in ("revision", "profile")})
            elif who != pid:
                self.respond(401, {"error": "Unauthorized"})
            else:
                payload = self.json_body(PROGRESS_LIMIT)
                if payload is None:
                    return True
                try:
                    record = fam.save_progress(pid, payload, PROFILE_FIELDS, gold.validate_snapshot)
                except (ValueError, KeyError, TypeError, RecursionError):
                    self.respond(400, {"error": "Invalid progress"})
                except OSError:
                    self.respond(503, {"error": "Could not save progress"})
                else:
                    if record is None:
                        self.respond(409, {"error": "Progress changed on another device"})
                    else:
                        self.respond(200, {"revision": record["revision"]})
            return True
        if path == "/api/gold" and self.command == "GET":
            self.respond(200, fam.summaries()) if who == family.PARENT else self.respond(401, {"error": "Unauthorized"})
            return True
        if path == "/api/ai" and self.command == "POST":
            body = self.json_body(family.AI_MAX_BODY)
            if body is None:
                return True
            if (not isinstance(body, dict) or not isinstance(body.get("system"), str) or not isinstance(body.get("user"), str)
                    or type(body.get("max_tokens")) is not int or not 1 <= body["max_tokens"] <= 1000):
                self.respond(400, {"error": "Invalid body"})
                return True
            engine = body.get("engine", "auto")
            if engine not in family.AI_ENGINES:
                self.respond(400, {"error": "Invalid body"})
                return True
            status, payload = fam.ai_call(body["system"], body["user"], body["max_tokens"], engine=engine)
            self.respond(status, payload)
            return True
        if path == "/api/analysis" and self.command == "POST":
            if who != family.PARENT:
                self.respond(401, {"error": "Unauthorized"})
                return True
            local = parse_qs(urlsplit(self.path).query).get("provider") == ["ollama"] and fam.local_model is not None
            key = family.read_key(fam.key_file)
            if not key and not local:
                self.respond(503, {"error": "Provider not configured"})
                return True
            if not self.server.analysis_lock.acquire(blocking=False):
                self.respond(429, {"error": "Analysis already running"})
                return True
            try:
                report = (local_analysis.analyze(fam.summaries(), fam.local_model) if local
                          else local_analysis.analyze(fam.summaries(), DEFAULT_CLAUDE_MODEL, "claude", key))
            except ValueError as error:
                self.respond(409 if str(error) == "empty" else 503, {"error": "Analysis unavailable"})
            except (OSError, RuntimeError, KeyError, TypeError, IndexError):
                self.respond(503, {"error": "Analysis unavailable"})
            else:
                self.respond(200, report)
            finally:
                self.server.analysis_lock.release()
            return True
        self.respond(404, {"error": "Not found"})
        return True

    def json_body(self, limit):
        """Reads one JSON body; responds with an error and returns None when it is unusable."""
        lengths = self.headers.get_all("Content-Length", [])
        if (len(lengths) != 1 or not re.fullmatch(r"[0-9]{1,12}", lengths[0])
                or self.headers.get("Transfer-Encoding") or self.headers.get_content_type() != "application/json"):
            self.respond(400, {"error": "Invalid body"})
            return None
        if int(lengths[0]) > limit:
            self.respond(413, {"error": "Body too large"})
            return None
        try:
            return json.loads(self.rfile.read(int(lengths[0])), parse_constant=reject_constant)
        except (ValueError, RecursionError, TimeoutError):
            self.respond(400, {"error": "Invalid body"})
            return None

    def do_GET(self):
        if getattr(self.server, "family", None) and self.family_route():
            return
        if self.path in PROGRESS_PATHS:
            self.progress_route()
        elif self.path.partition("?")[0] in GOLD_PATHS:
            self.gold_route()
        else:
            self.serve_asset()

    def do_HEAD(self):
        self.serve_asset()

    def do_PUT(self):
        if getattr(self.server, "family", None):
            if not self.family_route():
                self.respond(404, {"error": "Not found"})
            return
        if self.path in PROGRESS_PATHS:
            self.progress_route()
        else:
            self.gold_route()

    def progress_route(self):
        relay = self.server.relay
        profile = PROGRESS_PATHS[self.path]
        if not relay:
            self.respond(404, {"error": "Progress not configured"})
            return
        origins = self.headers.get_all("Origin", [])
        if (not self.server.public_origin or (origins and origins != [self.server.public_origin])
            or self.headers.get("Sec-Fetch-Site") not in (None, "same-origin")
            or (self.command == "PUT" and origins != [self.server.public_origin])):
            self.respond(403, {"error": "Origin refused"})
            return
        authorization = self.headers.get("Authorization")
        # The parent token may READ a child's progress (skills and mistakes on the Parents page). Only the child's
        # own device token may write it.
        if not (relay.authorized(authorization, profile)
                or (self.command == "GET" and relay.authorized(authorization, "parent"))):
            self.respond(401, {"error": "Unauthorized"})
            return
        if self.command == "GET":
            record = relay.get_progress(profile)
            self.respond(200, {key: record[key] for key in ("revision", "profile")})
            return
        lengths = self.headers.get_all("Content-Length", [])
        if (len(lengths) != 1 or not re.fullmatch(r"[0-9]{1,12}", lengths[0])
            or self.headers.get("Transfer-Encoding") or self.headers.get_content_type() != "application/json"):
            self.respond(400, {"error": "Invalid body"})
            return
        length = int(lengths[0])
        if length > PROGRESS_LIMIT:
            self.respond(413, {"error": "Progress too large"})
            return
        try:
            payload = json.loads(self.rfile.read(length), parse_constant=reject_constant)
            record = relay.save_progress(profile, payload)
        except (ValueError, RecursionError, TimeoutError):
            self.respond(400, {"error": "Invalid progress"})
        except OSError:
            self.respond(503, {"error": "Could not save progress"})
        else:
            if record is None:
                self.respond(409, {"error": "Progress changed on another device"})
            else:
                self.respond(200, {"revision": record["revision"]})

    def do_OPTIONS(self):
        self.send_error(405)

    def do_POST(self):
        if getattr(self.server, "family", None):
            if not self.family_route():
                self.respond(404, {"error": "Not found"})
            return
        target = urlsplit(self.path)
        if target.path != "/api/analysis" or not self.server.relay:
            self.respond(404, {"error": "Not found"})
            return
        if not self.server.public_origin or self.headers.get_all("Origin", []) != [self.server.public_origin]:
            self.respond(403, {"error": "Origin refused"})
            return
        if not self.server.relay.authorized(self.headers.get("Authorization"), "parent"):
            self.respond(401, {"error": "Unauthorized"})
            return
        if self.headers.get("Content-Length", "0") != "0" or self.headers.get("Transfer-Encoding"):
            self.respond(400, {"error": "Unexpected body"})
            return
        provider = parse_qs(target.query).get("provider", ["ollama"])
        if len(provider) != 1 or provider[0] not in {"ollama", "claude", "openrouter"}:
            self.respond(400, {"error": "Unknown provider"})
            return
        provider = provider[0]
        settings = getattr(self.server, "providers", {}).get(provider) if provider != "ollama" else None
        if (provider == "ollama" and not self.server.model) or (provider != "ollama" and not settings):
            self.respond(503, {"error": "Provider not configured"})
            return
        if not self.server.analysis_lock.acquire(blocking=False):
            self.respond(429, {"error": "Analysis already running"})
            return
        try:
            records = self.server.relay.get()
            report = (local_analysis.analyze(records, self.server.model) if provider == "ollama"
                      else local_analysis.analyze(records, settings["model"], provider, settings["api_key"]))
        except ValueError as error:
            self.respond(409 if str(error) == "empty" else 503, {"error": "Analysis unavailable"})
        except (OSError, RuntimeError, KeyError, TypeError, IndexError):
            self.respond(503, {"error": "Analysis unavailable"})
        else:
            self.respond(200, report)
        finally:
            self.server.analysis_lock.release()

    def gold_route(self):
        if self.path not in GOLD_PATHS or self.server.relay is None:
            self.respond(404, {"error": "Not found"})
            return
        origins = self.headers.get_all("Origin", [])
        if origins and origins != [self.server.public_origin]:
            self.respond(403, {"error": "Origin refused"})
            return
        if self.headers.get("Sec-Fetch-Site") not in (None, "same-origin"):
            self.respond(403, {"error": "Origin refused"})
            return
        # GoldHandler's standalone transport accepts Origin: null. The hosted
        # transport already checked the exact origin and uses no CORS headers.
        del self.headers["Origin"]
        super().route()

    # Error pages (404 for a lesson file not deployed yet, 405, ...) must not be kept by a cache in front of the
    # server: Cloudflare kept a 404 for a new lesson.js for 4 hours after the file went live (2026-12-06).
    def send_error(self, code, message=None, explain=None):
        self._error_no_store = True
        try:
            super().send_error(code, message, explain)
        finally:
            self._error_no_store = False

    def end_headers(self):
        if getattr(self, "_error_no_store", False):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def serve_asset(self):
        file = asset_path(self.server.app_root, self.path)
        if file is None:
            self.send_error(404)
            return
        try:
            data = file.read_bytes()
        except OSError:
            self.send_error(404)
            return
        etag = f'"{hashlib.sha256(data).hexdigest()[:24]}"'
        cache_control = (
            "private, no-cache"
            if file.name == "index.html"
            else "private, max-age=0, must-revalidate"
        )
        if self.command in ("GET", "HEAD") and etag_matches(self.headers.get_all("If-None-Match", []), etag):
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache_control)
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("X-Frame-Options", "DENY")
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Content-Type", CONTENT_TYPES[file.suffix])
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", cache_control)
        self.send_header("ETag", etag)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.end_headers()
        if self.command == "GET":
            self.wfile.write(data)


def provider_settings(path):
    if not path.exists():
        return {}
    if path.stat().st_mode & 0o077:
        raise ValueError("AI config must be private (0600)")
    config = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(config, dict) or set(config) - {"claude", "openrouter"}:
        raise ValueError("Invalid AI provider config")
    for provider, value in config.items():
        if not isinstance(value, dict):
            raise ValueError("Invalid AI provider settings")
        if provider == "claude":
            value.setdefault("model", DEFAULT_CLAUDE_MODEL)
        if not all(
            isinstance(value.get(field), str) and value[field].strip()
            and not any(char.isspace() for char in value[field]) for field in ("model", "api_key")
        ):
            raise ValueError("Invalid AI provider settings")
    return config


class LearningServer(ThreadingHTTPServer):
    # A page load asks for a few hundred lesson files at once. The default listen backlog (5) drops or resets
    # connections under that burst on Linux; a larger queue lets them wait their turn.
    request_queue_size = 128
    daemon_threads = True


def create_server(port=8875, *, root=APP_ROOT, origin=None, gold_config=DEFAULT_GOLD_CONFIG, model=None, providers=None, family_files=None):
    relay = None
    if gold_config and gold_config.is_file() and not family_files:
        relay = HostedRelay(gold_config)
    server = LearningServer(("127.0.0.1", port), LearningHandler)
    server.app_root = root.resolve()
    server.public_origin = origin
    server.relay = relay
    server.model = model
    server.providers = providers or {}
    server.analysis_lock = threading.Lock()
    server.family = family.Family(**family_files) if family_files else None
    if server.family:
        server.family.local_model = model   # --model: the same local Ollama model answers the in-app AI (/api/ai)
    if server.family and not origin:
        raise ValueError("Family mode needs --public-origin")
    return server


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8875)
    parser.add_argument("--public-origin", type=public_origin)
    parser.add_argument("--gold-config", type=Path, default=DEFAULT_GOLD_CONFIG)
    parser.add_argument("--model", help="Exact tag of an installed local Ollama model")
    parser.add_argument("--ai-config", type=Path, default=DEFAULT_GOLD_CONFIG.with_name("ai-providers.json"))
    parser.add_argument("--family", action="store_true",
                        help="Family mode: PINs from ~/Smartlearn/MA-PIN.txt, Claude key from ~/Smartlearn/API-KEY.txt")
    parser.add_argument("--pin-file", type=Path, default=family.DEFAULT_PIN_FILE)
    parser.add_argument("--key-file", type=Path, default=family.DEFAULT_KEY_FILE)
    parser.add_argument("--state-dir", type=Path, default=family.DEFAULT_STATE_DIR)
    args = parser.parse_args()
    files = None
    if args.family:
        for created in family.create_files(args.pin_file, args.key_file):
            print(f"Created {created}", flush=True)
        files = {"pin_file": args.pin_file, "key_file": args.key_file, "state_dir": args.state_dir}
    try:
        with create_server(args.port, origin=args.public_origin, gold_config=args.gold_config, model=args.model,
                           providers=provider_settings(args.ai_config), family_files=files) as server:
            print(f"Learning app listening on http://127.0.0.1:{server.server_port}", flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (OSError, ValueError) as error:
        parser.exit(1, f"Learning origin: {error}\n")


if __name__ == "__main__":
    main()

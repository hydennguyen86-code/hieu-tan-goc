#!/usr/bin/env python3
"""Private, loopback-only relay for daily Gold summaries."""

import argparse
import hmac
import json
import os
import re
import secrets
import tempfile
import threading
from datetime import date, datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PROFILES = ("p3", "p7")
ROLES = ("parent", *PROFILES)
LESSON_PREFIXES = {"p3": ("m3-", "s3-"), "p7": ("p7-", "c7-", "m7-", "b7-")}
SUMMARY_PATH = "/api/gold"
PROFILE_PATHS = {f"{SUMMARY_PATH}/{profile}": profile for profile in PROFILES}
MAX_BODY = 128 * 1024
MAX_DAYS = 366
COUNT_FIELDS = {"steps", "reviews", "lessons", "answers"}
LESSON_ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*", re.ASCII)
TOKEN = re.compile(r"[A-Za-z0-9_-]{43}", re.ASCII)


def validate_snapshot(profile_id, snapshot, prefixes=None):
    if (
        not isinstance(snapshot, dict)
        or snapshot.keys() != {"id", "target", "days"}
        or snapshot["id"] != profile_id
        or type(snapshot["target"]) is not int
        or snapshot["target"] not in (3, 5)
    ):
        raise ValueError("Invalid snapshot")

    days = snapshot["days"]
    if not isinstance(days, dict) or len(days) > MAX_DAYS:
        raise ValueError("Invalid days")

    seen_medals = set()
    for key, entry in days.items():
        if date.fromisoformat(key).isoformat() != key:
            raise ValueError("Invalid day")
        if not isinstance(entry, dict) or entry.keys() != COUNT_FIELDS | {"medals"}:
            raise ValueError("Invalid daily activity")
        for field in COUNT_FIELDS:
            if type(entry[field]) is not int or not 0 <= entry[field] <= 1_000_000:
                raise ValueError("Invalid daily count")
        medals = entry["medals"]
        if not isinstance(medals, list) or len(medals) > 512:
            raise ValueError("Invalid medals")
        for medal in medals:
            if (
                not isinstance(medal, str)
                or len(medal) > 64
                or LESSON_ID.fullmatch(medal) is None
                or not medal.startswith(prefixes or LESSON_PREFIXES[profile_id])
                or medal in seen_medals
            ):
                raise ValueError("Invalid medal")
            seen_medals.add(medal)


def snapshot_path(config_path):
    return config_path.with_name(config_path.name + ".summaries")


def write_private_json(path, value, *, exclusive=False):
    """Publish a complete 0600 file atomically in the destination directory."""
    fd, temporary = tempfile.mkstemp(prefix="." + path.name + ".", dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as output:
            json.dump(value, output, ensure_ascii=True, separators=(",", ":"))
            output.write("\n")
            output.flush()
            os.fsync(output.fileno())
        if exclusive:
            os.link(temporary, path)
        else:
            os.replace(temporary, path)
    finally:
        Path(temporary).unlink(missing_ok=True)


class GoldRelay:
    def __init__(self, config_path):
        self.tokens = json.loads(config_path.read_text(encoding="utf-8"))
        if (
            not isinstance(self.tokens, dict)
            or self.tokens.keys() != set(ROLES)
            or any(not isinstance(item, str) or TOKEN.fullmatch(item) is None
                   for item in self.tokens.values())
            or len(set(self.tokens.values())) != len(ROLES)
        ):
            raise ValueError("Invalid private relay config")
        self.data_path = snapshot_path(config_path)
        self.lock = threading.Lock()
        self.records = {}
        if self.data_path.exists():
            self.records = json.loads(self.data_path.read_text(encoding="utf-8"))

    def authorized(self, authorization, role):
        if not authorization or not authorization.startswith("Bearer "):
            return False
        token = authorization.removeprefix("Bearer ")
        return TOKEN.fullmatch(token) is not None and hmac.compare_digest(token, self.tokens[role])

    def put(self, profile_id, snapshot):
        validate_snapshot(profile_id, snapshot)
        with self.lock:
            record = self.records.get(profile_id)
            if record and record["snapshot"] == snapshot:
                return record
            record = {
                "snapshot": snapshot,
                "updatedAt": datetime.now(timezone.utc).isoformat(),
            }
            records = {**self.records, profile_id: record}
            write_private_json(self.data_path, records)
            self.records = records
            return record

    def get(self, profile_id=None):
        with self.lock:
            if profile_id:
                return self.records.get(profile_id)
            return {
                "profiles": [self.records[key]["snapshot"] for key in PROFILES if key in self.records],
                "updatedAt": {key: record["updatedAt"] for key, record in self.records.items()},
            }


class GoldHandler(BaseHTTPRequestHandler):
    def log_message(self, _format, *_args):
        """Keep request paths and authentication out of logs."""

    def setup(self):
        super().setup()
        self.connection.settimeout(10)

    def respond(self, status, body=None, *, preflight=False):
        payload = b"" if body is None else json.dumps(body, ensure_ascii=True).encode("utf-8")
        self.send_response(status)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Vary", "Origin")
        self.send_header("X-Content-Type-Options", "nosniff")
        if self.headers.get("Origin") == "null":
            self.send_header("Access-Control-Allow-Origin", "null")
            if preflight:
                self.send_header("Access-Control-Allow-Methods", "GET, PUT, OPTIONS")
                self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
                self.send_header("Access-Control-Max-Age", "600")
        if body is not None:
            self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        if payload:
            self.wfile.write(payload)

    def route(self):
        if self.headers.get("Origin") not in (None, "null"):
            self.respond(403, {"error": "Origin refused"})
            return
        if self.path == SUMMARY_PATH:
            if self.command == "PUT":
                self.respond(405, {"error": "Method not allowed"})
                return
            role = "parent"
        elif self.path in PROFILE_PATHS:
            role = PROFILE_PATHS[self.path]
        else:
            self.respond(404, {"error": "Not found"})
            return

        if self.command == "OPTIONS":
            self.respond(204, preflight=True)
            return
        relay = self.server.relay
        if not relay.authorized(self.headers.get("Authorization"), role):
            self.respond(401, {"error": "Unauthorized"})
            return
        if self.command == "GET":
            record = relay.get(None if role == "parent" else role)
            if record is None:
                self.respond(404, {"error": "No summary received"})
            else:
                self.respond(200, record)
            return

        if self.headers.get_content_type() != "application/json":
            self.respond(415, {"error": "Expected application/json"})
            return
        lengths = self.headers.get_all("Content-Length", [])
        if (
            self.headers.get("Transfer-Encoding")
            or len(lengths) != 1
            or re.fullmatch(r"[0-9]{1,12}", lengths[0]) is None
        ):
            self.respond(400, {"error": "Invalid body length"})
            return
        length = int(lengths[0])
        if length > MAX_BODY:
            self.respond(413, {"error": "Snapshot too large"})
            return
        try:
            snapshot = json.loads(self.rfile.read(length).decode("utf-8"))
            record = relay.put(role, snapshot)
        except (ValueError, RecursionError, TimeoutError):
            self.respond(400, {"error": "Invalid snapshot"})
        except OSError:
            self.respond(503, {"error": "Could not save snapshot"})
        else:
            self.respond(200, {"updatedAt": record["updatedAt"]})

    do_GET = route
    do_PUT = route
    do_OPTIONS = route


def create_server(relay, port):
    server = ThreadingHTTPServer(("127.0.0.1", port), GoldHandler)
    server.relay = relay
    return server


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", type=Path,
                        default=Path.home() / ".config" / "hieu-tan-goc" / "gold-relay.json")
    parser.add_argument("--init", action="store_true", help="Create a private config and exit")
    parser.add_argument("--port", type=int, default=8874)
    args = parser.parse_args()
    try:
        if args.init:
            args.config.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
            write_private_json(args.config, {role: secrets.token_urlsafe(32) for role in ROLES}, exclusive=True)
            print(f"Private relay config created at {args.config}")
            return
        relay = GoldRelay(args.config)
        with create_server(relay, args.port) as server:
            print(f"Gold relay listening on 127.0.0.1:{server.server_port}", flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (OSError, ValueError) as error:
        parser.exit(1, f"Gold relay error: {error}\n")


if __name__ == "__main__":
    main()

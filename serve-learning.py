#!/usr/bin/env python3
"""Serve the learning app on loopback for a Cloudflare Access-protected tunnel."""

import argparse
import json
import importlib.util
import re
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


APP_ROOT = Path(__file__).resolve().parent
DEFAULT_GOLD_CONFIG = Path.home() / ".config" / "hieu-tan-goc" / "gold-relay.json"
GOLD_SPEC = importlib.util.spec_from_file_location("gold_relay", APP_ROOT / "gold-relay.py")
gold = importlib.util.module_from_spec(GOLD_SPEC)
GOLD_SPEC.loader.exec_module(gold)
ANALYSIS_SPEC = importlib.util.spec_from_file_location("local_analysis", APP_ROOT / "local_analysis.py")
local_analysis = importlib.util.module_from_spec(ANALYSIS_SPEC)
ANALYSIS_SPEC.loader.exec_module(local_analysis)

ASSETS = re.compile(
    r"/(?:css/[a-z0-9-]+\.css|js/[a-z0-9-]+\.js|lessons/manifest\.js|"
    r"lessons/[a-z0-9]+(?:-[a-z0-9]+)*/(?:lesson|widgets)\.js|"
    r"vendor/ts-fsrs\.umd\.js)"
)
CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
}
GOLD_PATHS = {gold.SUMMARY_PATH, *gold.PROFILE_PATHS}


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
    def do_GET(self):
        if self.path.partition("?")[0] in GOLD_PATHS:
            self.gold_route()
        else:
            self.serve_asset()

    def do_HEAD(self):
        self.serve_asset()

    def do_PUT(self):
        self.gold_route()

    def do_OPTIONS(self):
        self.send_error(405)

    def do_POST(self):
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
        self.send_response(200)
        self.send_header("Content-Type", CONTENT_TYPES[file.suffix])
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "private, no-store")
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
    for value in config.values():
        if not isinstance(value, dict) or not all(
            isinstance(value.get(field), str) and value[field].strip()
            and not any(char.isspace() for char in value[field]) for field in ("model", "api_key")
        ):
            raise ValueError("Invalid AI provider settings")
    return config


def create_server(port=8875, *, root=APP_ROOT, origin=None, gold_config=DEFAULT_GOLD_CONFIG, model=None, providers=None):
    relay = None
    if gold_config and gold_config.is_file():
        relay = gold.GoldRelay(gold_config)
    server = ThreadingHTTPServer(("127.0.0.1", port), LearningHandler)
    server.app_root = root.resolve()
    server.public_origin = origin
    server.relay = relay
    server.model = model
    server.providers = providers or {}
    server.analysis_lock = threading.Lock()
    return server


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8875)
    parser.add_argument("--public-origin", type=public_origin)
    parser.add_argument("--gold-config", type=Path, default=DEFAULT_GOLD_CONFIG)
    parser.add_argument("--model", help="Exact tag of an installed local Ollama model")
    parser.add_argument("--ai-config", type=Path, default=DEFAULT_GOLD_CONFIG.with_name("ai-providers.json"))
    args = parser.parse_args()
    try:
        with create_server(args.port, origin=args.public_origin, gold_config=args.gold_config, model=args.model, providers=provider_settings(args.ai_config)) as server:
            print(f"Learning app listening on http://127.0.0.1:{server.server_port}", flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (OSError, ValueError) as error:
        parser.exit(1, f"Learning origin: {error}\n")


if __name__ == "__main__":
    main()

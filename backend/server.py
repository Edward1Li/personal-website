"""Local portfolio server. Run with python3 backend/server.py."""
import argparse
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1] / "frontend"
LOCAL = ROOT.parent / "local-preview"
ASSETS = {
    "logo.svg": "image/svg+xml",
    "resume.html": "text/html; charset=utf-8",
    "project.html": "text/html; charset=utf-8",
    "avatar.png": "image/png",
    "index.html": "text/html; charset=utf-8",
    "style.css": "text/css; charset=utf-8",
    "main.js": "text/javascript; charset=utf-8",
    "computer.svg": "image/svg+xml",
    "projects.json": "application/json",
}


def projects():
    return json.loads((ROOT / "projects.json").read_text(encoding="utf-8"))


class Handler(BaseHTTPRequestHandler):
    def respond(self, body, content_type, status=200):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def send_json(self, data, status=200):
        self.respond(json.dumps(data, ensure_ascii=False).encode(), "application/json", status)

    def do_GET(self):
        path = urlsplit(self.path).path
        asset = "index.html" if path == "/" else path[1:]
        if asset in ASSETS:
            content = (ROOT / asset).read_bytes()
            if (LOCAL / "profile.js").is_file():
                if asset == "main.js":
                    content = (LOCAL / "profile.js").read_bytes() + b"\n" + content
                elif asset == "style.css":
                    content += b"\n" + (LOCAL / "profile.css").read_bytes()
                elif asset == "avatar.png":
                    content = (LOCAL / "headshot.png").read_bytes()
            return self.respond(content, ASSETS[asset])
        if path == "/api/health":
            return self.send_json({"status": "ok"})
        if path == "/api/projects":
            return self.send_json(projects())
        if path.startswith("/api/projects/"):
            for project in projects():
                if path == "/api/projects/" + project["id"]:
                    return self.send_json(project)
        self.send_json({"error": "Not found"}, 404)

    do_HEAD = do_GET


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8062)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print(f"Preview http://127.0.0.1:{server.server_port}/", flush=True)
        server.serve_forever()

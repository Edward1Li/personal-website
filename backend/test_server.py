import json
import threading
import unittest
from http.client import HTTPConnection

from server import Handler, ThreadingHTTPServer


class PortfolioTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)

    def get(self, path, expected=200):
        client = HTTPConnection(*self.server.server_address, timeout=3)
        self.addCleanup(client.close)
        client.request("GET", path)
        response = client.getresponse()
        self.assertEqual(response.status, expected)
        return response.read()

    def test_projects(self):
        items = json.loads(self.get("/api/projects"))
        self.assertEqual(items, json.loads(self.get("/projects.json")))
        self.assertEqual(len(items), 5)
        self.assertEqual(len({item["id"] for item in items}), len(items))
        for item in items:
            self.assertEqual(json.loads(self.get("/api/projects/" + item["id"])), item)
            self.assertTrue(item["stack"])
            for section in ("features", "flow"):
                self.assertGreaterEqual(len(item[section]), 3)
                for entry in item[section]:
                    self.assertTrue(entry["zh"] and entry["en"] and entry["name"])
            page = self.get("/project.html?id=" + item["id"])
            self.assertIn(b'<main id="case">', page)
            self.assertNotIn(b"<dialog", page)
            for lang in ("zh", "en"):
                self.assertEqual(len(item[lang]), 2)
                self.assertTrue(all(item[lang]))

    def test_resume_page(self):
        home = self.get("/")
        self.assertNotIn(b'id="cv"', home)
        self.assertEqual(home.count(b'href="resume.html"'), 2)
        self.assertIn(b'href="resume.html"', self.get("/project.html"))
        resume = self.get("/resume.html")
        self.assertIn(b'id="cv"', resume)
        self.assertIn(b'class="btn print"', resume)
        self.assertNotIn(b'id="cards"', resume)

    def test_routes(self):
        self.assertTrue(self.get("/avatar.png").startswith(b"\x89PNG"))
        self.assertIn(b"main.js", self.get("/"))
        self.assertEqual(json.loads(self.get("/api/health"))["status"], "ok")
        for route in ("/api/projects/missing", "/../agent.md", "/.git/config", "/backend/server.py"):
            self.get(route, 404)

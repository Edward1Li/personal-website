# Edward Li · Personal Website

Bilingual portfolio with project details, public repository links and a printable résumé. The frontend uses HTML, CSS, JavaScript and SVG. The local backend uses the Python standard library.

## Run locally

Use Python 3.10 or newer from the repository root.

```sh
python3 backend/server.py
```

Open [the local site](http://127.0.0.1:8062/). Use `--port 8080` to change the port. The server binds to localhost for development.

## Résumé

Open [the standalone résumé](http://127.0.0.1:8062/resume.html) to review project experience and skills or print a PDF. Each project title links to its detail page.

## Project pages

Each card links to a standalone URL such as [Trading System](http://127.0.0.1:8062/project.html?id=trading-system). The shared template renders features, technologies and architecture from the catalog. The selected language persists within the tab. The illustrated avatar lives in `frontend/avatar.png`.

## Layout

- `frontend/` contains the site, artwork and bilingual project catalog.
- `backend/server.py` serves the frontend and a read-only JSON API.
- `backend/test_server.py` checks the routes and catalog.
- [agent.md](agent.md) covers maintenance conventions.
- [skill.md](skill.md) indexes project maintenance and Apple design skills in `.agents/skills/`.

## API

| GET route | Response |
| --- | --- |
| /api/health | Server status |
| /api/projects | Ordered project list |
| /api/projects/trading-system | One project by ID |

Unknown IDs return HTTP 404. The site also supports static hosting of just the `frontend/` directory over HTTP. It falls back to `projects.json` when the API is unavailable. Direct file URLs cannot reliably fetch the catalog.

## Checks

```sh
python3 -m unittest discover -s backend
node --check frontend/main.js
```

Node is optional for syntax checking. No package installation is needed.

## License

[MIT](LICENSE)

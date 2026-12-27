---
name: update-personal-website
description: Update the bilingual project gallery and résumé on Edward Li's personal website and verify both rendering modes.
---

# Update the portfolio

1. Read the current catalog in `frontend/projects.json` and verify the requested facts against the project documentation.
2. Add or edit a record in display order. Give it a unique lowercase slug, a display name, technology tags and two strings per language. The first string appears on the card and résumé, the second on the project page. Omit the URL for private repositories.

```json
{
  "id": "example",
  "name": "Example",
  "tags": ["Python"],
  "stack": ["Python", "SQLite"],
  "features": [],
  "flow": [],
  "zh": ["项目简介", "项目详情"],
  "en": ["Summary", "Details"]
}
```

3. Populate both arrays with at least three entries each. Use `{"name":"采集 / Collection","zh":"采集数据。","en":"Collect data."}` for a bilingual entry. Match the slug to an entry in the artwork map in `frontend/main.js`. Use a 360 × 218 viewBox. Update the expected count in `backend/test_server.py` when adding or removing projects.
4. Run `python3 -m unittest discover -s backend` and `node --check frontend/main.js`.
5. Start `python3 backend/server.py`. Check the list and detail API, both languages, direct project URLs, reload, back and next links, public links, narrow screens and résumé print preview.
6. Run `python3 -m http.server 8063 --bind 127.0.0.1 --directory frontend` to check the static fallback. Compare the cards with the API version.

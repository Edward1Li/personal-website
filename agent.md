# Personal website maintenance

Work from the repository root. The local preview runs with `python3 backend/server.py` on port 8062.

## Content

- Keep project order and stable IDs in `frontend/projects.json`. Both the résumé and gallery use this catalog.
- Keep Chinese and English descriptions equivalent. Use verified facts and distinguish individual work from team contributions.
- Use public GitHub links for public repositories. Keep credentials, private URLs, internal reports and unpublished performance data out of the public tree.

## Implementation

- The Python server exposes an explicit list of assets. Update that list when adding files served by the backend.
- Preserve the static HTTP fallback, keyboard access, responsive layouts and print styles.
- Render catalog strings with DOM text nodes. Reserve inline SVG templates for repository-owned artwork.
- Follow [skill.md](skill.md) for catalog changes. Run the checks in [README.md](README.md) and review staged changes before committing.

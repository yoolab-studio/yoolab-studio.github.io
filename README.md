# YooLab Studio — Portfolio (`yoolab-studio.github.io`)

1. **Edit content only in `data/portfolio.json`** — `meta` holds the studio name, tagline, email (`yoolab.studio@gmail.com`, email only — never a phone number) and section texts; each `sections[].items[]` entry renders one card. No HTML changes are needed.
2. **Item fields**: `id`, `title`, `description`, `tag`, `status` (+ optional `statusLabel`), `price`, `meta`, `url` (`null` = not linked yet, e.g. in-review), `linkLabel`, `featured`, `updated`. `featured: true` gives the card the champagne-gold highlight.
3. **Rules when adding items**: live / approved items only (no unapproved stock, internal documents, chat links, Drive links or personal contact details); external links open in a new tab with `rel="noopener"` only — no other referrer directives.
4. **Deploy**: commit and push to `main` of `yoolab-studio/yoolab-studio.github.io`; GitHub Pages serves the repository root automatically (`index.html`, `styles.css`, `app.js`, `data/portfolio.json`, `favicon.svg`, `og-image.png`).
5. **Preview locally**: run `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/` (content loads via `fetch('./data/portfolio.json', { cache: 'no-store' })`).

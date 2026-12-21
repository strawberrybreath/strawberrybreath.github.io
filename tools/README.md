# tools

Utility scripts that are **not** part of the published site.

## subset-fonts.py

Rebuilds the self-hosted WOFF2 subsets in `assets/fonts/` from the current text of all
`*.html` and `*.js` files:

- `StrawberryKai-Regular/Bold.woff2` — LXGW WenKai 400 / 700 (body text, all characters)
- `StrawberrySerif-SemiBold.woff2` — Noto Serif SC 600 (headings / pull quotes only)
- `PlayfairDisplay-SemiBold.woff2` — Playfair Display 600 (Latin display: wordmark, issue numbers)

**When to run:** after publishing a new article (or editing UI copy) that introduces Chinese
characters not present when the subset was last built. Missing glyphs fall back to the
system serif / kai (readable, but not the intended look).

```bash
pip install fonttools brotli requests beautifulsoup4 lxml
python tools/subset-fonts.py
```

Then bump the `?v=` query string on `assets/css/tokens.css` in all pages so browsers fetch
the new fonts. Source fonts are cached in `.fontwork/` (git-ignored).

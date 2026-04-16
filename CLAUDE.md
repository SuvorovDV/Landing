# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository purpose

A collection of standalone, single-page landing-page demos written in plain HTML/CSS/JS — no build system, no framework, no package manager. Each landing is an independent design exercise sharing no code with the others.

Current landings (each is an `<name>.html` + `<name>.css` + `<name>.js` triple):

- `cyberpunk.html` — "СИНАПС 新宿" neon-bar / Shinjuku 2087 cyberpunk concept (largest, ~640 lines of CSS, glitch effects).
- `meetup.html` — "SIGNAL / MEETUP №7" event landing page.
- `personal-brand.html` — "Никита Ветров" programming-courses personal brand.
- `glamping.html` — "АЛЯ РУС · Усолье" glamping promo (editorial-woodland; Cormorant + Unbounded + Caveat; cream/forest/terracotta palette; canvas embers in hero, IntersectionObserver staggered reveals, ~17 numbered chapters).

Content is in Russian (with some Japanese accents in the cyberpunk one). When editing copy, preserve language and tone.

## Working on a landing

Serve the directory over HTTP and open the page — `file://` will break relative asset loads in some browsers and is what `_shot.py` assumes is *not* used:

```bash
python -m http.server 8765
# then open http://localhost:8765/cyberpunk.html
```

Port `8765` is the convention used by `_shot.py`; keep it if you want the screenshot script to work without edits.

## Screenshots (`_shot.py`)

`_shot.py` is a throwaway Playwright script used to capture hero shots of `cyberpunk.html` into `_hero2.png` and to print bounding boxes for layout debugging. It expects the dev server above to already be running on `:8765`. The `_*.png` files in the repo root are screenshot artifacts, not source assets referenced by the pages — don't wire them into HTML.

Run it with:

```bash
python _shot.py
```

(Requires `pip install playwright && playwright install chromium`.)

## Conventions

- Each landing is fully self-contained — do **not** factor shared CSS/JS across landings unless explicitly asked. The point of the repo is independent design variants.
- No bundler, no transpile step. Use vanilla ES, no imports, no JSX.
- CSS is hand-written (no Tailwind / preprocessors). Custom properties + BEM-ish class naming (`.hero__title`, `.hero__side`, `.info-block`) are used in the cyberpunk landing; match the existing style of whichever file you're editing.

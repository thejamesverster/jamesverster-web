# jamesverster.com

Personal website for James Verster — aspiring engineer.

No location or contact details are published anywhere on the site. If you add
any, add them in `_data/content.yml` — the templates render whatever is there.

Built with [Jekyll](https://jekyllrb.com/), deployed to GitHub Pages by GitHub
Actions on every push to `main`.

## Editing the site

Almost all the text on the site lives in one file:

```
_data/content.yml
```

Change the wording there, commit, and push — the site rebuilds and redeploys
automatically in about a minute. No HTML needed.

Things worth updating as they happen:

| When | What to change in `_data/content.yml` |
|---|---|
| GCSE results (20 Aug 2026) | `qualifications` → the GCSE entry `body` |
| The CNC repo goes public | `portfolio` → item 01 → `link.url`, then delete `link.note` |
| Apprenticeship confirmed | `profile.status` and `qualifications` → engineering study |
| LinkedIn created | `profile.linkedin` — the button appears on its own |

## Running it locally

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open <http://localhost:4000>.

## Layout

```
_config.yml            site settings
_data/content.yml      ← all the copy
_layouts/default.html  page shell
_includes/             head, nav, footer
index.html             the one-page site
cv.html                printable CV at /cv/
404.html
assets/css/main.scss   blueprint theme
assets/js/main.js      scroll reveals, cursor effects, mobile menu
CNAME                  custom domain
.github/workflows/     build + deploy
```

## Domain

`jamesverster.com` is registered at GoDaddy and points at GitHub Pages via the
`CNAME` file plus DNS A/AAAA records on the apex and a `CNAME` record on `www`.

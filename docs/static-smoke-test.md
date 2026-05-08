# NuoRite Static Smoke Test

Last run: 2026-05-08

## File Presence Check

Expected static files:

- `index.html`
- `privacy.html`
- `terms.html`
- `404.html`
- `styles.css`
- `app.js`
- `icon.svg`
- `site.webmanifest`
- `netlify.toml`
- `robots.txt`
- `.nojekyll`

Result:

> All expected static files exist.

## JavaScript Syntax Check

Command:

```powershell
node --check app.js
```

Result:

> Passed.

## Remaining Manual Checks

Automated file checks do not replace browser QA.

Still check manually:

- Desktop layout.
- Mobile layout.
- Three rite flows.
- Local review panel updates.
- Privacy, Terms, and 404 page links.
- No text overlap in hero or modal.

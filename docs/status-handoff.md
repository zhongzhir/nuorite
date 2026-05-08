# NuoRite Status Handoff

Last updated: 2026-05-08

## What Exists

The current project is a static Web MVP for NuoRite.

Core files:

- `index.html`: landing page, three rites, waitlist, feedback, local review panel.
- `styles.css`: responsive visual system and ritual UI styling.
- `assets/hero-nuorite.png`: generated main visual for the first-viewport ritual scene.
- `app.js`: rite flows, local event tracking, fake-door payment tracking, copy actions, review summary.
- `privacy.html`: prototype privacy notice.
- `terms.html`: prototype terms.
- `icon.svg`: original abstract guardian mark.
- `site.webmanifest`: basic PWA metadata.
- `netlify.toml`: Netlify static deploy config.
- `.nojekyll`: GitHub Pages static helper.
- `robots.txt`: indexing allowed.

## Product Scope Implemented

- English-first positioning.
- China / Guizhou origin in the first viewport.
- Protection, cleansing, family blessing, and inner peace as core value pillars.
- Symbolic ritual framing, no supernatural or medical promise.
- Three clickable rites:
  - Night Fire Ritual.
  - Mountain Protection Charm.
  - Cleansing the Bad Air.
- Each rite supports self and family-oriented recipients.
- Each rite produces a disturbance type, guardian, intention, blessing, practical grounding step, and symbolic charm.
- Post-rite actions: save locally, copy blessing, fake-door paid unlock, leave feedback.

## Local Validation Tools

- Waitlist form stores local events.
- Feedback form stores local events.
- Raw local event log can be viewed and copied.
- Review section summarizes local signals:
  - starts,
  - completions,
  - paid clicks,
  - feedback,
  - per-rite counts.

## Current Launch Readiness

Ready for:

- Local review.
- Private prototype sharing after manual phone check.
- Netlify Drop or GitHub Pages static deployment.
- First 5-10 private user tests.
- Static file presence and JavaScript syntax checks have passed.

Not ready for broad public launch:

- Waitlist is local-only.
- Feedback is local-only.
- Analytics are local-only.
- `sitemap.xml` and `robots.txt` are set to `https://nuorite.asia`, but DNS and hosting still need to be connected.
- Privacy/terms are prototype-level.
- No real mobile browser screenshot verification has been completed.
- No PNG icons for older platforms.
- No charm image export yet.
- No real audio yet.

## Latest QA Notes

2026-05-08:

- `app.js` syntax check passed.
- Playwright is not installed in the workspace.
- Edge headless screenshot QA could not run because Edge failed to access profile/cache files in the sandbox.
- Fixed one interaction bug: paid high-resolution charm CTA now records fake payment intent instead of being treated as a normal save.
- Fixed one copy mismatch: Night Fire no longer tells users to tap a drum when that action is not implemented.

## Recommended Next Step

Do a real browser pass before any external sharing.

Minimum checks:

1. Open `index.html` locally.
2. Check desktop layout.
3. Check a narrow mobile viewport.
4. Complete each rite once.
5. Confirm review panel updates.
6. Confirm Privacy and Terms links work.
7. Confirm no text overlap in hero or modal.

Then connect a real waitlist form or deploy privately for manual testing.

## First Morning Decision

When work resumes, decide one of:

1. Deploy static MVP immediately for private review.
2. First do browser visual QA and fix UI issues.
3. Connect a real waitlist/feedback form.
4. Add charm export or sound as a retention/engagement improvement.

Most pragmatic next step:

> Browser visual QA first, then private deployment.

## Heartbeat Work Status

The automation has already advanced the static MVP to a private-test-ready state. Further useful work is now mostly dependent on either:

- real browser visual QA,
- a deployment URL,
- selecting a real waitlist/feedback provider,
- or user review of product direction.

If the user resumes, start from `docs/browser-qa-checklist.md` and `docs/public-launch-blockers.md`.

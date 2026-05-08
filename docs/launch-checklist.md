# NuoRite MVP Launch Checklist

## Current Readiness

The Web MVP is ready for private review as a static local prototype.

Ready:

- Landing page communicates NuoRite in English.
- GitHub Pages compatibility helper `.nojekyll` exists.
- Netlify static deploy config and basic headers exist.
- `robots.txt` allows indexing when publicly deployed.
- `sitemap.xml` is set to `https://nuorite.asia`.
- Static 404 page exists for hosted deployments.
- China / Guizhou origin appears in the first viewport.
- Three rites can be started and completed.
- Each rite supports self or family-oriented recipients.
- Rite completion produces a blessing, practical step, and symbolic charm.
- Fake-door payment clicks are tracked locally.
- Waitlist submissions are tracked locally.
- No paid services, external assets, or copyrighted ritual material are required.
- Prototype privacy and terms pages exist.
- Prototype feedback form exists and stores responses locally.
- Completed rites link directly to feedback.
- Local event log can be copied for prototype review.
- Completed blessings can be copied as text for lightweight sharing.
- Basic mobile/PWA polish is present: manifest, noscript message, focus-visible states, reduced-motion support, wrapped mobile nav.
- Original SVG favicon/app icon exists using the abstract guardian mark.
- Prototype review panel summarizes local events and feedback for private testing.

Not ready for broad public launch:

- Waitlist uses Netlify Forms; verify a live submission after redeploy.
- Analytics are local-only and must be connected to a real analytics tool.
- DNS and hosting still need to be connected for `nuorite.asia`.
- Privacy and terms are prototype-level and should be reviewed before public launch.
- Feedback uses Netlify Forms; verify a live submission after redeploy.
- Review panel is local-only and should be replaced by real analytics after public sharing.
- No mobile browser visual verification has been completed in a real browser.
- No shareable charm export exists yet.
- No PNG app icons exist yet for older platform compatibility.

## Launch Blockers

### 1. Real Waitlist Capture

The current form only writes to browser local storage. Before public sharing, connect one of:

- Tally form.
- Google Form.
- Airtable form.
- Formspree.
- Netlify Forms.

Lowest-friction recommendation:

> Use Tally or Google Forms first, then replace with a native form later.

### 2. Real Analytics

The current event log is useful for local testing but not for public validation.

Connect:

- Cloudflare Web Analytics if hosted on Cloudflare Pages.
- Google Analytics if speed matters more than privacy simplicity.
- Plausible or Umami later if the project becomes more serious.

Minimum events to track:

- Begin a Rite.
- Rite started.
- Rite completed.
- Charm saved.
- Fake-door payment clicked.
- Waitlist submitted.

### 3. Privacy and Safety Text

Before wider sharing, review:

- `/privacy.html`
- `/terms.html` or a simple terms section.

Privacy page should say:

- What is collected.
- Whether intentions are stored.
- That the MVP should not receive sensitive personal details.
- That NuoRite is symbolic and not medical, mental health, religious, or supernatural authority.

### 4. Mobile Verification

Check manually:

- iPhone Safari.
- Android Chrome.
- Desktop Chrome.

Critical checks:

- Hero text fits.
- Ritual modal scrolls.
- Buttons are large enough.
- Hold/tap actions work.
- No text overlaps the hero visual.
- Waitlist form works.

## Next Build Improvements

Priority order:

1. Complete real browser visual QA.
2. Connect a real waitlist form.
3. Connect real analytics.
4. Connect a real feedback form.
5. Add charm image export.
6. Add simple sound toggles for fire, drum, bell, and wind.
7. Add one generated or hand-crafted hero bitmap if needed after visual review.

## First Private Test

Use 5-10 people, not public communities yet. Follow `docs/private-test-script.md`.
Record results with `docs/test-log-template.md`.

Ask them to:

1. Open the page on mobile.
2. Say what they think NuoRite is before clicking.
3. Complete one rite.
4. Say whether they would use it for self, family, home, or not at all.
5. Click any paid feature they would genuinely consider.

Record exact phrases. Do not explain the product first.

## Go / No-Go After Private Test

Continue if:

- Users understand the product within 10-20 seconds.
- At least one rite feels emotionally useful, not only interesting.
- Family blessing increases interest.
- Users want to save charms or return later.

Revise before public launch if:

- Users think it is a game.
- Users think it is a real exorcism service.
- Users only understand it after a long explanation.
- Users like the visuals but do not know when they would use it.

## Current Best Public Test Angle

Lead with:

> A symbolic ritual app from the mountains of China for protection, cleansing, family blessing, and inner peace.

Best first rite to test:

> Night Fire Ritual

Reason:

- Sleep and worry for family are easier to understand than the whole world model.
- It has a clear emotional moment.
- It avoids aggressive exorcism language.

Best second rite:

> Mountain Protection Charm

Reason:

- It can become the most shareable product mechanic.
- It tests whether users value a saved visual artifact.

# NuoRite Public Launch Blockers

These are the remaining blockers before broad public sharing. Private review can happen before these are all solved.

## Must Fix Before Public Sharing

1. Real waitlist capture
   - Current implementation uses Netlify Forms.
   - Verify submissions appear in Netlify Forms after redeploy.

2. Real feedback capture
   - Current implementation uses Netlify Forms.
   - Verify submissions appear in Netlify Forms after redeploy.

3. Real analytics
   - Current analytics are local-only.
   - Recommended first fix: Cloudflare Web Analytics if using Cloudflare Pages, or Google Analytics if speed matters most.

4. Domain hosting connection
   - `sitemap.xml` and `robots.txt` now use `https://nuorite.asia`.
   - The domain still needs DNS records pointing to the selected hosting provider.

5. Browser QA
   - Complete `docs/browser-qa-checklist.md`.
   - Test desktop and mobile viewport.
   - Complete all three rites.

## Should Fix Before Wider Public Sharing

1. Review privacy and terms copy.
2. Add PNG app icons for older platform compatibility.
3. Add shareable charm export.
4. Add basic audio only if it improves the ritual, not as decoration.
5. Replace or upgrade the CSS hero visual only if browser QA shows it is not strong enough.

## Not Blockers

- Full backend.
- User accounts.
- Real payments.
- App Store developer account.
- Paid ads.
- Purchased stock assets.
- Large content library.

## Recommended Order

1. Browser QA.
2. Private deployment.
3. 5-10 private tests.
4. Real waitlist and feedback form.
5. Real analytics.
6. Small public sharing test.

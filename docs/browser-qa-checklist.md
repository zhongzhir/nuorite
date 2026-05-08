# NuoRite Browser QA Checklist

Use this before sending the prototype to private testers.

## Desktop

Open `index.html` in Chrome or Edge.

Check:

- Hero text is readable over the visual.
- Header links scroll to the right sections.
- Rites, Origin, Early Access, Feedback, and Review are reachable.
- Footer Privacy and Terms links open.
- No horizontal scroll appears.
- Local event modal opens and can copy events.

## Mobile Width

Use browser dev tools and test around 390 x 844.

Check:

- Header wraps cleanly.
- Hero headline does not overlap the threshold visual.
- CTA buttons stack.
- Rite cards stack.
- Modal fills the screen and scrolls.
- Option buttons are easy to tap.
- Feedback textarea is usable.
- Review cards fit in two columns.
- Photo Anchor section stacks cleanly.
- Photo preview does not overflow.

## Rite Flows

Complete all three rites:

1. Night Fire Ritual.
2. Mountain Protection Charm.
3. Cleansing the Bad Air.

For each rite:

- Select a family-oriented recipient at least once.
- Complete the action step.
- Submit or skip intention.
- Save the result.
- Copy Blessing.
- Click one fake-door paid unlock.
- Leave Feedback.
- Confirm Review updates.

## Photo Anchor Flow

Check:

- Choose photo button is visible.
- Safety text is visible before upload.
- Local image preview appears.
- Begin Photo Cleansing button enables only after image selection.
- Clear Photo removes preview and disables the buttons.
- Review panel records photo anchor events.

## Automated QA Notes

2026-05-08 local attempt:

- `node --check app.js` passed.
- Playwright packages are not available in this workspace.
- Browser plugin Node REPL was not exposed in the active tool set.
- Microsoft Edge headless screenshot attempt failed in the sandbox because Edge could not access its profile/cache/crashpad files.
- First code-path QA found and fixed:
  - paid "Save High-Resolution Charm - $1.99" was being treated as a normal save action;
  - Night Fire copy mentioned tapping a drum even though the current MVP only implements the ember hold action.

Manual browser QA is still required before sending the private test URL.

## Safety Copy

Confirm visible text avoids:

- real exorcism claims,
- demon removal claims,
- cure or medical promises,
- guaranteed safety,
- secret authentic spell language.

## Deployment Smoke Test

After deployment, open the public URL on phone and repeat:

- Home page loads.
- Icon appears.
- Three rites complete.
- Privacy, Terms, and 404 page work.
- Local Review panel updates.

# NuoRite Publish and Validation Workflow

## Goal

Ship the first public Web MVP quickly and cheaply, then validate whether users understand, complete, revisit, and show payment intent for NuoRite.

The goal is not to prove the whole company. The goal is to decide what to build next.

## Current MVP

The first MVP is a static site:

- `index.html`
- `styles.css`
- `app.js`

It includes:

- English landing page.
- China / Guizhou origin story.
- Three clickable rites.
- Self and family recipient choices.
- Local waitlist form.
- Fake-door payment buttons.
- Local browser event log.

Limitations:

- No real backend.
- No real analytics.
- No real payment.
- Waitlist is stored locally only until a backend/form provider is connected.

## Recommended Free Publish Options

### Option A: GitHub Pages

Best when the project is already in a GitHub repo.

Steps:

1. Push the project to GitHub.
2. In repository settings, enable GitHub Pages.
3. Select the main branch and root folder.
4. Open the generated GitHub Pages URL.

Pros:

- Free.
- Simple.
- Good enough for MVP.

Cons:

- Static only.
- Waitlist needs a third-party form or backend later.

### Option B: Cloudflare Pages

Best free static hosting option if a custom domain may be added later.

Steps:

1. Connect GitHub repo to Cloudflare Pages.
2. Build command: leave empty.
3. Output directory: `/`.
4. Deploy.

Pros:

- Free.
- Fast global CDN.
- Easy custom domains.

Cons:

- Requires connecting a repo.

### Option C: Netlify Drop

Best for the fastest manual test.

Steps:

1. Zip or drag the project folder into Netlify Drop.
2. Get a temporary public URL.
3. Share the URL for early feedback.

Pros:

- Fastest.
- No build setup.

Cons:

- Manual.
- Less suitable for ongoing iteration.

## Minimum Setup Before Public Sharing

Before sharing the MVP beyond yourself:

1. Connect a real waitlist capture.
   - Free options: Tally, Google Forms, Airtable Form, Formspree free tier, Netlify Forms.

2. Connect basic analytics.
   - Free options: Plausible trial, Umami self-host later, Google Analytics, Cloudflare Web Analytics.

3. Add a simple feedback form.
   - Ask only three questions:
     - What did you think this product was?
     - Which rite would you use?
     - Would you pay for any part of this? Why or why not?
   - The current MVP has a local-only feedback form; connect it to a real form before public sharing.

4. Test on mobile.
   - iPhone Safari.
   - Android Chrome.
   - Desktop Chrome.

## Validation Metrics

### Landing Page

Track:

- Unique visitors.
- Time on page.
- Scroll depth.
- Click rate on `Begin a Rite`.
- Waitlist submit rate.

Good early signal:

- Waitlist conversion: 5%-10% from cold but relevant visitors.
- Begin Rite click: 15%-25% or higher.

### Ritual Flow

Track:

- Rite started.
- Recipient selected.
- Situation selected.
- Action completed.
- Intention submitted.
- Rite completed.
- Charm saved.
- Blessing copied.

Good early signal:

- At least one rite completion rate above 50%.
- Charm save or record save above 10%-15% of completed rites.

### Payment Intent

Track:

- Clicks on:
  - `Unlock Deeper Rite - $2.99`
  - `Save High-Resolution Charm - $1.99`
  - `Monthly Ritual Pack - $6.99`

Good early signal:

- Fake-door payment click rate above 3%-5% of completed rites.

Important:

- Fake-door clicks are not real revenue. Treat them as directional only.
- If people click but do not join waitlist, the pricing may be curiosity rather than purchase intent.

### Qualitative Feedback

Look for users saying:

- "I would use this at night."
- "I want to save or share the charm."
- "I would do this for my child / partner / parents."
- "This feels different from tarot or meditation."
- "I want more rites."

Weak signals:

- "Interesting."
- "Looks cool."
- "Unique concept."

Those are not enough unless they come with repeat use or payment intent.

## Free Distribution Channels

Use low-cost, manual sharing first.

### Best Fit

- TikTok short concept videos.
- Instagram Reels.
- Reddit communities about ritual, folklore, meditation, spirituality, sleep, anxiety grounding.
- Indie Hackers.
- Product Hunt teaser.
- Personal Twitter/X or LinkedIn, if relevant.
- Small Discord groups around spiritual wellness or folklore.

### Avoid at First

- Paid ads.
- Broad influencer outreach.
- App Store launch.
- Heavy PR.
- Claims about authentic secret rituals.

## First 12 Short Video Ideas

1. "A ritual app from the mountains of China, not another horoscope."
2. "Light a night fire for someone you love."
3. "What if protection was a ritual, not a prediction?"
4. "This charm is not a spell. It is a mark of care."
5. "Inspired by Nuo, an old Chinese ritual culture of masks, drums, protection, and cleansing."
6. "For restless nights: hold the ember until the fire wakes."
7. "For a heavy room: sweep light through the four corners."
8. "For someone leaving home: seal a mountain charm."
9. "Not fortune-telling. Not a guarantee. A symbolic rite for calm."
10. "In many folk traditions, protection is an act of family care."
11. "When anxiety has no shape, give it a rite."
12. "From disturbance to boundary to stillness."

## Feedback Interview Script

Ask five questions:

1. What did you think NuoRite was before clicking anything?
2. Which rite felt most useful or emotionally clear?
3. Would you use this for yourself, a family member, or neither?
4. What felt confusing, fake, or too strange?
5. What would you pay for, if anything?

Do not defend the product during feedback. Record exact phrases.

## Decision Rules After First Test

### Continue if:

- Users understand the concept without a long explanation.
- One rite clearly outperforms the others.
- Family blessing increases emotional interest.
- Users save charms or ask for more.
- Fake-door payment intent appears.

### Pivot the entry point if:

- Users like the visuals but do not understand the product.
- Users say it is interesting but would not use it.
- Users are only attracted to folklore but not ritual use.

Possible pivots:

- Sleep-first: Night Fire as main product.
- Charm-first: shareable protection charm generator.
- Family-first: rites for loved ones far away.
- Home-first: cleansing and home peace rituals.

### Stop or reframe if:

- Users read it as offensive or fake cultural mysticism.
- Users expect real supernatural services.
- Users only use it as a novelty once.
- No rite gets meaningful completion.

## Next Technical Steps

1. Connect real waitlist capture.
2. Connect analytics.
3. Add a generated hero image or hand-crafted visual asset.
4. Add sound:
   - low drum
   - ember/fire
   - bell
   - wind
5. Add return-with-thanks local reminders.
6. Add shareable charm image export.
7. Add privacy and terms pages before broader sharing.

## Cost Discipline

Do not spend money on:

- Paid ads.
- Stock image licenses.
- Freelance content.
- App Store developer accounts.
- Complex backend.

Spend only when:

- A specific metric proves demand.
- The cost unlocks measurable learning.
- A missing piece blocks public validation.

## Suggested One-Week Validation Sprint

Day 1:

- Publish static MVP.
- Connect waitlist and analytics.

Day 2:

- Test on mobile.
- Fix visible friction.

Day 3:

- Share with 10-20 people manually.
- Conduct 3 feedback conversations.
- Record exact phrases in `docs/test-log-template.md`.

Day 4:

- Post 3 short videos or image posts.
- Share to 2-3 relevant communities.

Day 5:

- Review analytics and feedback.
- Identify top rite.

Day 6:

- Improve the top rite.
- Add more content variation.

Day 7:

- Decide next build:
  - deepen Night Fire,
  - deepen Charm generation,
  - deepen Family blessing,
  - or revise positioning.

# NuoRite Deployment Quickstart

## Fastest Private Share

Use Netlify Drop:

1. Open Netlify Drop in a browser.
2. Drag the full project folder into the upload area.
3. Open the generated URL.
4. Test on phone before sending to anyone else.

No build command is needed.

## GitHub Pages

Use this when the project is in a GitHub repo:

1. Push the repository.
2. Open repository settings.
3. Go to Pages.
4. Source: main branch.
5. Folder: root.
6. Save.

The `.nojekyll` file is included so GitHub Pages serves the static files directly.

## Netlify from Git

Use this after the project has a GitHub repo:

1. Create a new Netlify site from Git.
2. Build command: leave empty.
3. Publish directory: `.`
4. Deploy.

The included `netlify.toml` sets the same publish directory and adds basic security headers.

## Cloudflare Pages

Use this if a custom domain or Cloudflare Web Analytics is likely:

1. Connect the GitHub repo.
2. Framework preset: none.
3. Build command: leave empty.
4. Output directory: `.`
5. Deploy.

## After Deploy

Immediately check:

- Home page loads.
- Confirm `sitemap.xml` and `robots.txt` use the final domain, currently `https://nuorite.asia`.
- Favicon appears.
- Three rites open and complete.
- Waitlist local confirmation appears.
- Feedback local confirmation appears.
- Review panel updates.
- Privacy and Terms links work.
- 404 page works.
- Phone viewport has no text overlap.

## Do Not Launch Broadly Until

- A real waitlist form is connected.
- A real analytics option is selected.
- Privacy/terms are reviewed for public sharing.
- At least 5 private testers have completed one rite.

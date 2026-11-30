# Kaif Hossain — Portfolio

Simple, reliable, professional portfolio built with **HTML + Tailwind CSS + vanilla JavaScript**.
No framework, no build server — it is a static site you can host anywhere (Netlify, Vercel,
GitHub Pages, or any web server).

## Structure

```
index.html          — the entire site (all sections & content)
css/input.css       — Tailwind source (design tokens, components, reveal animation)
css/tailwind.css    — compiled stylesheet (generated, committed)
js/main.js          — small vanilla JS: scroll reveal, mobile menu, project filters, contact form
assets/             — headshot.jpg, kaif-hossain-cv.pdf
legacy-next/        — archived old Next.js version (safe to delete)
```

## Fonts

- **Libre Baskerville** — display / headings
- **Roboto** — body

Loaded from Google Fonts with system fallbacks.

## Commands

```bash
npm run build:css   # rebuild css/tailwind.css after editing index.html or css/input.css
npm run watch:css   # rebuild automatically while you edit
npm run dev         # serve locally (http://localhost:3000)
```

Or open `index.html` directly in a browser to preview the page; form delivery
requires the site to be deployed on Netlify.

## Contact form on Netlify

The form in `index.html` uses Netlify Forms, not `mailto:`. Local previews can
display the form, but cannot deliver submissions; test sending on the deployed
Netlify URL after uploading this version.

1. In the Netlify site dashboard, open **Forms** and enable **Form detection**.
2. Deploy the updated `index.html` so Netlify detects the `contact` form.
3. Under **Forms → Submission notifications**, add an **Email notification**
   for `contact` to `kaif.bd21@gmail.com` (or the inbox you prefer).
4. Send one test brief on the live site. Confirm it appears under **Forms →
   Submissions** and that the email notification reaches your inbox.

The page shows a success message only after a successful response from the
submission endpoint; a failed request keeps the visitor's entries in place.

## Editing content

All text lives directly in `index.html` — projects, experience, certifications, contact info.
After changing classes (not just text), run `npm run build:css` so Tailwind picks up new classes.

## Design

- Palette: mist `#F2F3EF` background, ink `#101110` text, lime `#C8F14D` accent, hairline `#E3E5DE` borders
- Interactions kept intentionally subtle: fade-up reveal on scroll, hover underlines, quiet filters
- `prefers-reduced-motion` is respected — all animation is disabled for users who opt out

## Selected Work update

Open `index.html#projects` to preview. No npm install or CSS build is needed for this update.
For a local HTTP preview, run `python3 -m http.server 8000` in this folder, then open
`http://localhost:8000/#projects`.

- `css/selected-work.css` is scoped to the existing project section.
- `assets/demos/` contains the approved recruiting MP4 and poster. Keep both files next to
  the rest of the site assets when you deploy. The player uses native controls; it does not
  autoplay or preload the video. Captions are built into the video and the page provides a transcript.
- The section has eight showcase projects; each has a 3D-style SVG icon and a
  clickable branching node map. The maps are illustrative, not client workflow
  exports. Select a node for the description of that step.
- Only the recruiting project has a video, with a transcript. There are no video download links;
  note that public videos can still be saved through browser developer tools.
- The showcase uses on-page workflow descriptions. Add original client exports or Drive samples
  only after confirming that the files are appropriate for public viewing and that their links work
  for signed-out visitors.

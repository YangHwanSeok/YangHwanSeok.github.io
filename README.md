# YangHwanSeok.github.io

Personal homepage of **HwanSeok Yang**, built with plain HTML, CSS, and a little JavaScript and hosted on GitHub Pages.

**Live site:** https://YangHwanSeok.github.io

No template, framework, or build step is used: the files in this repository are exactly what the browser receives.

## Structure

| File | What it is |
|---|---|
| `index.html` | The whole homepage: About, Education, Projects, Interests, Contact |
| `style.css` | All styling, including dark mode and the mobile layout |
| `script.js` | Optional enhancements: theme toggle, menu highlight, photo fallback. The page works without it |
| `404.html` | Shown by GitHub Pages for any URL that does not exist |
| `favicon.svg`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png` | Site icons (browser tab, bookmarks, iPhone home screen) |
| `assets/` | Images (profile photo, link-preview image) |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is instead of running Jekyll |

## Editing the content

All content is in `index.html`, one `<section>` per part of the page. The page title and link-preview text are in `<head>`.

- **Add a project or school:** copy a whole `<article class="card">…</article>` or `<li>…</li>` block and change its text.
- **Profile photo (optional):** save a square image as `assets/profile.jpg` and add this line inside `<div class="avatar">`, right after the initials. If the file is ever missing, the initials are shown instead of a broken image.
  ```html
  <img src="assets/profile.jpg" alt="Portrait of HwanSeok Yang" width="256" height="256" data-fallback>
  ```
- **Link preview image (optional):** save a 1200×630 PNG as `assets/og-image.png` and add these lines to `<head>`, next to the other `og:` tags:
  ```html
  <meta property="og:image" content="https://YangHwanSeok.github.io/assets/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  ```
- **Colors:** change `--accent` (and `--accent-soft`) at the top of `style.css`.
- **Privacy:** the Contact section lists email and GitHub only. Do not add a phone number, home address, or student ID.

## Running locally

Any static file server works. With Python installed, run this from the repository folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-clicking also works. The `404.html` page needs a server, though, because it uses root-relative paths (`/style.css`) so that it can be shown at any URL depth.

## Deployment

The site is published by GitHub Pages from the `main` branch (**Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**). Every push to `main` starts the *pages build and deployment* workflow. Its progress is shown in the **Actions** tab, and the site updates a minute or so after the run turns green.

## Credits

The page structure, styling, scripts, icons, and this README were drafted with
Claude (Anthropic's AI assistant), which also tested the site in a browser.
All personal content (introduction, education, projects, interests, contact) was written by me.

## Contributing

Issues and pull requests that improve how the site works or looks (accessibility, layout, broken links, and so on) are welcome. Content about me (introduction, education, projects, interests) is mine to write. If you spot a typo or a broken link there, please open an issue rather than a PR.

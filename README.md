# Catla Media website

Static site for [Catla Media](https://play.google.com/store/apps/details?id=com.catla.zodiacshards) (UK sole trader). No build step. Publish the files in this folder at the **root** of a GitHub Pages site so that `https://your-domain/app-ads.txt` works.

## Publish on GitHub Pages (free)

1. Create a GitHub account (if needed) and a new public repository, for example `catlamedia.github.io` (user site) or `catla-media-site`.
2. Upload every file and the `assets/` folder from this directory to the **repository root**. Include `app-ads.txt`, `.nojekyll`, `404.html` and `robots.txt`.
3. In the repo: **Settings → Pages → Build and deployment**. Source: **Deploy from a branch**. Branch: `main` (or `master`), folder: `/ (root)`.
4. After a few minutes the site will be at `https://<user>.github.io/` or `https://<user>.github.io/<repo>/`.
5. If the site is in a project subpath (`/<repo>/`), all links here are relative and will still work, but AdMob needs `app-ads.txt` at the **origin root** of the URL you enter in Play Console as the developer website (for example `https://catlamedia.github.io/app-ads.txt`). A user-site repo named `<user>.github.io` is the simplest.
6. In Play Console, set the developer website to that URL. In the app listing, set the privacy policy and (for trader status) the terms of use to `…/privacy.html` and `…/terms.html`.
7. After the live URL is known, you can change the `og:image` meta tags from the relative path `assets/og-image.jpg` to the full `https://…/assets/og-image.jpg` so link previews work.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Studio home page and Zodiac Shards |
| `terms.html` | Terms of Use (England & Wales) |
| `privacy.html` | Privacy policy (mirrors the previous Google Doc, effective 10 November 2026) |
| `app-ads.txt` | AdMob seller line for publisher `pub-8745475983984359` |
| `404.html` | Not-found page |
| `robots.txt` | Allows crawling |

English is the default language. A RU toggle is stored in the browser. Google Fonts are optional; the layout still works with system fonts.

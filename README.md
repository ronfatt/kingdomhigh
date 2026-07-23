# KINGDOMhigh Academy Puchong

A responsive, zero-build static website for KINGDOMhigh Academy in Bandar Puteri Puchong. It is designed to work when opened locally and when hosted from a GitHub Pages project subdirectory.

## Preview locally

### Fastest option

Open `index.html` directly in a modern browser.

### Recommended option

Run a small local server from the repository folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Project structure

```text
.
├── index.html
├── README.md
└── assets
    ├── css
    │   └── style.css
    ├── images
    │   ├── favicon.svg
    │   ├── logo.svg
    │   ├── *.jpg
    │   └── *.webp
    └── js
        └── main.js
```

All site paths are relative, so the same files work at:

- `file:///.../index.html`
- `http://localhost:8080`
- `https://ronfatt.github.io/kingdomhigh/`

## Deploy with GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`.
5. Save.

GitHub will publish the site at:

`https://ronfatt.github.io/kingdomhigh/`

The first deployment can take a few minutes.

## Updating content

- Page content and sections: `index.html`
- Colours, layout and breakpoints: `assets/css/style.css`
- Navigation, filters, FAQ, advisor and WhatsApp form: `assets/js/main.js`
- Photos and mobile-optimised WebP assets: `assets/images/`

To replace an image without changing HTML, keep the same filename and aspect ratio. The current academy profile image was used as a visual reference for the recreated SVG wordmark. Other education photographs are locally stored illustrative images from Unsplash and should be replaced with approved school photography before a final production launch.

## Contact details used

- Address: 54-2, Jalan Puteri 5/2, Bandar Puteri, 47100 Puchong, Selangor
- Phone / WhatsApp: +60 12-905 5069
- Alternative phone: +60 16-277 7842
- Public website reference: `https://kingdomhigh.edu.my`

These details were checked against public listings in July 2026. Confirm them with the academy before a production launch.

## Image credits

Illustrative education photography is downloaded from [Unsplash](https://unsplash.com/) and stored locally to prevent broken image links on GitHub Pages.

## Notes

- No framework, package install or build step is required.
- The tour form does not store data. It creates a pre-filled WhatsApp message.
- The mobile interface includes a scroll-aware WhatsApp / school-tour action bar.
- Google Fonts are loaded with preconnect hints. If unavailable, the site falls back to system fonts.
- Reduced-motion and keyboard-navigation preferences are supported.

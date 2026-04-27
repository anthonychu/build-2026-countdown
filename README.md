# Microsoft Build 2026 Countdown

A no-library single page countdown to Microsoft Build 2026, designed for GitHub Pages.

The countdown target is June 2, 2026 at 8:00 AM Pacific time in San Francisco.

## Local Preview

Open `index.html` directly in a browser, or serve the folder with any static file server.

```sh
python3 -m http.server 8080
```

## Deploy To GitHub Pages

This repo includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`.

1. Create or push this repository to `anthonychu/build-2026-countdown`.
2. In GitHub, go to **Settings > Pages**.
3. Set **Build and deployment > Source** to **GitHub Actions**.
4. Push to `main`, or run the workflow manually.

The project-site URL should be:

```text
https://anthonychu.github.io/build-2026-countdown/
```
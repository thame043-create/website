AAPwebsite — local static site

What I added:
- index.html (Home)
- about.html (About Nick)
- history.html (History)
- watch.html (Watch)
- css/style.css (shared styles and CSS variables)
- js/theme.js (samples colors from `images/logo.png` and sets CSS variables)

How it works:
- The pages reference the logo at `images/logo.png` and the JS file will sample the logo in the browser (via a small canvas) to set theme variables like --primary and --bg.

To preview locally:
- Option A (recommended): run a simple web server from the project root, then open http://localhost:8000/index.html
  ```bash
  # macOS / zsh
  cd /Users/mason/Documents/AAPwebsite
  python3 -m http.server 8000
  ```
- Option B: open `index.html` directly in the browser (file://). The theme script uses an absolute path to the logo; if you plan to move files, update the paths to relative ones.

Notes and next steps:
- I used absolute paths to ensure the script can find `images/logo.png` when previewing locally; if you'll host this on a server, consider changing paths to relative URLs (e.g., `images/logo.png` and `css/style.css`).
- I can convert the layout to use a shared header include or a templating engine if you want to maintain many pages.
- I can also implement a safer color-extraction library (server-side) if you prefer to bake the palette into CSS at build time.

# bhumikachakraborty.github.io

Personal academic website for **Bhumika Chakraborty**, M.Sc. student in Chemical Sciences at IISER Kolkata.

Research: silver nanocluster-based organic frameworks (Ag–NOFs), photophysics and spectroscopy, molecular simulation.

## Stack

Plain HTML, CSS, and a small amount of JavaScript. No build step. Fonts are served by Google Fonts.

```
index.html              all page content
styles.css              design system and layout
script.js               header, mobile menu, lattice parallax
assets/                  CV, favicon, social preview
.nojekyll                serve files as-is on GitHub Pages
```

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

The site is published with GitHub Pages from the `main` branch, repository root. Pushing to `main` updates the live site at https://bhumikachakraborty.github.io.

## Editing

- **Content:** edit `index.html`.
- **CV:** replace `assets/Bhumika-Chakraborty-CV.pdf` and keep the filename, or update both CV links.
- **Colours and type:** edit the custom properties at the top of `styles.css`.
- **Social preview:** replace `assets/og.png` (1200 × 630).

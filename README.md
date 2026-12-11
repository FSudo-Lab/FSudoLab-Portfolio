# FSudoLab Portfolio

Company portfolio for FSudoLab: a 3D hero with Sudo the mascot (10 switchable art styles), a scroll-driven project showcase, services and contact.

## Run it locally

The page uses JavaScript modules, so open it through a local server (double-clicking `index.html` will not load the 3D scene).

```bash
npx serve .
# or
python -m http.server 8080
```

Then open the address it prints (for example http://localhost:3000). In VS Code, the Live Server extension works too.

## Deploy to Vercel

No build step is needed. Push this folder to a GitHub repo and import it on Vercel with the framework preset set to **Other**, or run `npx vercel` inside the folder.

## Edit the projects

All projects live in `js/projects.js`. For each one:

- `url`: put the live link here. Empty `''` shows the project as **Ongoing · link soon**; filled shows **Live** with a "Visit live site" button.
- `repo`: GitHub link for the "Code" button (leave `''` for private repos).
- `shot`: screenshot in `images/` (16:10 works best, e.g. 1100×688). Leave it out to show a drawn preview instead.
- `name`, `kind`, `blurb`, `color`: text and accent colour on the slide.
- `shape`: the toy on the 3D shelf (`sphere`, `torus`, `box`, `cone`, `octa`, `cyl`, `dodeca`, `knot`, `capsule`).

## Files

```
index.html            page markup
css/
  base.css            colours, fonts, shared rules
  header.css          top bar and art-style dropdown
  hero.css            3D stage, title and style picker
  showcase.css        "Our work" 3D carousel and drawn previews
  services.css        "What we build"
  contact.css         contact band and footer
js/
  projects.js         project list (edit this)
  showcase.js         scroll carousel logic
  scene.js            three.js hero: shelf, toys, Sudo, style switching
  art-styles.js       the 10 art styles and their shaders
images/               logo and project screenshots
assets/
  sudo-glb.js         Sudo model (sudo.glb as base64, loaded by scene.js)
  sudo.glb            the original model file, for reference
  sudo-face.webp      Sudo's face atlas
```

Art-style shortcuts: keys 1–0 switch styles; `?style=line` (or any style id) in the URL opens a style directly.

Sudo's model and face come from the FSudoLab site repo (`public/blob`). three.js loads from the jsDelivr CDN.

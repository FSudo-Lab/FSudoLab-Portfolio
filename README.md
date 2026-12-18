# FSudoLab Portfolio

Company portfolio for FSudoLab: a 3D hero with Sudo the mascot on a draggable turntable (10 switchable art styles that restyle the whole page, Sudo included), a rotating gallery of floating project screens, a details panel for each project, services and a contact form.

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

Before or right after the first deploy:

- **Domain:** replace `YOUR-DOMAIN` in `sitemap.xml`, add the `Sitemap:` line in `robots.txt`, and make `og:image` in `index.html` a full URL (`https://your-domain/images/fsudolab.jpg`) so link previews show the picture.
- **Analytics:** in the Vercel dashboard open the project → Analytics → Enable. Page views work on every plan; the custom events in `js/analytics.js` (project details opened, filters, art styles, contact form) need a Pro or Enterprise plan. The script only loads on the deployed site, not on localhost.

## Our work

Projects loop automatically along a staircase. Scrolling moves the page without changing the rotation. Use Pause to hold a project, drag horizontally, or use the arrows to browse in either direction. Click the front screen to open its details. The hero shelf jumps to the selected project. With reduced motion enabled, navigation is manual.

## Edit the projects

All projects live in `js/projects.js`. For each one in `PROJECTS`:

- `url`: put the live link here. Empty `''` shows the project as **Ongoing · link soon**; filled shows **Live** with a "Visit live site" button.
- `shot`: screenshot in `images/` (16:10 fits best, e.g. 1100×688; other sizes are shown whole over a blurred fill). Leave it out to show a drawn preview instead.
- `name`, `kind`, `blurb`, `color`: text and accent colour on the slide.
- `shape`: the toy on the 3D shelf (`sphere`, `torus`, `box`, `cone`, `octa`, `cyl`, `dodeca`, `knot`, `capsule`).
- `cat` (optional): filter group, `saas`, `web` or `mobile`. Without it the group comes from `kind` (contains "SaaS" → SaaS, "mobile" → Mobile, otherwise Web). Filter buttons only appear for groups that have projects.

`PROJECT_DETAILS` (same file) fills the **Project details** panel. Every field is optional and empty ones are hidden: `features` (list), `problem` (one or two sentences), `stack` (e.g. `['Next.js','Supabase']`), `gallery` (extra screenshots in `images/`).

## Contact form

There is no backend yet: **Send inquiry** opens the visitor's email app with the message filled in, addressed to hello@fsudolab.com (change `TO` in `js/contact.js`). To receive inquiries directly, point the form at a form service or a Vercel function.

## Files

```
index.html            page markup, meta tags, structured data
robots.txt            search engine rules
sitemap.xml           page list for search engines (set your domain)
css/
  base.css            colours, fonts, shared rules, light/dark
  header.css          top bar, art-style dropdown, shortcut and theme buttons
  hero.css            3D stage, title and style picker
  showcase.css        "Our work" layout, filter, drawn previews, Sudo's hop and speech bubble
  services.css        "What we build"
  contact.css         contact form and footer
  case.css            project details panel
  styles.css          the art style carried to the rest of the page (fonts, textures, outlines)
js/
  projects.js         project list and project details (edit this)
  showcase.js         floating project screens and category filters and Sudo's scroll hop
  case-study.js       project details panel
  contact.js          contact form
  site.js             light/dark toggle, shortcut switch, loads each art style's font
  sudo-fun.js         Sudo's reactions: hop and speech bubble on click or style change
  sudo-style.js       redraws Sudo's frames in the current art style for the hop and the orbit
  analytics.js        Vercel Web Analytics and custom events
  scene.js            three.js hero: shelf, toys, Sudo, style switching (loads after the page)
  art-styles.js       the 10 art styles and their shaders
images/               logo and project screenshots
frames/frames/        Sudo's 16 animation frames
```

Art-style shortcuts: keys 1–0 switch styles (the keyboard button in the header turns this off); `?style=line` (or any style id) in the URL opens a style directly. The chosen style, theme and shortcut setting are remembered in the browser.

Sudo is a 16-frame sprite loop (`frames/frames/frame_01.png` … `frame_16.png`, 256×256 transparent PNGs). The 3D stage packs them into one texture; `sudo-style.js` redraws them per art style. Replace those files to change his animation. three.js loads from the jsDelivr CDN once the rest of the page has loaded.

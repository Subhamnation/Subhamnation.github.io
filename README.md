# Subham Chakraborty — Portfolio

Personal research & engineering portfolio. React 18 + TypeScript + Vite + Tailwind CSS v4, with `lucide-react` for icons. There is no animation library: all motion is CSS plus a little React state.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

> npm 11 may report that install scripts were skipped (esbuild, sharp, tailwind oxide). That is fine: their platform binaries come in as optional dependencies.

## Publish and update (GitHub Pages)

The site is published from the repository `Subhamnation.github.io` and served at **https://subhamnation.github.io/**. `.github/workflows/deploy.yml` builds and deploys it on every push to `main`. In the repo, set Settings → Pages → Source to **GitHub Actions** once.

To update it, edit the content, check it locally with `npm run dev`, then run:

```bash
git add -A
git commit -m "Update portfolio"
git push
```

The site updates about a minute after the push. You can watch the run in the repo's **Actions** tab. Only this `portfolio/` folder goes into the repository. Keep `../resources/` (source documents) out of it. The images built from those documents are already committed under `public/images/`.

## Editing content

All text lives in **`src/data/content.ts`**: profile links, experience, education, publications, projects, skills, awards and interests. The components only render that data. To add a paper, append to `publications`; to add a role, prepend to `experience`.

To replace the resume, overwrite `public/docs/Subham_Chakraborty_Resume.pdf` and keep the same file name.

## Images

Sources are in `../resources/photos` and `../resources/details_resources`. `npm run images` regenerates everything derived from them; crop boxes are set in `scripts/optimize-images.mjs`:

- `public/images/photo-*.webp`: the two hero photographs (`tanuh_candid.jpg` full frame and `subham_closeup.jpg`), unedited, 3:4. In the hero they sit beside the scan viewer and alternate each time it moves to the next view.
- `public/images/scan/*.webp`: nine square tiles (axial / coronal / sagittal × three overlays) cut from `brain_view.png` and `brain_views.jpg` for the hero scan viewer.
- `public/images/research/*.webp`: thumbnail + full-size renditions of the research figures. `ms-pipeline` (from `ms_research_work.jpeg`) is the featured glioma project's image; Education's "Research snapshot" shows, in order, the glioma survival infographic, the glioblastoma sub-region infographic and the IFAC BMS 2024 poster.
- `public/images/projects/*-{thumb,full}.webp`: figures for the Featured Projects cards and case-study viewer. They are made from `resources/details_resources/projects/**`, with crops that remove watermarks, roadmaps and slide handles. Some figures exist only inside the owner's PDF or PPTX decks. Those were extracted once into `scripts/sources/` (stroke outputs and 3DRA workstation screenshots), and the script reads them from there. No project uses synthetic artwork.
- `public/og-image.jpg`: the social-sharing card.

Logos are in `public/logos/`:

| File | Source |
| --- | --- |
| `iit-madras.svg` | supplied (`details_resources/IIT_Madras_Logo.svg`) |
| `iisc-seal.webp` | supplied (`details_resources/IISc_Master_Seal_Black.jpg`) |
| `sgbc-mark.webp` | emblem cut from the supplied `details_resources/sgbc_logo.jpeg` |
| `cognizant.svg` | Wikimedia Commons, "Cognizant logo 2022.svg" |
| `tanuh.png` | tanuh.ai (site icon) |
| `meril.png` | merillife.com (header logo) |
| `mckv.jpg` | Wikimedia Commons, "Mckvie logo.jpg" |

The NIID Lab is an IIT Madras lab, so it uses the IIT Madras emblem. Each logo in the strip under the hero links to that organisation’s official website (`affiliations[].href` in `content.ts`).

## Structure

```
src/
  data/content.ts          ← all site content
  components/
    Hero.tsx, BrainViewer.tsx    hero + animated multi-view MRI scan viewer
    Experience.tsx               compact timeline
    Education.tsx                degrees + research-figure lightbox
    Publications.tsx             paper list, DOI copy
    Projects.tsx, Pipeline.tsx, ProjectFigures.tsx   cards, case-study dialog, figure slideshow/viewer
    About, Education, Interests, Skills, Recognition, Contact, Nav, Section, LogoBadge
  lib/hooks.ts             theme, scroll-reveal, active-section, reduced-motion
  index.css                design tokens (light/dark), type helpers
```

## Deploying

The build uses relative asset paths (`base: './'`), so `dist/` works on any static host:

- **GitHub Pages:** push `dist/` to a `gh-pages` branch, or use a Pages workflow that runs `npm ci && npm run build`.
- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output directory `dist`.

After deploying, add `<link rel="canonical">` and an absolute `og:image` URL in `index.html` that point to the live domain, so link previews render everywhere.

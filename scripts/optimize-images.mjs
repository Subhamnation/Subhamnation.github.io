// Generates web-optimised renditions of the source images in ../resources into
// public/. Run with `npm run images`.
import sharp from 'sharp';
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const RES = path.resolve(root, '../../resources');
const PHOTOS = path.join(RES, 'photos');
const DETAILS = path.join(RES, 'details_resources');
const PUB = path.resolve(root, '../public');
const OUT = path.join(PUB, 'images');
for (const d of [OUT, path.join(OUT, 'scan'), path.join(OUT, 'research'), path.join(PUB, 'logos')]) mkdirSync(d, { recursive: true });

const say = (f) => console.log('✓', path.relative(PUB, f));

/* ── Hero photographs: unedited, 3:4 frames, shown as a two-photo cross-fading slideshow ── */
const heroPhotos = [
  // full original frame
  { src: 'tanuh_candid.jpg', name: 'photo-tanuh' },
  // studio close-up: keep inside the sharp area (its outer edges and bottom are blurred fill)
  { src: 'subham_closeup.jpg', name: 'photo-closeup', crop: { left: 150, top: 120, width: 1185, height: 1580 } },
];
for (const p of heroPhotos) {
  for (const w of [480, 800]) {
    const f = path.join(OUT, `${p.name}-${w}.webp`);
    let img = sharp(path.join(PHOTOS, p.src)).rotate();
    if (p.crop) img = img.extract(p.crop);
    await img.resize(w, Math.round((w * 4) / 3), { fit: 'cover' }).webp({ quality: 80, effort: 5 }).toFile(f);
    say(f);
  }
}

/* ── Hero scan viewer: square tiles cut from the supplied multi-view figures ── */
const TILE = 560;
const scanJobs = [
  // brain_views.jpg — top row (tissue / CSF / ventricle contours) and bottom row (deep structures)
  { src: 'brain_views.jpg', name: 'sag-tissue', box: { left: 215, top: 160, width: 600, height: 500 } },
  { src: 'brain_views.jpg', name: 'cor-tissue', box: { left: 860, top: 160, width: 520, height: 520 } },
  { src: 'brain_views.jpg', name: 'ax-tissue', box: { left: 1400, top: 140, width: 520, height: 560 } },
  { src: 'brain_views.jpg', name: 'sag-deep', box: { left: 215, top: 700, width: 620, height: 580 } },
  { src: 'brain_views.jpg', name: 'cor-deep', box: { left: 850, top: 690, width: 540, height: 580 } },
  { src: 'brain_views.jpg', name: 'ax-deep', box: { left: 1400, top: 690, width: 520, height: 580 } },
  // brain_view.png — T1 with ventricle segmentation
  { src: 'brain_view.png', name: 'sag-t1', box: { left: 24, top: 10, width: 536, height: 517 } },
  { src: 'brain_view.png', name: 'cor-t1', box: { left: 600, top: 40, width: 430, height: 430 } },
  { src: 'brain_view.png', name: 'ax-t1', box: { left: 1040, top: 10, width: 452, height: 517 } },
];
for (const j of scanJobs) {
  const f = path.join(OUT, 'scan', `${j.name}.webp`);
  await sharp(path.join(DETAILS, j.src))
    .extract(j.box)
    .resize(TILE, TILE, { fit: 'contain', background: '#000000' })
    .webp({ quality: 82, effort: 5 })
    .toFile(f);
  say(f);
}

/* ── Research figures (thumbnail + full size for the lightbox) ──
   ms-pipeline: featured glioma project; the rest: Education "Research snapshot" */
const research = [
  { src: 'ms_research_work.jpeg', name: 'ms-pipeline', widths: [720, 1280] },
  { src: 'Glioma_Survival_Analysis_MR_Features.png', name: 'glioma-survival', widths: [560, 1536] },
  { src: 'Glioblastoma_Sub-Region_Biomarkers_Study.png', name: 'gbm-subregion', widths: [560, 1536] },
  { src: 'IFAC_Poster.png', name: 'ifac-poster', widths: [560, 1800] },
];
for (const r of research) {
  for (const w of r.widths) {
    const f = path.join(OUT, 'research', `${r.name}-${w}.webp`);
    await sharp(path.join(DETAILS, r.src)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(f);
    say(f);
  }
}

/* ── Featured-project figures (owner-supplied diagrams; crops remove watermarks,
      timelines and slide-selection handles). Each gets a card thumbnail and a full-size
      rendition for the case-study viewer. ── */
const PROJ = path.join(DETAILS, 'projects');
const projOut = path.join(OUT, 'projects');
mkdirSync(projOut, { recursive: true });
const projectFigures = [
  // GDM (TANUH)
  { src: 'GDM_project/multimodal_pipeline.png', name: 'gdm-multimodal' },
  { src: 'GDM_project/US_normalization.png', name: 'gdm-us-normalisation', crop: { left: 6, top: 6, width: 984, height: 481 } },
  { src: 'GDM_project/image_featureset_pipeline.png', name: 'gdm-image-features', crop: { left: 16, top: 20, width: 994, height: 388 } },
  // NCCT stroke (Meril · Nuvo AI)
  { src: 'NCCT_stroke/AI_Brain_Stroke_Diagnostics_Framework.png', name: 'stroke-framework', crop: { left: 0, top: 0, width: 2752, height: 1500 } },
  // CTA + 3DRA (Meril · Nuvo AI)
  { src: 'CTA/Cerebral_Vessel_Segmentation_Pipeline_Infographic.png', name: 'cta-vessel-seg', crop: { left: 0, top: 0, width: 2752, height: 1500 } },
  { src: 'CTA/Stroke_Assessment_via_Collateral_Filling.png', name: 'cta-collateral-filling', crop: { left: 0, top: 0, width: 2752, height: 1500 } },
  // Multimodal RAG (Nuvo AI)
  { src: 'multimodalRAG/Multimodal_RAG_System_Architecture_Pipeline.png', name: 'rag-architecture', crop: { left: 0, top: 0, width: 2752, height: 1500 } },
  // ClinieSync: pipeline panel and role-console panel only (no literature stats, metrics labels or roadmap)
  { src: 'ClinieSync/Healthcare_Operations_Copilot_Architecture.png', name: 'cliniesync-pipeline', crop: { left: 529, top: 121, width: 1172, height: 1097 } },
  { src: 'ClinieSync/Healthcare_Operations_Copilot_Architecture.png', name: 'cliniesync-roles', crop: { left: 1720, top: 121, width: 983, height: 622 } },
];
const figureMeta = {};
async function writeFigure(input, name) {
  const meta = await sharp(input).metadata();
  for (const [suffix, w] of [['thumb', 760], ['full', 1800]]) {
    const f = path.join(projOut, `${name}-${suffix}.webp`);
    const info = await sharp(input).resize({ width: Math.min(w, meta.width), withoutEnlargement: true }).webp({ quality: suffix === 'thumb' ? 80 : 84, effort: 5 }).toFile(f);
    if (suffix === 'full') figureMeta[name] = [info.width, info.height];
    say(f);
  }
}
for (const fig of projectFigures) {
  let img = sharp(path.join(PROJ, fig.src));
  if (fig.crop) img = img.extract(fig.crop);
  await writeFigure(await img.png().toBuffer(), fig.name);
}
{
  // CT → T1-weighted MRI: the axial CT / T1 pair from the supplied synthesis figure, with its
  // "Versus" label covered by a direction badge.
  const pair = await sharp(path.join(PROJ, 'CT2MRI/Unpaired_CT-to-MRI_Image_Synthesis.png'))
    .extract({ left: 60, top: 385, width: 604, height: 320 })
    .png()
    .toBuffer();
  const badge = Buffer.from(`<svg width="604" height="320" xmlns="http://www.w3.org/2000/svg">
    <rect x="218" y="122" width="168" height="76" rx="38" fill="#0c1628" stroke="#5fd0c6" stroke-width="3"/>
    <text x="302" y="171" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="#ffffff">CT → T1w</text>
  </svg>`);
  const canvas = await sharp({ create: { width: 604, height: 380, channels: 3, background: '#0b1220' } })
    .composite([
      { input: pair, left: 0, top: 0 },
      { input: badge, left: 0, top: 0 },
      {
        input: Buffer.from(`<svg width="604" height="60" xmlns="http://www.w3.org/2000/svg">
          <text x="150" y="38" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#c0c8d6">CT (input)</text>
          <text x="455" y="38" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#c0c8d6">T1-weighted MRI (target)</text>
        </svg>`),
        left: 0,
        top: 320,
      },
    ])
    .png()
    .toBuffer();
  await writeFigure(canvas, 'ct2mri-pair');
}
{
  // NCCT stroke: real project outputs, extracted from the owner's project PDFs into scripts/sources/stroke
  // (Brain_stroke_CT_project_preprocessing_details.pdf p20, stroke_ppt.pdf p6).
  const S = path.join(root, 'sources', 'stroke');
  await writeFigure(await sharp(path.join(S, 'preprocessing-steps.jpg')).png().toBuffer(), 'stroke-preprocessing');
  await writeFigure(await sharp(path.join(S, 'pipeline-flowchart.png')).flatten({ background: '#ffffff' }).extend({ top: 24, bottom: 24, left: 24, right: 24, background: '#ffffff' }).png().toBuffer(), 'stroke-flowchart');
}
{
  // 3DRA workstation screenshots, extracted from 3DRA_Synopsis_Presentation.pptx (slides 1, 10)
  const S = path.join(root, 'sources', '3dra');
  await writeFigure(await sharp(path.join(S, 'stent-view.png')).png().toBuffer(), '3dra-stent-view');
  await writeFigure(await sharp(path.join(S, 'workstation-centerline.png')).extract({ left: 0, top: 4, width: 1842, height: 921 }).png().toBuffer(), '3dra-workstation-ui');
}
console.log('figure sizes', JSON.stringify(figureMeta));

/* ── Logos supplied by the owner ── */
copyFileSync(path.join(DETAILS, 'IIT_Madras_Logo.svg'), path.join(PUB, 'logos', 'iit-madras.svg'));
say(path.join(PUB, 'logos', 'iit-madras.svg'));
{
  const f = path.join(PUB, 'logos', 'iisc-seal.webp');
  await sharp(path.join(DETAILS, 'IISc_Master_Seal_Black.jpg')).trim({ threshold: 20 }).resize({ height: 320 }).webp({ quality: 90 }).toFile(f);
  say(f);
}
{
  // the source is a small wide lock-up (emblem + name); for square badges keep only the emblem
  const trimmed = await sharp(path.join(DETAILS, 'sgbc_logo.jpeg')).trim({ threshold: 20 }).toBuffer({ resolveWithObject: true });
  const f = path.join(PUB, 'logos', 'sgbc-mark.webp');
  await sharp(trimmed.data)
    .extract({ left: 0, top: 0, width: 54, height: trimmed.info.height })
    .resize({ height: 96, kernel: 'lanczos3' })
    .webp({ quality: 92 })
    .toFile(f);
  say(f);
}

/* ── Open Graph image (1200×630): portrait crop on a navy panel ── */
const og = await sharp(path.join(PHOTOS, 'tanuh_candid.jpg'))
  .rotate()
  .extract({ left: 0, top: 960, width: 1600, height: 1800 })
  .resize(560, 630, { fit: 'cover' })
  .toBuffer();
const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0A1222"/>
  <g fill="none" stroke="#7AA7FF" stroke-opacity="0.18">
    ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="320" cy="315" rx="${80 + i * 34}" ry="${100 + i * 38}"/>`).join('')}
  </g>
  <text x="64" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="52" fill="#EEF1F6">Subham Chakraborty</text>
  <text x="66" y="312" font-family="Consolas, 'Courier New', monospace" font-size="19" fill="#7AA7FF" letter-spacing="1.2">AI/ML ENGINEER · BIOMEDICAL IMAGING</text>
  <text x="66" y="370" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#AAB3C5">Computer vision &amp; machine learning for medical images</text>
</svg>`;
await sharp(Buffer.from(ogSvg))
  .composite([{ input: og, left: 640, top: 0 }])
  .jpeg({ quality: 82 })
  .toFile(path.join(PUB, 'og-image.jpg'));
say(path.join(PUB, 'og-image.jpg'));


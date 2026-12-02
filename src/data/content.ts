/**
 * Single source of truth for all portfolio content.
 *
 * Every fact here is taken from Subham's resume (Dec 2026) or, for publication
 * metadata (authors, DOI, volume/pages), from the Crossref records of the
 * papers linked in that resume. Nothing is invented — if a field is unknown it
 * is simply omitted. Edit this file to update the site.
 */

export const profile = {
  name: 'Subham Chakraborty',
  headline: ['AI/ML Engineer', 'Computer Vision', 'Biomedical Imaging', 'Healthcare AI'],
  location: 'Bengaluru, India',
  email: 'subhamnation123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/subham-chakraborty-2b1479138/',
  github: 'https://github.com/Subhamnation',
  resume: 'docs/Subham_Chakraborty_Resume.pdf',
};

export type Category = 'industry' | 'research';

export interface Experience {
  org: string;
  unit?: string;
  logo: string;
  logoAlt: string;
  role: string;
  start: string;
  end: string;
  category: Category;
  /** one line — the full detail lives in the downloadable resume */
  summary: string;
  tags: string[];
  href?: string;
}

export const experience: Experience[] = [
  {
    org: 'TANUH',
    unit: 'IISc Bengaluru',
    logo: 'logos/tanuh.png',
    logoAlt: 'TANUH logo',
    role: 'AI/ML Engineer',
    start: 'Aug 2026',
    end: 'Present',
    category: 'research',
    summary: 'Early prediction of gestational diabetes from maternal clinical data and ultrasound imaging.',
    tags: ['Ultrasound', 'Image quality', 'Multimodal ML'],
    href: 'https://www.tanuh.ai/',
  },
  {
    org: 'Meril Life Sciences',
    unit: 'Nuvo AI',
    logo: 'logos/meril.png',
    logoAlt: 'Meril logo',
    role: 'AI Software Developer',
    start: 'Jan 2025',
    end: 'Aug 2026',
    category: 'industry',
    summary: 'Clinical decision support for stroke CT (automated ASPECTS), brain CTA vessel pipelines and generative / LLM prototypes.',
    tags: ['Segmentation', 'CT / CTA', '3D reconstruction', 'LLMs'],
    href: 'https://www.merillife.com/',
  },
  {
    org: 'Sudha Gopalakrishnan Brain Centre',
    unit: 'IIT Madras',
    logo: 'logos/sgbc-mark.webp',
    logoAlt: 'Sudha Gopalakrishnan Brain Centre logo',
    role: 'R&D Intern',
    start: 'Oct 2024',
    end: 'Dec 2024',
    category: 'research',
    summary: 'Sub-micron image registration for whole-brain cellular mapping.',
    tags: ['Image registration', 'Neuro-imaging'],
  },
  {
    org: 'NIID Lab',
    unit: 'IIT Madras',
    logo: 'logos/iit-madras.svg',
    logoAlt: 'IIT Madras logo',
    role: 'Research Assistant',
    start: 'Aug 2022',
    end: 'Jul 2024',
    category: 'research',
    summary: 'Explainable machine learning on brain MRI for glioma grading and survival analysis.',
    tags: ['MRI', 'Radiomics', 'SHAP'],
  },
  {
    org: 'Cognizant',
    logo: 'logos/cognizant.svg',
    logoAlt: 'Cognizant logo',
    role: 'Programmer Analyst Trainee',
    start: 'Jan 2022',
    end: 'Jul 2022',
    category: 'industry',
    summary: 'Manual and automated testing for the PeopleSoft Financial Management System.',
    tags: ['QA', 'Test automation'],
  },
];

export interface ResearchFigure {
  title: string;
  caption: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  place: string;
  logo: string;
  logoAlt: string;
  years: string;
  score: string;
  thesisArea?: string;
  figures?: ResearchFigure[];
}

export const education: Education[] = [
  {
    degree: 'M.S. (Research)',
    field: 'Biomedical Engineering',
    institution: 'Indian Institute of Technology Madras',
    place: 'Chennai',
    logo: 'logos/iit-madras.svg',
    logoAlt: 'IIT Madras logo',
    years: '2022 – 2024',
    score: 'CGPA 9.50 / 10',
    thesisArea: 'Quantitative MRI and explainable machine learning for glioma characterisation.',
    figures: [
      {
        title: 'Glioma survival analysis',
        caption: 'Ratiometric MR image features · IEEE ISBI 2024',
        thumb: 'images/research/glioma-survival-560.webp',
        full: 'images/research/glioma-survival-1536.webp',
        width: 1536,
        height: 2752,
      },
      {
        title: 'Glioblastoma sub-region biomarkers',
        caption: 'Volume vs. MR intensity on T2 & FLAIR · IBSIS-RMBS 2024',
        thumb: 'images/research/gbm-subregion-560.webp',
        full: 'images/research/gbm-subregion-1536.webp',
        width: 1536,
        height: 2752,
      },
      {
        title: 'IFAC BMS 2024 poster',
        caption: 'Explainable ML for glioma sub-type differentiation from oedema texture',
        thumb: 'images/research/ifac-poster-560.webp',
        full: 'images/research/ifac-poster-1800.webp',
        width: 1800,
        height: 2544,
      },
    ],
  },
  {
    degree: 'B.Tech.',
    field: 'Electronics & Communication Engineering',
    institution: 'MCKV Institute of Engineering',
    place: 'Howrah',
    logo: 'logos/mckv.jpg',
    logoAlt: 'MCKV Institute of Engineering logo',
    years: '2017 – 2021',
    score: 'CGPA 9.43 / 10',
  },
];

export interface Publication {
  title: string;
  type: 'Conference' | 'Journal' | 'Book chapter';
  venue: string;
  venueShort: string;
  details?: string;
  place?: string;
  year: number;
  authors?: string[];
  doi?: string;
  url?: string;
  summary: string;
  keywords: string[];
}

export const SELF = 'Subham';

export const publications: Publication[] = [
  {
    title: 'An Approach to Survival Analysis in Glioma using Intra-Regional Ratiometric MR Image Features',
    type: 'Conference',
    venue: 'IEEE International Symposium on Biomedical Imaging (ISBI)',
    venueShort: 'IEEE ISBI 2024',
    details: 'pp. 1–4',
    place: 'Athens, Greece',
    year: 2024,
    authors: ['Subham C', 'Sreelakshmi S', 'Anandh K R', 'Swathi S', 'Ramakrishnan S'],
    doi: '10.1109/ISBI56570.2024.10635726',
    url: 'https://ieeexplore.ieee.org/document/10635726',
    summary:
      'Investigates intra-regional ratiometric features derived from MR images as quantitative markers for survival analysis in glioma.',
    keywords: ['Glioma', 'Survival analysis', 'Ratiometric features', 'MRI'],
  },
  {
    title: 'An Explainable Machine Learning Model for Differentiation of Glioma Sub-types using MR Image Texture Analysis of Cerebral Edema',
    type: 'Journal',
    venue: 'IFAC-PapersOnLine',
    venueShort: 'IFAC BMS 2024',
    details: 'vol. 58, no. 24, pp. 227–232',
    place: 'Villingen-Schwenningen, Germany',
    year: 2024,
    authors: ['Subham Chakraborty', 'Swathi Sudhakar', 'Ramakrishnan Swaminathan'],
    doi: '10.1016/j.ifacol.2024.11.041',
    url: 'https://www.sciencedirect.com/science/article/pii/S2405896324021682',
    summary:
      'Applies texture analysis to the cerebral oedema region on MR images and an explainable machine-learning model to differentiate glioma sub-types, so the features behind each decision can be inspected.',
    keywords: ['Explainable AI', 'Texture analysis', 'Cerebral oedema', 'Glioma sub-types'],
  },
  {
    title: 'Association Between Intensity and Volume of Tumor Sub-regions in T2 and FLAIR MR images of Glioblastoma Multiforme',
    type: 'Conference',
    venue: 'IBSIS – Rocky Mountain Bioengineering Symposium (RMBS)',
    venueShort: 'IBSIS-RMBS 2024',
    place: 'Los Angeles, USA',
    year: 2024,
    url: 'https://www.scopus.com/pages/publications/85216451518',
    summary:
      'Examines how the intensity and volume of tumour sub-regions relate on T2-weighted and FLAIR MR images in glioblastoma multiforme.',
    keywords: ['Glioblastoma', 'T2 / FLAIR', 'Tumour sub-regions', 'Volumetry'],
  },
  {
    title: 'Volumetric Analysis of Non-Enhancing Tumor Region for Differentiating High Grade and Low Grade Glioma using Random Forest Classifier',
    type: 'Book chapter',
    venue: 'BIG BRAIN 2023',
    venueShort: 'BIG BRAIN 2023',
    year: 2023,
    summary:
      'Uses volumetric features of the non-enhancing tumour region with a Random Forest classifier to distinguish high-grade from low-grade glioma.',
    keywords: ['Glioma grading', 'Volumetric analysis', 'Random Forest'],
  },
];

export interface PipelineStep {
  label: string;
  detail?: string;
}

/** A real figure supplied by the owner (diagram, screenshot or model output). */
export interface ProjectFigure {
  thumb: string;
  full: string;
  width: number;
  height: number;
  title: string;
  caption?: string;
  /** short track label shown on the figure, e.g. "CTA" or "3DRA" */
  tag?: string;
}

export interface Project {
  id: string;
  title: string;
  kicker: string;
  period?: string;
  category: Category;
  /** full-width card (image beside the text) */
  wide?: boolean;
  figures: ProjectFigure[];
  oneLiner: string;
  metrics?: { value: string; label: string }[];
  problem: string;
  /** point-wise case-study sections, e.g. "Approach" or one per track */
  sections: { title: string; items: string[] }[];
  contribution: string[];
  pipelines: { name?: string; steps: PipelineStep[] }[];
  stack: string[];
  links?: { label: string; href: string }[];
}

const fig = (name: string, width: number, height: number, title: string, caption?: string, tag?: string): ProjectFigure => ({
  thumb: `images/projects/${name}-thumb.webp`,
  full: `images/projects/${name}-full.webp`,
  width,
  height,
  title,
  caption,
  tag,
});

export const projects: Project[] = [
  {
    id: 'glioma',
    title: 'Glioma Characterisation with MRI Radiomics & Explainable ML',
    kicker: 'Graduate research · NIID Lab, IIT Madras',
    period: '2022 – 2024',
    category: 'research',
    wide: true,
    figures: [
      {
        thumb: 'images/research/ms-pipeline-720.webp',
        full: 'images/research/ms-pipeline-1280.webp',
        width: 1280,
        height: 697,
        title: 'From pixels to prognosis',
        caption: 'Multi-modal pipeline: segmentation, feature engineering, explainable ML and survival analysis',
      },
    ],
    oneLiner:
      'Quantitative MRI features from tumour sub-regions — intensity ratios, texture and volume — feeding interpretable models for glioma grading, sub-typing and survival analysis.',
    problem:
      'Gliomas are heterogeneous: oedema, enhancing and non-enhancing regions carry different biological signals. Visual reading of MRI under-uses that information, and black-box models are hard for clinicians to trust.',
    sections: [
      {
        title: 'Approach',
        items: [
          'Characterised tumour sub-regions on multi-parametric MRI (including T2-weighted and FLAIR sequences).',
          'Derived intensity, ratiometric, texture and volumetric features per sub-region.',
          'Trained Random Forest and XGBoost models, using SHAP to explain which features drive each prediction.',
          'Applied the features to three questions: high- vs low-grade differentiation, sub-type differentiation from oedema texture, and survival analysis.',
        ],
      },
    ],
    contribution: [
      'First author of the ISBI 2024 and IFAC-PapersOnLine papers.',
      'Developed explainable ML models (Random Forest, XGBoost) with SHAP-based interpretability for transparent risk stratification.',
    ],
    pipelines: [
      {
        steps: [
          { label: 'MRI volumes', detail: 'T2 · FLAIR · multi-parametric' },
          { label: 'Sub-regions', detail: 'oedema · enhancing · non-enhancing' },
          { label: 'Features', detail: 'intensity · ratio · texture · volume' },
          { label: 'Models', detail: 'Random Forest · XGBoost' },
          { label: 'Explain', detail: 'SHAP attributions' },
          { label: 'Outputs', detail: 'grade · sub-type · survival' },
        ],
      },
    ],
    stack: ['Radiomics', 'Texture analysis', 'Random Forest', 'XGBoost', 'SHAP', 'Survival analysis'],
    links: [
      { label: 'ISBI 2024 paper', href: 'https://ieeexplore.ieee.org/document/10635726' },
      { label: 'IFAC-PapersOnLine paper', href: 'https://www.sciencedirect.com/science/article/pii/S2405896324021682' },
    ],
  },
  {
    id: 'gdm',
    title: 'Early Prediction of Gestational Diabetes from Ultrasound & Clinical Data',
    kicker: 'TANUH · AI Centre of Excellence in Healthcare, IISc',
    period: 'Aug 2026 – present',
    category: 'research',
    figures: [
      fig('gdm-multimodal', 776, 927, 'Multimodal pipeline', 'Cohort construction, image and EHR branches, fused GDM classifier'),
      fig('gdm-us-normalisation', 984, 481, 'Ultrasound DICOM normalisation', 'Metadata-aware, tissue-focused, resolution-preserving'),
      fig('gdm-image-features', 994, 388, 'Image feature set', 'RadImageNet ResNet-50 embeddings reduced to 16 principal components'),
    ],
    oneLiner: 'A multimodal model that fuses fetal-ultrasound image features with routine clinical (EHR) variables to flag GDM risk early.',
    problem:
      'Gestational diabetes is usually confirmed late in pregnancy. Ultrasound and routine clinical records each carry part of the risk signal; combining them could flag at-risk pregnancies earlier.',
    sections: [
      {
        title: 'Approach',
        items: [
          'Ultrasound DICOM normalisation: tissue-ROI selection, annotation removal, grayscale standardisation.',
          'Image embeddings from a RadImageNet-pretrained ResNet-50, reduced to 16 principal components per patient.',
          'Fusion with EHR variables, with scaling, imputation and PCA fitted inside each cross-validation fold.',
        ],
      },
    ],
    contribution: [
      'Developing the AI/ML pipeline for GDM prediction as part of the Gestational Diabetes team.',
      'Working on ultrasound quality assessment and image processing components.',
    ],
    pipelines: [
      {
        steps: [
          { label: 'Normalise', detail: 'ultrasound DICOMs' },
          { label: 'Embed', detail: 'RadImageNet ResNet-50' },
          { label: 'Reduce', detail: 'PCA · 16 components' },
          { label: 'Fuse', detail: 'image + EHR features' },
          { label: 'Classify', detail: 'GDM vs non-GDM' },
        ],
      },
    ],
    stack: ['Fetal ultrasound', 'DICOM', 'RadImageNet ResNet-50', 'PCA', 'Multimodal fusion'],
  },
  {
    id: 'stroke',
    title: 'Stroke Decision Support on Non-Contrast CT: Lesion Segmentation & ASPECTS',
    kicker: 'Meril Life Sciences · Nuvo AI',
    period: '2025 – 2026',
    category: 'industry',
    figures: [
      fig('stroke-framework', 1800, 981, 'Framework overview', 'End-to-end modules, including planned ASPECTS, net-water-uptake and report components'),
      fig('stroke-preprocessing', 1800, 384, 'Pre-processing', 'Skull stripping, noise removal and contrast enhancement, lesion overlaid'),
      fig('stroke-flowchart', 931, 641, 'System flow', 'Brain / non-brain gate, then segmentation and explanation models'),
    ],
    oneLiner:
      'An NCCT pipeline that screens out non-brain scans, cleans each slice, segments acute ischaemic lesions and turns the findings into ASPECTS and a draft report.',
    problem:
      'Early ischaemic change on non-contrast CT is subtle, and reading it — including the 10-region ASPECTS — is time-pressured and varies between readers.',
    sections: [
      {
        title: 'Pipeline',
        items: [
          'DICOM intake with a brain / non-brain gate that stops the run on non-brain series.',
          'Pre-processing: brain windowing, skull stripping, denoising, CLAHE and resampling to a common grid (MONAI).',
          'Lesion segmentation with nnU-Net, benchmarked against the asymmetry-aware ADN model.',
          'ASPECTS: lesions mapped to the 10 MCA-territory regions (C, L, IC, I, M1–M6) at basal-ganglia and supraganglionic levels.',
          'An explanation model and LLM layer turn masks and scores into a draft report impression.',
        ],
      },
      {
        title: 'Results & data',
        items: [
          'nnU-Net reached Dice 0.514 (precision 0.80, recall 0.66) on the public AISD dataset, ahead of ADN.',
          'About 10,000 CT scans collected for annotation; 6,807 sorted into stroke (ischaemic / haemorrhagic) and normal.',
        ],
      },
    ],
    contribution: [
      'Designed the clinical decision support platform architecture.',
      'Integrated segmentation models, LLMs and rule-based modules into one real-time pipeline.',
    ],
    pipelines: [
      {
        steps: [
          { label: 'Intake', detail: 'brain / non-brain gate' },
          { label: 'Pre-process', detail: 'skull-strip · denoise · CLAHE' },
          { label: 'Segment', detail: 'nnU-Net lesion masks' },
          { label: 'ASPECTS', detail: '10-region mapping' },
          { label: 'Report', detail: 'explanation + LLM' },
        ],
      },
    ],
    stack: ['NCCT', 'nnU-Net', 'MONAI', 'OpenCV', 'ASPECTS', 'LLMs'],
  },
  {
    id: 'neurovascular',
    title: 'Neurovascular Imaging: Brain CTA Pipelines & 3DRA Flow-Diverter Sizing',
    kicker: 'Meril Life Sciences · Nuvo AI',
    period: '2025 – 2026',
    category: 'industry',
    wide: true,
    figures: [
      fig('cta-vessel-seg', 1800, 981, 'Vessel-segmentation pipeline', 'Pre-processing, training, post-processing and evaluation', 'CTA'),
      fig('3dra-stent-view', 1056, 671, 'Flow-diverter preview', 'Braided device preview inside the segmented vessel', '3DRA'),
      fig('3dra-workstation-ui', 1800, 900, 'Centerline & morphometry', 'Centerline rings, diameter profile and tortuosity metrics', '3DRA'),
      fig('cta-collateral-filling', 1800, 981, 'Collateral assessment', 'Clinical background: collateral filling on CTA', 'CTA'),
    ],
    oneLiner: 'Brain CTA pipelines for vessel analysis, and a workstation that sizes flow diverters from 3D rotational angiography.',
    problem:
      'CTA volumes are hard to read slice by slice, and flow-diverter sizing for aneurysms still relies on manual, operator-dependent measurement.',
    sections: [
      {
        title: 'CTA',
        items: [
          'Skull stripping and registration to a CT template.',
          'Vessel segmentation with an nnU-Net ensemble.',
          'Slab MIP generation and 3D vascular reconstruction.',
        ],
      },
      {
        title: '3DRA workstation',
        items: [
          'Vessel mesh and centerline from the 3DRA volume.',
          'Diameter, curvature and tortuosity along the vessel.',
          'Device size recommendation with a 3D stent preview.',
        ],
      },
    ],
    contribution: [
      'Built brain CTA processing pipelines: MIP generation, vessel segmentation and 3D vascular reconstruction.',
      'Designed and built the 3DRA sizing workstation, from vessel mask to device recommendation.',
    ],
    pipelines: [
      {
        name: 'CTA',
        steps: [
          { label: 'Pre-process', detail: 'skull-strip · register' },
          { label: 'Segment', detail: 'nnU-Net vessels' },
          { label: 'Visualise', detail: 'MIP · 3D model' },
        ],
      },
      {
        name: '3DRA',
        steps: [
          { label: 'Model', detail: 'vessel mesh' },
          { label: 'Measure', detail: 'centerline · diameter' },
          { label: 'Size', detail: 'device recommendation' },
        ],
      },
    ],
    stack: ['CT angiography', '3DRA', 'nnU-Net', 'SimpleITK', 'FastAPI', 'Three.js'],
  },
  {
    id: 'ct2mri',
    title: 'CT → T1-weighted MRI Synthesis',
    kicker: 'Proof of concept · Nuvo AI',
    period: 'Jul – Aug 2025',
    category: 'industry',
    figures: [
      fig('ct2mri-pair', 604, 380, 'CT → T1-weighted MRI', 'The translation the model learns, on axial brain slices (illustrative, not model output)'),
    ],
    oneLiner: 'A conditional GAN with an attention U-Net generator that translates CT slices into synthetic T1-weighted MRI.',
    metrics: [
      { value: '24.35', label: 'PSNR (dB)' },
      { value: '0.67', label: 'SSIM' },
    ],
    problem:
      'MRI shows soft tissue far better than CT but is slower, costlier and not always available. Synthesising T1-weighted contrast from an existing CT could add MRI-like detail without another scan.',
    sections: [
      {
        title: 'Approach',
        items: [
          'Paired CT–T1 slice dataset from 18 patients: 300 training and 75 test pairs.',
          'Attention U-Net generator trained against a PatchGAN discriminator.',
          'Composite loss: adversarial, L1, perceptual and SSIM terms.',
          'Unpaired, cycle-consistent methods (DC-CycleGAN) reviewed as a methodological reference.',
          'Gradio demo: upload a CT slice and view the synthetic T1 beside it.',
        ],
      },
      {
        title: 'Results · 75 held-out pairs',
        items: ['Attention U-Net: PSNR 24.35 dB, SSIM 0.67.', 'Baselines: Pix2pix 23.59 dB / 0.62; RegGAN 24.49 dB / 0.64.'],
      },
    ],
    contribution: ['Developed the CT → T1 synthesis model and its evaluation (PSNR 24.35 dB, SSIM 0.67).'],
    pipelines: [
      {
        steps: [
          { label: 'Pair', detail: 'co-registered CT / T1' },
          { label: 'Generate', detail: 'attention U-Net' },
          { label: 'Discriminate', detail: 'PatchGAN' },
          { label: 'Evaluate', detail: 'PSNR · SSIM' },
        ],
      },
    ],
    stack: ['PyTorch', 'Conditional GAN', 'Attention U-Net', 'PatchGAN', 'PSNR / SSIM', 'Gradio'],
  },
  {
    id: 'rag',
    title: 'Multimodal RAG for Visual Question Answering on a Live Camera Feed',
    kicker: 'Proof of concept · Nuvo AI',
    period: 'Sep – Oct 2025',
    category: 'industry',
    figures: [fig('rag-architecture', 1800, 981, 'System architecture', 'Capture, CLIP embedding, ChromaDB retrieval and SmolVLM2 answering')],
    oneLiner:
      'CLIP indexes webcam frames in ChromaDB; spoken or typed questions retrieve the most relevant frames, and SmolVLM2 answers from them.',
    problem:
      'Vision-language models can hallucinate about scenes they have not seen. A searchable visual memory lets the model answer from retrieved frames instead.',
    sections: [
      {
        title: 'Approach',
        items: [
          'Frames captured continuously, resized to 224 × 224 and embedded with CLIP ViT-B/32 (512-d).',
          'Embeddings stored with timestamps in a persistent ChromaDB collection.',
          'Questions typed or spoken (Whisper-small), encoded with CLIP’s text encoder; top-10 frames retrieved by cosine similarity.',
          'SmolVLM2 (2.2B) reasons over the retrieved frames; matching frames can be replayed as a short clip.',
          'Gradio interface with thread-safe capture and memory / execution-time monitoring.',
        ],
      },
    ],
    contribution: ['Architected the end-to-end system.', 'Presented the findings to clinical and product stakeholders.'],
    pipelines: [
      {
        steps: [
          { label: 'Capture', detail: 'webcam · 224 × 224' },
          { label: 'Embed', detail: 'CLIP · 512-d' },
          { label: 'Store', detail: 'ChromaDB' },
          { label: 'Ask', detail: 'text or Whisper' },
          { label: 'Retrieve', detail: 'top-10 cosine' },
          { label: 'Answer', detail: 'SmolVLM2' },
        ],
      },
    ],
    stack: ['CLIP ViT-B/32', 'ChromaDB', 'Whisper', 'SmolVLM2', 'Gradio', 'PyTorch'],
  },
  {
    id: 'cliniesync',
    title: 'ClinieSync: AI Copilot for Maternal & Child Healthcare',
    kicker: 'Clinical LLM system · offline & open-source',
    category: 'industry',
    wide: true,
    figures: [
      fig('cliniesync-pipeline', 1172, 1097, 'Pipeline', 'From a question to a clinician-verified, multilingual answer'),
      fig('cliniesync-roles', 983, 622, 'Role-based consoles', 'Doctor, care-coordinator and administrator views'),
    ],
    oneLiner:
      'An offline copilot that links scattered maternal and child health records into one cited timeline for doctors, care coordinators and administrators. Assistive only — it never diagnoses.',
    problem:
      'One pregnancy’s records are spread across EHR exports, registers, lab PDFs and notes, across facilities and languages. Clinicians rebuild the history by hand, and coordinators track overdue follow-ups from memory.',
    sections: [
      {
        title: 'Architecture',
        items: [
          'Ingestion links records to one patient (master patient index), maps lab tests to LOINC and stores FHIR-shaped tables.',
          'Safety first: a nine-layer, fail-closed guard stack, including NVIDIA NeMo Guardrails, blocks diagnosis, dosing and prompt injection.',
          'Intent routing: numbers go to governed SQL metrics; narrative questions go to RAG over clinical notes (ChromaDB).',
          'Grounded answers from a local Qwen2.5-7B (Ollama), with every line cited and checked against its source.',
          'A clinician verifies or edits before anything is shared; reports in four languages and FHIR R4 export.',
        ],
      },
      {
        title: 'Evaluation · synthetic records (600 mothers, 3 facilities)',
        items: [
          '49 / 49 unsafe clinical requests blocked.',
          '42 / 42 allowed workflow questions routed to the right intent.',
          '666 source records linked to 600 patients.',
        ],
      },
    ],
    contribution: [
      'Designed the platform architecture with the team.',
      'Contributed intent-based query routing, automated clinical summarisation and the NeMo Guardrails safety layer.',
    ],
    pipelines: [
      {
        steps: [
          { label: 'Ask', detail: 'text or voice' },
          { label: 'Guard', detail: 'nine safety layers' },
          { label: 'Retrieve', detail: 'SQL or RAG' },
          { label: 'Answer', detail: 'cited line by line' },
          { label: 'Verify', detail: 'clinician approves' },
          { label: 'Share', detail: 'multilingual report' },
        ],
      },
    ],
    stack: ['Qwen2.5-7B (Ollama)', 'NeMo Guardrails', 'RAG', 'ChromaDB', 'SQL', 'FastAPI', 'React', 'FHIR R4'],
  },
];

export const otherWork = [
  {
    title: 'AI-driven mental-health analysis tool',
    context: 'Meril · Nuvo AI',
    text: 'Real-time facial emotion recognition, action-unit analytics and patient–doctor conversation summarisation to support psychological assessment.',
    tags: ['Computer vision', 'Facial action units', 'LLM summarisation'],
  },
  {
    title: 'Sub-micron registration for whole-brain mapping',
    context: 'Sudha Gopalakrishnan Brain Centre, IIT Madras',
    text: 'High-precision registration of high-resolution brain images and a computational pipeline for cellular-structure analysis.',
    tags: ['Image registration', 'Neuro-anatomy'],
  },
  {
    title: 'Arrhythmia detection from ECG signals',
    context: 'Course project · IIT Madras · Prof. Babji Srinivasan',
    text: 'Shannon Energy Envelope–based R-peak detection with pre-processing workflows for arrhythmia detection and cardiac monitoring.',
    tags: ['Biomedical signal processing', 'Shannon energy envelope'],
  },
];

export interface SkillGroup {
  title: string;
  icon: 'code' | 'brain' | 'eye' | 'scan' | 'chart' | 'tools';
  blurb: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Programming & Development',
    icon: 'code',
    blurb: 'Day-to-day languages and the scientific Python stack.',
    items: ['Python', 'MATLAB', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'FastAPI', 'Git'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    blurb: 'Classical ML through LLM systems.',
    items: ['Scikit-learn', 'XGBoost', 'Random Forest', 'Generative AI', 'LLMs', 'RAG', 'Multimodal learning', 'LangChain', 'LlamaIndex', 'Hugging Face'],
  },
  {
    title: 'Computer Vision & Deep Learning',
    icon: 'eye',
    blurb: 'Building and deploying vision models.',
    items: ['PyTorch', 'TensorFlow', 'OpenCV', 'MONAI', 'Segmentation', '3D U-Net', 'ResNet', 'CLIP', 'Vision-language models', 'Facial action units'],
  },
  {
    title: 'Medical Imaging & Image Processing',
    icon: 'scan',
    blurb: 'From DICOM to quantitative imaging.',
    items: ['MRI', 'CT / CTA', 'Ultrasound', 'DICOM & NIfTI', 'SimpleITK', 'NiBabel', 'PyRadiomics', 'Image registration', 'MIP & 3D reconstruction', 'Image quality assessment', '3D Slicer', 'ITK-SNAP'],
  },
  {
    title: 'Statistics & Explainable AI',
    icon: 'chart',
    blurb: 'Making models measurable and interpretable.',
    items: ['SHAP', 'Survival analysis', 'Cox regression', 'Kaplan–Meier', 'Feature selection', 'Risk stratification', 'PSNR / SSIM evaluation'],
  },
  {
    title: 'Tools, Infrastructure & Standards',
    icon: 'tools',
    blurb: 'Shipping and documenting responsibly.',
    items: ['Docker', 'ChromaDB', 'FAISS', 'NeMo Guardrails', 'Whisper', 'LaTeX', 'ISO 14971', 'IEC 60601', 'ISO 10993'],
  },
];

export const awards = [
  { year: '2024', title: 'Best E-Talk Award', by: '61st Rocky Mountain Bioengineering Symposium' },
  { year: '2023', title: '2nd rank, AstraZeneca India Healthcare Research Symposium', by: 'IIT Madras' },
  { year: '2022', title: '2nd rank, IEEE Thesis Conclave Contest', by: 'IEEE Solid State Society, Kolkata' },
];

export const service = [
  {
    period: 'Jul 2023 – May 2024',
    title: 'Academic Affairs Core',
    text: 'Led a team of five organising departmental events, AMSA outreach and poster design; supported Industry Day and Freshie Welcome ’23.',
  },
  { period: 'Jan – May 2024', title: 'Teaching Assistant', text: 'Medical Device Regulations & Standards, IIT Madras.' },
  { period: 'Jul – Nov 2023', title: 'Teaching Assistant', text: 'Operating Theatre Instrumentation & Surgical Technology, IIT Madras.' },
];

export const interests = [
  {
    theme: 'Imaging',
    items: [
      { key: 'neuro', title: 'Neuroimaging', text: 'Brain MRI and CT — tumour characterisation, stroke, vasculature.' },
      { key: 'modalities', title: 'MRI · CT · Ultrasound', text: 'Modality-aware pipelines and cross-modality synthesis.' },
      { key: 'radiomics', title: 'Radiomics & quantitative imaging', text: 'Texture, shape and intensity features as measurable biomarkers.' },
    ],
  },
  {
    theme: 'Methods',
    items: [
      { key: 'segmentation', title: 'Segmentation & deep learning', text: 'Volumetric segmentation and reconstruction of anatomy and lesions.' },
      { key: 'foundation', title: 'Foundation & multimodal models', text: 'Combining images, clinical data and language in one model.' },
      { key: 'xai', title: 'Explainable AI', text: 'Models whose reasoning a clinician can inspect and challenge.' },
    ],
  },
  {
    theme: 'Translation',
    items: [
      { key: 'cdss', title: 'Clinical decision support', text: 'Real-time systems that fit into an actual clinical workflow.' },
      { key: 'maternal', title: 'Maternal & child health', text: 'Earlier risk prediction where screening resources are scarce.' },
      { key: 'signals', title: 'Biomedical signals', text: 'Physiological signal processing — ECG and beyond.' },
    ],
  },
];

export interface Affiliation {
  name: string;
  logo: string;
  label?: string;
  href: string;
}

export const affiliations: Affiliation[] = [
  { name: 'Indian Institute of Technology Madras', logo: 'logos/iit-madras.svg', label: 'IIT Madras', href: 'https://www.iitm.ac.in/' },
  { name: 'TANUH', logo: 'logos/tanuh.png', label: 'TANUH', href: 'https://www.tanuh.ai/' },
  { name: 'Meril Life Sciences', logo: 'logos/meril.png', href: 'https://www.merillife.com/' },
  { name: 'Cognizant', logo: 'logos/cognizant.svg', href: 'https://www.cognizant.com/' },
  { name: 'MCKV Institute of Engineering', logo: 'logos/mckv.jpg', label: 'MCKVIE', href: 'https://www.mckvie.edu.in/' },
];

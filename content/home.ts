import { todo, type Maybe } from "@/lib/todo";
import type { Demo } from "@/components/work/DemoVideo";

/**
 * Homepage content. Facts come from docs/PORTFOLIO-BRIEF.docx §2.3 and the public
 * repos listed in docs/CONTENT-INVENTORY.md, plus the owner's CV (2026-11-30).
 * Anything unconfirmed is a todo().
 * "DRAFT COPY" marks wording written for the prototype that needs owner approval.
 */

// DRAFT COPY. Not on the homepage since the 2026-12-05 one-page layout; kept for reuse.
export const philosophy = {
  label: "Approach",
  statement:
    "Scientific data is rarely small, clean or simple. The work I care about is turning it into software people can rely on: pipelines that run on real hardware, models that are measured honestly, and tools scientists actually use.",
};

export type PlateState = "a" | "b" | "c";

export const disciplines: {
  state: PlateState;
  title: string;
  figure: string;
  body: string;
  tools: string[];
}[] = [
  {
    state: "a",
    title: "Complex, real-world data",
    figure: "Biological",
    // DRAFT COPY (2026-12-06): commercial framing; the science is the example, not the headline.
    body: "Large, noisy datasets where getting it wrong is costly. Today that means 3D biomedical imaging: understanding the data first, then segmenting it and turning it into measurements people can act on.",
    tools: ["Volume EM", "Micro-CT", "HiP-CT", "Skeletonisation", "Quantitative analysis"],
  },
  {
    state: "b",
    title: "Machine learning that’s measured honestly",
    figure: "Computational",
    body: "From classical ML with XGBoost and scikit-learn to deep learning in PyTorch, with the right metric, a fair baseline and systematic experiments behind every model.",
    tools: ["PyTorch", "PyTorch Lightning", "MONAI", "2.5D U-Net", "scikit-learn", "XGBoost"],
  },
  {
    state: "c",
    title: "From notebook to production",
    figure: "Engineering",
    body: "Models served through APIs and containers, tracked with MLflow, deployed on AWS, and training scaled out across multi-GPU HPC with reproducible pipelines.",
    tools: ["HPC", "Slurm", "Mixed precision", "FastAPI", "Docker", "Linux"],
  },
];

export type Project = {
  slug: string;
  title: string;
  discipline: string;
  context: string;
  summary: string;
  stack: string[];
  repo?: string;
  /** Confidential (e.g. patent pending): no stack, no case-study link. */
  private?: boolean;
  /** A real screen recording of the project, shown instead of the illustration. */
  demo?: Demo;
};

// DRAFT COPY (2026-11-30): written qualitatively from the brief and the owner's CV, with no
// figures, for the owner to correct. Numbers return only via CONTENT-INVENTORY §3.
export const selectedWork: Project[] = [
  // Order (owner, 2026-12-06): commercially legible work first, patent-pending last.
  {
    slug: "fraud-detection",
    title: "Fraud detection system",
    discipline: "Applied ML",
    context: "Personal project",
    summary:
      "An XGBoost classifier for card transactions, built on behavioural features such as spend in the last 30 minutes and amount relative to a user’s average, served in real time through FastAPI with a web UI and Docker.",
    stack: ["XGBoost", "scikit-learn", "FastAPI", "Docker"],
    repo: "https://github.com/aadedolapo/Fraud-detection",
    // Recorded 2026-12-06 from the repo's Docker build running locally, with two made-up transactions.
    demo: {
      src: "work/fraud-demo.mp4",
      poster: "work/fraud-demo-poster.jpg",
      alt: "Screen recording of the fraud detection web app: a small grocery purchase is scored as legitimate, then a large online purchase far from home is flagged as fraud.",
      caption: "Recorded running locally in Docker, with sample inputs. Not a live service.",
    },
  },
  {
    slug: "bible-study-rag",
    title: "Bible study RAG chatbot",
    discipline: "Generative AI",
    context: "Personal project · in progress",
    summary:
      "A retrieval-augmented chatbot over the World English Bible: document ingestion, chunking, embeddings, dense retrieval and LLM-generated answers for scripture questions and thematic study.",
    stack: ["LangChain", "Embeddings", "Vector store", "Python"],
    repo: "https://github.com/aadedolapo/bible-study-chatbot",
    // Recorded 2026-12-06 in Jupyter on the owner's Mac, using the repo's own classes and vector store.
    demo: {
      src: "work/bible-demo.mp4",
      poster: "work/bible-demo-poster.jpg",
      alt: "Screen recording of the retrieval notebook: Genesis 1:1 and John 3:16 are looked up by reference, then a semantic search for the first mention of Elijah returns five related verses with similarity scores.",
      label: "Retrieval demo",
      caption: "Recorded in a Jupyter notebook, showing retrieval only. The LLM answer step is not shown.",
    },
  },
  {
    slug: "distributed-training",
    title: "Multi-GPU training on HPC",
    discipline: "HPC",
    context: "Rosalind Franklin Institute · Manchester Metropolitan University",
    summary:
      "Taking training I develop locally onto GPU supercomputers: writing Slurm job scripts to run multi-GPU, mixed-precision training on Isambard-AI and Baskerville at work, after first using ARCHER2 for MSc coursework.",
    stack: ["Slurm", "Multi-GPU", "Mixed precision", "PyTorch", "Isambard-AI", "Baskerville", "ARCHER2"],
  },
  {
    slug: "volume-segmantics",
    title: "Volume-Segmantics: open-source 3D segmentation",
    discipline: "Open source",
    context: "Contributor · since 2025",
    summary:
      "Contributing to an open-source PyTorch library for segmenting volumetric microscopy data, used through its command line and Python API. My work includes supporting the package migration and integrating Optuna for configurable hyperparameter search over model and training settings.",
    stack: ["PyTorch", "Optuna", "CLI", "Python API"],
    repo: "https://github.com/rosalindfranklininstitute/volume-segmantics",
    // Screenshots of the public upstream repo and the owner's merged PR #35, taken 2026-12-07.
    demo: {
      src: "work/volseg-demo.mp4",
      poster: "work/volseg-demo-poster.jpg",
      alt: "Screenshots of the Volume-Segmantics repository on GitHub, then pull request 35, “Hyperparameter optimization using Optuna”, by aadedolapo, marked as merged.",
      label: "On GitHub",
      caption: "The public Volume-Segmantics repository, and my merged pull request adding Optuna hyperparameter search (#35).",
    },
  },
  {
    slug: "volume-em-analysis",
    title: "Quantitative analysis of volume EM",
    discipline: "Teaching",
    context: "EMBO practical course · Sep 2026",
    summary:
      "Teaching researchers to use their segmentations to answer scientific questions and quantify the results. Reproducible Jupyter notebooks for segmented volume electron microscopy data, covering skeletonisation, pore and throat network analysis, and surface area and volume, taught at an EMBO practical course on advanced volume EM analysis.",
    stack: ["Python", "Jupyter", "Skeletonisation", "Pore networks"],
    // Public course page (owner confirmed it is their course, 2026-12-07). Screenshots taken that day;
    // the speaker frame is cropped to the owner's own tile, so no other speakers appear.
    demo: {
      src: "work/embo-demo.mp4",
      poster: "work/embo-demo-poster.jpg",
      alt: "Screenshots of the public EMBO course page, “Advanced analysis and processing of volume electron microscopy data”, 20 to 26 September 2026 in České Budějovice, then Dolapo Adebo’s entry in its speaker list.",
      label: "On EMBO",
      caption: "The public course page, and my entry in its speaker list.",
    },
  },
  {
    slug: "cell-detection",
    title: "Automated cell detection in microscopy",
    discipline: "Scientific ML",
    context: "Rosalind Franklin Institute · industry collaboration",
    // Patent filing in progress (owner, 2026-12-05): no method, architecture or tooling details.
    summary:
      "Computer vision for automated cell analysis in microscopy images, built with an industry partner. A patent application is in progress, so the details are private for now.",
    stack: [],
    private: true,
  },
];

export type Outcome = {
  title: string;
  body: string;
  /** Shown only when approved (definition, baseline and context confirmed). */
  metric?: { value: string; approved: boolean; pending: string };
};

// Not on the homepage since 2026-12-05; kept for case studies.
// DRAFT COPY (2026-11-30): qualitative. A metric is added back only when its
// CONTENT-INVENTORY §3 row is complete and approved.
export const outcomes: Outcome[] = [
  {
    title: "Faster model development",
    body: "Transfer learning, pre-trained encoders and systematic evaluation to reach usable segmentation models sooner when labelled data is scarce.",
  },
  {
    title: "Less manual analysis for scientists",
    body: "A Python benchmarking package that scores tomography reconstructions on five image-quality metrics, replacing side-by-side manual comparison.",
  },
  {
    title: "Segmentation at HPC scale",
    body: "Running large batches of segmentation experiments on a multi-GPU node with mixed precision.",
  },
  {
    title: "Teaching volume EM analysis",
    body: "Invited speaker and instructor at an EMBO practical course on AI-assisted volume EM analysis: teaching material, Jupyter notebooks and hands-on support.",
  },
];

export const contact = {
  label: "Contact",
  heading: "Working on hard data, or the systems around it?",
  // DRAFT COPY
  body: "I’m happy to talk about data science, machine learning and applied AI roles or collaborations. Email is the quickest way to reach me.",
};

export type ExperienceEntry = {
  period: string;
  title: string;
  org: string;
  /** Optional one-line setting, e.g. funding or team. */
  context?: string;
  kind?: "role" | "open-source" | "teaching";
  current?: boolean;
  points: string[];
  tags: string[];
};

// From the owner's CV (public/cv, 2026-11-30), rewritten for the site WITHOUT the CV's figures:
// numbers return only through the metrics register (CONTENT-INVENTORY §3). Current title per
// owner 2026-12-05. Dates corrected by owner 2026-12-05 (CONTENT-INVENTORY §8).
export const experience: ExperienceEntry[] = [
  {
    period: "May 2024 – now",
    title: "Data Scientist & ML Engineer",
    org: "The Rosalind Franklin Institute",
    context: "Research and industry collaboration supported by an Innovate UK SPARK Award",
    current: true,
    points: [
      "Own the end-to-end delivery of ML systems: problem definition, data exploration, model development, evaluation and deployment.",
      "Develop computer-vision models and inference pipelines for automated analysis of microscopy images with an industry partner (patent application in progress, so the method stays private).",
      "Shortened model development with transfer learning, pre-trained encoders and systematic evaluation.",
      "Keep the codebase modular and containerised, with unit tests and MLflow experiment tracking for reproducibility.",
      "Deliver quantitative metrics and Power BI dashboards with SQL reporting to the industry partner’s specification, and present results to technical and non-technical audiences.",
    ],
    tags: ["PyTorch", "Computer vision", "MLflow", "Docker", "Power BI", "SQL"],
  },
  {
    period: "Jun 2025 – now",
    title: "Open-source contributor",
    org: "Volume-Segmantics",
    kind: "open-source",
    points: [
      "Contribute to an open-source PyTorch library for 3D volumetric segmentation, supporting the package migration and model training through its command line and Python API.",
      "Integrated Optuna for automated hyperparameter optimisation, so model and training settings can be searched with configurable studies.",
    ],
    tags: ["PyTorch", "Optuna", "CLI", "Python API"],
  },
  {
    period: "Sep 2026",
    title: "Instructor",
    org: "EMBO Practical Course: Advanced analysis and processing of volume electron microscopy data",
    kind: "teaching",
    points: [
      "Developed teaching material and reproducible Jupyter notebooks for quantitative analysis of segmented volume EM data: skeletonisation, pore and throat network analysis, and surface area and volume.",
      "Supported international participants in the practical sessions, troubleshooting code and debugging analysis workflows.",
    ],
    tags: ["Python", "Jupyter", "Quantification"],
  },
  {
    period: "Jun – Aug 2023",
    title: "Data Scientist (intern)",
    org: "The Rosalind Franklin Institute",
    points: [
      "Built and shipped a Python benchmarking package that scores tomography reconstructions on five image-quality metrics, replacing side-by-side manual comparison for scientists.",
      "Found and removed bottlenecks in end-to-end analytics workflows.",
      "Led knowledge-sharing sessions on ML and computer-vision fundamentals for a cross-disciplinary research team.",
      "Worked in an Agile team with Git feature branches and code review.",
    ],
    tags: ["Python", "Tomography", "Image quality", "Git"],
  },
  {
    period: "Jun – Oct 2023",
    title: "Deep Learning Engineer",
    org: "Manchester Metropolitan University",
    points: [
      "Designed and implemented a deep learning pipeline that detects and classifies facial expressions in long-form video, combining CNN architectures with MediaPipe landmark detection.",
      "Evaluated on the CAS(ME)² benchmark against published results.",
    ],
    tags: ["Python", "PyTorch", "CNN", "MediaPipe", "OpenCV", "Computer vision"],
  },
  {
    period: "Jun – Jul 2023",
    title: "Data Scientist / ML Engineer",
    org: "Personal project",
    points: [
      "Built an end-to-end vehicle price prediction and recommendation pipeline on anonymised listings: preprocessing, feature engineering, model selection, feature-importance analysis, and deployment as a live web application.",
    ],
    tags: ["Machine learning", "Feature engineering", "Feature importance"],
  },
];

export type EducationEntry = {
  period: string;
  degree: string;
  award?: string;
  org: string;
  place: string;
  /** What the course covered, from the owner's description (2026-12-05). */
  summary: string;
  /** Module titles, as given by the owner (2026-12-07). */
  topics: readonly string[];
  dissertation?: string;
};

// Owner, 2026-12-05. Grades are deliberately not shown except the MSc Distinction (owner's choice).
export const education: EducationEntry[] = [
  {
    period: "Sep 2022 – Oct 2023",
    degree: "MSc Data Science",
    award: "Distinction",
    org: "Manchester Metropolitan University",
    place: "Manchester, UK",
    summary:
      "The principles of data science end to end: from data management and governance, through computational mathematics and statistics, to machine learning, advanced machine learning and deep learning.",
    topics: [
      "Principles of Data Science",
      "Machine Learning Concepts",
      "Advanced Machine Learning",
      "Data Management & Governance",
      "Computational Mathematics & Statistical Analysis",
      "Deep Learning",
      "Algorithms & Data Structures",
    ],
    dissertation: "Spotting macro and micro facial expressions in video sequences",
  },
  {
    period: "Jan 2016 – Jan 2020",
    degree: "BSc Actuarial Science",
    org: "University of Lagos",
    place: "Lagos, Nigeria",
    summary:
      "The quantitative foundation under my work: probability, risk analysis and the mathematics of life insurance.",
    topics: [
      "Financial Mathematics",
      "Probability & Statistics",
      "Life & Other Contingencies",
      "Actuarial & Business Forecasting",
      "Survival Models",
    ],
    dissertation: "Application of a mortality graduation model to the incidence of malaria",
  },
  {
    period: "2013 – 2014",
    degree: "Diploma Foundation Programme, Computer Engineering",
    org: "University of Lagos",
    place: "Lagos, Nigeria",
    summary: "An engineering foundation year, mostly mathematics: calculus and differentiation.",
    topics: ["Calculus", "Engineering mathematics"],
  },
];

export type Certification = { name: string; issuer: string; year: Maybe<string> };

export const certifications: Certification[] = [
  { name: "AWS Machine Learning Associate", issuer: "Amazon Web Services", year: todo("AWS ML Associate: CV says January 2027; confirm status (earned or planned)") },
  { name: "Associate Data Scientist", issuer: "DataCamp", year: "2023" },
  { name: "Applied Data Science: Scientific Computing & Python", issuer: "WorldQuant University", year: "2021" },
  { name: "Intermediate SQL", issuer: "Dataquest", year: "2021" },
];

export type Skill = { name: string; note?: "primary" | "basic" | "learning" | "familiar" };
export type SkillGroup = { title: string; items: Skill[] };

const plain = (...names: string[]): Skill[] => names.map((name) => ({ name }));

// Technical Skills from the owner's CV (2026-11-30). Regrouped 2026-12-05 after owner review:
// each skill appears once; languages are a row above the cards; methods are separated from tools;
// data, databases and visualisation are one card with NumPy and SciPy. Owner trimmed further
// (2026-12-05): no statistics/methods card; only tools the owner uses day to day.
// Proficiency notes are the CV's own ("primary", "basic", "exposure / actively developing" →
// learning, "familiar with IaC concepts" → familiar).
export const languages: Skill[] = [
  { name: "Python", note: "primary" },
  { name: "SQL" },
  { name: "C#" },
  { name: "R", note: "basic" },
];

export const skills: SkillGroup[] = [
  { title: "Data & analytics", items: plain("Pandas", "NumPy", "SciPy", "PostgreSQL", "Power BI", "Tableau") },
  { title: "AI & machine learning", items: plain("PyTorch", "PyTorch Lightning", "scikit-learn", "XGBoost", "OpenCV", "MONAI", "NLP") },
  { title: "LLMs & RAG", items: plain("LangChain", "RAG pipelines", "Vector stores", "Prompt engineering") },
  {
    title: "MLOps",
    items: [...plain("Docker", "MLflow", "Git", "Linux", "HPC"), { name: "Terraform", note: "familiar" }],
  },
  { title: "Deployment", items: plain("FastAPI", "Gradio", "Streamlit", "AWS") },
];

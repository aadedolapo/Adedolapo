import { todo, type Maybe } from "@/lib/todo";

/**
 * Case studies (PRD §6.3 template: summary + facts → problem → context → role → approach →
 * architecture → implementation → results → lessons → links).
 *
 * Sources, checked 2026-12-05 — nothing beyond these is claimed:
 *  - fraud-detection: github.com/aadedolapo/Fraud-detection README (features, API, stack, model notes).
 *  - bible-study-rag: notebook/rag_pipeline.ipynb in the public repo (what is built today). The LLM
 *    answer step is NOT in the public notebook, so it is described as in progress.
 *  - volume-segmantics: merged PRs by the owner in rosalindfranklininstitute/volume-segmantics
 *    (#35 Optuna; #12, #22, #27, #37 documentation) and the owner's commit messages.
 *  - distributed-training, volume-em-analysis: owner statements in this project and the CV.
 * Results and lessons are the owner's to supply; no figures without CONTENT-INVENTORY §3 approval.
 */

export type Step = { label: string; detail?: string };

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  facts: {
    type: string;
    role: Maybe<string>;
    when: Maybe<string>;
    status?: string;
    stack: string[];
  };
  links: { label: string; href: string }[];
  problem: Maybe<string>;
  context: Maybe<string>;
  role: Maybe<string>;
  approach: Maybe<string[]>;
  architecture: { caption: string; steps: Step[] };
  implementation: Maybe<string[]>;
  results: Maybe<string[]>;
  lessons: Maybe<string[]>;
};

const GH = "https://github.com/aadedolapo/";
const VS_UPSTREAM = "https://github.com/rosalindfranklininstitute/volume-segmantics";

export const caseStudies: CaseStudy[] = [
  {
    slug: "fraud-detection",
    title: "Fraud detection system",
    summary:
      "An end-to-end fraud classifier for card transactions: engineered behavioural features, an XGBoost model, a FastAPI service and a web interface, packaged with Docker.",
    facts: {
      type: "Personal project",
      role: "Built end to end",
      when: "Dec 2025",
      stack: ["Python", "XGBoost", "scikit-learn", "Pandas", "FastAPI", "Docker"],
    },
    links: [{ label: "Code on GitHub", href: `${GH}Fraud-detection` }],
    problem:
      "Card fraud has to be flagged while the transaction is happening, from only a handful of details about it. A prediction is only useful if it arrives in real time and comes with enough context to trust it.",
    context:
      "I wanted to build the whole path a fraud model needs in practice, not just a notebook: features, model, an API, an interface and a deployable container. Fraudulent transactions are rare, so the classes are heavily imbalanced.",
    role: "Everything: feature engineering, model training, the prediction API, the web interface and the Docker setup.",
    approach: [
      "The user supplies seven details about a transaction: category, amount, cardholder gender, job and age, distance from home, and day of week.",
      "The service generates seven behavioural and time-based features from them: city population, transaction hour, a night-transaction flag (midnight to 6 am), number of transactions and amount spent in the last 30 minutes, time since the last transaction, and the amount relative to the user’s average.",
      "Features go through a saved preprocessing pipeline (StandardScaler and target encoding) into an XGBoost classifier, chosen for its handling of imbalanced classes.",
      "Every prediction returns a label, a probability and the generated features, so the result can be inspected rather than taken on trust.",
    ],
    architecture: {
      caption: "Request path for a single prediction",
      steps: [
        { label: "Web interface", detail: "HTML, CSS, vanilla JS" },
        { label: "POST /predict", detail: "FastAPI + Uvicorn" },
        { label: "Feature generation", detail: "7 behavioural + time features" },
        { label: "Preprocessing", detail: "StandardScaler, target encoding" },
        { label: "XGBoost", detail: "serialised with joblib" },
        { label: "Response", detail: "label, probability, features" },
      ],
    },
    implementation: [
      "FastAPI backend served by Uvicorn, with interactive API docs at /docs.",
      "Model, preprocessing pipeline and target encoder saved as joblib artefacts and loaded at start-up.",
      "Dockerfile and Docker Compose for a one-command deployment.",
      "A lightweight web interface for testing transactions and revealing the generated features.",
    ],
    results: todo("Fraud: evaluation metric(s) with dataset, split and threshold (CONTENT-INVENTORY §2/§3)"),
    lessons: todo("Fraud: 2–3 lessons in your own words"),
  },
  {
    slug: "bible-study-rag",
    title: "Bible study RAG chatbot",
    summary:
      "A retrieval pipeline over the World English Bible that understands both exact references and themes, as the foundation for a scripture question-answering assistant.",
    facts: {
      type: "Personal project",
      role: "Built end to end",
      when: "2025 – now",
      status: "In progress",
      stack: ["Python", "LangChain", "Sentence Transformers", "ChromaDB"],
    },
    links: [{ label: "Code on GitHub", href: `${GH}bible-study-chatbot` }],
    problem:
      "Scripture questions come in two shapes: exact references (“What does Genesis 1:1 say?”) and themes, sometimes within one book (“love in John”). A useful study assistant has to handle both.",
    context:
      "A personal project built on the public-domain World English Bible. The retrieval layer is built; generating answers with an LLM on top of it is the part still in progress.",
    role: "Everything so far: ingestion, embeddings, the vector store and the retrieval logic.",
    approach: [
      "Treat each verse as a document and keep its book, chapter and verse as metadata, so results can always cite exactly where they come from.",
      "Remove duplicated verses before embedding.",
      "Embed verses with the all-mpnet-base-v2 sentence-transformer and store them in a persistent ChromaDB collection.",
      "A “smart retriever” first tries to parse the question as a reference (including common book abbreviations) and detects book-specific topical queries; otherwise it falls back to semantic search over the whole text.",
    ],
    architecture: {
      caption: "Retrieval pipeline (the LLM step is in progress)",
      steps: [
        { label: "Bible text", detail: "World English Bible" },
        { label: "Verse parser", detail: "book, chapter, verse metadata" },
        { label: "Deduplicate" },
        { label: "Embed", detail: "all-mpnet-base-v2" },
        { label: "ChromaDB", detail: "persistent vector store" },
        { label: "Smart retriever", detail: "reference parsing + semantic search" },
        { label: "LLM answer", detail: "in progress" },
      ],
    },
    implementation: [
      "Ingestion with LangChain document loaders and a custom verse parser.",
      "Small, single-purpose classes: an embedding manager, a vector store wrapper, a retriever and the smart retriever on top.",
      "Results returned with their verse references so answers stay grounded in the text.",
    ],
    results: todo("Bible RAG: anything you measured or observed (e.g. example queries that work well)"),
    lessons: todo("Bible RAG: 2–3 lessons in your own words"),
  },
  {
    slug: "volume-segmantics",
    title: "Volume-Segmantics: hyperparameter search and docs",
    summary:
      "My contributions to an open-source PyTorch library for segmenting volumetric microscopy data: automated hyperparameter optimisation with Optuna, and the project’s documentation site and its deployment.",
    facts: {
      type: "Open source · team project",
      role: "Contributor",
      when: "2025 – now",
      stack: ["Python", "PyTorch", "Optuna", "Sphinx", "GitHub Actions", "Poetry"],
    },
    links: [
      { label: "Upstream repository", href: VS_UPSTREAM },
      { label: "Optuna pull request (#35)", href: `${VS_UPSTREAM}/pull/35` },
    ],
    problem:
      "How well a segmentation model works on volumetric data depends heavily on the model and training settings, and tuning them by hand is slow. And an open-source tool is only as usable as its documentation.",
    context:
      "Volume-Segmantics is an open-source library from the Rosalind Franklin Institute for semantic segmentation of volumetric data with PyTorch, used through its command line and Python API. It is a team project; this case study covers my part.",
    role: "Contributor. My merged work: the Optuna optimisation module (PR #35) and the documentation setup and automated deployment (PRs #12, #22, #27, #37).",
    approach: [
      "Wrap training and evaluation in Optuna studies, so model and training parameters, including the model type itself, can be searched with configurable search spaces.",
      "Visualise studies with parallel-coordinates plots to see which settings matter.",
      "Add tests for the optimisation module.",
      "Set up the documentation with Sphinx and MyST, built and deployed automatically with GitHub Actions, and keep the CI working with Poetry.",
    ],
    architecture: {
      caption: "Hyperparameter search loop",
      steps: [
        { label: "Search space", detail: "model type + training settings" },
        { label: "Optuna trial", detail: "samples a configuration" },
        { label: "Train & evaluate", detail: "Volume-Segmantics" },
        { label: "Score", detail: "reported back to the study" },
        { label: "Best settings", detail: "+ parallel-coordinates plot" },
      ],
    },
    implementation: [
      "Optuna optimisation module integrated with the library’s training path, with the search space configurable.",
      "Test script for the optimisation module.",
      "Documentation built with Sphinx and MyST and deployed automatically through GitHub Actions.",
      "CI maintenance: Poetry-based installs, Python version and workflow fixes.",
    ],
    results: [
      "Optuna hyperparameter optimisation merged upstream (PR #35).",
      "Documentation setup and automated deployment merged upstream (PRs #12, #22, #27, #37).",
    ],
    lessons: todo("Volume-Segmantics: 2–3 lessons from contributing to a shared research codebase"),
  },
  {
    slug: "distributed-training",
    title: "Distributed training on HPC",
    summary:
      "Scaling segmentation training across GPUs on HPC systems including Isambard-AI, Baskerville and ARCHER2, with distributed data parallelism and mixed precision.",
    facts: {
      type: "Research engineering",
      role: todo("HPC: your role"),
      when: todo("HPC: dates"),
      stack: ["PyTorch", "DDP", "Mixed precision", "NCCL", "Slurm"],
    },
    links: [],
    problem:
      "Training segmentation models on large volumetric datasets is slow on a single GPU, and every experiment waits in line behind the last one.",
    context:
      "Work at the Rosalind Franklin Institute and Manchester Metropolitan University, running on shared HPC systems including Isambard-AI, Baskerville and ARCHER2, scheduled through Slurm.",
    role: todo("HPC: what you personally set up and ran"),
    approach: [
      "Distributed data parallelism: one process per GPU, with gradients synchronised over NCCL.",
      "Mixed-precision training to cut memory use and step time.",
      "Measuring where the time actually goes before optimising.",
    ],
    architecture: {
      caption: "One distributed training job",
      steps: [
        { label: "Slurm job", detail: "requests GPUs on a node" },
        { label: "DDP processes", detail: "one per GPU" },
        { label: "Mixed-precision step", detail: "forward + backward" },
        { label: "Gradient sync", detail: "NCCL all-reduce" },
        { label: "Metrics & checkpoints" },
      ],
    },
    implementation: todo("HPC: implementation details you can share (job scripts, profiling, data loading)"),
    results: todo("HPC: outcomes, with definitions (e.g. runs completed, time saved) — §3 approval needed"),
    lessons: todo("HPC: 2–3 lessons"),
  },
  {
    slug: "volume-em-analysis",
    title: "Teaching quantitative volume EM analysis",
    summary:
      "Teaching researchers to turn segmentations of volume electron microscopy data into measurements that answer their questions, as an instructor at an EMBO practical course.",
    facts: {
      type: "Teaching",
      role: "Instructor",
      when: "Oct 2026",
      stack: ["Python", "Jupyter", "Skeletonisation", "Pore networks"],
    },
    links: [],
    problem:
      "Segmenting volume EM data is only half the job. Researchers then need to quantify what they segmented to answer their scientific questions, and that step is often where they get stuck.",
    context:
      "The EMBO Practical Course on AI-assisted Volume EM Analysis, with international participants working on their own analysis questions.",
    role: "Instructor: I developed teaching material and reproducible notebooks, and supported participants during the practical sessions.",
    approach: [
      "Start from a segmentation and show how to answer questions with it, step by step.",
      "Cover the core quantification methods: skeletonisation, pore and throat network analysis, and surface area and volume.",
      "Keep every analysis in reproducible Jupyter notebooks participants can rerun on their own data.",
    ],
    architecture: {
      caption: "From segmentation to answer",
      steps: [
        { label: "Segmentation", detail: "volume EM" },
        { label: "Skeletonisation" },
        { label: "Pore & throat network" },
        { label: "Surface area & volume" },
        { label: "Measurements", detail: "answer the question" },
      ],
    },
    implementation: [
      "Reproducible Jupyter notebooks for each analysis.",
      "Hands-on support in the practical sessions: troubleshooting code and debugging analysis workflows.",
    ],
    results: todo("EMBO: anything you can share (participants, feedback, materials link)"),
    lessons: todo("EMBO: 2–3 lessons from teaching"),
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

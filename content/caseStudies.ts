import type { Maybe } from "@/lib/todo";

/**
 * Case studies (PRD §6.3 template: summary + facts → problem → context → role → approach →
 * architecture → implementation → results → lessons → links).
 *
 * Sources, checked 2026-12-05 — nothing beyond these is claimed:
 *  - fraud-detection: github.com/aadedolapo/Fraud-detection README (features, API, stack, model notes),
 *    plus notebooks/xgboost_apporach.ipynb and notebooks/Inference.ipynb for sampling, split and the
 *    held-out results (owner asked for them to be taken from the repo, 2026-12-06).
 *  - bible-study-rag: notebook/rag_pipeline.ipynb in the public repo, plus the owner's confirmation
 *    (2026-12-06) that the LLM answer step is built. Which LLM is not stated until confirmed.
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
  /** null = deliberately left out (e.g. confidential work), not missing. */
  implementation: Maybe<string[]> | null;
  results: Maybe<string[]> | null;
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
      when: "Sep – Dec 2025",
      stack: ["Python", "XGBoost", "scikit-learn", "imbalanced-learn", "MLflow", "FastAPI", "Docker"],
    },
    links: [{ label: "Code on GitHub", href: `${GH}Fraud-detection` }],
    problem:
      "Card fraud has to be flagged while the transaction is happening, from only a handful of details about it. A prediction is only useful if it arrives in real time and comes with enough context to trust it.",
    context:
      "I wanted to build the whole path a fraud model needs in practice, not just a notebook: features, model, an API, an interface and a deployable container. Fraudulent transactions are rare, so the classes are heavily imbalanced.",
    role: "Everything: feature engineering, model training, the prediction API, the web interface and the Docker setup.",
    approach: [
      "The user supplies seven details about a transaction: category, amount, cardholder gender, job and age, distance from home, and day of week.",
      "In training, seven behavioural and time-based features were engineered from each cardholder’s transaction history: city population, transaction hour, a night-transaction flag (midnight to 6 am), number of transactions and amount spent in the last 30 minutes, time since the last transaction, and the amount relative to the user’s average.",
      "A single form submission has no history behind it, so the demo app fills those seven features with random placeholder values. The demo shows the full request path working; it is not a measure of accuracy.",
      "Training data: about 1.3 million transactions, with fraud under 1%. I kept every fraud case and sampled 30% of genuine transactions to make the data workable, split it 80/20, then applied SMOTE to the training portion only to balance the classes.",
      "Tuned XGBoost with Hyperopt (maximising ROC AUC) and tracked every run in MLflow.",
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
    // From notebooks/Inference.ipynb (deployed model, separate test file). Owner-requested 2026-12-06.
    results: [
      "Tested on a separate file of 555,163 transactions the model never saw during training. Only 0.39% of them (2,145) are fraud. The data is a public, simulated card-transaction dataset, not real customer data.",
      "At the default 0.5 threshold the model caught 69% of fraudulent transactions (recall), and 67% of the transactions it flagged really were fraud (precision): an F1 score of 0.68 for the fraud class.",
      "Why not accuracy: with fraud this rare, a model that never flags anything is 99.6% accurate and catches nothing. Precision and recall on the fraud class are the numbers that matter.",
    ],
    // DRAFT COPY (2026-12-06): summarised from the notebooks at the owner's request; owner to approve.
    lessons: [
      "Measure on data the resampling never touched. On a split taken from my resampled training data the model looked far stronger (fraud recall 0.90, near-perfect cross-validation) than on the untouched test file (0.69). Cross-validating after SMOTE lets synthetic rows leak into validation and inflates the score.",
      "Imbalance has to be handled deliberately: undersample to make a large dataset workable, rebalance only the training data, and report precision and recall rather than accuracy.",
      "The threshold is a business decision. 0.5 is only a default; in production it would be set by the cost of a missed fraud against the cost of blocking a genuine customer.",
    ],
  },
  {
    slug: "bible-study-rag",
    title: "Bible study RAG chatbot",
    summary:
      "A retrieval-augmented assistant over the World English Bible that understands both exact references and themes, and answers scripture questions with an LLM grounded in the retrieved verses.",
    facts: {
      type: "Personal project",
      role: "Built end to end",
      when: "Dec 2025 – now",
      status: "In progress · learning project",
      stack: ["Python", "LangChain", "Sentence Transformers", "ChromaDB"],
    },
    links: [{ label: "Code on GitHub", href: `${GH}bible-study-chatbot` }],
    problem:
      "Scripture questions come in two shapes: exact references (“What does Genesis 1:1 say?”) and themes, sometimes within one book (“love in John”). A useful study assistant has to handle both.",
    context:
      "A personal project built on the public-domain World English Bible. Retrieval finds the relevant verses, then an LLM generates an answer from them, all running locally on my own PC. It is a straightforward RAG pipeline, not yet agentic: I am using it to teach myself LLM application engineering, and the next stage is to make it agentic and give it proper evaluation.",
    role: "Everything so far: ingestion, embeddings, the vector store, the retrieval logic and the LLM answer step.",
    approach: [
      "Treat each verse as a document and keep its book, chapter and verse as metadata, so results can always cite exactly where they come from.",
      "Remove duplicated verses before embedding.",
      "Embed verses with the all-mpnet-base-v2 sentence-transformer and store them in a persistent ChromaDB collection.",
      "A “smart retriever” first tries to parse the question as a reference (including common book abbreviations) and detects book-specific topical queries; otherwise it falls back to semantic search over the whole text.",
    ],
    architecture: {
      caption: "Retrieval-augmented generation pipeline",
      steps: [
        { label: "Bible text", detail: "World English Bible" },
        { label: "Verse parser", detail: "book, chapter, verse metadata" },
        { label: "Deduplicate" },
        { label: "Embed", detail: "all-mpnet-base-v2" },
        { label: "ChromaDB", detail: "persistent vector store" },
        { label: "Smart retriever", detail: "reference parsing + semantic search" },
        { label: "LLM answer", detail: "grounded in retrieved verses" },
      ],
    },
    implementation: [
      "Ingestion with LangChain document loaders and a custom verse parser.",
      "Small, single-purpose classes: an embedding manager, a vector store wrapper, a retriever and the smart retriever on top.",
      "Results returned with their verse references so answers stay grounded in the text.",
    ],
    // Observed in notebook/rag_pipeline.ipynb (public repo) and the owner's context, 2026-12-06. No formal evaluation yet.
    results: [
      "The whole World English Bible is indexed: 31,102 verses parsed, 16 duplicates removed, and 31,086 verses embedded as 768-dimensional vectors in ChromaDB.",
      "Reference questions return the exact verse, including loosely typed ones: “What does Genesis 1:1 say?” and “John 3 16” both find the right verse.",
      "An honest failure: “faith in the new testament” was read as a search inside a book called “The” and returned nothing. The rule-based parser handles clean references but misfires on ordinary phrasing.",
      "Semantic search finds related verses but not always the right one: “first mention of Elijah” returned five verses about Elijah (similarity 0.35–0.42), none of them the actual first mention in 1 Kings 17:1. Embeddings match meaning, not order or “firstness”.",
      "There is no formal evaluation yet. Building a set of test questions with expected verses is part of the next stage.",
    ],
    // DRAFT COPY (2026-12-06): summarised from the notebook and the owner's context; owner to approve.
    lessons: [
      "Structure matters more than chunk size here. Treating each verse as its own document, with book, chapter and verse as metadata, makes every answer citable.",
      "Hand-written query routing is brittle. Regular expressions are fine for “John 3:16” but break on natural questions, which is exactly where an LLM-driven router or agent should help.",
      "Retrieval needs its own evaluation. Without test questions and expected verses, it is hard to tell whether a change actually makes answers better.",
    ],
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
    // DRAFT COPY (2026-12-07): the owner's theme (software-engineering habits for contributing to a
    // shared open-source repo), grounded in PR #35's own commit history and files. Owner to approve.
    lessons: [
      "A shared codebase keeps moving while you work. My Optuna branch needed a rebase-conflict fix and changes pulled in from main before it could merge. Now I sync with main often and keep each pull request focused, so it stays easy to review and easy to merge.",
      "Dependencies are part of the change. Adding pandas for the plots meant updating pyproject.toml and the Poetry lock file together, because a feature only counts if it installs the same way on everyone’s machine, not just mine.",
      "Tests and CI are how a team trusts your code. I wrote tests for the optimiser and updated the trainer’s tests to match, and fixing a data-type bug in the plotting code showed me why: the checks catch what works on my laptop but not elsewhere.",
      "Other people should be able to use it without reading the code. The search space lives in a YAML settings file rather than being hard-coded, and documentation is a first-class contribution: it is why I also set up and automated the project’s docs.",
    ],
  },
  {
    slug: "distributed-training",
    title: "Multi-GPU training on HPC",
    summary:
      "Taking model training I develop locally and running it on GPU supercomputers: Slurm job scripts, multiple GPUs per node and mixed precision, on Isambard-AI and Baskerville at work and ARCHER2 during my MSc.",
    // Owner's account, 2026-12-06: Slurm scripts at work; multi-GPU within a node; not multi-node yet;
    // ARCHER2 was MSc coursework. DDP and NCCL removed at the owner's request.
    facts: {
      type: "Research engineering",
      role: "Data Scientist & ML Engineer (work) · MSc student (ARCHER2)",
      when: "MSc 2022–23 · 2024 – now",
      stack: ["PyTorch", "Slurm", "Mixed precision", "Linux"],
    },
    links: [],
    problem:
      "Training segmentation models on large volumetric datasets is slow on a single GPU, and every experiment waits in line behind the last one.",
    context:
      "Most of this is my day-to-day work at the Rosalind Franklin Institute: models I develop locally move onto shared GPU supercomputers, Isambard-AI and Baskerville, when they need more compute. My first supercomputer was ARCHER2, through coursework during my MSc at Manchester Metropolitan University.",
    role: "I write the Slurm job scripts that request resources, set up the environment and launch training, and adapt locally developed training code so it runs on several GPUs at once.",
    approach: [
      "Develop and debug on my own machine first, then move to the cluster once the code is stable.",
      "Submit work as Slurm batch jobs, asking for the GPUs, memory and time each experiment actually needs.",
      "Train on multiple GPUs within a single node, with mixed precision to cut memory use and speed up each step.",
      "Multi-node training is the next step. So far everything has run within one node.",
    ],
    architecture: {
      caption: "From my machine to a supercomputer",
      steps: [
        { label: "Local development", detail: "build and debug" },
        { label: "Slurm job script", detail: "GPUs, memory, time" },
        { label: "Scheduler queue" },
        { label: "Multi-GPU node", detail: "mixed-precision training" },
        { label: "Logs, metrics & checkpoints" },
      ],
    },
    // Owner, 2026-12-06: implementation and results are work-related, so they stay off the site.
    implementation: null,
    results: null,
    // From the owner's own account, 2026-12-06.
    lessons: [
      "On a shared cluster, a small mistake is expensive. A typo or a missing line in a job script means waiting hours in the queue, only for the job to fail as soon as it starts.",
      "So I treat every script as if it costs hours to test, because it does: I read it through carefully and check paths, resources and settings before I submit, rather than letting the queue find my mistakes.",
      "Before a big run, I submit a small, short test job first. It catches setup errors in minutes instead of after hours of queueing.",
    ],
  },
  {
    slug: "volume-em-analysis",
    title: "Teaching quantitative volume EM analysis",
    summary:
      "Teaching researchers to turn segmentations of volume electron microscopy data into measurements that answer their questions, as an instructor at an EMBO practical course.",
    facts: {
      type: "Teaching",
      role: "Instructor",
      when: "Sep 2026",
      stack: ["Python", "Jupyter", "Skeletonisation", "Pore networks"],
    },
    links: [{ label: "Course page (EMBO)", href: "https://meetings.embo.org/event/26-volume-em-1" }],
    problem:
      "Segmenting volume EM data is only half the job. Researchers then need to quantify what they segmented to answer their scientific questions, and that step is often where they get stuck.",
    context:
      "The EMBO Practical Course “Advanced analysis and processing of volume electron microscopy data”, 20–26 September 2026 in České Budějovice, Czech Republic: hands-on training in processing, AI-assisted segmentation and analysis, with international participants working on their own questions.",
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
    // Owner, 2026-12-07: feedback was good; materials are internal to the workplace, so no link.
    results: [
      "Participants engaged well with the sessions, and the feedback was that the materials were useful for their own analysis.",
      "The teaching materials and notebooks are internal to my workplace, so they are not linked here.",
    ],
    // Owner's own lesson, 2026-12-07.
    lessons: [
      "Teaching a topic is one of the best ways to learn it properly. Preparing the material and answering participants’ questions made the methods stick for me, and refreshed parts I had not used in a while.",
    ],
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

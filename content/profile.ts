import {
  Identity,
  Education,
  KaggleStatus,
  ExperienceItem,
  ProofMetric,
  StackCategory,
} from "./types";

export const identity: Identity = {
  fullName: "Muhammad Afaq Bhatti",
  displayName: "Afaq Bhatti",
  role: "AI/ML Engineer",
  location: "Islamabad, Pakistan",
  openTo: "Open to full-time AI/ML roles and remote work",
  email: "afaqbhatti147@gmail.com",
  githubUrl: "https://github.com/mafaqbhatti",
  githubHandle: "github.com/mafaqbhatti",
  linkedinUrl: "https://www.linkedin.com/in/m-afaq-bhatti/",
  linkedinHandle: "linkedin.com/in/m-afaq-bhatti",
  resumePdfUrl: "/assets/Afaq_Bhatti_Resume.pdf",
  resumePdfMarker: "TODO(owner): updated file",
  domainMarker: "TODO(owner): production custom domain",
};

export const education: Education = {
  degree: "BS Computer Science",
  institution: "COMSATS University Islamabad",
  cgpa: "3.4/4.0",
  graduationDateMarker: "TODO(owner): confirm",
};

export const kaggleStatus: KaggleStatus = {
  verified: false,
  claim: "Global Top 14 data scientist",
  marker: "TODO(owner): profile URL and exact ranking category",
};

export const experiences: ExperienceItem[] = [
  {
    id: "elevensoftwares-ml-engineer",
    company: "ElevenSoftwares",
    role: "ML Engineer I",
    location: "Islamabad, PK",
    period: "Dec 2025 – Present",
    bullets: [
      "Architect production RAG and GraphRAG knowledge pipelines (LangChain, LangGraph) over unstructured documents and databases, cutting manual verification and document retrieval time by 70%.",
      "Develop autonomous LangGraph agentic workflows and tool-calling systems to automate decision-making; containerized and deployed scalable FastAPI microservices via Docker on AWS (EC2, S3).",
      "Built VisionAttend, a deep learning biometric verification system incorporating RetinaFace (CNN) for face detection, ArcFace embeddings, and anti-spoofing liveness classification with a PostgreSQL backend.",
      "Establish automated experiment tracking and model evaluation frameworks using MLflow and DVC, conducting systematic error analysis and hyperparameter sweeps.",
    ],
  },
  {
    id: "elevensoftwares-ml-intern",
    company: "ElevenSoftwares",
    role: "ML Intern",
    location: "Islamabad, PK",
    period: "Sep 2025 – Nov 2025",
    bullets: [
      "Developed deep learning and NLP embedding pipelines for semantic candidate evaluation, optimizing cosine retrieval precision across high-dimensional vector spaces.",
      "Built an intelligent Support Ticket Assistant combining supervised text classification with an LLM-powered RAG pipeline to automate context-grounded response generation.",
      "Engineered an automated document OCR and table extraction pipeline with deterministic image preprocessing, cleansing, and tabular feature extraction for ERP reconciliation.",
      "Trained and evaluated supervised classification models for transaction anomaly detection, performing rigorous feature engineering and confusion-matrix error analysis.",
    ],
  },
  {
    id: "itsolera",
    company: "ITSOLERA",
    role: "Data Science Intern",
    location: "Islamabad, PK",
    period: "Jul 2025 – Sep 2025",
    bullets: [
      "Collaborated in a cross-functional technical team to develop, train, and deploy 6 production ML and deep learning models, including LSTM recurrent neural networks for temporal pattern forecasting.",
      "Implemented complete MLOps lifecycle (DVC, MLflow, GitHub Actions CI/CD) and deployed containerized REST APIs in Python, accelerating release turnaround by 40%.",
    ],
  },
];

export const proofMetrics: ProofMetric[] = [
  {
    id: "fencekeep-eval",
    value: "85%",
    unit: "34/40 Strict",
    label: "Knowledge Graph Eval Accuracy",
    source: "Fencekeep",
    badge: "40-Q Benchmark",
    featured: true,
    description:
      "34/40 strict (31/40 judged) on 40 ground-truth engineering questions vs. 22/40 (55%) dense vector RAG, scoring 5/5 on expert routing and 3/3 on impact.",
    methodLink: "/work/fencekeep#evaluation",
  },
  {
    id: "agent-speed",
    value: "5×",
    unit: "Speedup",
    label: "Faster Execution",
    source: "MarketMind",
    badge: "Parallel Fan-Out",
    description:
      "Parallel fan-out execution across 5 specialist agents compared to sequential LLM workflow runs.",
    methodLink: "/work/market-intelligence#evaluation",
  },
  {
    id: "flood-accuracy",
    value: "84.5%",
    unit: "Recall",
    label: "Held-Out Inundation Recall",
    source: "LittleLife",
    badge: "19,964 Samples",
    description:
      "Disaster-critical sensitivity prioritizing zero-miss flood detection across 19,964 held-out samples (Recall: 0.8435 / 84.5%, IoU: 0.6496, Dice: 0.7876).",
    methodLink: "/work/flood-forecasting#evaluation",
  },
  {
    id: "retrieval-cut",
    value: "70%",
    unit: "Time Saved",
    label: "Faster Knowledge Retrieval",
    source: "ElevenSoftwares",
    badge: "Production",
    description:
      "Reduced manual verification and document search time across enterprise knowledge bases via production RAG & GraphRAG pipelines at ElevenSoftwares.",
    methodLink: "#experience",
  },
];

export const aboutCopy = {
  p1: "I am an AI/ML engineer based in Islamabad, Pakistan. I build LLM systems, GraphRAG retrieval pipelines, and multi-agent architectures that hold up under production traffic, and I build the validation harnesses to measure whether they do.",
  p2: "My work focuses on concrete engineering trade-offs: replacing brute-force context windows with graph entity extraction, running parallel agent fan-outs to cut execution latency, and building automated retraining pipelines with DVC, MLflow, and GitHub Actions.",
  lookingFor:
    "What I’m looking for: Full-time AI/ML engineering roles and remote engineering teams shipping production LLM systems.",
};

// Grouped by discipline and verified against active repositories & production systems
export const stackCategories: StackCategory[] = [
  {
    category: "Languages & Core Runtimes",
    skills: [
      {
        name: "Python",
        usedIn: [
          "LittleLife",
          "Fencekeep",
          "FinOps GraphRAG",
          "MarketMind",
          "AgenticHire",
          "NeRF Turntable",
          "MLOps Blueprint",
        ],
      },
      {
        name: "TypeScript / JavaScript",
        usedIn: [
          "Fencekeep Web UI (React 19)",
          "MarketMind UI",
          "AssessOps CBT Platform",
          "Portfolio Website",
        ],
      },
      {
        name: "C++",
        usedIn: ["Foundational systems & algorithm design at COMSATS"],
      },
      {
        name: "SQL",
        usedIn: [
          "FinOps GraphRAG",
          "Relational schema design",
          "ITSOLERA pipelines",
        ],
      },
    ],
  },
  {
    category: "Machine Learning & 3D Vision",
    skills: [
      {
        name: "PyTorch",
        usedIn: [
          "LittleLife (ConvLSTM + U-Net)",
          "NeRF Turntable (Volumetric Rendering)",
        ],
      },
      {
        name: "NeRF & COLMAP",
        usedIn: [
          "NeRF Turntable 3D (Structure-from-Motion & Instant-NGP view synthesis)",
        ],
      },
      {
        name: "scikit-learn",
        usedIn: [
          "MLOps Production Blueprint",
          "ITSOLERA tabular baseline models",
        ],
      },
      {
        name: "TensorFlow",
        usedIn: ["ITSOLERA computer vision & forecasting models"],
      },
    ],
  },
  {
    category: "LLMs & Agentic Systems",
    skills: [
      {
        name: "LangGraph",
        usedIn: [
          "MarketMind (Parallel fan-out multi-agent financial intelligence)",
        ],
      },
      {
        name: "LightRAG",
        usedIn: [
          "FinOps GraphRAG Engine (Dual-level knowledge graph entity extraction)",
        ],
      },
      {
        name: "LangChain",
        usedIn: [
          "AgenticHire (Multi-agent resume analysis)",
          "Prompt chaining & evaluation",
        ],
      },
      {
        name: "Groq, Gemini & Multi-Provider LLMs",
        usedIn: [
          "Fencekeep (Groq · NVIDIA Nemotron · Cloudflare Workers AI · Gemini failover)",
          "MarketMind",
          "ATS Resume Compiler",
          "FinOps GraphRAG",
          "LittleLife (bilingual rescue chat)",
          "AgenticHire",
        ],
      },
      {
        name: "MCP (Model Context Protocol)",
        usedIn: [
          "Fencekeep (16 read-only knowledge graph tools over stdio, SSE & HTTP)",
        ],
      },
      {
        name: "Pydantic v2 & Structured Outputs",
        usedIn: [
          "Fencekeep (Schema-constrained extraction, 2-model drift checks & settings)",
          "FinOps GraphRAG & FastAPI contracts",
        ],
      },
      {
        name: "LangSmith",
        usedIn: ["Agent trace inspection & evaluation pipelines"],
      },
    ],
  },
  {
    category: "Backends, Streaming & Interactive UIs",
    skills: [
      {
        name: "FastAPI",
        usedIn: [
          "ElevenSoftwares production microservices",
          "Fencekeep (REST + SSE API & lifespan graph store)",
          "FinOps GraphRAG",
          "LittleLife (agentic orchestrator API)",
          "AgenticHire",
          "ATS Resume Compiler",
        ],
      },
      {
        name: "Server-Sent Events (SSE)",
        usedIn: [
          "Fencekeep (Streaming cited agent steps & reasoning subgraphs)",
          "LLM Streaming (Token-by-token generation)",
          "AgenticHire real-time agent output",
        ],
      },
      {
        name: "React 19, Vite & Next.js",
        usedIn: [
          "Fencekeep (React 19, Vite, Tailwind v4, react-force-graph-2d)",
          "HireFlow (Next.js 14 portal)",
          "NeRF Turntable (React 19 studio)",
          "Portfolio Website (Next.js 15)",
        ],
      },
      {
        name: "Streamlit",
        usedIn: [
          "AgenticHire interactive recruiter studio",
          "NeRF Turntable 3D controller",
        ],
      },
      {
        name: "Express.js & Node.js",
        usedIn: ["AssessOps assessment engine & API gateway"],
      },
      {
        name: "Flask",
        usedIn: ["ITSOLERA model inference APIs", "MLOps Emotion Detection"],
      },
    ],
  },
  {
    category: "MLOps, Orchestration & QA",
    skills: [
      {
        name: "MLflow",
        usedIn: [
          "MLOps Production Blueprint (Experiment tracking & model registry)",
          "ITSOLERA pipelines",
        ],
      },
      {
        name: "DVC",
        usedIn: [
          "MLOps Production Blueprint (Data versioning & pipeline reproducibility)",
          "ITSOLERA",
        ],
      },
      {
        name: "Prefect",
        usedIn: [
          "MLOps Production Blueprint (Declarative DAG workflow orchestration)",
        ],
      },
      {
        name: "BentoML",
        usedIn: [
          "MLOps Production Blueprint (Production containerized model packaging & serving)",
        ],
      },
      {
        name: "LLM & RAG Evaluation Harnesses",
        usedIn: [
          "Fencekeep (40-question strict & LLM-as-judge suite vs. Dense/Keyword RAG)",
          "FinOps GraphRAG (Token & cost telemetry)",
        ],
      },
      {
        name: "Selenium & Pytest",
        usedIn: [
          "Fencekeep (68 unit, logic & integration tests via pytest-asyncio)",
          "AssessOps (Automated headless E2E testing container)",
          "MLOps Blueprint unit suites",
        ],
      },
      {
        name: "mypy (strict), Ruff & uv",
        usedIn: [
          "Fencekeep (Strict Python 3.12 type checking, Ruff linting & uv packaging)",
        ],
      },
    ],
  },
  {
    category: "Cloud, DevOps & Data Infrastructure",
    skills: [
      {
        name: "Docker & Docker Compose",
        usedIn: [
          "Fencekeep (Multi-service FalkorDB, FastAPI & Caddy/Web stack)",
          "AssessOps microservices",
          "FinOps GraphRAG",
          "MarketMind",
          "MLOps Blueprint",
        ],
      },
      {
        name: "Caddy, Nginx & Vercel",
        usedIn: [
          "Fencekeep (Caddy 2.10 auto-HTTPS, unbuffered SSE & Vercel /api rewrites)",
          "FinOps GraphRAG (Nginx reverse proxy)",
        ],
      },
      {
        name: "Jenkins",
        usedIn: [
          "AssessOps (Automated declarative CI/CD pipelines & build alerting)",
        ],
      },
      {
        name: "Terraform / OpenTofu",
        usedIn: [
          "MLOps Production Blueprint (Declarative AWS infrastructure as code)",
        ],
      },
      {
        name: "AWS (EC2, S3, Lambda, ECR)",
        usedIn: [
          "Fencekeep (EC2 t3.small, private S3 release bucket & zero-SSH SSM rollout)",
          "MLOps Production Blueprint",
          "FinOps GraphRAG",
          "MarketMind",
        ],
      },
      {
        name: "FalkorDB & Cypher",
        usedIn: [
          "Fencekeep (Multi-tenant graphs, vector & full-text indexes, betweenness & labelPropagation)",
        ],
      },
      {
        name: "PostgreSQL & MongoDB",
        usedIn: [
          "AssessOps (MongoDB document persistence)",
          "PostgreSQL structured relational storage",
          "LittleLife (PostGIS hazard state & decision audit)",
        ],
      },
      {
        name: "GitHub Actions",
        usedIn: [
          "Automated CI test suites",
          "ITSOLERA automated retraining workflows",
        ],
      },
    ],
  },
];

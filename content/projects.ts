import { FlagshipProject, CompactProject } from "./types";

export const flagshipProjects: FlagshipProject[] = [
  {
    slug: "flood-forecasting",
    index: "01",
    title: "LittleLife",
    category: "Geospatial ML · Agentic Response",
    coverImage: "/images/work/covers/flood-forecasting.jpg",
    coverAlt:
      "LittleLife ML dashboard showing Pakistan 2022 flood inundation polygons, 84.06% recall benchmarks, and PostGIS agentic response telemetry",
    headline:
      "Flood Forecasting and Disaster Management System — a satellite ML core with an autonomous agentic response layer",
    outcome:
      "0.8435 (84.5%) Recall and 0.6496 IoU on 19,964 held-out multi-sensor samples, extended into a 60-second agentic flood-response loop",
    role: "Final-year project · Lead AI/ML Engineer (ML core + agentic orchestrator)",
    year: "2026",
    timeframe: "2025 – 2026",
    stack: [
      "PyTorch",
      "ResNet18",
      "ConvLSTM",
      "U-Net",
      "Monte Carlo Dropout",
      "Google Colab (Tesla T4)",
      "FastAPI",
      "PostgreSQL / PostGIS",
      "Redis",
      "Gemini 2.0 Flash",
      "Twilio Voice",
    ],
    heroMetric: {
      value: "84.5%",
      label: "Inundation Recall (IoU 0.65)",
    },
    metricsFootnote:
      "Prioritizing disaster sensitivity (Recall 0.8435) to eliminate missed inundations, evaluated on 19,964 held-out satellite samples alongside 0.6496 IoU.",
    summary: [
      "Designed and implemented an end-to-end multi-sensor deep learning pipeline to predict pixel-level flood extents across Pakistan.",
      "Fused Sentinel-1 Synthetic Aperture Radar (SAR), GPM precipitation, SMAP soil moisture, elevation, slope, and land cover into a temporal spatiotemporal model.",
      "Combined a ResNet18 spatial feature extractor with a ConvLSTM temporal encoder and U-Net decoder, estimating uncertainty via Monte Carlo Dropout.",
      "Extended the model into LittleLife: a polyglot disaster-management system where a Python agentic orchestrator watches the shared PostGIS schema, scores district risk, and signals a Go operational core that owns alerts, voice IVR, escalation, and routing.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/littlelife-ml",
    markers: [
      "TODO(owner): confirm these are the final numbers; baseline model and its scores; sample prediction maps; error analysis",
    ],
  },
  {
    slug: "policy-copilot-platform",
    index: "02",
    title: "Policy Copilot Platform — Secure Multi-Tenant LLM/RAG Platform",
    category: "Zero-Trust LLM · RAG Security",
    coverImage: "/images/work/covers/policy-copilot-platform.jpg",
    coverAlt:
      "Policy Copilot Platform UI displaying role-filtered policy assistant citations alongside the live red-team Trust Console showing blocked prompt injections and SQL RLS enforcement",
    headline:
      "12-layer multi-tenant HR/IT policy copilot with SQL-enforced RBAC (FORCE RLS + pgvector), 4-stage guardrails, SHA-256 human approvals, and a CI-gated 6-suite eval harness",
    outcome:
      "0 leaks across 40 adversarial cases, 1.00 citation validity & recall@5 on live Gemini 2.5 evals, backed by 670 automated tests",
    role: "Lead AI Platform & Security Engineer",
    year: "2026",
    timeframe: "Dec 2026",
    stack: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL (FORCE RLS)",
      "pgvector",
      "SQLAlchemy",
      "MCP",
      "LiteLLM",
      "React 19",
      "Redis",
      "Prometheus",
      "Pytest",
    ],
    heroMetric: {
      value: "0 Leaks",
      label: "40 Adversarial Cases (1.00 Citations)",
    },
    metricsFootnote:
      "Verified across 40 adversarial leakage probes (negative control: 26 leaks when ACL widened), 11/11 live production smoke checks, and 661 backend + 9 frontend tests.",
    summary: [
      "Built a 12-layer multi-tenant LLM/RAG platform with tenant and role access control enforced inside PostgreSQL (SET LOCAL ROLE + FORCE ROW LEVEL SECURITY + 768-dim pgvector + tsvector RRF) before chunks ever reach the LLM.",
      "Implemented 4-stage prompt-injection and PII guardrails (input, retrieved context, output, tool arguments) blocking attacks pre-LLM with 0.0% false positives across 129 benign prompts.",
      "Added human-in-the-loop approvals cryptographically bound to the SHA-256 hash of exact tool arguments with separation of duties, append-only audit logs, Prometheus telemetry, and a 6-suite CI eval gate.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/policy-copilot-platform",
    demoUrl: "https://policy-copilot-web.vercel.app",
    markers: [],
  },
  {
    slug: "fencekeep",
    index: "03",
    title: "Fencekeep — Engineering Decision Knowledge Graph",
    category: "Knowledge Graph · MCP",
    coverImage: "/images/work/covers/fencekeep.jpg",
    coverAlt:
      "Fencekeep decision trace UI answering why the events pipeline moved to Amazon MSK with verified ADR quotes alongside an interactive FalkorDB reasoning subgraph",
    headline:
      "Multi-tenant FalkorDB knowledge graph that traces why decisions were made, flags premise drift, and grounds answers with verified quotes",
    outcome:
      "34/40 (85%) strict accuracy vs 22/40 (55%) dense vector RAG, with 5/5 expert routing and 3/3 impact analysis",
    role: "Lead AI & Knowledge Graph Engineer",
    year: "2026",
    timeframe: "Aug 2026 – Nov 2026",
    stack: [
      "Python 3.12",
      "FalkorDB",
      "FastAPI",
      "React 19",
      "MCP",
      "Cypher",
      "Docker Compose",
    ],
    heroMetric: {
      value: "85%",
      label: "Strict Eval (vs 55% Vector RAG)",
    },
    metricsFootnote:
      "Evaluated on 40 ground-truth engineering questions across 13 public FalkorDB repositories (25) and the Orbiton company workspace (15) using NVIDIA Nemotron 3.5 Super and GPT-OSS-120B judging.",
    summary: [
      "Built a structure-first engineering knowledge graph on FalkorDB ingesting GitHub PRs, issues, reviews, Slack exports, Jira/Linear tickets, ADRs, postmortems, runbooks, and org charts into isolated per-workspace graphs.",
      "Enforced strict verbatim quote verification (>=90% normalized match), two-model consensus drift detection against later sources, and an answer citation ledger backed by an (:Answer)-[:USED]->(...) audit trail.",
      "Exposed 19 graph tools (including 16 read-only MCP tools), 4 engineering workflows (Change Impact, Incident Memory, Decision Guard, Handoff Plan), OKF wiki export, and approval-gated GitHub actions.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/Fencekeep",
    demoUrl: "https://fencekeep.vercel.app/",
    markers: [],
  },
  {
    slug: "finops-graphrag",
    index: "04",
    title: "FinOps GraphRAG Engine",
    category: "FinOps · Dual-Level GraphRAG",
    coverImage: "/images/work/covers/finops-graphrag.jpg",
    coverAlt:
      "LightRAG FinOps GraphRAG Workbench UI featuring five retrieval modes, dual-level entity synthesis, local corpus telemetry, and a 50x inference cost benchmark",
    headline: "Knowledge graph retrieval engine with 50× lower inference cost",
    outcome:
      "50× lower inference cost versus traditional dense-vector pipelines",
    role: "Lead AI Engineer",
    year: "2026",
    timeframe: "Apr 2026",
    stack: [
      "LightRAG",
      "Gemini 2.5 Flash",
      "BAAI/bge-small-en-v1.5",
      "NanoVectorDB",
      "GraphML",
      "FastAPI",
      "Docker",
      "AWS EC2",
    ],
    heroMetric: {
      value: "50×",
      label: "Cost reduction",
    },
    metricsFootnote:
      "Measured token consumption and API cost per retrieval against traditional dense retrieval architectures.",
    summary: [
      "Architected a zero-managed-DB knowledge graph retrieval engine using LightRAG (HKUDS) and Gemini 2.5 Flash for dual-level entity-relationship extraction.",
      "Eliminated hosted embedding bills by running CPU-optimized BAAI/bge-small-en-v1.5 locally, paired with a custom UTF-8 tokenizer and sliding-window rate limiter.",
      "Supports 5 distinct retrieval modes (naive, local, global, hybrid, mix) over local GraphML and NanoVectorDB, containerized on an AWS EC2 t3.micro instance.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/FinOps-Optimized-GraphRAG",
    demoUrl: "http://54.173.55.110:8000",
    markers: [],
  },
  {
    slug: "market-intelligence",
    index: "05",
    title: "Distributed Multi-Agent Market Intelligence System",
    category: "Multi-Agent · LangGraph",
    coverImage: "/images/work/covers/market-intelligence.jpg",
    coverAlt:
      "MarketMind multi-agent financial terminal displaying an AAPL 70% BUY verdict, signal radar, weighted signal bars, and five parallel specialist agent scores",
    headline:
      "Parallel fan-out / fan-in multi-agent system on LangGraph and Groq",
    outcome: "5× faster execution than sequential multi-agent execution",
    role: "Lead AI Engineer",
    year: "2026",
    timeframe: "Mar 2026",
    stack: ["LangGraph", "Groq (LLaMA-3.3)", "AWS EC2", "Streamlit"],
    heroMetric: {
      value: "5×",
      label: "Speed improvement",
    },
    metricsFootnote:
      "Measured end-to-end wall-clock latency across 5 parallel specialist agents versus serial chain invocation.",
    summary: [
      "Architected a parallel multi-agent system orchestrating 5 specialist agents: Price Action, Sentiment, On-Chain, Macro, and Risk.",
      "Implemented using LangGraph with Groq-hosted LLaMA-3.3 for sub-second inference, fanning out concurrently and synthesizing into a unified trading verdict.",
      "Deployed on AWS EC2 and monitored with a live Streamlit operational interface.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/marketMind",
    markers: [
      'TODO(owner): confirm the exact agent list (the old site\'s diagram showed six nodes: Market Data, Price Action, Sentiment, On-Chain, Macro, Risk; reconcile with "5 agents"), measurement method, repo link',
    ],
  },
  {
    slug: "hireflow-recruitment",
    index: "06",
    title: "HireFlow AI Recruitment Platform",
    category: "Autonomous Agents · Kafka",
    coverImage: "/images/work/covers/hireflow-recruitment.jpg",
    coverAlt:
      "HireFlow autonomous recruitment Kanban pipeline across Applied, Assessment, Voice Interview, and Hired columns with a live Web Speech AI interview panel",
    headline:
      "Autonomous 5-agent AI recruitment pipeline compressing weeks into 3 minutes",
    outcome:
      "2–4 week hiring cycle compressed into ~3 minutes of autonomous processing",
    role: "Lead AI Systems Architect",
    year: "2026",
    timeframe: "Feb 2026 – Apr 2026",
    stack: [
      "Groq (LLaMA 3 70B)",
      "Apache Kafka",
      "PostgreSQL 16",
      "Redis 7",
      "Node.js 20",
      "Next.js 14",
      "Streamlit",
      "Docker",
    ],
    heroMetric: {
      value: "3 min",
      label: "Active turnaround",
    },
    metricsFootnote:
      "Benchmarked active evaluation turnaround across multi-stage candidate workflows from resume screening to executive hiring verdict.",
    summary: [
      "Architected an event-driven 5-agent autonomous recruitment pipeline powered by Apache Kafka 7.5 and Groq-hosted LLaMA 3 70B.",
      "Autonomously screens in-memory decrypted resumes (AES-256), generates bespoke technical assessments, grades submissions, conducts live Web Speech voice interviews, and synthesizes executive hiring dossiers.",
      "Enforces strict multi-tenant data isolation via PostgreSQL 16/Prisma, sub-millisecond Redis stage caching, real-time Socket.io Kanban updates, and dual Next.js 14 / Streamlit frontends.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/AgenticHire-",
    markers: [],
  },
  {
    slug: "nerf-turntable",
    index: "07",
    title: "NeRF Turntable — 2D to 3D Neural View Synthesis",
    category: "3D Vision · Neural Rendering",
    coverImage: "/images/work/covers/nerf-turntable.jpg",
    coverAlt:
      "NeRF Turntable 3D Studio viewport showing real PyTorch synthesized novel views of a ceramic mug across multiple 360-degree orbital angles with camera ring topology",
    headline:
      "From-scratch PyTorch Neural Radiance Field synthesizing 360° novel views from circular photographs",
    outcome:
      "Continuous volumetric 3D scene representation and 60-frame orbiting animation rendering on consumer GPU (RTX 3050, 4GB VRAM)",
    role: "Computer Vision & Deep Learning Engineer",
    year: "2025",
    timeframe: "Nov 2024 – Jan 2025",
    stack: [
      "PyTorch",
      "CUDA",
      "FastAPI",
      "React 19",
      "Tailwind CSS",
      "SQLAlchemy",
      "NumPy",
      "Docker",
    ],
    heroMetric: {
      value: "60 fps",
      label: "360° Novel-view synthesis",
    },
    metricsFootnote:
      "Trained on 20 circular turntable photographs across 30,000 gradient steps with stratified ray marching (96 samples/ray) on RTX 3050 Laptop GPU.",
    summary: [
      "Engineered a from-scratch PyTorch implementation of Neural Radiance Fields (NeRF, Mildenhall et al.) without external rendering frameworks.",
      "Implemented harmonic positional encoding (L=10 spatial, L=4 directional), an 8-layer MLP with Softplus density activation and view-dependent color heads, and numerical quadrature volume rendering.",
      "Wrapped the implicit representation in a full-stack FastAPI and React 19 web application with asynchronous background worker queues and SQLite/PostgreSQL persistence.",
    ],
    repoUrl: "https://github.com/mafaqbhatti/nerf-turntable-3d",
    markers: [],
  },
];

export function getProjectWithNeighbors(slug: string) {
  const index = flagshipProjects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    throw new Error(`Unknown flagship project slug: ${slug}`);
  }
  return {
    prevProject: index > 0 ? flagshipProjects[index - 1] : undefined,
    project: flagshipProjects[index],
    nextProject:
      index < flagshipProjects.length - 1
        ? flagshipProjects[index + 1]
        : undefined,
  };
}

export const compactProjects: CompactProject[] = [
  {
    name: "VisionRAG",
    tech: "ColPali · ColQwen2 · Gemini",
    description:
      "Visual RAG pipeline querying complex PDFs with charts and tables without OCR extraction data loss.",
    linkMarker: "TODO(owner): repository/demo link",
  },
  {
    name: "MLOps Emotion Detection",
    tech: "CNN · Flask · DVC · MLflow · GitHub Actions",
    description:
      "Automated model retraining and deployment pipeline with data versioning and experiment tracking.",
    linkMarker: "TODO(owner): repository/demo link",
  },
  {
    name: "ai-codebase-architect",
    tech: "AST Parsing · LLM Code Intelligence",
    description:
      "Automated codebase dependency analysis, architectural refactoring plans, and system documentation.",
    linkMarker: "TODO(owner): repository/demo link",
  },
  {
    name: "VisionAttend Biometric Verification System",
    tech: "PyTorch · RetinaFace · ArcFace · FastAPI · PostgreSQL",
    description:
      "Deep learning biometric verification platform integrating RetinaFace CNN detection, ArcFace embeddings, and anti-spoofing liveness classification.",
    linkMarker: "TODO(owner): repository/demo link",
  },
];

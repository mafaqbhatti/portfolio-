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
    company: "Eleven Softwares",
    role: "AI/ML Engineer",
    location: "Islamabad, Pakistan",
    period: "Dec 2026 – Present",
    bullets: [],
  },
  {
    id: "elevensoftwares-junior-ml-engineer",
    company: "Eleven Softwares",
    role: "Junior AI/ML Engineer",
    location: "Islamabad, Pakistan",
    period: "Dec 2025 – Dec 2026",
    bullets: [
      "Cut document search and manual verification time by 70% by tuning RAG and GraphRAG pipelines for enterprise knowledge bases.",
      "Reduced monthly AI inference costs by about 40% without sacrificing output quality by routing requests across models, caching prompts and similar queries, and limiting context size.",
      "Built chatbots and multi-step LangGraph workflows with deterministic tool calls and automated evaluation checks.",
      "Built VisionAttend for real-time attendance tracking with RetinaFace, ArcFace and anti-spoofing checks. Deployed low-latency ML services on AWS with FastAPI and Docker.",
    ],
  },
  {
    id: "elevensoftwares-ml-intern",
    company: "Eleven Softwares",
    role: "ML Intern",
    location: "Islamabad, Pakistan",
    period: "Sep 2025 – Nov 2025",
    bullets: [
      "Automated support ticket triage by category and urgency and used RAG to draft replies grounded in internal documentation.",
      "Built an OCR pipeline to extract and validate invoice details, including vendors, dates, line items and totals.",
      "Classified financial transactions and flagged duplicate charges and unusual spending patterns.",
      "Built a resume screening tool that parsed PDFs and ranked candidates against job descriptions using semantic embeddings.",
    ],
  },
  {
    id: "itsolera",
    company: "ITSOLERA PVT LTD",
    role: "Data Science Intern",
    location: "Islamabad, Pakistan",
    period: "Jul 2025 – Sep 2025",
    bullets: [
      "Led a five-person data science team through six ML projects as one of seven cohort leads.",
      "Built a road accident prediction classifier that reached 92% accuracy using feature engineering and ensemble models.",
      "Forecast Scotland’s birth rate with 85% accuracy using statistical and deep learning models.",
      "Built MoodFlix, a personalized movie recommender that reached 87% accuracy, and presented model performance to stakeholders through Power BI dashboards.",
    ],
  },
];

export const proofMetrics: ProofMetric[] = [
  {
    source: "LittleLife",
    value: "84.06%",
    label: "Flood pixel recall",
    description: "Up 9.86 percentage points over ResNet-18.",
    methodLink: "https://github.com/mafaqbhatti/littlelife-ml#readme",
  },
  {
    source: "Fencekeep",
    value: "85%",
    label: "Strict evaluation accuracy",
    description: "34 of 40 answers passed, versus 22 with vector search.",
    methodLink: "/work/fencekeep#evaluation",
  },
  {
    source: "MarketMind",
    value: "5×",
    label: "Faster market analysis",
    description: "Five parallel agents cut analysis time from ~20s to ~4s.",
    methodLink: "/work/market-intelligence#evaluation",
  },
  {
    source: "Policy Copilot Platform",
    value: "0 leaks",
    label: "40 offline access tests",
    description: "Widening permissions caused 26 leaks in the same tests.",
    methodLink: "https://github.com/mafaqbhatti/policy-copilot-platform#readme",
  },
  {
    source: "Eleven Softwares",
    value: "70%",
    label: "Less time on document review",
    description: "RAG and GraphRAG sped up search and manual verification.",
    methodLink: "/#elevensoftwares-junior-ml-engineer",
  },
  {
    source: "Eleven Softwares",
    value: "~40%",
    label: "Lower monthly inference costs",
    description: "Model routing and caching reduced AI spend.",
    methodLink: "/#elevensoftwares-junior-ml-engineer",
  },
  {
    source: "ITSOLERA",
    value: "92%",
    label: "Accident prediction accuracy",
    description: "Used engineered features and an ensemble classifier.",
    methodLink: "/#itsolera",
  },
  {
    source: "ITSOLERA",
    value: "87%",
    label: "Recommendation accuracy",
    description: "MoodFlix personalized movie recommendations.",
    methodLink: "/#itsolera",
  },
];

export const aboutCopy = {
  p1: "I am an AI/ML engineer based in Islamabad, Pakistan. I build LLM systems, GraphRAG retrieval pipelines, and multi-agent architectures that hold up under production traffic, and I build the validation harnesses to measure whether they do.",
  p2: "My work focuses on concrete engineering trade-offs: replacing brute-force context windows with graph entity extraction, running parallel agent fan-outs to cut execution latency, and building automated retraining pipelines with DVC, MLflow, and GitHub Actions.",
  lookingFor:
    "What I’m looking for: Full-time AI/ML engineering roles and remote engineering teams shipping production LLM systems.",
};

export const stackCategories: StackCategory[] = [
  {
    category: "Languages & Runtimes",
    skills: [
      {
        name: "Python",
        logo: "python",
        usedIn: "Fencekeep and LittleLife",
      },
      {
        name: "TypeScript",
        logo: "typescript",
        usedIn: "Policy Copilot and MarketMind",
      },
      {
        name: "JavaScript",
        logo: "javascript",
        usedIn: "AssessOps",
      },
      {
        name: "C++",
        logo: "cplusplus",
        usedIn: "Data structures and algorithms at COMSATS",
      },
      {
        name: "Node.js",
        logo: "nodedotjs",
        usedIn: "AssessOps API gateway",
      },
      {
        name: "LaTeX",
        logo: "latex",
        usedIn: "ATS Resume Compiler",
      },
      {
        name: "HTML",
        logo: "html5",
        usedIn: "LLM Streaming",
      },
      {
        name: "CSS",
        logo: "css",
        usedIn: "AgenticHire",
      },
    ],
  },
  {
    category: "Machine Learning & Vision",
    skills: [
      {
        name: "PyTorch",
        logo: "pytorch",
        usedIn: "LittleLife flood forecasting and NeRF Turntable with COLMAP",
      },
      {
        name: "TensorFlow",
        logo: "tensorflow",
        usedIn: "ITSOLERA vision and forecasting models",
      },
      {
        name: "scikit-learn",
        logo: "scikitlearn",
        usedIn: "MLOps Production Blueprint",
      },
      {
        name: "Jupyter",
        logo: "jupyter",
        usedIn: "LittleLife training notebooks",
      },
      {
        name: "NVIDIA CUDA",
        logo: "nvidia",
        usedIn: "NeRF Turntable GPU training",
      },
      {
        name: "Hugging Face",
        logo: "huggingface",
        usedIn: "Transformers and Accelerate for LLM fine-tuning",
      },
      {
        name: "vLLM",
        logo: "vllm",
        usedIn: "Quantized LLM serving",
      },
      {
        name: "Gradio",
        logo: "gradio",
        usedIn: "LLM fine-tuning and serving demo",
      },
    ],
  },
  {
    category: "LLMs & Agentic Systems",
    skills: [
      {
        name: "LangGraph",
        logo: "langgraph",
        usedIn: "MarketMind parallel agents",
      },
      {
        name: "LangChain",
        logo: "langchain",
        usedIn: "AgenticHire resume analysis",
      },
      {
        name: "Groq",
        logo: "groq",
        usedIn: "Fencekeep and ATS Resume Compiler",
      },
      {
        name: "Gemini",
        logo: "googlegemini",
        usedIn: "FinOps GraphRAG with LightRAG",
      },
      {
        name: "MCP",
        logo: "modelcontextprotocol",
        usedIn: "Fencekeep graph tools and Policy Copilot",
      },
      {
        name: "Pydantic",
        logo: "pydantic",
        usedIn: "Fencekeep structured outputs",
      },
      {
        name: "Cloudflare Workers AI",
        logo: "cloudflare",
        usedIn: "Fencekeep model failover",
      },
      {
        name: "FalkorDB",
        logo: "falkordb",
        usedIn: "Fencekeep knowledge graph and Cypher queries",
      },
    ],
  },
  {
    category: "APIs & Interfaces",
    skills: [
      {
        name: "FastAPI",
        logo: "fastapi",
        usedIn: "Fencekeep and Policy Copilot SSE streams",
      },
      {
        name: "React",
        logo: "react",
        usedIn: "Fencekeep and NeRF Turntable",
      },
      {
        name: "Next.js",
        logo: "nextdotjs",
        usedIn: "HireFlow and this portfolio",
      },
      {
        name: "Vite",
        logo: "vite",
        usedIn: "Fencekeep and FinOps GraphRAG",
      },
      {
        name: "Tailwind CSS",
        logo: "tailwindcss",
        usedIn: "AgenticHire and Fencekeep",
      },
      {
        name: "Streamlit",
        logo: "streamlit",
        usedIn: "NeRF Turntable controller",
      },
      {
        name: "Express",
        logo: "express",
        usedIn: "AssessOps API gateway",
      },
      {
        name: "Flask",
        logo: "flask",
        usedIn: "ITSOLERA inference APIs",
      },
    ],
  },
  {
    category: "MLOps, Testing & Monitoring",
    skills: [
      {
        name: "MLflow",
        logo: "mlflow",
        usedIn: "MLOps Blueprint model registry",
      },
      {
        name: "DVC",
        logo: "dvc",
        usedIn: "MLOps Blueprint data versioning",
      },
      {
        name: "Prefect",
        logo: "prefect",
        usedIn: "MLOps Blueprint orchestration",
      },
      {
        name: "BentoML",
        logo: "bentoml",
        usedIn: "MLOps Blueprint model serving",
      },
      {
        name: "pytest",
        logo: "pytest",
        usedIn: "Policy Copilot and Fencekeep evaluation suites",
      },
      {
        name: "Selenium",
        logo: "selenium",
        usedIn: "AssessOps end-to-end tests",
      },
      {
        name: "Ruff",
        logo: "ruff",
        usedIn: "Fencekeep linting",
      },
      {
        name: "uv",
        logo: "uv",
        usedIn: "Fencekeep Python packaging",
      },
      {
        name: "Prometheus",
        logo: "prometheus",
        usedIn: "LLM serving and recommendation engine metrics",
      },
      {
        name: "Grafana",
        logo: "grafana",
        usedIn: "Recommendation engine dashboards",
      },
      {
        name: "GitHub Actions",
        logo: "githubactions",
        usedIn: "Automated tests and retraining pipelines",
      },
      {
        name: "Jenkins",
        logo: "jenkins",
        usedIn: "AssessOps CI/CD",
      },
    ],
  },
  {
    category: "Cloud & Data Infrastructure",
    skills: [
      {
        name: "Docker",
        logo: "docker",
        usedIn: "Docker Compose for Fencekeep and MarketMind",
      },
      {
        name: "AWS",
        logo: "amazonwebservices",
        usedIn: "Fencekeep EC2 and S3 deployments",
      },
      {
        name: "Terraform",
        logo: "terraform",
        usedIn: "MLOps Blueprint AWS infrastructure",
      },
      {
        name: "OpenTofu",
        logo: "opentofu",
        usedIn: "MLOps Blueprint infrastructure",
      },
      {
        name: "Nginx",
        logo: "nginx",
        usedIn: "FinOps GraphRAG reverse proxy",
      },
      {
        name: "Caddy",
        logo: "caddy",
        usedIn: "Fencekeep HTTPS and streaming",
      },
      {
        name: "Vercel",
        logo: "vercel",
        usedIn: "Policy Copilot frontend",
      },
      {
        name: "PostgreSQL",
        logo: "postgresql",
        usedIn: "Policy Copilot SQL policies and pgvector",
      },
      {
        name: "MongoDB",
        logo: "mongodb",
        usedIn: "AssessOps document storage",
      },
      {
        name: "Apache Kafka",
        logo: "apachekafka",
        usedIn: "AgenticHire event streaming",
      },
      {
        name: "Prisma",
        logo: "prisma",
        usedIn: "AgenticHire database access",
      },
      {
        name: "Redis",
        logo: "redis",
        usedIn: "AgenticHire and LLM serving",
      },
    ],
  },
];

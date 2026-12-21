export interface ResumeExperience {
  role: string;
  period: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface ResumeProject {
  title: string;
  slug: string;
  stack: string[];
  bullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string;
}

export interface ResumePublicationOrAchievement {
  title: string;
  details: string;
  href?: string;
}

export const resume = {
  name: "M Afaq Bhatti",
  location: "Islamabad, Pakistan",
  phone: "+92-302-4836881",
  email: "afaqbhatti147@gmail.com",
  portfolioUrl: "https://mafaqbhatti.netlify.app/",
  linkedinUrl: "https://www.linkedin.com/in/m-afaq-bhatti/",
  githubUrl: "https://github.com/mafaqbhatti",
  summary:
    "AI/ML Engineer with 1+ years of experience, including internships, across computer vision, RAG/GraphRAG, LLM chatbots and agentic workflows. Skilled in Python, PyTorch, LangChain and LangGraph, with hands-on delivery of FastAPI and Docker services on AWS.",
  experience: [
    {
      role: "ML Engineer I",
      period: "Dec 2025 - Present",
      company: "ElevenSoftwares",
      location: "Islamabad, PK",
      bullets: [
        "Built and optimized RAG/GraphRAG pipelines, cutting manual verification and document retrieval time by 70%, and delivered LLM chatbots and LangGraph agentic workflows.",
        "Developed computer vision pipelines, including VisionAttend face-recognition attendance (RetinaFace, ArcFace, anti-spoofing), and deployed ML services with FastAPI, Docker and AWS.",
      ],
    },
    {
      role: "ML Intern",
      period: "Sep 2025 - Nov 2025",
      company: "ElevenSoftwares",
      location: "Islamabad, PK",
      bullets: [
        "Developed a Resume Screening and Ranking System using NLP-based document parsing, semantic embeddings and fit-based scoring to rank applicants against job descriptions.",
        "Built support ticket categorization with urgency detection and RAG-based response drafting, plus a finance intelligence system for transaction classification and anomaly detection.",
      ],
    },
    {
      role: "Data Science Intern",
      period: "Jul 2025 - Sep 2025",
      company: "ITSOLERA",
      location: "Rawalpindi, PK",
      bullets: [
        "Led a 5-member Data Science team (1 of 7 intern teams), managing planning, task delegation and end-to-end delivery across 6 ML projects.",
        "Built a Road Accident Prediction model (92% accuracy) and a time series forecasting model (85% accuracy) for Scotland’s birth rate using statistical and deep learning techniques.",
      ],
    },
  ] satisfies ResumeExperience[],
  projects: [
    {
      title: "LittleLife: Flood Forecasting and Disaster Management System",
      slug: "flood-forecasting",
      stack: [
        "PyTorch",
        "ResNet18",
        "ConvLSTM",
        "U-Net",
        "FastAPI",
        "PostGIS",
        "Redis",
        "Gemini",
        "Twilio",
      ],
      bullets: [
        "Built a satellite flood-mapping model fusing Sentinel-1 radar, rainfall, soil moisture and terrain data, achieving 0.84 recall and 0.65 IoU on 19,964 held-out samples with uncertainty estimates.",
        "Developed an agentic orchestrator that scores district flood risk every 60 seconds and triggers geofenced alert signals, with a bilingual rescue chatbot and voice-call (IVR) escalation.",
      ],
    },
    {
      title: "Fencekeep: Engineering Decision Knowledge Graph",
      slug: "fencekeep",
      stack: [
        "Python",
        "FalkorDB",
        "Cypher",
        "FastAPI",
        "React",
        "MCP",
        "Docker",
        "AWS EC2",
        "Vercel",
      ],
      bullets: [
        "Built a knowledge graph and retrieval-first agent with 19 graph tools, a 16-tool MCP server and quote-verified extraction to explain engineering decisions with cited evidence.",
        "Achieved 85% strict accuracy vs. 55% for dense vector RAG on a 40-question ground-truth benchmark; containerized with Docker and deployed on AWS EC2 and Vercel.",
      ],
    },
    {
      title: "Policy Copilot Platform: Secure Multi-Tenant LLM/RAG Platform",
      slug: "policy-copilot-platform",
      stack: [
        "Python",
        "FastAPI",
        "PostgreSQL (RLS)",
        "SQLAlchemy",
        "MCP",
        "LiteLLM",
        "Redis",
        "Prometheus",
        "Pytest",
      ],
      bullets: [
        "Built a 12-layer multi-tenant LLM/RAG platform with access control enforced inside the retrieval query, validated citations and injection/PII guardrails; 0 leaks across 40 adversarial cases.",
        "Added human approvals bound to exact tool arguments, audit logs and metrics; backed by 665 passing tests.",
      ],
    },
  ] satisfies ResumeProject[],
  education: {
    institution: "COMSATS University Islamabad (CUI)",
    degree: "Bachelor of Science in Computer Science (BSCS)",
    location: "Islamabad, PK",
    cgpa: "3.4 / 4.0",
  },
  technicalSkills: [
    {
      category: "Languages",
      items: "Python, SQL, TypeScript/JavaScript, C++",
    },
    {
      category: "ML, Deep Learning & Computer Vision",
      items:
        "PyTorch, TensorFlow, Scikit-Learn, HuggingFace, Pandas, NumPy, OpenCV, NLP, Face Recognition, Image Segmentation, Time Series Forecasting, Anomaly Detection",
    },
    {
      category: "Generative AI & Agents",
      items:
        "LangChain, LangGraph, LlamaIndex, LightRAG, RAG & GraphRAG, Tool Calling, MCP, Prompt Engineering, LLM/RAG Evaluation, OpenAI, Gemini, Claude & Groq APIs",
    },
    {
      category: "Backend & Databases",
      items:
        "FastAPI, REST APIs, PostgreSQL/PostGIS, MySQL, MongoDB, FalkorDB, Redis, Apache Kafka",
    },
    {
      category: "MLOps & Cloud",
      items:
        "Docker, AWS (EC2, S3), MLflow, DVC, GitHub Actions CI/CD, Pytest, Linux/Bash, Git",
    },
  ] satisfies ResumeSkillGroup[],
  publicationsAndAchievements: [
    {
      title:
        "Spatiotemporal Deep Learning for Weekly Flood Extent Forecasting in Pakistan: Evaluation on the Record 2022 Floods",
      details:
        "M. A. Bhatti, Q. Malik, U. Nauman, A. Tanveer, A. M. Usman. Zenodo, 2026. DOI: 10.5281/zenodo.25273396",
      href: "https://doi.org/10.5281/zenodo.25273396",
    },
    {
      title: "Kaggle Global Top-14 Data Scientist",
      details:
        "Ranked Top 14 worldwide out of thousands of AI/ML practitioners for advanced feature engineering, model optimization, and competitive modeling.",
    },
  ] satisfies ResumePublicationOrAchievement[],
};

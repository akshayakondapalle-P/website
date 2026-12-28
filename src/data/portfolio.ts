export type ProjectCategory = "all" | "genai" | "research" | "data";

export type DiagramId =
  | "popqa-rag"
  | "ahng-gan"
  | "medical-ai"
  | "smartcart"
  | "rl-engine";

export interface ResumeOption {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  href: string;
  filename: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  domain: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  diagramId: DiagramId;
  highlightMetric: string;
  summary: string;
  problem: string;
  architectureNotes: string[];
  outcomes: string[];
  metrics: ProjectMetric[];
  tech: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: {
    title: string;
    description: string;
  }[];
  tech: string[];
}

export interface SkillPillar {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  affiliation?: string;
  location: string;
  period: string;
  score: string;
  primary: boolean;
}

export const profile = {
  name: "Kondapalle Akshaya",
  shortName: "Akshaya",
  monogram: "KA",
  role: "Generative AI & Data Systems Engineer",
  institution: "M.Tech AI & ML · SRM University-AP",
  location: "Amaravati, Andhra Pradesh, India",
  email: "akshayakondapalle@gmail.com",
  github: "https://github.com/KAkshaya21",
  githubHandle: "github.com/KAkshaya21",
  linkedin: "https://www.linkedin.com/in/kondapalle-akshaya-b735922b4/",
  linkedinHandle: "linkedin.com/in/kondapalle-akshaya-b735922b4",
  tagline:
    "Architecting resilient multi-LLM orchestration engines, RAG evaluation frameworks, multimodal generative models, and high-throughput analytics platforms.",
  availability: "Open to Generative AI, ML & Data Engineering roles",
  /**
   * Drop-in headshot slot:
   * 1. Place portrait image at `public/images/akshaya.jpg`
   * 2. Set `avatarUrl: "/images/akshaya.jpg"`
   */
  avatarUrl: null as string | null,
  focusBadges: ["LLMs & RAG", "Multimodal AI", "OLAP & BI"],
  resumes: [
    {
      id: "genai",
      label: "Generative AI & ML Resume",
      shortLabel: "GenAI & ML",
      subtitle: "LLMs, RAG, Multimodal AI, PyTorch",
      href: "/resumes/akshaya-genai-resume.pdf",
      filename: "Kondapalle_Akshaya_GenAI_Resume.pdf",
    },
    {
      id: "data",
      label: "Data Science & Analytics Resume",
      shortLabel: "Data & Analytics",
      subtitle: "DuckDB OLAP, ETL, BI Dashboards, ML",
      href: "/resumes/akshaya-data-analytics-resume.pdf",
      filename: "Kondapalle_Akshaya_Data_Analytics_Resume.pdf",
    },
  ] satisfies ResumeOption[],
  highlights: [
    {
      value: "9.08 / 10",
      label: "M.Tech AI & ML CGPA",
      detail: "SRM University-AP",
    },
    {
      value: "0.8758",
      label: "Medical BERTScore F1",
      detail: "ViT-B/16 + GPT-2",
    },
    {
      value: "86.28%",
      label: "AHNG-GAN Accuracy",
      detail: "+8.37% Minority Recall",
    },
    {
      value: "3+ LLMs",
      label: "Production Routing",
      detail: "Gemini, GPT-4o, Cohere",
    },
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: "Hitlaksh Solutions Private Limited",
    role: "AI & Data Engineering Intern (AI BI Agent)",
    period: "Apr 2025 – Aug 2025",
    location: "Enterprise AI & Analytics",
    summary:
      "Built the backend orchestration, semantic retrieval, and automated business intelligence pipelines powering an enterprise multimodal AI BI agent across unstructured documents and live relational databases.",
    highlights: [
      {
        title: "Resilient Multi-LLM Orchestration Engine",
        description:
          "Engineered a production-grade backend routing enterprise queries dynamically across Gemini 1.5 Pro, GPT-4o, and Cohere using custom token priority queues, adaptive prompt context management, and rate-limiting structures.",
      },
      {
        title: "Advanced RAG & Semantic Search Pipeline",
        description:
          "Architected high-accuracy Retrieval-Augmented Generation workflows leveraging LangChain, FAISS vector indexing, and Hugging Face embeddings to minimize hallucination and accelerate root-cause lookup across dense corporate datasets.",
      },
      {
        title: "Automated Multi-Source ETL & BI Dashboards",
        description:
          "Built unified ingestion and validation layers for CSV, XLSX, PDF extractions, and live MySQL synchronizations—integrating Google Sheets APIs with Multi-LLM summaries and interactive Plotly KPI visualizations.",
      },
      {
        title: "Multimodal Voice UX & Stakeholder Reporting",
        description:
          "Integrated multilingual automatic speech-to-text voice transcription natively into the LLM context flow and delivered data-driven analytical reports directly to cross-functional business teams.",
      },
    ],
    tech: [
      "Python",
      "LangChain",
      "FAISS",
      "Hugging Face",
      "Gradio",
      "SQLAlchemy",
      "MySQL",
      "Google Sheets API",
      "Plotly",
      "Gemini 1.5 Pro",
      "GPT-4o",
      "Cohere",
    ],
  },
];

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "genai", label: "GenAI & LLMs" },
  { id: "research", label: "Research & Multimodal" },
  { id: "data", label: "Data & BI" },
];

export const projects: ProjectItem[] = [
  {
    id: "popqa-rag-judge",
    index: "01",
    title: "PopQA-RAG-Judge",
    subtitle: "End-to-End RAG & Automated Evaluation Framework",
    period: "Jun 2026 – Aug 2026",
    domain: "Retrieval-Augmented Generation & LLM Evaluation",
    category: "genai",
    categoryLabel: "GenAI & LLMs",
    diagramId: "popqa-rag",
    highlightMetric: "4-Layer LLM Judge",
    summary:
      "Modular local-first RAG framework combining automated Wikipedia ingestion, dense BGE/FAISS retrieval, conversation-aware query rewriting, Qwen2.5-3B generation, and multi-metric automated judging.",
    problem:
      "Evaluating RAG systems reliably requires measuring retrieval fidelity, groundedness, and answer accuracy simultaneously without relying on expensive black-box cloud APIs or brittle single-metric scripts.",
    architectureNotes: [
      "Automated Wikipedia corpus ingestion paired with token-level sliding window chunking (400 tokens, 80-token overlap) to preserve cross-boundary semantic context.",
      "Dense embedding pipeline built with BGE embeddings and persisted FAISS vector indices for low-latency top-k semantic similarity retrieval.",
      "Conversation-aware query rewriting layer feeding a locally served Qwen2.5-3B generator via Ollama inside an interactive Rich CLI.",
      "Automated 4-layer LLM Judge scoring every response on Correctness, Groundedness, Alias Exact Match, and BERTScore.",
    ],
    outcomes: [
      "Zero-API-cost reproducible evaluation loop running completely locally via Ollama (Qwen2.5-3B).",
      "Separates retrieval errors from generator hallucination through decoupled groundedness and exact-match checks.",
      "Persistent FAISS storage eliminates redundant embedding passes across iterative benchmark runs.",
    ],
    metrics: [
      { value: "400 / 80", label: "Token Chunk / Overlap" },
      { value: "Qwen2.5-3B", label: "Local Generator" },
      { value: "4 Layers", label: "Judge Metrics" },
    ],
    tech: [
      "FAISS",
      "Ollama (Qwen2.5-3B)",
      "BGE Embeddings",
      "Python",
      "Rich CLI",
      "BERTScore",
    ],
  },
  {
    id: "ahng-gan",
    index: "02",
    title: "AHNG-GAN for Imbalanced NLP",
    subtitle: "Adaptive Hard-Negative Guided GAN on a Hyperspherical Manifold",
    period: "May 2026 – Jul 2026",
    domain: "Generative Adversarial Networks & Contrastive Learning",
    category: "research",
    categoryLabel: "Research & Multimodal",
    diagramId: "ahng-gan",
    highlightMetric: "86.28% Acc · +8.37% Recall",
    summary:
      "Conditional WGAN-GP operating on a 256-d hyperspherical manifold (S²⁵⁵) with Adaptive Hard-Negative Guidance and quality-gated SupCon loss to solve severe 10:1 imbalanced text classification.",
    problem:
      "Under severe 10:1 class imbalance, standard NLP classifiers skew toward majority labels while naive latent oversampling generates noisy, off-manifold synthetic features that blur decision boundaries.",
    architectureNotes: [
      "Extracts normalized BERT representations mapped onto a 256-dimensional hyperspherical manifold (S²⁵⁵) for stable angular geometry.",
      "Trains a Conditional WGAN-GP with Adaptive Hard-Negative Guidance to synthesize informative boundary representations near minority decision margins.",
      "Applies a 3-tier geometric quality filter checking confidence, manifold proximity, and margin before accepting generated samples.",
      "Integrates accepted samples with representation-level Supervised Contrastive (SupCon) optimization to sharpen class separation.",
    ],
    outcomes: [
      "Achieved 86.28% overall classification accuracy (+3.15% over baseline) on severe 10:1 skewed text data.",
      "Boosted minority-class recall to 79.74% (+8.37% improvement), substantially reducing missed minority instances.",
      "Demonstrated measurable stability gains from pairing geometric filtering with contrastive representation learning.",
    ],
    metrics: [
      { value: "86.28%", label: "Accuracy (+3.15%)" },
      { value: "79.74%", label: "Minority Recall (+8.37%)" },
      { value: "10 : 1", label: "Class Imbalance Ratio" },
    ],
    tech: [
      "PyTorch",
      "WGAN-GP",
      "BERT",
      "SupCon Loss",
      "Manifold Geometry (S²⁵⁵)",
      "Python",
    ],
  },
  {
    id: "medical-ai-framework",
    index: "03",
    title: "Multi-Task Medical AI Framework",
    subtitle: "Latent Space-Driven Chest X-Ray Report Generation & Classification",
    period: "Jan 2026 – Apr 2026",
    domain: "Healthcare Informatics & Generative Medical AI",
    category: "research",
    categoryLabel: "Research & Multimodal",
    diagramId: "medical-ai",
    highlightMetric: "BERTScore F1 = 0.8758",
    summary:
      "Multimodal generative system pairing a Vision Transformer (ViT-B/16) encoder with Agent-Guided Latent Space Navigation and prefix-conditioned GPT-2 decoding for chest X-ray reporting and 12-condition detection.",
    problem:
      "Raw vision-to-text medical encoders suffer from noisy, high-dimensional intermediate representations, degrading both diagnostic multi-label consistency and clinical report fluency.",
    architectureNotes: [
      "Vision Transformer (ViT-B/16) visual encoder extracts spatial embeddings directly from raw chest X-ray image matrices.",
      "Agent-Guided Latent Space Navigation module cleans, filters, balances, and routes intermediate high-dimensional embeddings prior to decoding.",
      "Multi-task head performs concurrent classification across 12 thoracic conditions while feeding prefix-based conditioning tokens into GPT-2.",
      "Autoregressive GPT-2 linguistic decoder generates structured clinical text reports surfaced through an interactive Gradio diagnostic interface.",
    ],
    outcomes: [
      "Reached a validated semantic generation metric of BERTScore F1 = 0.8758 on clinical report synthesis.",
      "Unified 12-condition multi-label detection and free-text reporting inside one shared latent representation.",
      "Packaged inference inside a Gradio UI for rapid clinician-facing inspection and qualitative testing.",
    ],
    metrics: [
      { value: "0.8758", label: "BERTScore F1" },
      { value: "12", label: "Thoracic Conditions" },
      { value: "ViT-B/16", label: "Visual Encoder" },
    ],
    tech: [
      "Vision Transformers (ViT-B/16)",
      "GPT-2",
      "Gradio",
      "Python",
      "Multimodal AI",
      "Statistical Evaluation",
    ],
  },
  {
    id: "smartcart-analytics",
    index: "04",
    title: "SmartCart Analytics Platform",
    subtitle: "AI-Powered E-Commerce OLAP & Customer Intelligence System",
    period: "Apr 2026 – May 2026",
    domain: "Data Mining & Business Analytics · M.Tech Project",
    category: "data",
    categoryLabel: "Data & BI",
    diagramId: "smartcart",
    highlightMetric: "DuckDB OLAP Engine",
    summary:
      "End-to-end e-commerce analytics platform uniting local DuckDB OLAP warehousing, pattern mining, churn prediction classifiers, and high-speed Streamlit dashboards for microsecond relational queries.",
    problem:
      "Long-tail retail transaction histories stall traditional spreadsheet and row-store tools, making real-time demographic slicing, basket dependency discovery, and churn monitoring difficult.",
    architectureNotes: [
      "Ingests and structures raw transactional footprints into a local columnar DuckDB OLAP warehouse optimized for analytical scans.",
      "Executes data mining modules covering demographic user partitioning, Market Basket dependency analysis, and sequential event tracing.",
      "Trains supervised machine learning classifiers to score customer churn risk and long-tail purchasing patterns.",
      "Delivers interactive relational SQL analytics and descriptive statistics inside a responsive Streamlit dashboard.",
    ],
    outcomes: [
      "Enabled ultra-low-latency relational SQL lookups and aggregations over large sales transaction datasets.",
      "Unified descriptive BI dashboards with predictive churn scoring and behavioral segmentation in one workflow.",
      "Delivered as an M.Tech subject project demonstrating applied Data Mining and Business Analytics rigor.",
    ],
    metrics: [
      { value: "OLAP", label: "Columnar DuckDB Core" },
      { value: "Churn ML", label: "Predictive Scoring" },
      { value: "Streamlit", label: "Interactive BI UI" },
    ],
    tech: [
      "DuckDB",
      "Streamlit",
      "Python",
      "SQL",
      "Scikit-learn",
      "Market Basket Analysis",
    ],
  },
  {
    id: "rl-agri-engine",
    index: "05",
    title: "Dynamic Reward RL Engine",
    subtitle: "Continuous-Action Environmental Simulation & Policy Optimization",
    period: "Jan 2026 – Mar 2026",
    domain: "Sustainable AI & Policy-Driven Reinforcement Learning",
    category: "research",
    categoryLabel: "Research & Multimodal",
    diagramId: "rl-engine",
    highlightMetric: "PPO & SAC Policies",
    summary:
      "Custom Farama Gymnasium simulation modeling soil hydrology, rainfall fluctuations, and crop vegetative cycles, paired with continuous-action PPO and SAC policy optimization.",
    problem:
      "Static rule-based agricultural control fails to adapt to compounding stochastic variables across soil moisture, micro-climatic rainfall shifts, and multi-stage biological lifecycles.",
    architectureNotes: [
      "Engineered a custom Farama Gymnasium environment encoding continuous state transitions for soil hydrology, precipitation variance, and vegetative growth.",
      "Formulated a dynamic multi-variable reward matrix balancing yield preservation against resource efficiency.",
      "Trained and benchmarked continuous-action Proximal Policy Optimization (PPO) and Soft Actor-Critic (SAC) agents.",
      "Monitored policy convergence and decision streams across shifting micro-climatic scenario distributions.",
    ],
    outcomes: [
      "Standardized real-time agricultural balance policies using reproducible Gymnasium simulation interfaces.",
      "Provided comparative analysis between on-policy (PPO) and off-policy entropy-regularized (SAC) continuous control.",
    ],
    metrics: [
      { value: "Gymnasium", label: "Custom Simulator" },
      { value: "PPO / SAC", label: "Continuous Control" },
      { value: "Multi-Var", label: "Dynamic Reward" },
    ],
    tech: [
      "Farama Gymnasium",
      "Reinforcement Learning",
      "PPO",
      "SAC",
      "Python",
      "Applied Data Modeling",
    ],
  },
];

export const skillPillars: SkillPillar[] = [
  {
    index: "01",
    title: "Generative AI & LLMs",
    description:
      "Production orchestration, semantic retrieval architectures, and grounded evaluation workflows.",
    skills: [
      "LangChain",
      "RAG Pipelines",
      "FAISS Vector Stores",
      "Ollama (Qwen2.5)",
      "BGE & Hugging Face Embeddings",
      "Multi-LLM Orchestration",
      "Prompt Engineering",
      "Agentic Frameworks",
      "LLM Evaluation & Judging",
    ],
  },
  {
    index: "02",
    title: "Deep Learning & Research",
    description:
      "Multimodal generative architectures, adversarial latent synthesis, and continuous RL control.",
    skills: [
      "PyTorch",
      "Vision Transformers (ViT)",
      "GPT-2",
      "BERT",
      "WGAN-GP",
      "Supervised Contrastive Learning",
      "Farama Gymnasium",
      "PPO & SAC",
      "Fine-tuning Concepts",
    ],
  },
  {
    index: "03",
    title: "Data Science & Analytics",
    description:
      "Statistical modeling, behavioral segmentation, and executive decision-support insights.",
    skills: [
      "Pandas & NumPy",
      "Scikit-learn",
      "Exploratory Data Analysis",
      "Statistical Modeling",
      "Predictive Analytics",
      "Customer Segmentation",
      "Market Basket Analysis",
      "Sequential Pattern Mining",
      "Plotly Visualizations",
    ],
  },
  {
    index: "04",
    title: "Databases & Data Engineering",
    description:
      "High-throughput analytical warehousing, ORM modeling, and automated multi-source ETL.",
    skills: [
      "SQL",
      "DuckDB (OLAP Querying)",
      "MySQL",
      "MongoDB",
      "SQLAlchemy ORM",
      "ETL Pipelines",
      "Data Warehousing",
      "Data Validation & Cleaning",
      "Google Sheets API",
    ],
  },
  {
    index: "05",
    title: "Deployment, Tools & Languages",
    description:
      "Interactive AI interfaces, scripting foundations, API integration, and version control.",
    skills: [
      "Python",
      "C",
      "JavaScript",
      "HTML / CSS",
      "Streamlit",
      "Gradio UI",
      "REST & Enterprise Web APIs",
      "Git & GitHub",
      "Jupyter & VS Code",
      "Advanced Excel",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "SRM University-AP",
    degree: "Master of Technology in Artificial Intelligence & Machine Learning",
    location: "Amaravati",
    period: "2025 – Present",
    score: "9.08 / 10 CGPA",
    primary: true,
  },
  {
    institution: "Siddartha Educational Academy Group of Institutions",
    degree: "Bachelor of Technology in Computer Science Engineering",
    affiliation: "JNTU Anantapur",
    location: "Tirupati",
    period: "2021 – 2025",
    score: "81%",
    primary: true,
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermediate (MPC)",
    affiliation: "BIEAP",
    location: "Tirupati",
    period: "2019 – 2021",
    score: "73%",
    primary: false,
  },
  {
    institution: "Narayana E-Techno School",
    degree: "Class X (SSC)",
    location: "Tirupati",
    period: "2018 – 2019",
    score: "93%",
    primary: false,
  },
];

export const certifications = [
  {
    title: "NPTEL Technical Certification",
    issuer: "NPTEL",
    detail:
      "Strengthening core theoretical foundations in analytical programming and engineering paradigms.",
  },
  {
    title: "Artificial Intelligence Certification",
    issuer: "SkillDzire",
    detail:
      "Coursework spanning linear algebra, matrix operations, neural network architectures, and data modeling.",
  },
  {
    title: "Microsoft Office Suite Specialist Certification",
    issuer: "Microsoft",
    detail:
      "Proficiency in Excel pivot tables, lookups, dynamic charts, spreadsheet automation, and structured reporting.",
  },
  {
    title: "Hackathons & Technical Presentations",
    issuer: "University & Open Source",
    detail:
      "Active participant and presenter across competitive hackathons, data sprint challenges, and AI/ML workshops.",
  },
];

export const leadership = [
  {
    title: "Leadership, Mentorship & Data Governance",
    description:
      "Mentored junior teams during university technical hackathons—breaking down problem statements into milestones, auditing data integrity criteria, and guiding execution timelines.",
  },
  {
    title: "Tech Fest Core Organizer",
    description:
      "Coordinated scheduling, seminar execution, coding competitions, panel logistics, and hands-on AI/ML workshops as a core organizing member of the annual department Tech Fest.",
  },
];

export const languages = [
  { name: "English", level: "Advanced · Professional Fluency" },
  { name: "Telugu", level: "Native · Primary Language" },
];

// ============================================================
// Resume Data for Nivas M – refined for AI Engineer portfolio
// ============================================================

export const personalInfo = {
  name: "Nivas M",
  title: "AI Engineer | Computer Vision & Edge AI Specialist",
  subTitle:
    "AI Engineer architecting production-grade AI agents, high-performance B2B SaaS platforms, and low-latency computer vision pipelines deployed at the edge.",
  email: "nivasm0402@gmail.com",
  phone: "+91 9361963564",
  linkedin: "https://www.linkedin.com/in/nivas040205/",
  github: "https://github.com/Nivas444",
  resumeUrl: "/Nivas_Resume.pdf",
  photoUrl: "/Gemini_Generated_Image-Photoroom.png",
  location: "Tamil Nadu, India",
};

export const summary =
  "I design and build end-to-end intelligent systems — from architecting scalable AI agent workflows and enterprise RAG pipelines to deploying robust B2B SaaS platforms. I bridge the gap between advanced AI research and production-grade engineering.";

// ─── Experience ──────────────────────────────────────────────
export const experiences = [
  {
    id: 1,
    role: "AI Engineer",
    company: "SortyX Ventures Private Limited",
    location: "Chennai",
    period: "Mar 2026 – Present",
    type: "On-site",
    current: true,
    bullets: [
      "Architect and build multi-agent AI systems to automate complex document workflows and business operations.",
      "Design and deploy low-latency computer vision pipelines (YOLOv8) for real-time inference at the edge.",
      "Develop high-performance backends and core machine learning API services for a B2B SaaS platform."
    ],
    techStack: ["AI Agents", "YOLOv8", "Computer Vision", "SaaS Development", "FastAPI", "Python"],
  },
  {
    id: 2,
    role: "Machine Learning Intern",
    company: "TechPower Solutions",
    location: "Chennai",
    period: "Jun 2025",
    type: "On-site",
    current: false,
    bullets: [
      "Engineered predictive machine learning models (Random Forest) to analyze historical datasets and forecast risk metrics.",
      "Constructed automated data preprocessing pipelines and deployed a low-latency Flask API endpoint for real-time inference."
    ],
    techStack: ["Random Forest", "Pandas", "Scikit-Learn", "Flask", "Python"],
  },
];

// ─── Projects ────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "AI-Powered Waste Segregation Bin",
    description:
      "Computer vision system that classifies and sorts recyclable items in real-time using MobileNetV2, deployed on edge hardware with sensor microcontroller integration.",
    techStack: ["Python", "TensorFlow", "MobileNetV2", "OpenCV", "Raspberry Pi"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-cyan-500/20 to-blue-600/20",
    icon: "trash",
  },
  {
    id: 2,
    title: "SortyX EcoTracker",
    description:
      "SaaS platform for real-time smart bin monitoring, fill-level tracking, and waste analytics. Centralizes route management, customer onboarding, and operational reporting.",
    techStack: ["React.js", "FastAPI", "PostgreSQL", "Python", "IoT", "REST APIs"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-emerald-500/20 to-green-600/20",
    icon: "chart",
  },
  {
    id: 3,
    title: "Enterprise RAG Chatbot",
    description:
      "LLM-powered chatbot that answers domain-specific queries from company documents using RAG — with vector embeddings, semantic search, and context-aware response generation.",
    techStack: ["Python", "FastAPI", "ChromaDB", "Qdrant", "Gemini Embeddings", "LLMs", "RAG"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "brain",
  },
  {
    id: 4,
    title: "AI Receptionist & Voice Agent",
    description:
      "AI voice agent that automates customer call handling, lead capture, and appointment scheduling — integrated with Google Calendar and cloud APIs for real-time workflow automation.",
    techStack: ["Voice AI", "FastAPI", "Supabase", "Webhooks", "REST APIs", "Google Calendar"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-sky-500/20 to-blue-600/20",
    icon: "phone",
  },
  {
    id: 5,
    title: "Email Automation Platform",
    description:
      "Platform for managing outreach campaigns, contact lists, and engagement analytics. Features automated delivery workflows and open-rate tracking via a centralized dashboard.",
    techStack: ["React.js", "FastAPI", "PostgreSQL", "Email APIs", "SMTP", "REST APIs"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-amber-500/20 to-orange-600/20",
    icon: "mail",
  },
  {
    id: 6,
    title: "AI Recruitment Pipeline",
    description:
      "End-to-end recruitment automation that processes candidate applications, manages documents, and syncs applicant data to Google Drive and Sheets with automated ingestion workflows.",
    techStack: ["Python", "FastAPI", "Google Drive API", "Google Sheets API", "Jinja2", "Uvicorn"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-rose-500/20 to-pink-600/20",
    icon: "users",
  },
  {
    id: 7,
    title: "XAM.AI – AI Study Buddy",
    description:
      "Generative AI learning platform that personalizes study tracks, delivers structured concept explanations, and uses vector search for transparent, explainable answers.",
    techStack: ["Python", "FastAPI", "React.js", "AI APIs"],
    github: "https://github.com/Nivas444/XAM.AI-Project",
    demo: "https://xam-ai-project.vercel.app/",
    featured: true,
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "book",
  },
  {
    id: 8,
    title: "Customer Retention System",
    description:
      "ML microservice that predicts customer churn and evaluates retention interventions. Delivers risk dashboards and automated decision logic via a FastAPI backend.",
    techStack: ["Python", "FastAPI", "Scikit-Learn", "Pandas", "Seaborn", "REST APIs"],
    github: "https://github.com/Nivas444/decision_driven_retention_ml",
    demo: "",
    featured: true,
    gradient: "from-emerald-500/20 to-teal-600/20",
    icon: "chart",
  },
];

// ─── Skills ──────────────────────────────────────────────────
export const skillGroups = [
  {
    category: "Languages & Core",
    icon: "code",
    skills: ["Python", "SQL", "TypeScript", "JavaScript", "HTML/CSS"],
  },
  {
    category: "AI & Machine Learning",
    icon: "cpu",
    skills: [
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "AI Agents",
      "LLMs",
      "RAG",
      "Generative AI",
      "Prompt Engineering",
      "Computer Vision",
      "OpenCV",
      "Scikit-learn",
      "NumPy",
      "Model Quantization",
      "Deep Learning",
      "Vector Databases",
      "Semantic Search",
    ],
  },
  {
    category: "Web Technologies",
    icon: "code",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "REST APIs", "Vercel"],
  },
  {
    category: "Backend & SaaS",
    icon: "server",
    skills: ["FastAPI", "Flask", "SaaS Architecture", "Docker", "Git", "Uvicorn"],
  },
  {
    category: "Edge AI & IoT",
    icon: "layers",
    skills: [
      "Raspberry Pi",
      "Edge AI Deployment",
      "MQTT / IoT Protocols",
      "Sensor Integration",
      "Real-time Inference",
      "IoT Platforms",
    ],
  },
  {
    category: "Fundamentals",
    icon: "brain",
    skills: ["Data Structures & Algorithms", "System Design", "Database Normalization"],
  },
];

// ─── Education ───────────────────────────────────────────────
export const education = [
  {
    degree: "B.Tech., Artificial Intelligence & Data Science",
    institution: "Dhanalakshmi Srinivasan Engineering College, Perambalur",
    period: "2022 – 2026",
  },
];

// ─── Certifications ──────────────────────────────────────────
export const certifications = [
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL (IIT)",
    date: "Nov 2024",
    badge: "award",
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI, Coursera",
    date: "Apr 2025",
    badge: "cpu",
  },
  {
    title: "Convolutional Neural Networks",
    issuer: "DeepLearning.AI, Coursera",
    date: "Aug 2025",
    badge: "eye",
  },
];

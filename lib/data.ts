// ============================================================
// Resume Data for Nivas M – refined for AI Engineer portfolio
// ============================================================

export const personalInfo = {
  name: "Nivas M",
  title: "AI/ML Engineer | Computer Vision, Gen AI & RAG",
  subTitle:
    "AI/ML Engineer building computer vision, generative AI, voice automation, and RAG solutions — with production-oriented APIs, optimized inference, and edge deployment.",
  email: "nivasm0402@gmail.com",
  phone: "+91 9361963564",
  linkedin: "https://www.linkedin.com/in/nivas040205/",
  github: "https://github.com/Nivas444",
  resumeUrl: "/Nivas_Resume.pdf",
  photoUrl: "/Gemini_Generated_Image-Photoroom.png",
  location: "Tamil Nadu, India",
};

export const summary =
  "AI/ML Engineer with internship and startup experience building computer vision, generative AI, voice automation, and retrieval-augmented generation (RAG) solutions. Skilled in developing production-oriented APIs, optimizing inference, and translating business needs into measurable AI outcomes.";

// ─── Experience ──────────────────────────────────────────────
export const experiences = [
  {
    id: 1,
    role: "AI Engineer Intern",
    company: "SortyX Ventures Private Limited",
    location: "Chennai",
    period: "Mar – Sep 2026",
    type: "On-site",
    current: true,
    bullets: [
      "Developed AI applications involving RAG, voice automation, and SaaS using Python, FastAPI, LLMs, and vector databases.",
      "Built a RAG chatbot using Gemini, Qdrant, hybrid search, and OCR to process documents containing text, images, and tables.",
      "Developed a voice-based reservation agent using Voice AI and Gemini, supporting bookings, rescheduling, and cancellations.",
      "Built an AI waste-segregation system using YOLOv8n, MobileNetV2, and IoT, achieving 91% mAP.",
      "Contributed to customer-service automation and waste-management solutions through backend integration and application development.",
    ],
    techStack: ["Python", "FastAPI", "LLMs", "RAG", "Gemini", "Qdrant", "Voice AI", "YOLOv8n", "MobileNetV2", "IoT"],
  },
  {
    id: 2,
    role: "Machine Learning Intern",
    company: "TechPower Solutions",
    location: "Chennai",
    period: "Jun – Jul 2025",
    type: "On-site",
    current: false,
    bullets: [
      "Engineered an end-to-end sports injury risk prediction model using Random Forest, implementing custom feature engineering on athlete biometric and workload datasets.",
      "Shipped a responsive Flask web interface allowing coaches to input real-time player metrics and receive instant injury risk probability scores.",
    ],
    techStack: ["Random Forest", "Feature Engineering", "Scikit-learn", "Flask", "Python"],
  },
];

// ─── Projects ────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "Enterprise RAG Chatbot",
    description:
      "Enterprise knowledge assistant using RAG, OCR extraction, and Qdrant hybrid search with Gemini to query 100+ documents containing text, images, and tables in under 2 seconds.",
    techStack: ["Python", "FastAPI", "LLMs", "RAG", "Embeddings", "Qdrant", "Vector Search"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "brain",
  },
  {
    id: 2,
    title: "AI Receptionist & Reservation Agent",
    description:
      "Voice agent prototype automating clinic & hotel bookings using Vapi, TeleNow, ElevenLabs STT/TTS, and Gemini — with conflict-free availability checks and calendar sync.",
    techStack: ["Python", "LLMs", "FastAPI", "REST APIs", "Voice AI", "Calendar API"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-sky-500/20 to-blue-600/20",
    icon: "phone",
  },
  {
    id: 3,
    title: "SortyX EcoTracker",
    description:
      "SaaS smart waste monitoring platform tracking bin fill levels and collection routes — built with FastAPI, MQTT for IoT device communication, Supabase, and Maps API.",
    techStack: ["Python", "FastAPI", "MQTT", "IoT", "REST APIs", "SQL", "JavaScript"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-emerald-500/20 to-green-600/20",
    icon: "chart",
  },
  {
    id: 4,
    title: "XAM.AI – AI Study Buddy",
    description:
      "AI learning assistant delivering personalized study paths, vector-based citation-backed answers, and revision tracking — designed for 1,000+ students with a 25% completion boost.",
    techStack: ["Python", "Generative AI", "LLMs", "Embeddings", "Vector Search", "REST APIs"],
    github: "https://github.com/Nivas444/XAM.AI-Project",
    demo: "https://xam-ai-project.vercel.app/",
    featured: true,
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "book",
  },
  {
    id: 5,
    title: "AI-Powered Waste Segregation Bin",
    description:
      "Real-time computer vision waste-segregation system built with YOLOv8n, MobileNetV2, and IoT edge hardware, achieving 91% mAP for automated recyclable sorting.",
    techStack: ["Python", "YOLOv8n", "MobileNetV2", "OpenCV", "IoT"],
    github: "",
    demo: "",
    featured: true,
    gradient: "from-cyan-500/20 to-blue-600/20",
    icon: "trash",
  },
  {
    id: 6,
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
    id: 7,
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
    category: "Programming",
    icon: "code",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "HTML/CSS"],
  },
  {
    category: "AI & ML",
    icon: "cpu",
    skills: [
      "Scikit-learn",
      "NumPy",
      "TensorFlow",
      "PyTorch",
      "Keras",
      "CNN",
      "RNN",
      "Sequence Modeling",
      "Deep Learning",
    ],
  },
  {
    category: "Computer Vision & Gen AI",
    icon: "layers",
    skills: [
      "OpenCV",
      "YOLOv8",
      "MobileNetV2",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Vector Search",
      "Generative AI",
      "Voice AI",
    ],
  },
  {
    category: "Backend & Deployment",
    icon: "server",
    skills: ["FastAPI", "Git", "REST APIs", "Qdrant", "Uvicorn", "Docker", "Flask", "Supabase"],
  },
  {
    category: "Edge AI & IoT",
    icon: "code",
    skills: [
      "Edge Deployment",
      "MQTT / IoT Protocols",
      "Raspberry Pi",
      "Sensor Integration",
      "Real-time Inference",
    ],
  },
  {
    category: "Foundations",
    icon: "brain",
    skills: [
      "Data Structures & Algorithms",
      "System Design",
      "Model Evaluation",
      "Inference Optimization",
    ],
  },
];

// ─── Education ───────────────────────────────────────────────
export const education = [
  {
    degree: "B.Tech., Artificial Intelligence & Data Science",
    institution: "Dhanalakshmi Srinivasan Engineering College, Perambalur",
    period: "2022 – 2026",
    cgpa: "8.3",
  },
];

// ─── Certifications ──────────────────────────────────────────
export const certifications = [
  {
    title: "Convolutional Neural Networks",
    issuer: "DeepLearning.AI, Coursera",
    date: "Aug 2025",
    badge: "eye",
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI, Coursera",
    date: "Apr 2025",
    badge: "cpu",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL (IIT)",
    date: "Nov 2024",
    badge: "award",
  },
];

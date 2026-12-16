export const siteConfig = {
  name: "Vibhas Kadam",
  monogram: "VK",
  role: "Creative Technologist | AI & ML Enthusiast | Data Analyst | Software Developer",
  tagline: "Turning ideas into intelligent experiences.",
  alternativeHeadline: "Where Intelligence Meets Imagination.",
  availability: "Open to Opportunities",
  email: "kadamvibhas322@gmail.com",
  phone: "+91 9579958302",
  phoneHref: "tel:+919579958302",
  linkedinUrl: "https://www.linkedin.com/in/vibhas-kadam-977b99228",
  githubUrl: "https://github.com/Vibhas20498",
  resumeUrl: "/Vibhas_Kadam_Resume.pdf",
  location: "Mumbai, India",
};

export const heroContent = {
  eyebrow: "HELLO, I'M VIBHAS KADAM",
  headlineLines: ["Building", "Intelligent", "Digital Experiences."],
  description:
    "I explore the intersection of AI, data and software to transform complex ideas into meaningful digital experiences.",
  primaryCta: "Explore My Work",
  secondaryCta: "Let's Connect",
  floatingTags: ["AI", "DATA", "CODE", "DESIGN"] as const,
};

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const aboutContent = {
  headline: "A little about the mind behind the pixels.",
  description:
    "I'm interested in building at the intersection of intelligent technology and thoughtful design. From exploring machine learning models and analyzing datasets to developing software products and creating intuitive interfaces, I enjoy turning ideas into practical solutions.",
  extendedIntro:
    "With hands-on experience across Python, C++, SQL, machine learning, and full-stack workflows, I enjoy solving real-world problems by bridging analytical depth with intuitive product design.",
  portrait: {
    isPlaceholder: false,
    src: "/images/vibhas-portrait.jpg",
    label: "Vibhas Kadam",
  },
  educationHistory: [
    {
      degree: "B.Tech in Information Technology",
      institution: "Vidyalankar Institute of Technology, Mumbai",
      period: "2025 – 2028*",
      score: "CGPA: 9.7/10",
    },
    {
      degree: "Diploma in Information Technology",
      institution: "DBATU University, Raigad, Maharashtra",
      period: "2022 – 2025",
      score: "CGPA: 9.3/10",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "NEMS, Chiplun, Ratnagiri",
      period: "2022",
      score: "Percentage: 92%",
    },
  ] satisfies EducationEntry[],
  learningInterests: [
    "Generative AI, RAG & Document-Grounded LLMs",
    "Remote Sensing & Satellite Monitoring (LISS / Sentinel)",
    "Full-Stack ML Systems (React.js, FastAPI & Supabase)",
    "Predictive Modeling, EDA & BI Visualization (SQL / Power BI)",
  ],
};

export interface ExpertiseDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
  accentColor: "cobalt" | "coral" | "lavender" | "lime";
  visualType: "neural" | "analytics" | "code" | "design";
}

export const expertiseDomains: ExpertiseDomain[] = [
  {
    id: "ai-ml",
    index: "01",
    title: "AI & Machine Learning",
    description:
      "Building intelligent solutions using data, algorithms and machine learning techniques.",
    skills: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "FastAPI",
      "Generative AI",
      "RAG",
      "LLMs",
    ],
    accentColor: "cobalt",
    visualType: "neural",
  },
  {
    id: "data-analytics",
    index: "02",
    title: "Data Analytics",
    description:
      "Transforming raw data into meaningful insights that support better decisions.",
    skills: [
      "SQL",
      "Excel",
      "Power BI",
      "Python",
      "Data Cleaning",
      "EDA",
      "Data Visualization",
      "Statistics",
    ],
    accentColor: "coral",
    visualType: "analytics",
  },
  {
    id: "software-dev",
    index: "03",
    title: "Software Development",
    description:
      "Developing functional, responsive and scalable digital applications.",
    skills: [
      "C++",
      "Python",
      "JavaScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "TypeScript",
      "FastAPI",
    ],
    accentColor: "lime",
    visualType: "code",
  },
  {
    id: "ui-ux",
    index: "04",
    title: "UI/UX Design",
    description:
      "Creating intuitive interfaces through thoughtful layouts, visual storytelling and user-centered design.",
    skills: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Visual Design",
      "Interaction Design",
      "Responsive Design",
    ],
    accentColor: "lavender",
    visualType: "design",
  },
];

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  type: "Internship" | "Training";
  period: string;
  isPeriodConfigurable?: boolean;
  focusArea: string;
  description: string;
  technologies: string[];
  accent: "cobalt" | "coral" | "lavender" | "lime";
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "data-alcott-systems",
    organization: "DATA ALCOTT SYSTEMS",
    role: "AI & Machine Learning Intern (Remote)",
    type: "Internship",
    period: "Dec 2026 – Present",
    focusArea: "AI & Machine Learning · Remote",
    description:
      "Selected for an industry-oriented AI & Machine Learning internship at Data Alcott Systems, gaining practical exposure to real-time learning tasks and applied ML workflows.",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "AI & ML"],
    accent: "lime",
  },
  {
    id: "zetheta-algorithms",
    organization: "Zetheta Algorithms",
    role: "Data Analyst Intern",
    type: "Internship",
    period: "July 2026",
    focusArea: "Data Cleaning, EDA & Business Insights",
    description:
      "Worked on structured data analysis workflows—transforming raw datasets through cleaning, exploratory data analysis, and visual reporting.",
    technologies: ["Python", "SQL", "EDA", "Data Visualization"],
    accent: "coral",
  },
  {
    id: "lnt-skill-academy",
    organization: "L&T Skill Trainer Academy, Madh, Mumbai",
    role: "Machine Learning Trainee",
    type: "Training",
    period: "June 2026",
    focusArea: "Applied Regression & Classification",
    description:
      "Completed a six-day hands-on training programme focused on Machine Learning using Python. Worked on a Beijing PM2.5 air pollution prediction project using regression techniques and implemented Dry Bean Classification on the UCI Machine Learning dataset.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Machine Learning"],
    accent: "cobalt",
  },
  {
    id: "samsung-innovation-campus",
    organization: "Samsung Innovation Campus",
    role: "Generative AI Trainee",
    type: "Training",
    period: "Timeline configurable",
    isPeriodConfigurable: true,
    focusArea: "Generative AI, LLMs & Applied Prompt Systems",
    description:
      "Explored modern Generative AI foundations, large language model capabilities, and Retrieval-Augmented Generation concepts for practical problem solving.",
    technologies: ["Generative AI", "LLMs", "RAG", "Python"],
    accent: "lavender",
  },
];

export interface ToolkitCategory {
  id: string;
  label: string;
  shortLabel: string;
  color: "cobalt" | "coral" | "lime" | "lavender";
  items: { name: string; note: string; relatedTo?: string[] }[];
}

export const toolkitCategories: ToolkitCategory[] = [
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    shortLabel: "AI & ML",
    color: "cobalt",
    items: [
      {
        name: "Python",
        note: "Core language across ML pipelines, data preprocessing, FastAPI backends, and remote sensing workflows.",
        relatedTo: ["Scikit-learn", "Pandas", "FastAPI"],
      },
      {
        name: "Machine Learning",
        note: "Regression & classification workflows applied in Delivery Time Prediction, PM2.5, and Dry Bean tasks.",
        relatedTo: ["Scikit-learn", "Python"],
      },
      {
        name: "Scikit-learn",
        note: "Model training, preprocessing, and comparative regression/classification benchmarking.",
        relatedTo: ["Python", "Pandas", "NumPy"],
      },
      {
        name: "Pandas",
        note: "Structured dataset cleaning, feature engineering, and exploratory analysis.",
        relatedTo: ["NumPy", "Python", "EDA"],
      },
      {
        name: "NumPy",
        note: "Numerical array transformations supporting ML pipelines and analytics.",
        relatedTo: ["Pandas", "Python"],
      },
      {
        name: "Generative AI",
        note: "LLM-powered workflows and Samsung Innovation Campus Generative AI foundations.",
        relatedTo: ["RAG", "LLMs"],
      },
      {
        name: "RAG",
        note: "Document chunking, semantic retrieval, and grounded synthesis in Knowlith.",
        relatedTo: ["LLMs", "Generative AI", "FastAPI"],
      },
      {
        name: "LLMs",
        note: "Context-grounded prompting and structured reasoning interfaces.",
        relatedTo: ["RAG", "Generative AI"],
      },
    ],
  },
  {
    id: "data-analytics",
    label: "Data Analytics",
    shortLabel: "Analytics",
    color: "coral",
    items: [
      {
        name: "SQL",
        note: "Relational querying and structured data extraction across MySQL, PostgreSQL, and SQLite.",
        relatedTo: ["MySQL", "PostgreSQL", "Data Analysis"],
      },
      {
        name: "Microsoft Excel",
        note: "Spreadsheet modeling, pivot diagnostics, and analytical reporting (IBM & Skill Course certified).",
        relatedTo: ["Data Analysis", "Power BI"],
      },
      {
        name: "Power BI",
        note: "Interactive KPI dashboards and business intelligence visual storytelling.",
        relatedTo: ["Data Visualization", "SQL"],
      },
      {
        name: "Data Analysis",
        note: "Cleaning raw records and uncovering actionable feature patterns.",
        relatedTo: ["EDA", "Pandas", "SQL"],
      },
      {
        name: "Data Visualization",
        note: "Turning distributions, correlations, and model outputs into clear visual insights.",
        relatedTo: ["Power BI", "EDA"],
      },
      {
        name: "EDA",
        note: "Exploratory data analysis across delivery logs and environmental air-quality datasets.",
        relatedTo: ["Pandas", "Data Visualization"],
      },
    ],
  },
  {
    id: "software-dev",
    label: "Software Development",
    shortLabel: "Software",
    color: "lime",
    items: [
      {
        name: "C++",
        note: "Core algorithmic problem solving and foundational systems programming.",
        relatedTo: ["Java", "Python"],
      },
      {
        name: "Java",
        note: "Object-oriented software architecture and data structures.",
        relatedTo: ["C++"],
      },
      {
        name: "FastAPI",
        note: "High-speed Python API services connecting ML inference to React/Next.js frontends.",
        relatedTo: ["Python", "REST APIs", "React.js"],
      },
      {
        name: "REST APIs",
        note: "Clean JSON endpoints bridging prediction backends and web interfaces.",
        relatedTo: ["FastAPI", "Supabase"],
      },
      {
        name: "MySQL",
        note: "Structured relational database design and querying.",
        relatedTo: ["SQL", "PostgreSQL"],
      },
      {
        name: "PostgreSQL",
        note: "Production relational storage powering modern full-stack workflows.",
        relatedTo: ["SQL", "Supabase"],
      },
      {
        name: "SQLite",
        note: "Lightweight embedded relational storage for prototypes and local datasets.",
        relatedTo: ["SQL"],
      },
      {
        name: "Supabase",
        note: "Backend data integration used alongside FastAPI and React.js in Food Delivery Prediction.",
        relatedTo: ["PostgreSQL", "FastAPI", "React.js"],
      },
    ],
  },
  {
    id: "frontend-dev",
    label: "Frontend Development",
    shortLabel: "Frontend",
    color: "cobalt",
    items: [
      {
        name: "JavaScript",
        note: "Interactive browser logic and dynamic web application behavior.",
        relatedTo: ["TypeScript", "React.js"],
      },
      {
        name: "TypeScript",
        note: "Type-safe frontend architecture powering this portfolio and PlacifyAI.",
        relatedTo: ["Next.js", "React.js"],
      },
      {
        name: "React.js",
        note: "Component-driven UI interfaces built for PlacifyAI, Rakshak, and Delivery Prediction.",
        relatedTo: ["Next.js", "TypeScript", "FastAPI"],
      },
      {
        name: "Next.js",
        note: "Full-stack React framework with App Router, static optimization, and API routes.",
        relatedTo: ["React.js", "TypeScript"],
      },
      {
        name: "HTML",
        note: "Semantic, accessible document structure across web apps.",
        relatedTo: ["CSS"],
      },
      {
        name: "CSS",
        note: "Responsive grid layouts, custom properties, and hardware-accelerated styling.",
        relatedTo: ["HTML", "UI/UX"],
      },
    ],
  },
  {
    id: "tools-tech",
    label: "Tools & Technologies",
    shortLabel: "Tools",
    color: "lavender",
    items: [
      {
        name: "GitHub",
        note: "Version control, collaborative repositories, and project hosting.",
        relatedTo: ["VS Code"],
      },
      {
        name: "VS Code",
        note: "Primary engineering workspace for Python, TypeScript, and Next.js development.",
        relatedTo: ["GitHub"],
      },
      {
        name: "Figma",
        note: "Wireframing, visual systems, and interactive UI/UX prototyping.",
        relatedTo: ["UI/UX", "Prototyping"],
      },
      {
        name: "UI/UX",
        note: "User-centered layout hierarchy and interaction flows (Google UX Design certified).",
        relatedTo: ["Figma", "Prototyping", "CSS"],
      },
      {
        name: "Prototyping",
        note: "Rapid interactive flows bridging early design concepts and production code.",
        relatedTo: ["Figma", "UI/UX"],
      },
    ],
  },
];

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  platformOrLocation: string;
  issuedDate: string;
  credentialId?: string;
  verificationUrl?: string;
  verificationNote: string;
  details: string;
  imageUrl: string;
  accent: "cobalt" | "coral" | "lavender" | "lime";
}

export const certificationsList: CertificationEntry[] = [
  {
    id: "google-ux-design",
    title: "Google UX Design Professional Certificate",
    issuer: "Google",
    platformOrLocation: "Coursera",
    issuedDate: "Verified Credly Credential",
    credentialId: "ac8610b7-7461-4e99-9430-6deda55bd6ca",
    verificationUrl:
      "https://www.credly.com/badges/ac8610b7-7461-4e99-9430-6deda55bd6ca/linked_in_profile",
    verificationNote: "Verify badge on Credly",
    details:
      "Completed the Google UX Design Certificate program via Coursera covering user-centered design, wireframing, prototyping, and responsive interface design.",
    imageUrl: "/images/certificates/google-ux-design.png",
    accent: "lavender",
  },
  {
    id: "lnt-ml-python",
    title: 'Credit Transfer Program in "Machine Learning with Python"',
    issuer: "L&T Skill Trainers Academy",
    platformOrLocation: "Madh Campus, Mumbai",
    issuedDate: "13 June 2026",
    credentialId: "CTP-362",
    verificationNote: "Certificate No. CTP-362 · Signed by Head-L&T STA",
    details:
      "Successfully completed the 60-hour residential Credit Transfer Program in Machine Learning with Python from 08th to 13th June 2026.",
    imageUrl: "/images/certificates/lnt-ml-python.jpg",
    accent: "cobalt",
  },
  {
    id: "ibm-data-analysis-python",
    title: "Data Analysis with Python",
    issuer: "IBM",
    platformOrLocation: "Issued by Coursera",
    issuedDate: "Dec 15, 2025",
    credentialId: "9ff78c87-350d-42f8-af47-e396d5f6cb0e",
    verificationUrl:
      "https://www.credly.com/badges/9ff78c87-350d-42f8-af47-e396d5f6cb0e",
    verificationNote: "Verify badge on Credly",
    details:
      "IBM Developer Skills Network credential powered by Coursera validating Python data cleaning, exploratory data analysis, and analytical modeling.",
    imageUrl: "/images/certificates/ibm-python-analysis.jpg",
    accent: "lime",
  },
  {
    id: "ibm-excel-analytics",
    title: "Excel Essentials for Data Analytics",
    issuer: "IBM",
    platformOrLocation: "Issued by Coursera",
    issuedDate: "Dec 18, 2025",
    credentialId: "daa4cc45-1fb8-4e1c-bc8b-0d8176ed9ddc",
    verificationUrl:
      "https://www.credly.com/badges/daa4cc45-1fb8-4e1c-bc8b-0d8176ed9ddc",
    verificationNote: "Verify badge on Credly",
    details:
      "IBM Developer Skills Network credential powered by Coursera covering spreadsheet data wrangling, formulas, pivot tables, and analytics workflows.",
    imageUrl: "/images/certificates/ibm-excel-analytics.jpg",
    accent: "coral",
  },
  {
    id: "skill-course-excel",
    title: "Microsoft Excel (Self Learning)",
    issuer: "Skill Course",
    platformOrLocation: "ISO 9001:2015 Certified",
    issuedDate: "24/12/2025",
    credentialId: "SC-3116A7715A",
    verificationUrl: "https://www.skillcourse.in",
    verificationNote: "Verify ID SC-3116A7715A at www.skillcourse.in",
    details:
      "Certificate of Completion instructed by Satish Dhawale (Founder of Skill Course); ISO 9001:2015 Reg. No. INQ/AN-20622/127512/1025.",
    imageUrl: "/images/certificates/skill-course-excel.jpg",
    accent: "cobalt",
  },
];

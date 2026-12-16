export type ProjectFilterCategory =
  | "All Projects"
  | "AI & ML"
  | "Data Analytics"
  | "Software Development"
  | "UI/UX Design";

export const projectFilterCategories: ProjectFilterCategory[] = [
  "All Projects",
  "AI & ML",
  "Data Analytics",
  "Software Development",
  "UI/UX Design",
];

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  shortDescription: string;
  status: "Completed" | "Ongoing Research" | "Placeholder";
  isPlaceholder?: boolean;
  screenshotUrl?: string; // Provide "/images/projects/<file>.png" when available
  accentTheme: "cobalt" | "lavender" | "coral" | "lime" | "navy";
  previewVariant: "knowlith" | "placify" | "delivery" | "carbon" | "rakshak";
  overview: string;
  problemStatement: string;
  approach: string[];
  techStack: string[];
  implementation: string[];
  outcomes: string[];
  githubUrl: string; // Configurable placeholder
  liveDemoUrl: string; // Configurable placeholder
}

export const projectsData: ProjectItem[] = [
  {
    slug: "knowlith",
    index: "01",
    title: "Knowlith",
    categoryLabel: "AI / ML / Generative AI",
    filterCategories: ["AI & ML", "Software Development", "UI/UX Design"],
    shortDescription:
      "An intelligent research assistant designed around document understanding, Retrieval-Augmented Generation and LLM-powered research workflows.",
    status: "Completed",
    accentTheme: "cobalt",
    previewVariant: "knowlith",
    overview:
      "Knowlith is a research assistant workspace focused on making dense technical documents, papers, and multi-source notes effortless to query and synthesize. Rather than treating AI as a detached chat box, the interface pairs structured document reading panels with grounded Retrieval-Augmented Generation workflows.",
    problemStatement:
      "Researchers and students regularly work across long, unstructured PDFs and fragmented notes where keyword search misses semantic intent and standard LLM chats lack source traceability.",
    approach: [
      "Designed a document ingestion pipeline that chunks and indexes source material for semantic retrieval.",
      "Paired vector-grounded context retrieval with LLM synthesis so responses stay anchored to the uploaded knowledge base.",
      "Crafted a calm split-pane reading and synthesis UI that highlights retrieved passages alongside generated answers.",
    ],
    techStack: [
      "Python",
      "Generative AI",
      "RAG",
      "LLMs",
      "FastAPI",
      "React",
      "Next.js",
      "UI/UX",
    ],
    implementation: [
      "Document parsing and text chunking pipeline tuned for semantic continuity across sections.",
      "Retrieval-Augmented Generation workflow connecting user queries to relevant source excerpts.",
      "Interactive frontend layout separating document context, semantic search, and structured AI responses.",
    ],
    outcomes: [
      "Functional RAG-based research workflow prototype unifying document exploration and grounded AI Q&A.",
      "Update this list in src/data/projects.ts with verified user feedback, repository links, or screenshots when ready.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
  },
  {
    slug: "placifyai",
    index: "02",
    title: "PlacifyAI",
    categoryLabel: "AI / ML / Full-Stack Development",
    filterCategories: ["AI & ML", "Data Analytics", "Software Development"],
    shortDescription:
      "An AI-powered placement probability and skill gap analysis platform designed to help students understand their career readiness and identify improvement areas.",
    status: "Completed",
    screenshotUrl: "/images/projects/placify.png",
    accentTheme: "lavender",
    previewVariant: "placify",
    overview:
      "PlacifyAI brings clarity to campus placement preparation by combining predictive machine learning modeling with structured skill-gap diagnostics. Students can examine readiness indicators and explore targeted areas for growth.",
    problemStatement:
      "Students preparing for technical placements often lack transparent feedback on how their current skill profile aligns with target roles and which specific gaps matter most.",
    approach: [
      "Evaluated academic, technical, and project indicators through structured data preprocessing and feature selection.",
      "Built a full-stack application connecting a machine learning inference backend to an intuitive SaaS-style student dashboard.",
      "Structured visual feedback around actionable skill gaps instead of opaque single-number outputs.",
    ],
    techStack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "FastAPI",
      "React",
      "Next.js",
      "TypeScript",
      "Data Visualization",
    ],
    implementation: [
      "Supervised ML classification/probability pipeline built with Scikit-learn and Pandas.",
      "FastAPI service layer exposing structured readiness and skill comparison endpoints.",
      "Modern dashboard UI presenting profile inputs, readiness indicators, and tailored improvement suggestions.",
    ],
    outcomes: [
      "End-to-end full-stack ML prototype uniting predictive analysis with student-facing skill diagnostics.",
      "Deployed live on Vercel (placify-ai-rh53.vercel.app) with real-time career readiness interface.",
    ],
    githubUrl: "",
    liveDemoUrl: "https://placify-ai-rh53.vercel.app/",
  },
  {
    slug: "food-delivery-time-prediction",
    index: "03",
    title: "Food Delivery Time Prediction",
    categoryLabel: "Machine Learning / Software Development",
    filterCategories: ["AI & ML", "Data Analytics", "Software Development"],
    shortDescription:
      "A machine learning web application predicting food delivery times using historical delivery data, EDA, five regression models, React.js, FastAPI, and Supabase.",
    status: "Completed",
    screenshotUrl: "/images/projects/food-delivery.jpg",
    accentTheme: "coral",
    previewVariant: "delivery",
    overview:
      "This project investigates the operational variables behind food delivery ETAs—transforming raw historical delivery data into clean features, insightful exploratory visuals, and trained regression models integrated into a responsive web application.",
    problemStatement:
      "Delivery durations fluctuate heavily based on distance, traffic conditions, weather, and order preparation dynamics; naive averages produce unreliable ETAs for both platforms and customers.",
    approach: [
      "Conducted thorough data cleaning and exploratory data analysis (EDA) to handle missing values, outliers, and key correlations.",
      "Performed feature preprocessing and compared five regression algorithms to select the strongest predictive baseline.",
      "Built a responsive React.js frontend integrated with a FastAPI prediction service and Supabase.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "React",
      "FastAPI",
      "EDA",
      "Data Visualization",
    ],
    implementation: [
      "Data cleaning, exploratory data analysis, and feature preprocessing pipeline on historical delivery data.",
      "Evaluated five regression models on predictive accuracy.",
      "Responsive React.js UI connected to FastAPI inference endpoints and Supabase backend integration.",
    ],
    outcomes: [
      "Compared five regression algorithms, achieving an R² score of 0.826 with Linear Regression.",
      "Delivered a responsive full-stack prediction workflow integrating React.js, FastAPI, and Supabase.",
    ],
    githubUrl: "",
    liveDemoUrl: "https://delivery-time-prediction-drab.vercel.app/",
  },
  {
    slug: "carbon-credit-monitoring",
    index: "04",
    title: "Carbon Credit Monitoring",
    categoryLabel: "AI / Data Analytics / Geospatial Technology",
    filterCategories: ["AI & ML", "Data Analytics"],
    shortDescription:
      "An ongoing research internship project at CSRE, IIT Bombay utilizing LISS and Sentinel satellite datasets, remote sensing mapping, and dashboard development.",
    status: "Ongoing Research",
    screenshotUrl: "/images/projects/carbon-credit.jpg",
    accentTheme: "lime",
    previewVariant: "carbon",
    overview:
      "Developed during my ongoing research internship at CSRE, IIT Bombay, this initiative explores how satellite earth-observation datasets and analytical dashboards support environmental tracking and carbon credit monitoring.",
    problemStatement:
      "Verifying land cover changes and vegetation dynamics over large areas requires scalable geospatial remote sensing rather than infrequent manual surveys.",
    approach: [
      "Working with satellite datasets including LISS and Sentinel data for environmental monitoring.",
      "Exploring crop, forest, and urban mapping using remote sensing techniques.",
      "Contributing to analytical algorithms and a dashboard for monitoring land changes over time.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Analytics",
      "Data Visualization",
      "LISS & Sentinel Data",
    ],
    implementation: [
      "Processing and analyzing multi-temporal LISS and Sentinel satellite imagery.",
      "Applying remote sensing methods across crop, forest, and urban land-cover categories.",
      "Designing interactive change-monitoring dashboard components for environmental review.",
    ],
    outcomes: [
      "Ongoing research internship work at CSRE, IIT Bombay (October 2026 – Present).",
      "Contributing to remote-sensing analysis workflows and temporal change-monitoring dashboard development.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
  },
  {
    slug: "rakshak",
    index: "05",
    title: "Rakshak",
    categoryLabel: "Software Development / Personal Safety",
    filterCategories: ["Software Development", "AI & ML", "UI/UX Design"],
    shortDescription:
      "A personal safety dashboard web application featuring one-tap emergency alerts, safe ride booking with live tracking, fake call scheduling, emergency facilities lookup, and live location sharing.",
    status: "Completed",
    isPlaceholder: false,
    screenshotUrl: "/images/projects/rakshak.jpg",
    accentTheme: "navy",
    previewVariant: "rakshak",
    overview:
      "Rakshak is a responsive personal safety web application built around a clear Quick Actions dashboard. It brings essential safety tools—including emergency alerts, verified safe ride booking, scheduled check-ins, and nearby emergency facility discovery—into one fast, accessible interface.",
    problemStatement:
      "During urgent or uncomfortable travel situations, users need immediate access to location-aware emergency tools, trusted ride tracking, and rapid alerts without navigating cluttered menus.",
    approach: [
      "Structured a clean Quick Actions dashboard putting Emergency Alert, Safe Ride booking, and Fake Call tools front and center.",
      "Added location-aware workflows for live location sharing and locating nearby police stations, hospitals, and emergency services.",
      "Included scheduled check-ins and ride tracking modules to support proactive safety during commutes.",
    ],
    techStack: ["React", "Next.js", "Python", "FastAPI", "UI/UX"],
    implementation: [
      "Personal safety dashboard UI featuring quick-action cards for Emergency Alert, Book Safe Ride, and Fake Call.",
      "Modules for Emergency Facilities lookup, Live Location sharing, and Check-in Schedule management.",
      "Navigation flows across Dashboard, My Rides, Book Ride, Alerts, and Issue Reporting.",
    ],
    outcomes: [
      "Delivered an interactive personal safety dashboard uniting emergency alerts, live location tools, and safe ride workflows.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}

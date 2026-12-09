export type Category = "Languages" | "Frontend" | "Backend" | "Databases" | "AI" | "Tools";
export type Skill = { name: string; id: string; category: Category; overview: string; purpose: string; why: string; learned: string; evidence: Record<string, string>; related: string[]; applications: string };
export const categories: Category[] = ["Languages", "Frontend", "Backend", "Databases", "AI", "Tools"];
export const skills: Skill[] = [
  {
    "name": "JavaScript (ES6+)",
    "id": "javascript",
    "category": "Languages",
    "overview": "The language of the web, in its modern ES2015+ form.",
    "purpose": "Application logic in browsers, servers and desktop shells.",
    "why": "One language across interface, API and Electron main process.",
    "learned": "",
    "evidence": {
      "offyai": "Electron main process, preload bridge and React interface.",
      "primenews": "React app plus a serverless function that merges RSS feeds.",
      "student-management-system": "A class-based single-page app persisting records in localStorage.",
      "volcanico": "Cart, quantity controls, theme toggle and scroll reveals without a framework."
    },
    "related": [
      "react",
      "nodejs",
      "html5"
    ],
    "applications": "Interactive interfaces, APIs, tooling."
  },
  {
    "name": "Python",
    "id": "python",
    "category": "Languages",
    "overview": "A general-purpose language known for readable syntax.",
    "purpose": "Scripting, data handling and programming fundamentals.",
    "why": "Fast to write for data conversion and learning algorithms.",
    "learned": "BCA: Python Programming Concepts (Sem III) and Python Programming with lab (Sem IV).",
    "evidence": {
      "furniqo": "A script in the repository converts product data into seed data."
    },
    "related": [
      "mysql"
    ],
    "applications": "Automation scripts, data processing."
  },
  {
    "name": "React.js",
    "id": "react",
    "category": "Frontend",
    "overview": "A library for building interfaces from components.",
    "purpose": "Composing stateful, reusable UI.",
    "why": "Keeps large interfaces maintainable through components and hooks.",
    "learned": "",
    "evidence": {
      "primenews": "Pages, hooks such as useInfiniteScroll, and shared news components.",
      "furniqo": "Storefront and admin panel, with Context providers for cart, wishlist and auth.",
      "offyai": "Chat, settings and monitoring components inside a Next.js renderer."
    },
    "related": [
      "javascript",
      "tailwind",
      "nodejs"
    ],
    "applications": "Single-page apps, dashboards, storefronts."
  },
  {
    "name": "HTML5",
    "id": "html5",
    "category": "Frontend",
    "overview": "The structure and semantics of web documents.",
    "purpose": "Markup for content, forms and media.",
    "why": "Semantic markup is the base of accessible pages.",
    "learned": "Front-end Web Development course (July 2025).",
    "evidence": {
      "college-website": "Public pages for courses, faculty, gallery and toppers.",
      "volcanico": "Multi-page restaurant site.",
      "student-management-system": "Application shell and modal forms."
    },
    "related": [
      "css3",
      "javascript"
    ],
    "applications": "Every web interface."
  },
  {
    "name": "CSS3",
    "id": "css3",
    "category": "Frontend",
    "overview": "The styling and layout language of the web.",
    "purpose": "Responsive layout, theming and motion.",
    "why": "Controls how the interface adapts across screens.",
    "learned": "Front-end Web Development course (July 2025).",
    "evidence": {
      "college-website": "Responsive styling for public and admin pages.",
      "volcanico": "Light and dark themes with animated sections.",
      "student-management-system": "Themed responsive dashboard."
    },
    "related": [
      "html5",
      "tailwind"
    ],
    "applications": "Responsive design, design systems."
  },
  {
    "name": "Tailwind CSS",
    "id": "tailwind",
    "category": "Frontend",
    "overview": "A utility-first CSS framework.",
    "purpose": "Styling directly in markup with consistent tokens.",
    "why": "Fast iteration without growing separate stylesheets.",
    "learned": "",
    "evidence": {
      "primenews": "Responsive news grid and navigation.",
      "furniqo": "Storefront and admin styling.",
      "offyai": "Desktop workspace styling."
    },
    "related": [
      "css3",
      "react"
    ],
    "applications": "Product interfaces."
  },
  {
    "name": "Node.js",
    "id": "nodejs",
    "category": "Backend",
    "overview": "A JavaScript runtime for servers and tools.",
    "purpose": "APIs, desktop main processes and extensions.",
    "why": "Shares one language with the frontend.",
    "learned": "",
    "evidence": {
      "furniqo": "REST API with authentication, rate limiting and security headers.",
      "offyai": "Spawns and manages the llama-server process.",
      "primenews": "Serverless /api/news endpoint with caching and de-duplication.",
      "codepolish": "Runtime for the VS Code extension."
    },
    "related": [
      "express",
      "javascript"
    ],
    "applications": "APIs, build tools, desktop apps."
  },
  {
    "name": "Express.js",
    "id": "express",
    "category": "Backend",
    "overview": "A minimal web framework for Node.js.",
    "purpose": "Routing and middleware for REST APIs.",
    "why": "Small, well understood and easy to compose.",
    "learned": "",
    "evidence": {
      "furniqo": "Versioned /api/v1 routes with helmet, CORS, rate limiting and an error handler."
    },
    "related": [
      "nodejs",
      "mongodb"
    ],
    "applications": "REST services."
  },
  {
    "name": "MongoDB",
    "id": "mongodb",
    "category": "Databases",
    "overview": "A document database.",
    "purpose": "Storing flexible JSON-like records.",
    "why": "Suits data whose shape evolves.",
    "learned": "",
    "evidence": {},
    "related": [
      "nodejs",
      "express"
    ],
    "applications": "Catalogues, content stores."
  },
  {
    "name": "MySQL",
    "id": "mysql",
    "category": "Databases",
    "overview": "A relational database.",
    "purpose": "Structured data with SQL queries and relations.",
    "why": "Reliable fit for institutional records.",
    "learned": "BCA: DBMS with lab (Sem III) and PHP and MySQL with practical (Sem VI).",
    "evidence": {
      "college-website": "PHP with mysqli, including marks tables and role-based logins."
    },
    "related": [
      "python"
    ],
    "applications": "Records, reporting, transactional data."
  },
  {
    "name": "Prompt Engineering",
    "id": "prompt-engineering",
    "category": "AI",
    "overview": "Writing and refining instructions for AI models.",
    "purpose": "Generating and improving layouts, components and functionality.",
    "why": "Speeds up drafting and debugging when outputs are reviewed and tested.",
    "learned": "Internship at ProEdge Learning (March–May 2026) and its certification.",
    "evidence": {
      "offyai": "Developed independently during the internship with AI-assisted techniques."
    },
    "related": [
      "llamacpp"
    ],
    "applications": "AI-assisted development and troubleshooting."
  },
  {
    "name": "llama.cpp",
    "id": "llamacpp",
    "category": "AI",
    "overview": "A C/C++ engine for running language models locally.",
    "purpose": "Local inference on consumer hardware.",
    "why": "Lets an app run models without a cloud API.",
    "learned": "",
    "evidence": {
      "offyai": "Starts llama-server and passes threads, context size, batch size and GPU layers according to what the binary supports."
    },
    "related": [
      "gguf",
      "nodejs"
    ],
    "applications": "Offline assistants."
  },
  {
    "name": "GGUF",
    "id": "gguf",
    "category": "AI",
    "overview": "A single-file model format used by llama.cpp.",
    "purpose": "Distributing quantized models.",
    "why": "Portable and ready to load.",
    "learned": "",
    "evidence": {
      "offyai": "Searches Hugging Face with a GGUF filter, downloads and manages model files."
    },
    "related": [
      "llamacpp"
    ],
    "applications": "Local model libraries."
  },
  {
    "name": "Git",
    "id": "git",
    "category": "Tools",
    "overview": "Distributed version control.",
    "purpose": "Tracking changes and history.",
    "why": "Makes experiments reversible.",
    "learned": "BCA: Open Source Tools (Sem III).",
    "evidence": {
      "offyai": "Version-controlled public repository.",
      "primenews": "Version-controlled public repository."
    },
    "related": [
      "github"
    ],
    "applications": "Every codebase."
  },
  {
    "name": "GitHub",
    "id": "github",
    "category": "Tools",
    "overview": "Hosting and collaboration for Git repositories.",
    "purpose": "Publishing source and releases.",
    "why": "Makes work inspectable.",
    "learned": "",
    "evidence": {
      "offyai": "Public source and releases.",
      "codepolish": "Public source with changelog."
    },
    "related": [
      "git"
    ],
    "applications": "Source hosting."
  },
  {
    "name": "VS Code",
    "id": "vscode",
    "category": "Tools",
    "overview": "An extensible code editor.",
    "purpose": "Writing and debugging code.",
    "why": "Its extension API lets developers add their own tools.",
    "learned": "",
    "evidence": {
      "codepolish": "Built an extension with commands, keybindings and editor context menu entries."
    },
    "related": [
      "javascript",
      "nodejs"
    ],
    "applications": "Daily development, extensions."
  },
  {
    "name": "Postman",
    "id": "postman",
    "category": "Tools",
    "overview": "A client for exploring and testing HTTP APIs.",
    "purpose": "Sending requests and checking responses.",
    "why": "Tests an API without needing its interface.",
    "learned": "",
    "evidence": {},
    "related": [
      "express"
    ],
    "applications": "API testing."
  },
  {
    "name": "Figma",
    "id": "figma",
    "category": "Tools",
    "overview": "A collaborative interface design tool.",
    "purpose": "Wireframes and mockups.",
    "why": "Settles layout before code.",
    "learned": "",
    "evidence": {},
    "related": [
      "css3"
    ],
    "applications": "UI design."
  },
  {
    "name": "Docker (Basic)",
    "id": "docker",
    "category": "Tools",
    "overview": "Containers that package an app with its environment.",
    "purpose": "Reproducible runs.",
    "why": "Reduces differences between machines.",
    "learned": "",
    "evidence": {},
    "related": [
      "nodejs"
    ],
    "applications": "Deployment."
  },
  {
    "name": "Firebase (Basic)",
    "id": "firebase",
    "category": "Tools",
    "overview": "A hosted backend platform from Google.",
    "purpose": "Authentication, data and hosting services.",
    "why": "Quick backend for prototypes.",
    "learned": "",
    "evidence": {},
    "related": [
      "javascript"
    ],
    "applications": "Prototypes."
  }
];
export const softSkills = ["Problem Solving", "Critical Thinking", "Teamwork", "Communication", "Time Management", "Adaptability", "Leadership"];


/* ============================================================
   SKILLS & TECHNICAL COMPETENCIES
   Portfolio: Bharat Chandru Poojari
============================================================ */

/* -------------------- TYPES -------------------- */

export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "AI & Automation"
  | "Testing & Quality"
  | "Developer Tools";

export type SkillBasis =
  | "Academic"
  | "Project"
  | "Internship"
  | "Independent Learning";

export type SkillEvidence = {
  projectId: string;
  projectName: string;
  description: string;
  basis: SkillBasis;
};

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;

  overview: string;
  purpose: string;
  practicalUse: string;

  learning: {
    basis: SkillBasis[];
    details: string[];
  };

  evidence: SkillEvidence[];

  applications: string[];
  related: string[];

  evidenceStatus:
    | "demonstrated"
    | "academic"
    | "limited";
};

export type SoftSkill = {
  id: string;
  name: string;
  description: string;
};


/* -------------------- CATEGORIES -------------------- */

export const categories: SkillCategory[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "AI & Automation",
  "Testing & Quality",
  "Developer Tools",
];


/* ============================================================
   1. PROGRAMMING LANGUAGES
============================================================ */

const languages: Skill[] = [
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "Languages",

    overview:
      "Modern JavaScript for developing interactive web applications and application logic.",

    purpose:
      "Implementing frontend interactions, application functionality, server-side logic and development tools.",

    practicalUse:
      "Used across React interfaces, Node.js applications, serverless functions and desktop application components.",

    learning: {
      basis: ["Project"],
      details: [
        "Modern JavaScript syntax and application logic.",
        "Interactive UI functionality and event handling.",
        "Component interactions and state-related operations.",
        "Server-side JavaScript and application integration.",
      ],
    },

    evidence: [
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Electron main process, preload bridge and React-based application interface.",
        basis: "Project",
      },
      {
        projectId: "primenews",
        projectName: "PrimeNews",
        description:
          "React application and serverless functionality for merging RSS feeds.",
        basis: "Project",
      },
      {
        projectId: "student-management-system",
        projectName: "Student Management System",
        description:
          "Class-based single-page application with records persisted in localStorage.",
        basis: "Project",
      },
      {
        projectId: "volcanico",
        projectName: "Volcanico",
        description:
          "Interactive cart, quantity controls, theme switching and scroll-based effects.",
        basis: "Project",
      },
    ],

    applications: [
      "Interactive web applications",
      "Frontend application logic",
      "Backend functionality",
      "Desktop application development",
    ],

    related: ["react", "nodejs", "html5"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "python",
    name: "Python",
    category: "Languages",

    overview:
      "A general-purpose programming language with readable syntax and a broad range of applications.",

    purpose:
      "Programming fundamentals, scripting, data processing and basic automation.",

    practicalUse:
      "Applied to programming coursework and repository-level data preparation.",

    learning: {
      basis: ["Academic", "Project"],
      details: [
        "Python Programming Concepts in BCA Semester III.",
        "Python Programming with Laboratory in BCA Semester IV.",
        "Basic scripting and data transformation.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "A Python script used to convert product data into seed data.",
        basis: "Project",
      },
    ],

    applications: [
      "Basic automation",
      "Data transformation",
      "Programming practice",
    ],

    related: ["mysql"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   2. FRONTEND DEVELOPMENT
============================================================ */

const frontend: Skill[] = [
  {
    id: "react",
    name: "React.js",
    category: "Frontend",

    overview:
      "A JavaScript library for building component-based user interfaces.",

    purpose:
      "Developing reusable components, interactive interfaces and state-driven applications.",

    practicalUse:
      "Used to organise application interfaces, manage UI state and build reusable frontend components.",

    learning: {
      basis: ["Project"],
      details: [
        "Component-based UI development.",
        "React hooks and reusable application logic.",
        "Context-based state management.",
        "Integration of frontend components with application functionality.",
      ],
    },

    evidence: [
      {
        projectId: "primenews",
        projectName: "PrimeNews",
        description:
          "Developed application pages, reusable news components and a custom useInfiniteScroll hook.",
        basis: "Project",
      },
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Implemented storefront and administration interfaces with Context providers for cart, wishlist and authentication.",
        basis: "Project",
      },
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Developed chat, settings and monitoring components in the application renderer.",
        basis: "Project",
      },
    ],

    applications: [
      "Web applications",
      "Admin dashboards",
      "E-commerce storefronts",
      "Reusable UI systems",
    ],

    related: ["javascript", "tailwind", "nodejs"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "html5",
    name: "HTML5",
    category: "Frontend",

    overview:
      "The standard markup language used to structure web pages and application content.",

    purpose:
      "Creating semantic page structures, forms, navigation and multimedia content.",

    practicalUse:
      "Used to structure responsive websites, application interfaces and content sections.",

    learning: {
      basis: ["Academic", "Project"],
      details: [
        "Front-end Web Development course, July 2025.",
        "Semantic HTML structure.",
        "Forms, page sections and navigation.",
        "Structuring multi-page websites.",
      ],
    },

    evidence: [
      {
        projectId: "college-website",
        projectName: "College Website",
        description:
          "Structured public pages for courses, faculty, gallery and academic toppers.",
        basis: "Project",
      },
      {
        projectId: "volcanico",
        projectName: "Volcanico",
        description:
          "Built the structure of a multi-page restaurant website.",
        basis: "Project",
      },
      {
        projectId: "student-management-system",
        projectName: "Student Management System",
        description:
          "Created the application layout and modal form structures.",
        basis: "Project",
      },
    ],

    applications: [
      "Website structure",
      "Forms and navigation",
      "Semantic content",
      "Accessible page layouts",
    ],

    related: ["css3", "javascript"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "css3",
    name: "CSS3",
    category: "Frontend",

    overview:
      "The styling language used to control the visual presentation and layout of web applications.",

    purpose:
      "Creating responsive layouts, visual themes, typography and interface styling.",

    practicalUse:
      "Applied to responsive websites, dashboard layouts, theme switching and interactive visual elements.",

    learning: {
      basis: ["Academic", "Project"],
      details: [
        "Front-end Web Development course, July 2025.",
        "Responsive layouts and styling.",
        "Visual consistency and theming.",
        "CSS-based transitions and animations.",
      ],
    },

    evidence: [
      {
        projectId: "college-website",
        projectName: "College Website",
        description:
          "Responsive styling across public-facing and administration pages.",
        basis: "Project",
      },
      {
        projectId: "volcanico",
        projectName: "Volcanico",
        description:
          "Implemented light and dark themes and animated page sections.",
        basis: "Project",
      },
      {
        projectId: "student-management-system",
        projectName: "Student Management System",
        description:
          "Styled a responsive dashboard with a consistent visual theme.",
        basis: "Project",
      },
    ],

    applications: [
      "Responsive web design",
      "Dashboard styling",
      "Theme implementation",
      "UI presentation",
    ],

    related: ["html5", "tailwind"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",

    overview:
      "A utility-first CSS framework for building interfaces using composable styling classes.",

    purpose:
      "Implementing responsive layouts and consistent UI styling efficiently.",

    practicalUse:
      "Used for styling application layouts, navigation, dashboards and reusable interface elements.",

    learning: {
      basis: ["Project"],
      details: [
        "Utility-based styling.",
        "Responsive design classes.",
        "Consistent component styling.",
      ],
    },

    evidence: [
      {
        projectId: "primenews",
        projectName: "PrimeNews",
        description:
          "Responsive news grid and navigation styling.",
        basis: "Project",
      },
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Storefront and administration interface styling.",
        basis: "Project",
      },
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Styling for the desktop application workspace.",
        basis: "Project",
      },
    ],

    applications: [
      "Responsive interfaces",
      "Component styling",
      "Dashboard layouts",
    ],

    related: ["css3", "react"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   3. BACKEND DEVELOPMENT
============================================================ */

const backend: Skill[] = [
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",

    overview:
      "A JavaScript runtime for executing JavaScript outside the browser.",

    purpose:
      "Building backend functionality, API services, application tooling and desktop application processes.",

    practicalUse:
      "Used for backend API functionality, serverless operations and application process management.",

    learning: {
      basis: ["Project"],
      details: [
        "Server-side JavaScript.",
        "Application routing and request handling.",
        "Backend integration.",
        "Runtime process management.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "REST API implementation involving authentication, rate limiting and security headers.",
        basis: "Project",
      },
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Managed the llama-server process from the Electron application.",
        basis: "Project",
      },
      {
        projectId: "primenews",
        projectName: "PrimeNews",
        description:
          "Implemented a serverless news endpoint with caching and feed de-duplication.",
        basis: "Project",
      },
      {
        projectId: "codepolish",
        projectName: "CodePolish",
        description:
          "Used Node.js as the runtime for a VS Code extension.",
        basis: "Project",
      },
    ],

    applications: [
      "Backend development",
      "REST API integration",
      "Serverless functionality",
      "Desktop application processes",
    ],

    related: ["express", "javascript"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "express",
    name: "Express.js",
    category: "Backend",

    overview:
      "A lightweight Node.js framework for creating web servers and HTTP APIs.",

    purpose:
      "Organising backend routes, middleware and API request handling.",

    practicalUse:
      "Applied to versioned REST API routes and backend request processing.",

    learning: {
      basis: ["Project"],
      details: [
        "REST API routing.",
        "Middleware configuration.",
        "Error handling.",
        "API security-related middleware integration.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Implemented versioned /api/v1 routes with Helmet, CORS, rate limiting and error-handling middleware.",
        basis: "Project",
      },
    ],

    applications: [
      "REST APIs",
      "Backend routing",
      "Middleware integration",
      "Request handling",
    ],

    related: ["nodejs", "mongodb"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   4. DATABASE MANAGEMENT
============================================================ */

const databases: Skill[] = [
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Databases",

    overview:
      "A document-oriented database designed to store flexible, JSON-like records.",

    purpose:
      "Managing application data using document-based storage.",

    practicalUse:
      "Relevant to backend application development and document-oriented data management.",

    learning: {
      basis: [],
      details: [
        "Document database concepts.",
        "Structured application data.",
        "Database integration concepts.",
      ],
    },

    evidence: [],

    applications: [
      "Document-based application data",
      "Product catalogues",
      "Content management",
    ],

    related: ["nodejs", "express"],

    evidenceStatus: "limited",
  },

  {
    id: "mysql",
    name: "MySQL",
    category: "Databases",

    overview:
      "A relational database management system for structured data and SQL-based operations.",

    purpose:
      "Storing, querying and managing structured application records.",

    practicalUse:
      "Studied through database coursework and applied to PHP-based applications.",

    learning: {
      basis: ["Academic", "Project"],
      details: [
        "DBMS with Laboratory, BCA Semester III.",
        "PHP and MySQL with Practical, BCA Semester VI.",
        "SQL-based data operations.",
        "Database integration using PHP mysqli.",
      ],
    },

    evidence: [
      {
        projectId: "college-website",
        projectName: "College Website",
        description:
          "Used PHP mysqli with database-backed marks tables and role-based login functionality.",
        basis: "Project",
      },
    ],

    applications: [
      "Relational data management",
      "Student records",
      "Database-backed applications",
      "Structured reporting",
    ],

    related: ["python"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   5. AI & PROMPT ENGINEERING
============================================================ */

const ai: Skill[] = [
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    category: "AI & Automation",

    overview:
      "Designing, structuring and refining instructions to obtain useful outputs from AI models.",

    purpose:
      "Using AI tools to support research, requirements analysis, planning, design exploration, development and troubleshooting.",

    practicalUse:
      "Applied AI-assisted workflows throughout the website development process, with review and refinement of generated outputs.",

    learning: {
      basis: ["Internship"],
      details: [
        "Prompt Engineering Internship at ProEdge Learning, March–May 2026.",
        "AI-assisted website research and requirement analysis.",
        "Development planning and task breakdown.",
        "Design and layout exploration.",
        "AI-assisted coding and debugging.",
        "Testing, deployment workflows and iterative refinement.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Applied AI-assisted research, requirement analysis, planning, design, development, testing, debugging and iterative website improvement during the ProEdge Learning internship.",
        basis: "Internship",
      },
    ],

    applications: [
      "AI-assisted web development",
      "Requirement analysis",
      "Development planning",
      "Code generation and refinement",
      "Debugging assistance",
      "Development workflow improvement",
    ],

    related: ["javascript", "react", "nodejs"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "llamacpp",
    name: "llama.cpp",
    category: "AI & Automation",

    overview:
      "An inference engine for running compatible large language models locally.",

    purpose:
      "Running language models on local hardware without depending entirely on hosted inference services.",

    practicalUse:
      "Integrated into a desktop application workflow for managing and running local model inference.",

    learning: {
      basis: ["Project"],
      details: [
        "Local model inference concepts.",
        "Starting and managing llama-server.",
        "Understanding inference configuration options.",
        "Working with local model execution.",
      ],
    },

    evidence: [
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Started and managed llama-server processes with configuration options such as threads, context size, batch size and GPU layers according to binary support.",
        basis: "Project",
      },
    ],

    applications: [
      "Local AI inference",
      "Offline assistant applications",
      "Local language model integration",
    ],

    related: ["gguf", "nodejs"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "gguf",
    name: "GGUF",
    category: "AI & Automation",

    overview:
      "A model file format commonly used with llama.cpp for local language model inference.",

    purpose:
      "Managing compatible model files for local inference applications.",

    practicalUse:
      "Worked with GGUF model discovery, downloads and model file management.",

    learning: {
      basis: ["Project"],
      details: [
        "GGUF model format concepts.",
        "Quantized model distribution.",
        "Local model file management.",
      ],
    },

    evidence: [
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Implemented Hugging Face model discovery with GGUF filtering, downloads and model management.",
        basis: "Project",
      },
    ],

    applications: [
      "Local model libraries",
      "Model downloads",
      "Local inference workflows",
    ],

    related: ["llamacpp"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   6. TESTING & QUALITY
============================================================ */

const testing: Skill[] = [
  {
    id: "ai-assisted-debugging",
    name: "AI-Assisted Debugging",
    category: "Testing & Quality",

    overview:
      "Using AI tools to help investigate programming errors and refine application implementations.",

    purpose:
      "Supporting error analysis, identifying possible causes and exploring practical fixes.",

    practicalUse:
      "Used AI-assisted debugging during website development and application refinement.",

    learning: {
      basis: ["Internship", "Project"],
      details: [
        "Using contextual prompts to investigate coding issues.",
        "Reviewing AI-generated debugging suggestions.",
        "Refining implementations based on feedback.",
        "Checking changes through application testing.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Used AI-assisted workflows to identify, troubleshoot and resolve website development issues during the internship.",
        basis: "Internship",
      },
    ],

    applications: [
      "Development troubleshooting",
      "Error investigation",
      "Code refinement",
      "Iterative application improvement",
    ],

    related: ["javascript", "react", "nodejs"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "api-testing",
    name: "API Testing",
    category: "Testing & Quality",

    overview:
      "Checking API endpoints through HTTP requests and inspecting their responses.",

    purpose:
      "Understanding endpoint behaviour, request handling and API responses.",

    practicalUse:
      "Relevant to REST API development and endpoint verification.",

    learning: {
      basis: ["Project"],
      details: [
        "HTTP request and response concepts.",
        "REST API endpoint behaviour.",
        "Request and response inspection.",
      ],
    },

    evidence: [
      {
        projectId: "furniqo",
        projectName: "Furniqo",
        description:
          "Worked with REST API functionality involving authentication, routing and backend request handling.",
        basis: "Project",
      },
    ],

    applications: [
      "REST API verification",
      "Endpoint behaviour checks",
      "Backend troubleshooting",
    ],

    related: ["nodejs", "express"],

    evidenceStatus: "demonstrated",
  },
];


/* ============================================================
   7. DEVELOPER TOOLS
============================================================ */

const tools: Skill[] = [
  {
    id: "git",
    name: "Git",
    category: "Developer Tools",

    overview:
      "A distributed version control system for tracking source code changes.",

    purpose:
      "Maintaining code history and managing development changes.",

    practicalUse:
      "Used for version-controlling application source code and maintaining project repositories.",

    learning: {
      basis: ["Academic", "Project"],
      details: [
        "Open Source Tools coursework, BCA Semester III.",
        "Version control fundamentals.",
        "Repository history and source management.",
      ],
    },

    evidence: [
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Maintained a version-controlled public repository.",
        basis: "Project",
      },
      {
        projectId: "primenews",
        projectName: "PrimeNews",
        description:
          "Maintained a version-controlled public repository.",
        basis: "Project",
      },
    ],

    applications: [
      "Source code management",
      "Version history",
      "Development workflows",
    ],

    related: ["github"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "github",
    name: "GitHub",
    category: "Developer Tools",

    overview:
      "A platform for hosting Git repositories and managing software development projects.",

    purpose:
      "Publishing source code and maintaining accessible project repositories.",

    practicalUse:
      "Used to host and maintain public development projects.",

    learning: {
      basis: ["Project"],
      details: [
        "Repository hosting.",
        "Source code organisation.",
        "Project documentation and releases.",
      ],
    },

    evidence: [
      {
        projectId: "offyai",
        projectName: "OffyAI",
        description:
          "Published source code and project releases.",
        basis: "Project",
      },
      {
        projectId: "codepolish",
        projectName: "CodePolish",
        description:
          "Maintained public source code and a changelog.",
        basis: "Project",
      },
    ],

    applications: [
      "Repository hosting",
      "Source code publishing",
      "Project collaboration",
      "Release management",
    ],

    related: ["git"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "vscode",
    name: "Visual Studio Code",
    category: "Developer Tools",

    overview:
      "A source code editor with debugging capabilities and an extensible extension ecosystem.",

    purpose:
      "Writing, organising, debugging and extending development workflows.",

    practicalUse:
      "Used as a development environment and as a platform for building a custom editor extension.",

    learning: {
      basis: ["Project"],
      details: [
        "Source code editing and debugging.",
        "Editor commands and keybindings.",
        "VS Code extension development.",
      ],
    },

    evidence: [
      {
        projectId: "codepolish",
        projectName: "CodePolish",
        description:
          "Developed a VS Code extension with commands, keybindings and editor context menu entries.",
        basis: "Project",
      },
    ],

    applications: [
      "Application development",
      "Code debugging",
      "Editor customisation",
      "Developer tooling",
    ],

    related: ["javascript", "nodejs"],

    evidenceStatus: "demonstrated",
  },

  {
    id: "postman",
    name: "Postman",
    category: "Testing & Quality",

    overview:
      "A tool for sending HTTP requests and inspecting API responses.",

    purpose:
      "Exploring and checking API endpoints independently of the frontend interface.",

    practicalUse:
      "Relevant to API development and backend verification workflows.",

    learning: {
      basis: [],
      details: [
        "HTTP request concepts.",
        "API request and response inspection.",
      ],
    },

    evidence: [],

    applications: [
      "API exploration",
      "HTTP request inspection",
      "Backend verification",
    ],

    related: ["nodejs", "express"],

    evidenceStatus: "limited",
  },

  {
    id: "figma",
    name: "Figma",
    category: "Developer Tools",

    overview:
      "A collaborative interface design and prototyping tool.",

    purpose:
      "Exploring interface layouts, wireframes and design concepts before implementation.",

    practicalUse:
      "Relevant to UI planning and visual design workflows.",

    learning: {
      basis: [],
      details: [
        "Interface design concepts.",
        "Wireframing and mockup concepts.",
      ],
    },

    evidence: [],

    applications: [
      "UI design",
      "Wireframes",
      "Interface planning",
      "Design exploration",
    ],

    related: ["css3", "react"],

    evidenceStatus: "limited",
  },

  {
    id: "docker",
    name: "Docker",
    category: "Developer Tools",

    overview:
      "A containerisation platform for packaging applications and their dependencies.",

    purpose:
      "Understanding reproducible application environments and deployment concepts.",

    practicalUse:
      "Listed as foundational technology knowledge; no specific project implementation is currently documented.",

    learning: {
      basis: [],
      details: [
        "Containerisation concepts.",
        "Application environment consistency.",
      ],
    },

    evidence: [],

    applications: [
      "Application containerisation",
      "Development environments",
      "Deployment workflows",
    ],

    related: ["nodejs"],

    evidenceStatus: "limited",
  },

  {
    id: "firebase",
    name: "Firebase",
    category: "Developer Tools",

    overview:
      "Google's application development platform providing backend-related services.",

    purpose:
      "Understanding hosted application services and backend integration concepts.",

    practicalUse:
      "Listed as foundational technology knowledge; no specific project implementation is currently documented.",

    learning: {
      basis: [],
      details: [
        "Backend-as-a-service concepts.",
        "Hosted application services.",
      ],
    },

    evidence: [],

    applications: [
      "Application prototyping",
      "Hosted backend services",
      "Authentication and data services",
    ],

    related: ["javascript"],

    evidenceStatus: "limited",
  },
];


/* ============================================================
   8. CONSOLIDATED SKILL DIRECTORY
============================================================ */

export const skills: Skill[] = [
  ...languages,
  ...frontend,
  ...backend,
  ...databases,
  ...ai,
  ...testing,
  ...tools,
];


/* ============================================================
   9. SOFT SKILLS
============================================================ */

export const softSkills: SoftSkill[] = [
  {
    id: "problem-solving",
    name: "Problem Solving",
    description:
      "Approaching development issues systematically and exploring practical solutions.",
  },
  {
    id: "critical-thinking",
    name: "Critical Thinking",
    description:
      "Evaluating information, requirements and possible implementation approaches.",
  },
  {
    id: "teamwork",
    name: "Teamwork",
    description:
      "Working constructively with others towards shared objectives.",
  },
  {
    id: "communication",
    name: "Communication",
    description:
      "Explaining technical information and communicating ideas clearly.",
  },
  {
    id: "time-management",
    name: "Time Management",
    description:
      "Organising tasks and prioritising work to meet development objectives.",
  },
  {
    id: "adaptability",
    name: "Adaptability",
    description:
      "Adjusting to changing requirements, tools and development approaches.",
  },
  {
    id: "leadership",
    name: "Leadership",
    description:
      "Taking responsibility for assigned work and contributing towards project objectives.",
  },
];


/* ============================================================
   10. SKILL DIRECTORY UTILITIES
============================================================ */

/** Get skills belonging to a particular category. */
export const getSkillsByCategory = (
  category: SkillCategory,
): Skill[] =>
  skills.filter((skill) => skill.category === category);


/** Find a skill using its unique ID. */
export const getSkillById = (
  id: string,
): Skill | undefined =>
  skills.find((skill) => skill.id === id);


/** Get skills demonstrated through project work. */
export const getDemonstratedSkills = (): Skill[] =>
  skills.filter(
    (skill) => skill.evidenceStatus === "demonstrated",
  );


/** Get skills with academic learning evidence. */
export const getAcademicSkills = (): Skill[] =>
  skills.filter(
    (skill) => skill.learning.basis.includes("Academic"),
  );


/** Get skills associated with internship experience. */
export const getInternshipSkills = (): Skill[] =>
  skills.filter(
    (skill) => skill.learning.basis.includes("Internship"),
  );


/** Get project evidence for a particular skill. */
export const getSkillEvidence = (
  id: string,
): SkillEvidence[] =>
  getSkillById(id)?.evidence ?? [];


/** Get skills associated with a particular project. */
export const getSkillsByProject = (
  projectId: string,
): Skill[] =>
  skills.filter((skill) =>
    skill.evidence.some(
      (item) => item.projectId === projectId,
    ),
  );


/** Get the number of skills in each category. */
export const getCategoryCounts = () =>
  categories.map((category) => ({
    category,
    count: getSkillsByCategory(category).length,
  }));


/** Get related skills. */
export const getRelatedSkills = (
  id: string,
): Skill[] => {
  const current = getSkillById(id);

  if (!current) return [];

  return current.related
    .map((relatedId) => getSkillById(relatedId))
    .filter((skill): skill is Skill => Boolean(skill));
};


/* ============================================================
   11. SKILL PAGE CONFIGURATION
============================================================ */

export const skillsPage = {
  title: "Technical Skills & Competencies",

  description:
    "Explore Bharat Poojari's programming languages, frontend and backend development skills, database knowledge, AI-assisted development experience and software testing exposure.",

  introduction:
    "A practical overview of the technologies, development tools and technical concepts studied and applied through academic coursework, personal projects and internship experience.",

  sections: [
    {
      id: "technical",
      title: "Technical Skills",
      description:
        "Programming languages, frameworks, databases and development technologies.",
    },
    {
      id: "testing",
      title: "Testing & Quality",
      description:
        "Debugging, API verification and application quality-related workflows.",
    },
    {
      id: "ai",
      title: "AI-Assisted Development",
      description:
        "Prompt engineering and practical use of AI tools during software development.",
    },
    {
      id: "tools",
      title: "Developer Tools",
      description:
        "Tools used for source control, development and application workflows.",
    },
    {
      id: "soft-skills",
      title: "Professional Skills",
      description:
        "Problem solving, communication, critical thinking and adaptability.",
    },
  ],

  evidenceLabels: {
    demonstrated: "Applied in Projects",
    academic: "Academic Learning",
    limited: "Foundational Knowledge",
  },

  displayOptions: {
    showRelatedSkills: true,
    showProjectEvidence: true,
    showLearningDetails: true,
    showApplications: true,
    showEvidenceStatus: true,
    showProficiencyPercentages: false,
  },
} as const;

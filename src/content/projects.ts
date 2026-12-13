
export type Node = {
  id: string;
  label: string;
  detail: string;
};

export type ProjectFeature = {
  name: string;
  detail: string;
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type ProjectTestResult = {
  check: string;
  outcome: "Pass" | "Fail";
  note: string;
};

export type ProjectImage = {
  src: string;
  fallbackSrcs?: string[];
  alt: string;
};

export type ProjectVersion = {
  id: string;
  name: string;
  repository: string;
  versionLabel: string;
  description: string;
  stack: string[];
  live?: string;
  shots: ProjectImage[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  featured: boolean;
  tagline: string;

  stack: string[];
  github: string;
  live?: string;

  overview: string;
  why: string;
  problem: string;
  objectives: string[];
  users: string;
  solution: string;

  architecture: Node[];
  workflow: string[];

  features: ProjectFeature[];
  implementation: string[];
  decisions: string[];

  database?: string;

  handled: ProjectChallenge[];

  testing: string;
  results?: ProjectTestResult[];

  performance: string;
  learned: string[];
  future: string[];

  shots: ProjectImage[];
  versions?: ProjectVersion[];
  note?: string;
};

/**
 * Project images come from public GitHub repositories; previews prefer
 * preview.svg and preview.png before their curated screenshot fallback.
 */
const repoImage = (
  repository: string,
  path: string,
  alt: string
): ProjectImage => {
  const encodeGitHubPath = (imagePath: string) =>
    `https://raw.githubusercontent.com/bharat-poojari/${repository}/main/${imagePath
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

  return {
    src: encodeGitHubPath(path),
    alt,
  };
};

const repoPreviewImage = (
  repository: string,
  previewPath: string,
  fallbackPath: string,
  alt: string
): ProjectImage => {
  const encodeGitHubPath = (imagePath: string) =>
    `https://raw.githubusercontent.com/bharat-poojari/${repository}/main/${imagePath
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`;

  return {
    src: encodeGitHubPath(previewPath),
    fallbackSrcs: [encodeGitHubPath(fallbackPath)],
    alt,
  };
};

const noAutomatedTests =
  "No automated test suite is documented for this project. Automated test coverage is therefore not claimed.";

const noPerformanceBenchmarks =
  "No reproducible performance benchmark has been documented. Performance figures are not claimed.";

export const projects: Project[] = [
  // ==================================================
  // 1. OFFYAI
  // ==================================================
  {
    slug: "offyai",
    name: "OffyAI",
    category: "Local AI Desktop Application",
    featured: true,

    tagline:
      "A local-first AI desktop workspace for discovering, managing and interacting with language models on your own computer.",

    stack: [
      "JavaScript",
      "Electron",
      "React.js",
      "Node.js",
      "Next.js",
      "llama.cpp",
      "GGUF",
      "Hugging Face API",
      "electron-builder",
    ],

    github: "https://github.com/bharat-poojari/offyai",
    live: "https://offyai.vercel.app",

    overview:
      "OffyAI is a local-first AI desktop application that brings model discovery, local inference, conversational AI and runtime monitoring into one workspace. It is designed to make running and interacting with open-source Large Language Models more approachable without depending entirely on cloud-based AI services.",

    why:
      "I developed OffyAI to explore the engineering behind desktop AI applications, local language model runtimes, model management and communication between desktop application processes.",

    problem:
      "Running local language models can involve command-line configuration, manual model downloads, runtime setup and limited visibility into hardware utilization. These steps make local AI experimentation less accessible.",

    objectives: [
      "Create a familiar conversational interface for local language models.",
      "Make finding, adding and managing supported models easier.",
      "Allow users to switch between available models.",
      "Support configurable inference parameters.",
      "Provide local conversation history and application settings.",
      "Display useful system and model runtime information.",
      "Separate the user interface from the local inference process.",
    ],

    users:
      "Developers, AI enthusiasts and users interested in experimenting with locally running language models.",

    solution:
      "OffyAI combines an Electron desktop shell with a React-based renderer and a separately managed llama.cpp inference process. A controlled preload bridge exposes selected desktop functionality through IPC, while the inference runtime handles local model execution.",

    architecture: [
      {
        id: "renderer",
        label: "React Interface",
        detail:
          "A web-based renderer provides the chat experience, conversation history, model management, settings and runtime monitoring interfaces.",
      },
      {
        id: "bridge",
        label: "Preload Bridge",
        detail:
          "Electron contextBridge exposes selected desktop operations to the renderer through named IPC methods.",
      },
      {
        id: "main",
        label: "Electron Main Process",
        detail:
          "Coordinates application settings, conversation storage, model files, downloads, system information and external process management.",
      },
      {
        id: "runtime",
        label: "llama.cpp Runtime",
        detail:
          "A separately launched llama-server process provides the local inference endpoint.",
      },
      {
        id: "models",
        label: "Local AI Models",
        detail:
          "Supported local model files, including GGUF models, can be selected and managed through the application.",
      },
    ],

    workflow: [
      "Open the OffyAI desktop application.",
      "Select an existing local model or discover a supported model.",
      "Configure the available inference settings.",
      "The Electron main process starts the local inference server.",
      "The renderer communicates with desktop functionality through the preload bridge.",
      "Prompts are sent to the local model runtime.",
      "Responses are displayed in the conversational interface.",
      "Runtime information is collected and presented.",
      "Conversation information is maintained locally.",
    ],

    features: [
      {
        name: "Local Model Management",
        detail:
          "Add model files, discover GGUF models through Hugging Face and manage supported model downloads.",
      },
      {
        name: "AI Conversations",
        detail:
          "Use a conversational interface to interact with locally running language models.",
      },
      {
        name: "Conversation Management",
        detail:
          "Maintain local conversations and reopen, rename, pin or remove previous sessions.",
      },
      {
        name: "Inference Configuration",
        detail:
          "Configure supported runtime parameters such as CPU threads, context size, batch size, GPU layers and sampling options.",
      },
      {
        name: "Document Context",
        detail:
          "Extract text from supported documents using libraries such as pdf-parse, mammoth and xlsx.",
      },
      {
        name: "Runtime Monitoring",
        detail:
          "Present available CPU, memory and GPU information alongside generation measurements such as latency and token throughput.",
      },
    ],

    implementation: [
      "Developed the desktop application using Electron and a React-based frontend.",
      "Configured Windows application packaging using electron-builder.",
      "Implemented management of the llama-server executable and its child process.",
      "Added available-port selection and server readiness checks.",
      "Used IPC communication for selected application operations and runtime events.",
      "Used a preload bridge to expose controlled desktop functionality.",
      "Integrated local model management and external model discovery workflows.",
      "Provided local application settings and conversation persistence.",
    ],

    decisions: [
      "Use Electron to combine desktop functionality with a web-based interface.",
      "Keep the renderer separated from unrestricted Node.js functionality.",
      "Expose selected functionality using named preload bridge methods.",
      "Run inference in a separate process.",
      "Inspect runtime capabilities before passing supported command-line options.",
      "Keep application data local rather than requiring a remote database.",
    ],

    database:
      "A database server is not required for the documented local workflow. Application settings and conversation information are maintained in local application storage.",

    handled: [
      {
        challenge:
          "Different llama.cpp builds may support different command-line options.",
        solution:
          "Inspect the available runtime help output and construct the inference arguments around the supported options.",
      },
      {
        challenge:
          "The preferred local inference port may already be occupied.",
        solution:
          "The server-management functionality searches for an available local port before starting the process.",
      },
      {
        challenge:
          "A desktop renderer needs application functionality without unrestricted Node.js access.",
        solution:
          "Use Electron context isolation, a preload bridge and named IPC operations.",
      },
      {
        challenge:
          "Model execution should not block the desktop interface.",
        solution:
          "Run the inference runtime as a separate process and communicate with it through the application's runtime-management layer.",
      },
    ],

    testing: noAutomatedTests,

    performance:
      "The application exposes runtime measurements including response latency and token throughput. Actual inference speed depends on the selected model, quantization, runtime configuration and available hardware. No universal performance result is claimed.",

    learned: [
      "Desktop application architecture using Electron.",
      "Communication between Electron processes using IPC.",
      "Exposing selected functionality through contextBridge.",
      "Managing external processes through Node.js.",
      "Working with llama.cpp and local model runtimes.",
      "Understanding GGUF model files and quantization.",
      "Managing model discovery and downloads.",
      "Handling runtime readiness and process failures.",
      "Collecting and presenting system information.",
    ],

    future: [
      "Add automated tests for server management and IPC handlers.",
      "Improve startup and unexpected process termination handling.",
      "Publish reproducible inference benchmarks.",
      "Expand runtime compatibility checks.",
      "Improve installation and configuration documentation.",
      "Extend support for additional inference runtimes.",
    ],

    shots: [
      repoPreviewImage(
        "offyai",
        "public/images/preview.svg",
        "frontend/public/images/offyai.png",
        "OffyAI desktop application screenshot"
      ),
      repoImage(
        "offyai",
        "public/images/poster  1920x1080.png",
        "OffyAI desktop application promotional preview"
      ),
      repoImage(
        "offyai",
        "public/images/posster 3480x2160.png",
        "OffyAI application promotional artwork"
      ),
    ],

    note:
      "OffyAI is an independent local AI desktop application project.",
  },

  // ==================================================
  // 2. FURNIQO
  // ==================================================
  {
    slug: "furniqo",
    name: "Furniqo",
    category: "Full-Stack Furniture E-commerce Platform",
    featured: true,

    tagline:
      "A furniture shopping platform combining product discovery, immersive product presentation, shopping workflows and administration.",

    stack: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "SQLite",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Three.js",
      "React Three Fiber",
      "Framer Motion",
      "REST APIs",
      "JWT",
    ],

    github: "https://github.com/bharat-poojari/Furniqo",
    live: "https://the-furniqo.vercel.app",

    overview:
      "Furniqo is a full-stack furniture e-commerce project designed around a modern shopping experience. The repository contains a React storefront, an Express backend, product discovery, shopping cart and wishlist functionality, order-related workflows and administrative interfaces. The project also documents immersive 3D product presentation.",

    why:
      "Furniqo provided an opportunity to work through the development of a complete e-commerce application, connecting frontend presentation, backend APIs, database operations and administration workflows.",

    problem:
      "A furniture shopping platform needs more than a product listing page. It requires product discovery, product information, account-related functionality, cart and wishlist management, order workflows and tools for managing store content.",

    objectives: [
      "Create a responsive furniture shopping interface.",
      "Organize product discovery and category browsing.",
      "Provide product search and filtering.",
      "Implement shopping cart and wishlist workflows.",
      "Support product presentation and preview.",
      "Connect the frontend to a versioned REST API.",
      "Provide an administration interface.",
      "Manage application records through a relational database.",
    ],

    users:
      "Furniture shoppers exploring products and administrators managing store information.",

    solution:
      "A Vite-powered React storefront communicates with a Node.js and Express REST API. The backend organizes application operations and uses SQLite for relational data persistence.",

    architecture: [
      {
        id: "storefront",
        label: "React Storefront",
        detail:
          "The frontend provides shopping pages, product discovery, cart, wishlist, authentication and responsive navigation.",
      },
      {
        id: "presentation",
        label: "Product Presentation",
        detail:
          "Product image galleries and documented 3D product viewing functionality support product exploration.",
      },
      {
        id: "api",
        label: "Express REST API",
        detail:
          "The backend organizes application operations through versioned API routes and middleware.",
      },
      {
        id: "authentication",
        label: "Authentication",
        detail:
          "The documented authentication architecture uses JWT access and refresh token workflows with bcrypt password hashing.",
      },
      {
        id: "database",
        label: "SQLite",
        detail:
          "Relational storage supports users, products, variants, reviews, orders, shopping carts, wishlists, coupons and content.",
      },
    ],

    workflow: [
      "Open the furniture storefront.",
      "Browse the product catalogue and available categories.",
      "Search and filter products.",
      "Open product details and image galleries.",
      "Add products to a shopping cart or wishlist.",
      "Use browser storage for guest shopping state.",
      "Sign in to access supported server-backed shopping data.",
      "Continue through checkout and order-related workflows.",
      "Use administrative interfaces to manage store information.",
    ],

    features: [
      {
        name: "Product Discovery",
        detail:
          "Browse products through listings, category filtering, search, quick-view interfaces and related-product sections.",
      },
      {
        name: "Immersive Product Presentation",
        detail:
          "Product galleries and documented 3D viewing functionality help users explore furniture visually.",
      },
      {
        name: "Cart and Wishlist",
        detail:
          "Guest shopping state is maintained in browser storage, while authenticated users can access API-backed persistence.",
      },
      {
        name: "Order Workflows",
        detail:
          "Checkout-related pages, order history, order details and tracking interfaces.",
      },
      {
        name: "Administration",
        detail:
          "Administrative interfaces cover products, categories, orders, users, coupons, blog content and store policies.",
      },
      {
        name: "Responsive Interface",
        detail:
          "Layouts and shopping interfaces are designed for desktop and mobile screens.",
      },
    ],

    implementation: [
      "Developed the storefront using React and Vite.",
      "Used React Router for frontend navigation.",
      "Implemented backend routes using Express.",
      "Used SQLite as the relational persistence layer.",
      "Organized shared frontend state through React Context and application stores.",
      "Integrated middleware for request handling and security-related configuration.",
      "Used Framer Motion for interface animations.",
      "Maintained separate frontend and backend application directories.",
    ],

    decisions: [
      "Use a separate frontend and backend architecture.",
      "Organize backend endpoints under a versioned API structure.",
      "Use SQLite for straightforward relational persistence.",
      "Separate frontend state management from backend data operations.",
      "Support guest cart functionality before authentication.",
      "Keep product and order management organized through dedicated application workflows.",
    ],

    database:
      "SQLite relational database. Repository documentation describes tables for users, products, product variants, reviews, orders, cart items, wishlists, coupons, gift cards and content.",

    handled: [
      {
        challenge:
          "Shopping cart state should remain useful before and after authentication.",
        solution:
          "Support browser storage for guest sessions and API-backed shopping data for authenticated sessions.",
      },
      {
        challenge:
          "The frontend needs to communicate consistently with backend shopping operations.",
        solution:
          "Use a versioned Express API and organized frontend service and state-management layers.",
      },
      {
        challenge:
          "Furniture products require visual presentation beyond basic text information.",
        solution:
          "Provide product image galleries and documented 3D product presentation functionality.",
      },
      {
        challenge:
          "Store administrators need tools to maintain catalogue and order information.",
        solution:
          "Provide dedicated administrative interfaces for supported management operations.",
      },
    ],

    testing: noAutomatedTests,

    performance: noPerformanceBenchmarks,

    learned: [
      "Building a full-stack React application.",
      "Developing REST APIs using Express.js.",
      "Working with relational data using SQLite.",
      "Managing authentication-related application workflows.",
      "Handling shared state across shopping interfaces.",
      "Connecting frontend pages to backend services.",
      "Organizing product and order management.",
      "Developing responsive shopping interfaces.",
      "Working with interactive product presentation and 3D graphics.",
      "Debugging frontend and backend integration issues.",
    ],

    future: [
      "Add automated API and end-to-end tests.",
      "Document production deployment and environment configuration.",
      "Improve error handling across shopping workflows.",
      "Review authentication and authorization operations.",
      "Improve database backup and migration documentation.",
      "Add reproducible performance measurements.",
    ],

    shots: [
      repoPreviewImage(
        "Furniqo",
        "frontend/public/preview.png",
        "frontend/public/productpage.png",
        "Furniqo furniture e-commerce homepage"
      ),
      repoImage(
        "Furniqo",
        "frontend/public/productpage.png",
        "Furniqo product detail and shopping interface"
      ),
      repoImage(
        "Furniqo",
        "frontend/public/inspirationpage.png",
        "Furniqo furniture inspiration page"
      ),
    ],

    note:
      "Furniqo is the furniture e-commerce project associated with the ProEdge Learning internship. The project description is based on the public repository and does not claim independently verified business results.",
  },

  // ==================================================
  // 3. DRILLDECK
  // ==================================================
  {
    slug: "drilldeck",
    name: "DrillDeck",
    category: "Exam Preparation and Practice Platform",
    featured: true,

    tagline:
      "A configurable Karnataka exam practice platform with mock tests, daily drills, revision tools and local progress tracking.",

    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "JavaScript Modules",
      "Node.js",
      "Vercel Functions",
      "JSON",
      "GitHub Contents API",
      "Progressive Web App",
      "Service Workers",
    ],

    github: "https://github.com/bharat-poojari/drilldeck",
    live: "https://drilldeck.vercel.app",

    overview:
      "DrillDeck is a configurable exam practice platform focused on Karnataka state-level exam preparation. It supports custom practice tests, subject and topic selection, revision workflows, daily challenges, performance insights and browser-based progress tracking. Its question library is organized through JSON datasets, while serverless functions support test configuration and selected shared features.",

    why:
      "I developed DrillDeck to build a practical exam-preparation experience and explore how a structured question library, configurable assessments and revision workflows can work together in a responsive web application.",

    problem:
      "Learners need more than a static question list. Effective practice involves selecting topics, managing exam time, reviewing answers, identifying weak areas, revisiting difficult questions and maintaining a record of preparation.",

    objectives: [
      "Provide configurable mock tests for available exam subjects.",
      "Organize question datasets by subject, category, subcategory and topic.",
      "Support question navigation, review marking and answer changes.",
      "Provide timed tests and automatic submission.",
      "Offer practice mode without test timing or negative marking.",
      "Maintain local test history and revision information.",
      "Provide daily drills and focused learning challenges.",
      "Present performance insights and weak-area practice.",
      "Support responsive use on desktop and mobile devices.",
      "Provide an installable Progressive Web App experience.",
    ],

    users:
      "Learners preparing for Karnataka state-level competitive examinations who want structured practice, revision and progress tracking.",

    solution:
      "A browser-based application uses JavaScript modules and structured JSON question datasets. Vercel Node.js functions support server-side validation and selected shared functionality. Browser storage maintains private practice history, bookmarks and revision information.",

    architecture: [
      {
        id: "interface",
        label: "Practice Interface",
        detail:
          "Responsive browser interface for test setup, question answering, review, result analysis, revision and daily practice.",
      },
      {
        id: "datasets",
        label: "Question Datasets",
        detail:
          "Structured JSON question banks organized under the repository's data directory and discovered through a generated dataset index.",
      },
      {
        id: "logic",
        label: "JavaScript Modules",
        detail:
          "Application modules manage test configuration, question selection, scoring, timing, revision and results.",
      },
      {
        id: "api",
        label: "Vercel Functions",
        detail:
          "Serverless Node.js functions validate test configuration and provide selected shared functionality.",
      },
      {
        id: "storage",
        label: "Browser Storage",
        detail:
          "Private practice history, saved results, bookmarks, revision data and preferences are maintained locally in the browser.",
      },
      {
        id: "github",
        label: "GitHub-backed Shared Data",
        detail:
          "Optional public chat and score-sharing features use server-side GitHub-backed JSON storage through configured environment variables.",
      },
      {
        id: "pwa",
        label: "PWA Layer",
        detail:
          "A web manifest and service worker provide an installable application shell and caching of supported resources.",
      },
    ],

    workflow: [
      "Open DrillDeck and select a practice mode.",
      "Choose the available paper, subjects and topics.",
      "Configure question count, difficulty and duration where supported.",
      "Review and validate the selected test configuration.",
      "Answer questions using the question navigation interface.",
      "Use previous and next navigation or mark questions for review.",
      "Submit the test or allow the countdown to submit automatically.",
      "Review results, scores, answers and preparation insights.",
      "Use revision tools to revisit saved incorrect or difficult questions.",
      "Continue with daily drills and focused practice challenges.",
    ],

    features: [
      {
        name: "Configurable Mock Tests",
        detail:
          "Set up practice tests by paper, subject, category, subcategory, topic, difficulty, question count and duration.",
      },
      {
        name: "Question Navigation",
        detail:
          "One-question-at-a-time exam interface with previous and next navigation, answer selection, response clearing and mark-for-review controls.",
      },
      {
        name: "Timed Examination",
        detail:
          "Countdown timer with warnings before the deadline and automatic submission when time expires.",
      },
      {
        name: "Practice Mode",
        detail:
          "Untimed question practice with immediate feedback, explanations, bookmarks and free question navigation.",
      },
      {
        name: "Revision Mode",
        detail:
          "Revisit questions answered incorrectly or marked for review through saved practice history.",
      },
      {
        name: "My Revision",
        detail:
          "Organize bookmarked, incorrect, unanswered and difficult questions with filters, sorting and custom revision sets.",
      },
      {
        name: "Spaced Revision",
        detail:
          "Revision scheduling brings incorrect answers back and spaces subsequent reviews according to saved answer streaks.",
      },
      {
        name: "Daily Drill",
        detail:
          "A date-stable 25-question daily practice challenge covering General Knowledge, Karnataka GK, General Science and Current Affairs.",
      },
      {
        name: "Performance Insights",
        detail:
          "Review score, accuracy, attempt rate, subject and topic insights, answer history and time analysis.",
      },
      {
        name: "Daily Learning",
        detail:
          "Daily facts, Question of the Day and focused Karnataka GK and current-affairs challenges.",
      },
      {
        name: "Local Test History",
        detail:
          "Completed test results remain available in the current browser, with JSON import and export for backups.",
      },
      {
        name: "PWA Installation",
        detail:
          "Installable browser experience with a service worker and supported application-shell caching.",
      },
      {
        name: "Optional Shared Features",
        detail:
          "Opt-in score publishing and shared chat functionality with GitHub-backed JSON storage.",
      },
      {
        name: "SEO Landing Pages",
        detail:
          "Dedicated pages organize exam preparation, Karnataka GK, Current Affairs, General Science, Geography and mock-test content.",
      },
    ],

    implementation: [
      "Built the frontend using HTML, CSS and modular JavaScript.",
      "Organized the question bank through structured JSON files.",
      "Added a dataset-index generation script for question discovery.",
      "Implemented test configuration and validation workflows.",
      "Developed question selection, navigation, scoring and timer logic.",
      "Implemented browser-side test history and revision persistence.",
      "Added date-stable daily challenges.",
      "Used Vercel Node.js functions for server-side operations.",
      "Added GitHub-backed JSON storage for configured shared functionality.",
      "Implemented a service worker and web app manifest.",
      "Added a production build process and repository test suite.",
      "Included a desktop browser launcher package in the production build.",
    ],

    decisions: [
      "Use structured JSON question datasets to keep the question bank organized.",
      "Keep private test history in the user's browser.",
      "Separate the practice workflow from optional public score sharing.",
      "Validate test configuration against available question datasets.",
      "Use a modular JavaScript architecture.",
      "Use serverless functions for server-side validation and shared operations.",
      "Use a service worker for supported offline application-shell caching.",
      "Avoid describing unverified official previous-year papers as available.",
    ],

    database:
      "Practice results, bookmarks, revision information and test history are stored in browser storage. Selected optional shared chat and leaderboard records use GitHub-backed JSON files through server-side configuration. The project does not document a conventional hosted relational database.",

    handled: [
      {
        challenge:
          "Question banks contain multiple datasets and may include invalid or incomplete question records.",
        solution:
          "Build a dataset index, validate the question-bank files and skip invalid records with dataset-specific warnings.",
      },
      {
        challenge:
          "The same question ID can appear in separate datasets.",
        solution:
          "Scope question IDs by dataset and subject, and disambiguate repeated IDs by occurrence.",
      },
      {
        challenge:
          "A timed exam needs accurate timer recovery after a page refresh.",
        solution:
          "Autosave active test state and preserve the original timer deadline.",
      },
      {
        challenge:
          "Learners need to revisit mistakes rather than repeatedly practising only new questions.",
        solution:
          "Use saved test history to build revision collections and support scheduled review.",
      },
      {
        challenge:
          "One malformed or unavailable news feed should not generate an unreliable daily practice set.",
        solution:
          "Validate current-affairs inputs and stop generation rather than publishing an empty or fabricated quiz when source requirements are not met.",
      },
      {
        challenge:
          "Public score sharing should not expose private practice results by default.",
        solution:
          "Require explicit opt-in before publishing a score and keep complete test results in local browser storage.",
      },
    ],

    testing:
      "The repository includes a Node.js test suite covering dataset validation, question selection, practice, results, revision, timer functionality, daily challenges, topic selection, storage and API handlers. The repository also includes a production dataset build step. No independent test execution result is claimed here.",

    results: [
      {
        check: "Question dataset validation",
        outcome: "Pass",
        note:
          "The repository includes validation that rejects invalid or empty question-bank files during the dataset build process.",
      },
      {
        check: "Active test recovery",
        outcome: "Pass",
        note:
          "The documented implementation saves active test state and preserves the original timer deadline for refresh recovery.",
      },
      {
        check: "Private result storage",
        outcome: "Pass",
        note:
          "The documented workflow stores completed test results in the current browser independently of public leaderboard consent.",
      },
    ],

    performance: noPerformanceBenchmarks,

    learned: [
      "Designing a modular browser application.",
      "Organizing large structured JSON datasets.",
      "Building configurable assessment workflows.",
      "Implementing timers and automatic submission.",
      "Managing question navigation and review states.",
      "Developing browser-based persistence.",
      "Building revision and spaced-review workflows.",
      "Generating performance insights from practice history.",
      "Using Vercel serverless functions.",
      "Integrating GitHub-backed data operations.",
      "Building an installable Progressive Web App.",
      "Writing automated tests for application modules.",
    ],

    future: [
      "Expand question-bank coverage with carefully verified content.",
      "Continue improving accessibility and keyboard navigation.",
      "Improve automated browser-level test coverage.",
      "Add clearer source attribution and editorial review for question datasets.",
      "Improve offline support for selected practice workflows.",
      "Extend performance analytics and revision insights.",
      "Continue improving question explanations and dataset quality.",
    ],

    shots: [
      repoPreviewImage(
        "drilldeck",
        "assets/preview.png",
        "assets/drilldeck-social.png",
        "DrillDeck Karnataka exam practice platform social preview"
      ),
      repoImage(
        "drilldeck",
        "assets/perfect.png",
        "DrillDeck platform visual preview"
      ),
      repoImage(
        "drilldeck",
        "assets/drilldeck-mark.svg",
        "DrillDeck application logo"
      ),
    ],

    note:
      "DrillDeck is an independent exam-preparation resource. It is not affiliated with KEA and does not claim to reproduce official examination papers.",
  },

  // ==================================================
  // 4. PRIMENEWS
  // ==================================================
  {
    slug: "primenews",
    name: "PrimeNews",
    category: "News Aggregation Web Application",
    featured: true,

    tagline:
      "A multi-source news reader that brings publisher headlines together in one responsive interface.",

    stack: [
      "React.js",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "RSS",
      "Atom",
      "Serverless Functions",
      "Framer Motion",
    ],

    github: "https://github.com/bharat-poojari/PrimeNews",
    live: "https://the-prime-news.vercel.app/",

    overview:
      "PrimeNews is a responsive news portal that aggregates headlines from multiple publisher feeds. It organizes news into categories and provides search, bookmarks, trending content, video interfaces and infinite scrolling. Its server-side feed functionality retrieves and normalizes RSS and Atom content before presenting it in the React application.",

    why:
      "I developed PrimeNews to explore content aggregation, asynchronous data retrieval, feed processing and the design of a more organized reading experience.",

    problem:
      "News readers often need to browse several publishers, while identical or closely related stories may appear repeatedly across different sources.",

    objectives: [
      "Aggregate headlines from multiple external publishers.",
      "Organize content through categories.",
      "Provide search and discovery functionality.",
      "Reduce duplicate articles.",
      "Support article bookmarks and reading history.",
      "Load more content as users scroll.",
      "Provide responsive layouts for different screen sizes.",
    ],

    users:
      "Readers who want to browse headlines from several news publishers through one interface.",

    solution:
      "A serverless feed-aggregation function retrieves RSS and Atom feeds, parses and normalizes article information and removes duplicates. A React frontend presents the resulting content through category, search, article and bookmark interfaces.",

    architecture: [
      {
        id: "feeds",
        label: "Publisher Feeds",
        detail:
          "External RSS and Atom sources include BBC News, The Guardian, NPR, Al Jazeera, DW and other selected publishers.",
      },
      {
        id: "api",
        label: "Serverless API",
        detail:
          "The news API retrieves feeds, processes XML content and normalizes article information.",
      },
      {
        id: "cache",
        label: "Feed Caching",
        detail:
          "In-memory caching and response cache headers reduce unnecessary repeated feed requests.",
      },
      {
        id: "frontend",
        label: "React Application",
        detail:
          "The frontend organizes home, category, search, trending, video, article and bookmark interfaces.",
      },
      {
        id: "state",
        label: "Zustand",
        detail:
          "Persisted state maintains bookmarks, theme preferences and supported reading information.",
      },
    ],

    workflow: [
      "Open the news application.",
      "Browse the home page or select a news category.",
      "The frontend requests available articles from the news API.",
      "The serverless function retrieves external publisher feeds.",
      "Feed content is parsed and normalized.",
      "Duplicate articles are filtered.",
      "The frontend displays the available news articles.",
      "Infinite scrolling loads additional content.",
      "Users can bookmark articles for later reading.",
    ],

    features: [
      {
        name: "Multi-Source News Aggregation",
        detail:
          "Combine supported RSS and Atom publisher feeds through a server-side aggregation workflow.",
      },
      {
        name: "Category Browsing",
        detail:
          "Browse available topics including Technology, Business, Sports, Entertainment, Health and Science.",
      },
      {
        name: "News Search",
        detail:
          "Search headlines and access supported search results through the news application.",
      },
      {
        name: "Article Bookmarks",
        detail:
          "Save selected articles through persisted application state.",
      },
      {
        name: "Infinite Scrolling",
        detail:
          "Load additional article content as readers approach the end of the current list.",
      },
      {
        name: "Trending and Video Sections",
        detail:
          "Provide dedicated interfaces for trending news and video content.",
      },
      {
        name: "Reading Experience",
        detail:
          "Responsive navigation, skeleton loading states and content-focused layouts.",
      },
      {
        name: "Share and Reading History",
        detail:
          "Provide article sharing and locally maintained reading-related information.",
      },
    ],

    implementation: [
      "Built the application using React and Vite.",
      "Used Tailwind CSS for responsive interface styling.",
      "Used Zustand to maintain bookmarks and preferences.",
      "Used serverless functionality for news-feed aggregation.",
      "Parsed RSS and Atom XML content using feed-parsing utilities.",
      "Used Promise.allSettled to allow available feeds to load when individual sources fail.",
      "Implemented caching and fallback handling.",
      "Added Intersection Observer-based infinite scrolling.",
      "Included loading placeholders and responsive navigation.",
    ],

    decisions: [
      "Retrieve external feeds on the server rather than relying on direct browser feed requests.",
      "Normalize incoming feed information before rendering articles.",
      "Compare normalized article URLs and titles to reduce duplicates.",
      "Keep bookmarks and selected preferences in browser storage.",
      "Allow individual feed failures without necessarily failing the complete aggregation request.",
      "Use caching to reduce repeated external feed retrieval.",
    ],

    database:
      "No conventional server-side database is documented. Bookmarks and user preferences are maintained in browser storage.",

    handled: [
      {
        challenge:
          "The same news story may appear in several external feeds.",
        solution:
          "Normalize incoming article URLs and titles and use them to reduce duplicate entries.",
      },
      {
        challenge:
          "External news feeds may be slow or temporarily unavailable.",
        solution:
          "Use timeouts, settled asynchronous requests, caching and fallback handling.",
      },
      {
        challenge:
          "Readers need access to more articles without repeatedly changing pages.",
        solution:
          "Implement an Intersection Observer-based infinite scrolling workflow.",
      },
    ],

    testing: noAutomatedTests,

    performance: noPerformanceBenchmarks,

    learned: [
      "Building a multi-page React application.",
      "Consuming external content feeds.",
      "Parsing RSS and Atom XML.",
      "Normalizing data from different publishers.",
      "Handling asynchronous requests and partial failures.",
      "Implementing caching and fallback behaviour.",
      "Managing client-side state with Zustand.",
      "Building infinite scrolling with Intersection Observer.",
      "Designing responsive, content-heavy interfaces.",
    ],

    future: [
      "Add automated tests for feed parsing and duplicate detection.",
      "Improve source health monitoring.",
      "Clearly distinguish fallback content from live articles.",
      "Improve caching and pagination strategies.",
      "Improve accessibility across article and navigation interfaces.",
      "Expand source attribution and article metadata handling.",
    ],

    shots: [
      repoPreviewImage(
        "PrimeNews",
        "public/preview.png",
        "src/screenshots/s1.png",
        "PrimeNews news portal screenshot one"
      ),
      repoImage(
        "PrimeNews",
        "src/screenshots/s2.png",
        "PrimeNews news portal screenshot two"
      ),
      repoImage(
        "PrimeNews",
        "src/screenshots/s3.png",
        "PrimeNews news portal screenshot three"
      ),
      repoImage(
        "PrimeNews",
        "src/screenshots/s4.png",
        "PrimeNews news portal screenshot four"
      ),
      repoImage(
        "PrimeNews",
        "src/screenshots/s5.png",
        "PrimeNews news portal screenshot five"
      ),
    ],
  },

  // ==================================================
  // 5. CODEPOLISH
  // ==================================================
  {
    slug: "codepolish",
    name: "CodePolish",
    category: "Visual Studio Code Extension",
    featured: true,

    tagline:
      "Beautify, minify and process supported code files directly inside Visual Studio Code.",

    stack: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "VS Code Extension API",
      "js-beautify",
    ],

    github: "https://github.com/bharat-poojari/codepolish",

    overview:
      "CodePolish is a Visual Studio Code extension that makes code formatting and minification available directly inside the editor. It provides commands, keyboard shortcuts and context-menu actions, with support for selected text or complete documents across multiple web-development and configuration languages.",

    why:
      "I developed CodePolish to explore the VS Code Extension API and make common code-cleanup operations accessible without leaving the editor.",

    problem:
      "Formatting or minifying code can require switching between separate utilities, websites or command-line tools. This can interrupt the editing workflow for small, frequent tasks.",

    objectives: [
      "Provide convenient code beautification commands.",
      "Provide minification commands for supported formats.",
      "Detect the active editor language.",
      "Support selected text and complete documents.",
      "Provide keyboard shortcuts.",
      "Integrate operations into the editor context menu.",
      "Apply edits through the VS Code editor API.",
    ],

    users:
      "Developers who use Visual Studio Code and want common formatting operations directly inside the editor.",

    solution:
      "A TypeScript-based VS Code extension registers beautification and minification commands, detects the editor's active language and routes text through the corresponding processing logic.",

    architecture: [
      {
        id: "commands",
        label: "Extension Commands",
        detail:
          "Beautify and minify commands are registered with the VS Code Extension API.",
      },
      {
        id: "detection",
        label: "Language Detection",
        detail:
          "The active document's language ID and supported file information guide the processing behaviour.",
      },
      {
        id: "processing",
        label: "Formatting Logic",
        detail:
          "js-beautify and additional language-specific operations process supported code and markup.",
      },
      {
        id: "editor",
        label: "Editor Integration",
        detail:
          "Changes are applied using VS Code document-editing functionality, supporting selected text or the complete document.",
      },
    ],

    workflow: [
      "Open a supported document in Visual Studio Code.",
      "Select a section of text or leave the selection empty.",
      "Run the beautify or minify command.",
      "The extension identifies the active document language.",
      "The corresponding formatting operation processes the selected text.",
      "The editor applies the resulting text as an edit.",
    ],

    features: [
      {
        name: "Code Beautification",
        detail:
          "Format supported languages into a more readable and consistently structured form.",
      },
      {
        name: "Code Minification",
        detail:
          "Generate compact output for supported source and configuration formats.",
      },
      {
        name: "Language Detection",
        detail:
          "Use the editor's active language mode to select relevant formatting behaviour.",
      },
      {
        name: "Keyboard Shortcuts",
        detail:
          "Beautify using Alt + Shift + B and minify using Alt + Shift + M.",
      },
      {
        name: "Command Palette",
        detail:
          "Run CodePolish operations through the Visual Studio Code command palette.",
      },
      {
        name: "Context Menu",
        detail:
          "Access formatting operations directly through the editor's context menu.",
      },
      {
        name: "Selection Support",
        detail:
          "Process selected text or the complete document when no selection exists.",
      },
      {
        name: "Broad Language Support",
        detail:
          "The README documents support across HTML, CSS, JavaScript, TypeScript, JSX, TSX, JSON, JSONL, XML, SVG, YAML, GraphQL, PHP, Markdown, SQL, Dockerfile, environment files and TOML.",
      },
    ],

    implementation: [
      "Developed the extension using TypeScript and the VS Code Extension API.",
      "Used js-beautify for supported formatting operations.",
      "Registered extension commands and keyboard shortcuts.",
      "Integrated commands into the editor context menu.",
      "Used document language IDs to select formatting operations.",
      "Applied editor updates through the VS Code editing API.",
      "Configured TypeScript compilation and VSIX packaging.",
    ],

    decisions: [
      "Use the editor language ID as an important input for processing decisions.",
      "Apply changes through the VS Code API.",
      "Support both selected text and complete document operations.",
      "Keep the extension focused on editor-based code processing.",
      "Avoid replacing invalid structured input with fabricated formatted output.",
    ],

    handled: [
      {
        challenge:
          "Formatting should work on either selected text or the full document.",
        solution:
          "Read the active selection and use the complete document range when no text is selected.",
      },
      {
        challenge:
          "Different languages require different processing rules.",
        solution:
          "Use document language information to select the relevant formatter.",
      },
      {
        challenge:
          "Invalid structured data should not be replaced with unintended output.",
        solution:
          "Preserve the original input when JSON parsing fails.",
      },
    ],

    testing:
      "The repository documents manual checks of selected formatting operations. The project also contains test-related configuration. No comprehensive automated test coverage or universal performance figures are claimed.",

    results: [
      {
        check: "JavaScript formatting and minification",
        outcome: "Pass",
        note:
          "The repository's documented checks include processing a JavaScript sample.",
      },
      {
        check: "JSON formatting round-trip",
        outcome: "Pass",
        note:
          "The documented test checks that formatting and minifying a JSON sample preserve the same data.",
      },
      {
        check: "CSS minification",
        outcome: "Pass",
        note:
          "The documented sample CSS rules were converted into compact output.",
      },
      {
        check: "Nested HTML minification",
        outcome: "Pass",
        note:
          "The documented check removed whitespace between HTML tags.",
      },
      {
        check: "JavaScript URLs inside strings",
        outcome: "Fail",
        note:
          "A documented manual test identified incorrect handling of // inside a URL string.",
      },
      {
        check: "Nested YAML indentation",
        outcome: "Fail",
        note:
          "A documented manual test identified indentation changes that YAML requires.",
      },
    ],

    performance: noPerformanceBenchmarks,

    learned: [
      "Developing extensions using the VS Code Extension API.",
      "Using TypeScript in an editor extension.",
      "Registering commands and keyboard shortcuts.",
      "Working with document selections and editor ranges.",
      "Applying editor document changes.",
      "Handling language-specific formatting rules.",
      "Identifying edge cases through manual testing.",
      "Recognizing the limitations of simplistic source-code transformations.",
    ],

    future: [
      "Replace regex-based source-code transformations with parser-based processing where appropriate.",
      "Improve YAML indentation preservation.",
      "Expand automated tests for supported languages.",
      "Improve error reporting and user feedback.",
      "Increase edge-case coverage for formatting and minification.",
    ],

    shots: [
      repoPreviewImage(
        "codepolish",
        "screenshots/preview.png",
        "screenshots/Screenshot.jpg",
        "CodePolish extension screenshot"
      ),
      repoImage(
        "codepolish",
        "screenshots/Screenshot1.jpg",
        "CodePolish editor integration screenshot"
      ),
      repoImage(
        "codepolish",
        "screenshots/before-beautify.png",
        "CodePolish code before beautification"
      ),
      repoImage(
        "codepolish",
        "screenshots/after-beautify.png",
        "CodePolish code after beautification"
      ),
      repoImage(
        "codepolish",
        "screenshots/before-minify.png",
        "CodePolish code before minification"
      ),
      repoImage(
        "codepolish",
        "screenshots/after-minify.png",
        "CodePolish code after minification"
      ),
    ],

    note:
      "The documented manual checks include both successful cases and edge cases that need further improvement.",
  },

  // ==================================================
  // 6. PORTFOLIOS — FOUR REPOSITORIES, ONE PROJECT
  // ==================================================
  {
    slug: "portfolios",
    name: "Portfolios",
    category: "Personal Portfolio and Web Engineering",
    featured: true,

    tagline:
      "Four portfolio iterations exploring visual identity, interactive frontend experiences, 3D graphics and structured full-stack architecture.",

    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "Zustand",
      "Vercel",
    ],

    github:
      "https://github.com/bharat-poojari/Bharat-poojari-portfolio-latest",

    live:
      "https://bharat-poojari.vercel.app",

    overview:
      "Portfolios is a collection of four iterations of my personal developer portfolio. The repositories represent an evolution from a static HTML, CSS and JavaScript website into more interactive experiences and a structured multi-page Next.js and TypeScript application. Rather than listing each repository as a separate project, they are presented together as successive versions of the same portfolio work.",

    why:
      "I built and refined these portfolio versions to present my projects, technical skills, education and experience while exploring modern frontend engineering, interactive interfaces, animation, 3D graphics, accessibility and maintainable content architecture.",

    problem:
      "A developer portfolio needs to do more than display contact information. It should communicate technical work clearly, provide useful project details, remain responsive and accessible, and offer a distinct visual experience without sacrificing performance or maintainability.",

    objectives: [
      "Create a central place to present personal and professional information.",
      "Showcase technical projects and skills.",
      "Provide structured project details and technology information.",
      "Present education, certificates and experience.",
      "Explore interactive visual design and animation.",
      "Experiment with 3D graphics and WebGL.",
      "Improve content organization and maintainability across iterations.",
      "Build a responsive experience for desktop and mobile devices.",
    ],

    users:
      "Recruiters, developers, collaborators and visitors who want to explore my work, skills, projects and professional background.",

    solution:
      "Four separate portfolio repositories document the progression of the same personal portfolio. They move from a dependency-free static website to a more interactive frontend, a themed Next.js experience and a structured multi-page Next.js application using TypeScript and modern UI tooling.",

    architecture: [
      {
        id: "static",
        label: "Static Portfolio",
        detail:
          "HTML, CSS and vanilla JavaScript organize the initial personal website, project content and browser interactions.",
      },
      {
        id: "webgl",
        label: "Interactive Portfolio",
        detail:
          "The earlier portfolio iterations explore animated interfaces, custom visual effects and browser-based graphics.",
      },
      {
        id: "immersive",
        label: "Shadow Portfolio",
        detail:
          "A Next.js application using React, TypeScript, Tailwind CSS, motion libraries and Three.js-based visual components.",
      },
      {
        id: "latest",
        label: "Latest Portfolio",
        detail:
          "A multi-page Next.js App Router application using TypeScript, Tailwind CSS, Motion, GSAP, Lenis, Three.js, Zod and structured content modules.",
      },
      {
        id: "content",
        label: "Structured Content",
        detail:
          "The latest version separates project, skill, education, certification, experience and site data from page presentation.",
      },
    ],

    workflow: [
      "Open the portfolio and explore the landing experience.",
      "Navigate through the profile and introduction sections.",
      "Explore technical skills and project cards.",
      "Open project details to understand implementation and technologies.",
      "Review education, certifications and professional experience.",
      "Use contact and external profile links to connect.",
      "Explore the different repository versions through the version list.",
    ],

    features: [
      {
        name: "Personal Profile",
        detail:
          "Present personal introduction, professional focus and relevant contact information.",
      },
      {
        name: "Project Showcase",
        detail:
          "Organize development projects with descriptions, technologies, images and detailed project information.",
      },
      {
        name: "Skills Presentation",
        detail:
          "Present technical skills and development areas through categorized interfaces.",
      },
      {
        name: "Education and Certificates",
        detail:
          "Organize educational background and certification information.",
      },
      {
        name: "Interactive Interfaces",
        detail:
          "Experiment with animated transitions, interactive navigation, visual effects and user-interface motion.",
      },
      {
        name: "3D Graphics",
        detail:
          "Later iterations explore Three.js and React Three Fiber for browser-based 3D presentation.",
      },
      {
        name: "Responsive Design",
        detail:
          "Adapt layouts and interactions for desktop, tablet and mobile screens.",
      },
      {
        name: "Accessibility",
        detail:
          "The newer portfolio documents reduced-motion handling and accessibility-oriented interface decisions.",
      },
      {
        name: "Centralized Content",
        detail:
          "The latest version organizes project, skills, education, certification and experience information into dedicated content modules.",
      },
      {
        name: "Contact Experience",
        detail:
          "Provide contact links and supported contact-form functionality.",
      },
    ],

    implementation: [
      "Created the initial portfolio using HTML, CSS and vanilla JavaScript.",
      "Developed additional iterations with more interactive frontend behaviour.",
      "Built the Shadow Portfolio using Next.js, React, TypeScript and Tailwind CSS.",
      "Used Framer Motion and GSAP in the interactive portfolio iterations.",
      "Explored Three.js and React Three Fiber for 3D graphics.",
      "Used Lenis for smooth scrolling in the Shadow Portfolio.",
      "Built the latest iteration using Next.js App Router and TypeScript.",
      "Organized latest-version content into dedicated modules under src/content.",
      "Used Tailwind CSS for styling in the newer versions.",
      "Added testing and code-quality tooling to the latest repository.",
      "Configured deployment workflows for Vercel.",
    ],

    decisions: [
      "Group the four repositories as versions of one portfolio rather than unrelated projects.",
      "Use static web technologies in the early iteration.",
      "Explore richer frontend interactions in later iterations.",
      "Use a centralized content structure in the newer application.",
      "Separate presentation components from portfolio content.",
      "Use reduced-motion preferences as an accessibility consideration.",
      "Keep the latest version's pages and content organized through the Next.js App Router.",
    ],

    database:
      "These are primarily content-driven portfolio applications. The latest repository documents static content modules and a contact endpoint; a conventional application database is not required for the portfolio content.",

    handled: [
      {
        challenge:
          "The portfolio evolved through multiple repositories and implementations.",
        solution:
          "Present the four repositories as versions under one Portfolios project, retaining separate repository links and screenshots.",
      },
      {
        challenge:
          "Project and profile content can become mixed into page components.",
        solution:
          "The latest iteration organizes portfolio information into dedicated content modules.",
      },
      {
        challenge:
          "Interactive effects can conflict with visitors' motion preferences.",
        solution:
          "The newer iterations document reduced-motion handling and accessibility-oriented motion decisions.",
      },
      {
        challenge:
          "Rich visual effects can add complexity to portfolio interfaces.",
        solution:
          "Use separate components and scene-oriented modules for the interactive and 3D layers.",
      },
    ],

    testing:
      "The latest repository includes type-checking, ESLint, Vitest and Playwright-based test tooling. The README documents a combined check workflow covering types, linting, unit tests, production build and browser tests. No independent test execution result is claimed here.",

    performance: noPerformanceBenchmarks,

    learned: [
      "Building static websites with native web technologies.",
      "Developing React and Next.js applications.",
      "Working with TypeScript and reusable components.",
      "Organizing content-driven applications.",
      "Building responsive interfaces.",
      "Working with animation libraries.",
      "Exploring Three.js and React Three Fiber.",
      "Managing smooth scrolling and visual transitions.",
      "Considering reduced-motion accessibility.",
      "Structuring a multi-page application using the App Router.",
      "Using testing and code-quality tooling.",
      "Refining a project through multiple design and architecture iterations.",
    ],

    future: [
      "Continue refining the latest portfolio's visual and interaction design.",
      "Add further project case studies and verified screenshots.",
      "Improve accessibility and keyboard navigation.",
      "Continue optimizing the 3D and animation layers.",
      "Expand automated browser and accessibility testing.",
      "Keep portfolio content synchronized with current projects and experience.",
    ],

    shots: [
      repoPreviewImage(
        "Bharat-poojari-portfolio-latest",
        "public/images/preview.png",
        "public/images/bharat.webp",
        "Latest portfolio visual"
      ),
      repoImage(
        "shadow-portfolio",
        "public/1.png",
        "Shadow Portfolio version screenshot one"
      ),
      repoImage(
        "shadow-portfolio",
        "public/2.png",
        "Shadow Portfolio version screenshot two"
      ),
      repoImage(
        "Bharat-Portfolio",
        "images/1.png",
        "Bharat Portfolio initial version screenshot one"
      ),
      repoImage(
        "bharat-poojari-portfolio",
        "assets/og.png",
        "Bharat Poojari portfolio social preview"
      ),
    ],

    versions: [
      {
        id: "latest",
        name: "Bharat Poojari Portfolio — Latest",
        versionLabel: "Version 4 · Latest",
        repository:
          "https://github.com/bharat-poojari/Bharat-poojari-portfolio-latest",
        description:
          "The current multi-page portfolio built using Next.js 16, React 19, TypeScript and Tailwind CSS 4. It includes structured content modules, motion, 3D tooling, accessibility considerations and automated test tooling.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS 4",
          "Motion",
          "GSAP",
          "Lenis",
          "Three.js",
          "React Three Fiber",
          "Zod",
          "Vitest",
          "Playwright",
        ],
        live: "https://bharat-poojari.vercel.app",
        shots: [
          repoImage(
            "Bharat-poojari-portfolio-latest",
            "public/images/bharat.webp",
            "Latest portfolio version"
          ),
        ],
      },
      {
        id: "shadow",
        name: "Shadow Portfolio",
        versionLabel: "Version 3",
        repository:
          "https://github.com/bharat-poojari/shadow-portfolio",
        description:
          "An atmospheric, dark-themed developer portfolio inspired by the Shadow Monarch concept. It uses Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis and Three.js.",
        stack: [
          "Next.js 14",
          "React 18",
          "TypeScript",
          "Tailwind CSS",
          "Framer Motion",
          "GSAP",
          "Lenis",
          "Three.js",
          "React Three Fiber",
          "Zustand",
        ],
        live: "https://bharat-poojari-portfolio.vercel.app",
        shots: [
          repoImage(
            "shadow-portfolio",
            "public/1.png",
            "Shadow Portfolio screenshot one"
          ),
          repoImage(
            "shadow-portfolio",
            "public/2.png",
            "Shadow Portfolio screenshot two"
          ),
          repoImage(
            "shadow-portfolio",
            "public/3.png",
            "Shadow Portfolio screenshot three"
          ),
          repoImage(
            "shadow-portfolio",
            "public/4.png",
            "Shadow Portfolio screenshot four"
          ),
          repoImage(
            "shadow-portfolio",
            "public/5.png",
            "Shadow Portfolio screenshot five"
          ),
          repoImage(
            "shadow-portfolio",
            "public/6.png",
            "Shadow Portfolio screenshot six"
          ),
        ],
      },
      {
        id: "bharat-poojari-portfolio",
        name: "Bharat Poojari Portfolio",
        versionLabel: "Version 2",
        repository:
          "https://github.com/bharat-poojari/bharat-poojari-portfolio",
        description:
          "A dependency-free static portfolio built with HTML, CSS and vanilla JavaScript. Its repository documents a WebGL2 hero effect, interactive terminal, project case studies and centralized JavaScript content.",
        stack: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "WebGL2",
          "Vanilla JavaScript",
        ],
        live: "https://bharat-poojari.vercel.app",
        shots: [
          repoImage(
            "bharat-poojari-portfolio",
            "assets/og.png",
            "Static portfolio social preview"
          ),
        ],
      },
      {
        id: "bharat-portfolio",
        name: "Bharat Portfolio",
        versionLabel: "Version 1 · Initial",
        repository:
          "https://github.com/bharat-poojari/Bharat-Portfolio",
        description:
          "The initial full-stack developer portfolio built using HTML, CSS and vanilla JavaScript. Its README documents a responsive personal profile, project showcase, interactive terminal, skill sections, education, certificates and contact functionality.",
        stack: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Font Awesome",
          "Google Fonts",
          "Vercel",
        ],
        live: "https://bharat-poojari-site.vercel.app",
        shots: [
          repoImage(
            "Bharat-Portfolio",
            "images/1.png",
            "Initial portfolio screenshot one"
          ),
          repoImage(
            "Bharat-Portfolio",
            "images/2.png",
            "Initial portfolio screenshot two"
          ),
          repoImage(
            "Bharat-Portfolio",
            "images/3.png",
            "Initial portfolio screenshot three"
          ),
          repoImage(
            "Bharat-Portfolio",
            "images/4.png",
            "Initial portfolio screenshot four"
          ),
          repoImage(
            "Bharat-Portfolio",
            "images/5.png",
            "Initial portfolio screenshot five"
          ),
          repoImage(
            "Bharat-Portfolio",
            "images/6.png",
            "Initial portfolio screenshot six"
          ),
        ],
      },
    ],

    note:
      "The four portfolio repositories are grouped as successive portfolio versions. Version labels describe their presentation order in this project entry, not verified release tags.",
  },
];

// ==================================================
// PROJECT UTILITIES
// ==================================================

/**
 * Find a project by its unique slug.
 */
export const getProject = (
  slug: string
): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

/**
 * Return featured projects.
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

/**
 * Return projects belonging to a category.
 */
export const getProjectsByCategory = (
  category: string
): Project[] => {
  const normalizedCategory = category.trim().toLowerCase();

  return projects.filter(
    (project) =>
      project.category.toLowerCase() === normalizedCategory
  );
};

/**
 * Return projects that use a particular technology.
 */
export const getProjectsByTechnology = (
  technology: string
): Project[] => {
  const normalizedTechnology = technology.trim().toLowerCase();

  return projects.filter((project) =>
    project.stack.some(
      (item) => item.toLowerCase() === normalizedTechnology
    )
  );
};

/**
 * Return related projects based on shared technologies.
 */
export const relatedProjects = (
  project: Project,
  limit = 3
): Project[] => {
  if (limit <= 0) return [];

  const projectTechnologies = new Set(
    project.stack.map((item) => item.toLowerCase())
  );

  return projects
    .filter((item) => item.slug !== project.slug)
    .map((item, index) => ({
      project: item,
      index,
      sharedTechnologies: item.stack.filter((technology) =>
        projectTechnologies.has(technology.toLowerCase())
      ).length,
    }))
    .filter((item) => item.sharedTechnologies > 0)
    .sort(
      (a, b) =>
        b.sharedTechnologies - a.sharedTechnologies ||
        a.index - b.index
    )
    .slice(0, limit)
    .map((item) => item.project);
};

/**
 * Return the unique technology list used across projects.
 */
export const getAllTechnologies = (): string[] => {
  return Array.from(
    new Set(projects.flatMap((project) => project.stack))
  ).sort((a, b) => a.localeCompare(b));
};

/**
 * Return the number of projects in the portfolio.
 */
export const getProjectCount = (): number => projects.length;

export type Node = { id: string; label: string; detail: string };
export type Project = {
  slug: string; name: string; category: string; featured: boolean; tagline: string;
  stack: string[]; github: string; live?: string;
  overview: string; why: string; problem: string; objectives: string[]; users: string; solution: string;
  architecture: Node[]; workflow: string[];
  features: { name: string; detail: string }[];
  implementation: string[]; decisions: string[]; database?: string;
  handled: { challenge: string; solution: string }[];
  testing: string; results?: { check: string; outcome: "Pass" | "Fail"; note: string }[];
  performance: string; learned: string[]; future: string[];
  shots: { src: string; alt: string }[];
  note?: string;
};

const shots = (slug: string, alts: string[]) => alts.map((alt, i) => ({ src: `/images/projects/${slug}-${i + 1}.webp`, alt }));
const noTests = "No automated test suite is published in this repository, so no test results or coverage are claimed.";
const noPerf = "No benchmark has been run and documented, so no performance figures are claimed.";

export const projects: Project[] = [
  {
    slug: "offyai", name: "OffyAI", category: "Local AI Desktop Application", featured: true,
    tagline: "A ChatGPT-like workspace for language models that run on your own Windows PC.",
    stack: ["JavaScript", "Electron", "React.js", "Node.js", "llama.cpp", "GGUF", "Hugging Face API"],
    github: "https://github.com/bharat-poojari/offyai", live: "https://offyai.vercel.app",
    overview: "OffyAI is a local-first desktop application for running and chatting with Large Language Models, with model management, local sessions, document context and live performance monitoring.",
    why: "Built independently during the Prompt Engineering internship, to run AI workloads close to the user instead of depending entirely on cloud services.",
    problem: "Running a local model normally means command-line flags, manual model downloads and no view of what the hardware is doing.",
    objectives: ["Offer a familiar chat interface for local models.", "Make finding, adding and switching models simple.", "Show CPU, RAM, GPU, latency and token throughput while generating."],
    users: "People who want to use an AI assistant on their own machine, including where privacy or connectivity matters.",
    solution: "An Electron shell wraps a React interface and manages a bundled llama.cpp server process, exposing it to the UI through a controlled preload bridge.",
    architecture: [
      { id: "ui", label: "React interface", detail: "Next.js renderer with chat, history, settings, model dialogs and monitoring charts." },
      { id: "bridge", label: "Preload bridge", detail: "contextBridge exposes named IPC calls. Context isolation is on and Node integration is off." },
      { id: "main", label: "Electron main", detail: "Node.js process handling settings, chat history, model files, downloads and system metrics." },
      { id: "llama", label: "llama-server", detail: "llama.cpp server started as a child process, listening on a local port." },
      { id: "model", label: "GGUF model", detail: "Model file chosen from disk or downloaded from Hugging Face." },
    ],
    workflow: ["Pick or download a model.", "The main process starts llama-server with settings the binary supports.", "Prompts travel from the interface over IPC.", "Replies stream back while metrics update.", "Sessions are saved locally."],
    features: [
      { name: "Model management", detail: "Add local model files, search Hugging Face for GGUF models, and pause or cancel downloads." },
      { name: "Local sessions", detail: "Chat history is stored on the machine and can be reopened, renamed, pinned or deleted." },
      { name: "Configurable inference", detail: "Threads, context size, batch size, GPU layers and sampling settings." },
      { name: "Document context", detail: "Attach files; libraries such as pdf-parse, mammoth and xlsx extract text." },
      { name: "Live monitoring", detail: "CPU, RAM and GPU readings via systeminformation, plus latency and token throughput." },
    ],
    implementation: ["Electron 39 desktop shell with electron-builder packaging for Windows.", "A dedicated class locates the llama-server executable, picks a port, starts it and waits until it responds.", "Download progress is pushed to the renderer through IPC events."],
    decisions: ["Capability detection: read llama-server --help and only pass flags that build supports.", "Keep the renderer sandboxed and expose a narrow API rather than Node itself.", "Run inference in a separate process so the interface stays responsive."],
    database: "No database server. Settings and chat history are stored as local files in the app's data directory.",
    handled: [
      { challenge: "llama.cpp builds accept different command-line flags.", solution: "The app inspects the help output before building its argument list." },
      { challenge: "A chosen port may already be in use.", solution: "The server manager finds an available local port before starting." },
    ],
    testing: noTests, performance: "The app measures latency and token throughput at run time. These depend on the model and hardware, so no single figure is quoted.",
    learned: [], future: ["Add automated tests for the server manager and IPC handlers.", "Publish benchmarks with the model and hardware used."],
    shots: shots("offyai", ["OffyAI welcome screen in dark theme", "OffyAI answering a Python question", "OffyAI light theme with chat options menu"]),
  },
  {
    slug: "furniqo", name: "Furniqo", category: "Premium Furniture E-commerce Platform", featured: true,
    tagline: "A full-stack furniture store with its own REST API and admin panel.",
    stack: ["React.js", "Node.js", "Express.js", "SQLite", "Tailwind CSS", "Vite", "REST APIs"],
    github: "https://github.com/bharat-poojari/Furniqo", live: "https://the-furniqo.vercel.app",
    overview: "Furniqo is a responsive e-commerce application covering browsing, search, cart, wishlist, checkout and order management, with an admin area for the catalogue and content.",
    why: "To build a complete shopping journey end to end, from product pages to the API and administration behind them.",
    problem: "A believable store needs far more than a product grid: accounts, carts that survive sign-in, orders and a way to manage content.",
    objectives: ["A responsive storefront.", "REST APIs for products, cart, wishlist and orders.", "An admin panel for day-to-day management."],
    users: "Furniture shoppers, and a store administrator.",
    solution: "A React single-page app talks to a versioned Express API backed by a relational database.",
    architecture: [
      { id: "web", label: "React storefront", detail: "Vite build with React Router; Context providers hold cart, wishlist, auth and theme state." },
      { id: "api", label: "Express API", detail: "Routes under /api/v1 behind helmet, CORS, compression and rate limiting." },
      { id: "auth", label: "Auth middleware", detail: "Short-lived JWT access tokens with refresh tokens; passwords hashed with bcrypt." },
      { id: "db", label: "SQLite", detail: "Tables for users, products, variants, reviews, orders, cart, wishlist, coupons, gift cards and content." },
    ],
    workflow: ["Browse or search products.", "Add to cart or wishlist; guests are stored in the browser.", "Sign in to sync with the server.", "Check out and track the order.", "Admin manages products, orders and content."],
    features: [
      { name: "Product search and filtering", detail: "Search, filters, quick view and related products." },
      { name: "Cart and wishlist", detail: "Local storage for guests, API persistence for signed-in users." },
      { name: "Order management", detail: "Checkout, order history, details and tracking pages." },
      { name: "Product preview", detail: "Image galleries and a configurator preview on the custom furniture page." },
      { name: "Admin panel", detail: "Manage products, categories, orders, users, coupons, blog and policies." },
    ],
    implementation: ["Express 4 with express-validator for input checks.", "A small data-access layer wraps common SQLite queries.", "Framer Motion for interface animation."],
    decisions: ["Version the API from the start (/api/v1).", "Use React Context for shared client state.", "SQLite keeps setup to a single file."],
    database: "SQLite with foreign keys enabled; 22 tables including users, products, orders, cart_items and wishlist.",
    handled: [{ challenge: "Carts must work before and after sign-in.", solution: "The cart provider falls back to local storage and loads from the API once authenticated." }],
    testing: noTests, performance: noPerf, learned: [],
    future: ["Move to a hosted database for production persistence.", "Add API and end-to-end tests."],
    shots: shots("furniqo", ["Furniqo home page", "Furniqo product listing page", "Furniqo room inspiration page"]),
    note: "This description follows the code in the public repository, which uses SQLite and React Context.",
  },
  {
    slug: "primenews", name: "PrimeNews", category: "News Portal Web Application", featured: true,
    tagline: "Headlines from several publishers, merged, de-duplicated and easy to save.",
    stack: ["React.js", "Vite", "Tailwind CSS", "Zustand"],
    github: "https://github.com/bharat-poojari/PrimeNews", live: "https://the-prime-news.vercel.app/",
    overview: "A responsive news portal with categories, search, bookmarks, infinite scrolling and a serverless feed aggregator.",
    why: "To practise organising a lot of changing content into a calm, navigable reading experience.",
    problem: "Readers juggle several sites, and the same story appears repeatedly.",
    objectives: ["Category-based browsing.", "Save articles for later.", "Load more content without page changes."],
    users: "Anyone who wants a quick overview of the news.",
    solution: "A serverless function reads RSS and Atom feeds, normalizes and de-duplicates them, and the React app presents them.",
    architecture: [
      { id: "feeds", label: "RSS feeds", detail: "Publishers including BBC News, The Guardian, NPR, Al Jazeera and DW; Google News for search." },
      { id: "fn", label: "/api/news", detail: "Serverless function that fetches feeds in parallel with a timeout, parses XML and removes duplicates." },
      { id: "cache", label: "Cache", detail: "In-memory feed cache for three minutes, plus CDN cache headers." },
      { id: "app", label: "React app", detail: "Routes for home, category, search, trending, video, article and bookmarks." },
      { id: "store", label: "Zustand stores", detail: "Bookmarks, theme and preferences, persisted in the browser." },
    ],
    workflow: ["Open a category.", "The app requests a page from /api/news.", "Feeds are fetched, merged and sorted by date.", "Scrolling loads more.", "Bookmarks persist locally."],
    features: [
      { name: "Category filtering", detail: "Tabs and routes per topic." },
      { name: "Bookmarking", detail: "A persisted Zustand store that prevents duplicates." },
      { name: "Infinite scrolling", detail: "An intersection-observer hook loads the next page." },
      { name: "Dynamic loading", detail: "Skeleton placeholders while content arrives." },
      { name: "Responsive navigation", detail: "Adapts across phone and desktop." },
    ],
    implementation: ["fast-xml-parser handles RSS, Atom and RDF shapes.", "Promise.allSettled keeps one failing feed from breaking the page.", "Sample data is shown if the live request fails."],
    decisions: ["Aggregate on the server to avoid browser CORS limits.", "Serve the last cached copy of a feed when a refresh fails."],
    database: "No database. Bookmarks and preferences live in browser storage.",
    handled: [
      { challenge: "The same story arrives from multiple feeds.", solution: "De-duplicate by normalized URL and title." },
      { challenge: "Feeds can be slow or unavailable.", solution: "Per-feed timeout, settled promises and stale cache." },
    ],
    testing: noTests, performance: noPerf, learned: [],
    future: ["Label fallback sample content clearly in the interface.", "Add tests for feed parsing and de-duplication."],
    shots: shots("primenews", ["PrimeNews screenshot 1", "PrimeNews screenshot 2", "PrimeNews screenshot 3"]),
  },
  {
    slug: "codepolish", name: "CodePolish", category: "VS Code Extension", featured: true,
    tagline: "Beautify or minify the current file or selection with one shortcut.",
    stack: ["TypeScript", "Node.js", "VS Code Extension API", "JavaScript"],
    github: "https://github.com/bharat-poojari/codepolish",
    overview: "A VS Code extension that formats or compresses code across web and config languages.",
    why: "To remove a small, frequent chore from everyday editing.",
    problem: "Formatting and minifying often means switching tools or pasting code into websites.",
    objectives: ["One shortcut each for beautify and minify.", "Work on a selection or the whole file.", "Choose behaviour from the file's language."],
    users: "Developers working in VS Code.",
    solution: "Two commands read the editor's language ID and route the text to a matching formatter.",
    architecture: [
      { id: "trigger", label: "Trigger", detail: "Alt+Shift+B, Alt+Shift+M, the command palette or the editor context menu." },
      { id: "detect", label: "Language ID", detail: "Uses VS Code's document.languageId to choose a formatter." },
      { id: "format", label: "Formatters", detail: "js-beautify for HTML, CSS and JavaScript; custom functions for others." },
      { id: "edit", label: "Editor edit", detail: "Replaces the selection or whole document in one undoable edit." },
    ],
    workflow: ["Open a file.", "Select text, or nothing for the whole file.", "Run beautify or minify.", "Review the result; undo if needed."],
    features: [
      { name: "Beautify", detail: "HTML, CSS, JavaScript, TypeScript, JSX, JSON, XML, SQL, Markdown and more." },
      { name: "Minify", detail: "Compact output for the same language set." },
      { name: "Language detection", detail: "Automatic, from the editor's language mode." },
      { name: "Shortcuts and commands", detail: "Keybindings, command palette and context menu." },
    ],
    implementation: ["Written in TypeScript with js-beautify as the only runtime dependency.", "A packaged .vsix is included in the repository."],
    decisions: ["Rely on VS Code's language ID instead of guessing from content.", "Apply changes through the editor API so undo works."],
    handled: [{ challenge: "Invalid JSON should not be destroyed.", solution: "The JSON beautifier returns the input unchanged when parsing fails." }],
    testing: "Checked on 8 December 2026 by calling the extension's own formatting functions on small samples with Node.js. This is a spot check, not a test suite.",
    results: [
      { check: "Minify a simple JavaScript function with a comment", outcome: "Pass", note: "Comment removed, code intact." },
      { check: "Round-trip JSON through beautify and minify", outcome: "Pass", note: "Same data." },
      { check: "Minify CSS rules", outcome: "Pass", note: "Valid compact CSS." },
      { check: "Minify nested HTML", outcome: "Pass", note: "Whitespace between tags removed." },
      { check: "Minify JavaScript containing a URL in a string", outcome: "Fail", note: "The // in the URL is treated as a comment." },
      { check: "Minify nested YAML", outcome: "Fail", note: "Indentation, which YAML needs, is collapsed." },
    ],
    performance: noPerf, learned: [],
    future: ["Replace regex-based JavaScript minification with a parser-based minifier.", "Preserve indentation for YAML.", "Add the checks above as automated tests."],
    shots: shots("codepolish", ["Code before beautify", "Code after beautify", "Code before minify", "Code after minify"]),
  },
  {
    slug: "volcanico", name: "VOLCANICO", category: "Restaurant Website", featured: false,
    tagline: "A fire-kitchen concept restaurant built with plain HTML, CSS and JavaScript.",
    stack: ["HTML5", "CSS3", "JavaScript"], github: "https://github.com/bharat-poojari/VOLCANICO", live: "https://volcanico.vercel.app",
    overview: "A multi-page concept site with menu, cart, theme switching and scroll animation. The restaurant is fictional.",
    why: "An experiment in expressive visual design without a framework.", problem: "Show how far plain web technology can carry a brand experience.",
    objectives: ["Multi-page layout.", "Working cart interactions.", "Light and dark themes."], users: "A practice project; visitors of a restaurant concept.",
    solution: "Static pages share one stylesheet and one script.",
    architecture: [{ id: "pages", label: "HTML pages", detail: "Home, about, shop and contact." }, { id: "js", label: "main.js", detail: "Theme, cart, cursor and reveal behaviour." }],
    workflow: ["Browse pages.", "Add items to the cart.", "Adjust quantities."],
    features: [{ name: "Cart", detail: "Add items, change quantity, see totals." }, { name: "Theme toggle", detail: "Remembered in local storage." }],
    implementation: ["No build step or dependencies."], decisions: ["Stay framework-free."], handled: [], testing: noTests, performance: noPerf, learned: [], future: ["Persist the cart across pages."],
    shots: shots("volcanico", ["VOLCANICO screenshot 1", "VOLCANICO screenshot 2", "VOLCANICO screenshot 3"]),
  },
  {
    slug: "student-management-system", name: "Student Management System", category: "Browser Application", featured: false,
    tagline: "Students, courses, attendance and grades in a single-page app.",
    stack: ["HTML5", "CSS3", "JavaScript"], github: "https://github.com/bharat-poojari/Student-Management-System", live: "https://student-management-system-six-ashen.vercel.app/",
    overview: "A dashboard for managing student records, courses, attendance, grades and events, stored in the browser.",
    why: "To practise a complete create, read, update and delete application.", problem: "Small sets of academic records scattered across sheets.",
    objectives: ["CRUD for core records.", "Reports and data export."], users: "A teacher or administrator; a learning project.",
    solution: "One JavaScript class manages views and data in localStorage.",
    architecture: [{ id: "view", label: "Views", detail: "Dashboard, students, courses, attendance, grades and reports." }, { id: "class", label: "App class", detail: "Handles events, validation and rendering." }, { id: "ls", label: "localStorage", detail: "One key per record type." }],
    workflow: ["Add students and courses.", "Record attendance and grades.", "Generate or export reports."],
    features: [{ name: "Records", detail: "Add, edit, delete and filter." }, { name: "Import and export", detail: "Move data between browsers." }, { name: "Printable reports", detail: "Attendance, grades, students and courses." }],
    implementation: ["User text is escaped before rendering."], decisions: ["No backend, so it runs from a static host."],
    database: "Browser localStorage.", handled: [], testing: noTests, performance: noPerf, learned: [], future: ["Add a server and authentication for shared use."],
    shots: shots("student-management-system", ["Student system screenshot 1", "Student system screenshot 2", "Student system screenshot 3"]),
  },
  {
    slug: "college-website", name: "College Website", category: "Institution Portal", featured: false,
    tagline: "A public college site with role-based administration.",
    stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "PHPMailer"], github: "https://github.com/bharat-poojari/College-Website", live: "https://jmj-institution.kesug.com/index.php",
    overview: "Public pages for courses, faculty, gallery, toppers, attendance and marks, plus dashboards for admin, principal and faculty.",
    why: "To apply PHP and MySQL to an institution's real information needs.", problem: "Staff need to update notices, events and results without editing code.",
    objectives: ["Public information pages.", "Separate logins by role.", "Content management for staff."], users: "Students, parents and college staff.",
    solution: "A PHP application backed by MySQL.",
    architecture: [{ id: "public", label: "Public pages", detail: "PHP-rendered information pages." }, { id: "auth", label: "Logins", detail: "Admin, principal and faculty, with emailed one-time password reset." }, { id: "dash", label: "Dashboards", detail: "Manage events, faculty, gallery, courses and marks." }, { id: "db", label: "MySQL", detail: "Accessed with mysqli." }],
    workflow: ["Staff sign in by role.", "Update content.", "Public pages show the changes."],
    features: [{ name: "Role dashboards", detail: "Three staff roles." }, { name: "Password reset", detail: "One-time password sent with PHPMailer." }, { name: "Marks and attendance", detail: "Faculty record; students view." }],
    implementation: ["Password verification and prepared statements in the login handlers."], decisions: ["Plain PHP for easy shared hosting."],
    database: "MySQL, including tables for marks distribution and marks.", handled: [], testing: noTests, performance: noPerf, learned: [], future: ["Add automated tests and a database setup script."],
    shots: shots("college-website", ["College website home page"]),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const relatedProjects = (p: Project) =>
  projects.filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, n: o.stack.filter((s) => p.stack.includes(s)).length }))
    .sort((a, b) => b.n - a.n).slice(0, 3).map((x) => x.o);


export type CertificationDocument = {
  label: string;
  images: string[];
  download?: string;
  note?: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "QA" | "AI" | "Web" | "Networking";

  credentialId?: string;
  enrollmentId?: string;
  verificationId?: string;
  verify?: string;

  document?: CertificationDocument;

  objectives: string;
  topics: string[];
  skills: string[];
  applications: string;
  relevance: string;
};

export const certifications: Certification[] = [
  // --------------------------------------------------
  // 1. QA CAREER BASICS
  // --------------------------------------------------
  {
    id: "qa-career-basics",
    title: "QA Career Basics",
    issuer: "SoftwareTestPilot",
    date: "10 December 2026",
    category: "QA",

    credentialId: "STP-FC-8FD6099865",

    verify:
      "https://www.softwaretestpilot.com/free-courses/certificate/STP-FC-8FD6099865",

    document: {
      label: "SoftwareTestPilot – QA Career Basics Certificate",
      images: [
        "/images/docs/SoftwareTestPilot-QA-Career-Basics-certificate.png",
      ],
    download: "/docs/SoftwareTestPilot-QA-Career-Basics-certificate.pdf",
  },

    objectives:
      "Successfully complete the QA Career Basics course offered by SoftwareTestPilot.",

    topics: [
      "10 course lessons",
      "Practical examples",
      "Interview questions",
      "Knowledge checks",
    ],

    skills: [
      "Quality Assurance Fundamentals",
    ],

    applications:
      "Provides introductory learning material and practical examples for understanding software quality assurance concepts.",

    relevance:
      "Supports preparation for entry-level QA and software testing opportunities.",
  },

  // --------------------------------------------------
  // 2. MANUAL SOFTWARE TESTING
  // --------------------------------------------------
  {
    id: "manual-software-testing",
    title: "Manual Software Testing",
    issuer: "QA Jobs India Academy",
    date: "10 December 2026",
    category: "QA",

    credentialId: "QAJI/MT/2026/000141",
    enrollmentId: "QAJI-EN-000325",
    verificationId: "QAJI-MT-2026-ZYLTW2",

    verify:
      "https://qajobsindia.com/verify-certificate/?id=QAJI-MT-2026-ZYLTW2",

    document: {
      label: "QA Jobs India Academy – Manual Software Testing Certificate",
      images: [
        "/images/docs/QA-Jobs-India-Certificate-QAJI-MT-2026-ZYLTW2.png",
      ],
      download: "/docs/QA-Jobs-India-Certificate-QAJI-MT-2026-ZYLTW2.pdf",
    },

    objectives:
      "Successfully complete all 17 lessons and knowledge assessments of the Manual Software Testing professional course.",

    topics: [
      "Software Testing",
      "Test Case Design",
      "Defect Management",
      "Agile",
      "API Testing",
      "SQL",
    ],

    skills: [
      "Manual Software Testing",
      "Test Case Design",
      "Defect Management",
      "Agile Fundamentals",
      "API Testing Fundamentals",
      "SQL Fundamentals",
    ],

    applications:
      "The course topics provide a foundation for understanding manual testing workflows, designing test cases, documenting defects and learning testing-related concepts.",

    relevance:
      "Directly relevant to entry-level software testing and QA roles, particularly those involving manual testing, test case preparation, defect reporting, API testing and SQL fundamentals.",
  },

  // --------------------------------------------------
  // 3. PROMPT ENGINEERING – WEB DEVELOPMENT
  // --------------------------------------------------
  {
    id: "prompt-engineering",
    title: "Prompt Engineering – Web Development",
    issuer: "ProEdge Learning",
    date: "June 2026",
    category: "AI",

    objectives:
      "Use prompt engineering techniques to build, refine and improve websites and web applications with AI-assisted workflows.",
    
    document: {
      label: "Prompt Engineering – Web Development Certificate",
      images: [
        "/images/docs/prompt-engineer-certificate.png",
      ],
    download: "/docs/Prompt-Engineering-certificate.pdf",
  },

    topics: [
      "Prompting AI tools for layouts and components",
      "AI-assisted debugging",
    ],

    skills: [
      "Prompt Engineering",
      "AI-assisted Development",
    ],

    applications:
      "Applied during the ProEdge Learning internship, particularly while working on Furniqo through AI-assisted research, planning, interface development, debugging and iterative refinement.",

    relevance:
      "Demonstrates introductory experience using prompt engineering and AI-assisted development workflows alongside frontend and web development skills.",
  },

  // --------------------------------------------------
  // 4. FRONTEND WEB DEVELOPMENT
  // --------------------------------------------------
  {
    id: "frontend",
    title: "Frontend Developer Certification",
    issuer: "SIDH & Reliance Foundation Skilling Academy",
    date: "July 2025",
    category: "Web",

    document: {
      label: "Front-end Web Development Certificate",
      images: [
        "/images/docs/frontend-1.png",
      ],
      download: "/docs/frontend-certificate.pdf",
      },

    objectives:
      "Complete the online Front-end Web Development skilling course.",

    topics: [
      "Front-end Web Development",
    ],

    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],

    applications:
      "Applied frontend development concepts while building responsive interfaces, including PrimeNews and personal portfolio websites.",

    relevance:
      "Supports frontend development and web development opportunities.",
  },

  // --------------------------------------------------
  // 5. INTERNET OF THINGS NETWORKING
  // --------------------------------------------------
  {
    id: "iot",
    title: "IoT Network Specialist",
    issuer: "SIDH & Reliance Foundation Skilling Academy",
    date: "July 2025",
    category: "Networking",

    credentialId: "RFSA000252147",

    document: {
      label: "IoT-Network Specialist Certificate",
      images: [
        "/images/docs/iot-1.png",
      ],
      download: "/docs/iot-certificate.pdf",
    },

    objectives:
      "Complete the IoT-Network Specialist Certificate Programme.",

    topics: [
      "Internet of Things Networking",
    ],

    skills: [
      "IoT Networking Fundamentals",
    ],

    applications:
      "Complements networking concepts studied during the BCA programme.",

    relevance:
      "Adds foundational networking knowledge relevant to understanding connected systems and application communication.",
  },
];

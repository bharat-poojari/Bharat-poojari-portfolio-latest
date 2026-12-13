
export type Chapter = {
  id: string;
  title: string;
  status: "documented" | "derived" | "pending";
  items: string[];
};

export type ExperienceHighlight = {
  title: string;
  description: string;
  category: string;
};

export const experience = {
  organization: "ProEdge Learning",
  parent: "A VisionPro Ventures Pvt. Ltd.",
  role: "Prompt Engineering Intern",
  duration: "March 2026 – May 2026",

  months: [
    "March 2026",
    "April 2026",
    "May 2026",
  ],

  // TECH STACK DOCUMENTED IN THE FURNIQO REPOSITORY
  toolsAndTechnologies: {
    aiTools: [
      "Claude",
      "Prompt Engineering",
      "AI-assisted Development",
    ],

    frontend: [
      "React 19",
      "JavaScript",
      "Tailwind CSS",
      "React Router DOM",
      "Vite",
    ],

    stateAndMotion: [
      "Zustand",
      "Framer Motion",
    ],

    threeD: [
      "Three.js",
      "@react-three/fiber",
      "@react-three/drei",
    ],

    utilities: [
      "Axios",
      "React Hook Form",
      "React Hot Toast",
      "React Icons",
      "date-fns",
      "clsx",
    ],

    integrations: [
      "REST APIs",
      "Algolia",
      "Razorpay",
      "Stripe",
      "Sentry",
      "Google Analytics",
    ],
  },

  // KEY PROJECT HIGHLIGHTS
  highlights: [
    {
      title: "Immersive 3D Product Experience",
      description:
        "Furniqo features interactive 3D furniture visualization, allowing customers to explore product models through rotation, zoom and pan interactions.",
      category: "3D Experience",
    },
    {
      title: "Modern E-commerce Interface",
      description:
        "Developed a furniture shopping experience focused on product presentation, intuitive navigation and responsive layouts.",
      category: "Frontend",
    },
    {
      title: "Shopping Cart and Wishlist",
      description:
        "The platform documents cart management, quantity updates, persistent shopping data and wishlist functionality.",
      category: "E-commerce",
    },
    {
      title: "Interactive Product Discovery",
      description:
        "Integrated product search and filtering capabilities to make browsing and discovering furniture more convenient.",
      category: "Functionality",
    },
    {
      title: "Modern State Management",
      description:
        "Used Zustand-based state management and persistent storage patterns to support application data and shopping interactions.",
      category: "Architecture",
    },
    {
      title: "Performance and User Experience",
      description:
        "Explored lazy loading, code splitting, API caching and smooth animations to support a responsive shopping experience.",
      category: "Optimization",
    },
  ] satisfies ExperienceHighlight[],

  chapters: [
    {
      id: "organization",
      title: "Organization",
      status: "documented",
      items: [
        "ProEdge Learning, A VisionPro Ventures Pvt. Ltd.",
      ],
    },

    {
      id: "details",
      title: "Internship details",
      status: "documented",
      items: [
        "Role: Prompt Engineering Intern.",
        "Duration: March 2026 to May 2026.",
        "Focus: Prompt Engineering and AI-assisted web development.",
        "Project: Furniqo.",
      ],
    },

    {
      id: "responsibilities",
      title: "Role and responsibilities",
      status: "documented",
      items: [
        "Used Claude and other AI tools to support website research and understand project requirements.",
        "Applied AI-assisted approaches to requirement analysis, development planning and task breakdown.",
        "Used prompts to generate, explore and refine website layouts, UI components and design ideas.",
        "Worked with AI tools during website development to implement and refine functionality.",
        "Used AI assistance to identify coding issues, troubleshoot errors and debug application functionality.",
        "Explored website testing and deployment workflows with AI-assisted development tools.",
        "Refined development outputs through iterative prompting, testing and feedback.",
        "Focused on improving development speed, workflow efficiency, code reliability and implementation quality.",
      ],
    },

    {
      id: "objectives",
      title: "Objectives",
      status: "derived",
      items: [
        "Understand the practical application of prompt engineering in web development.",
        "Gain experience using AI tools throughout different stages of the website development lifecycle.",
        "Learn how to translate project requirements into structured development tasks.",
        "Understand the importance of testing, debugging, reliability and maintainability in web applications.",
      ],
    },

    {
      id: "tools",
      title: "Tools and technologies",
      status: "documented",
      items: [
        "Claude and AI-assisted development tools.",
        "React 19 and JavaScript.",
        "Vite and Tailwind CSS.",
        "React Router DOM for application navigation.",
        "Zustand for state management.",
        "Framer Motion for animations and interactions.",
        "Three.js, React Three Fiber and React Three Drei for 3D experiences.",
        "Axios for HTTP requests and API communication.",
        "React Hook Form for form handling.",
        "React Hot Toast for notifications.",
        "React Icons, date-fns and clsx for supporting interface functionality.",
        "REST APIs, Algolia, Razorpay and Stripe are documented integrations in the project.",
        "Sentry and Google Analytics are documented monitoring and analytics integrations.",
      ],
    },

    {
      id: "work",
      title: "Work performed",
      status: "documented",
      items: [
        "Conducted AI-assisted website research to explore requirements, design approaches and implementation possibilities.",
        "Analysed project requirements and organised development tasks.",
        "Explored and refined website designs, layouts and UI components using AI-generated suggestions.",
        "Used AI-assisted workflows to develop website functionality.",
        "Identified and resolved development issues through AI-assisted debugging.",
        "Worked with testing and deployment concepts as part of the website development workflow.",
        "Improved development outputs through iterative refinement and feedback.",
      ],
    },

    {
      id: "implementations",
      title: "Practical implementations",
      status: "documented",
      items: [
        "Furniqo: A premium furniture e-commerce platform with interactive 3D product visualization.",
        "Explored AI-assisted approaches to website research, requirement analysis, planning, design and web development.",
        "Worked with modern frontend technologies and interactive e-commerce functionality.",
        "Applied prompt engineering techniques to support different stages of the website development process.",
      ],
    },

    {
      id: "skills",
      title: "Skills acquired",
      status: "derived",
      items: [
        "Prompt engineering for web development.",
        "AI-assisted website research and requirement analysis.",
        "Development planning and task breakdown.",
        "UI design exploration and refinement.",
        "AI-assisted coding and debugging.",
        "Understanding React-based application development.",
        "Exposure to interactive 3D web experiences.",
        "Website testing and troubleshooting.",
        "Understanding of website deployment workflows.",
        "Iterative development and quality improvement.",
      ],
    },

    {
      id: "learnings",
      title: "Technical learnings",
      status: "derived",
      items: [
        "Learned how AI tools can support the website development lifecycle, from initial research to deployment.",
        "Understood the importance of providing clear context and structured prompts to obtain useful development outputs.",
        "Gained practical exposure to reviewing and refining AI-generated code rather than relying on generated results without verification.",
        "Learned how iterative testing and debugging contribute to application reliability and functionality.",
        "Understood the balance between development speed, efficiency, code quality, reliability and maintainability.",
        "Explored the relationship between React, state management, API communication and interactive user interfaces.",
        "Developed an understanding of how Three.js can be integrated into React applications for interactive 3D experiences.",
      ],
    },

    {
  id: "challenges",
  title: "Challenges and solutions",
  status: "derived",
  items: [
    "Interactive 3D product visualization — Presenting furniture in an engaging 3D format requires careful integration of 3D assets with the website interface. This can be addressed through a structured 3D rendering setup and optimized model loading.",

    "3D performance optimization — Detailed 3D models can affect loading speed and rendering performance. Optimizing model complexity, asset sizes and loading behavior helps maintain a smoother browsing experience.",

    "Responsive user interface — Furniture product pages need to remain usable across desktop, tablet and mobile screens. A responsive layout and adaptable product-viewing controls help maintain consistency across devices.",

    "Product presentation and usability — Combining product information, imagery and interactive features can make interfaces feel crowded. Clear content hierarchy and intuitive navigation help users explore products more easily.",

    "E-commerce interface consistency — Product listings, product details and shopping-related interfaces need a consistent visual language. Reusable UI components and shared styling patterns help maintain a cohesive experience.",

    "Cross-device interaction testing — Interactive elements may behave differently across browsers and screen sizes. Testing navigation, product interactions and layout behavior across devices helps identify and resolve compatibility issues."
  ],
},

    {
      id: "development",
      title: "Professional development",
      status: "derived",
      items: [
        "Gained practical exposure to AI-assisted web development workflows.",
        "Developed a better understanding of the relationship between project requirements, implementation and testing.",
        "Improved the ability to use AI tools as development assistants while reviewing and validating their outputs.",
      ],
    },

    {
      id: "relevance",
      title: "Career relevance",
      status: "derived",
      items: [
        "Relevant to entry-level web development roles involving AI-assisted development tools.",
        "Provides foundational experience applicable to software testing, debugging and quality assurance workflows.",
        "Demonstrates practical exposure to prompt engineering and modern AI-assisted software development practices.",
      ],
    },

    {
      id: "certificate",
      title: "Certificate",
      status: "documented",
      items: [
        "Prompt Engineering – Web Development, ProEdge Learning, June 2026.",
      ],
    },
  ] satisfies Chapter[],
};

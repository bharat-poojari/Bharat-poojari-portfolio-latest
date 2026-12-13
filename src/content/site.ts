
import type { Metadata } from "next";

/* =========================================================
   1. SITE IDENTITY & GLOBAL CONFIGURATION
========================================================= */

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://bharat-poojari.vercel.app"
).replace(/\/+$/, "");

export const site = {
  name: "Bharat Chandru Poojari",
  shortName: "Bharat Poojari",
  firstName: "Bharat",
  lastName: "Poojari",

  url: baseUrl,
  locale: "en_IN",
  language: "en",

  title:
    "Bharat Poojari | Frontend Developer, React.js & Node.js",

  professionalTitle:
    "Frontend Developer | React.js | Node.js | QA & Software Testing",

  designation: "BCA Graduate",

  location: {
    city: "Sirsi",
    district: "Uttara Kannada",
    state: "Karnataka",
    country: "India",
    postalCode: "581358",
    display: "Sirsi, Karnataka, India",
  },

  contact: {
    phone: "8073750997",
    phoneInternational: "+918073750997",
    email: "bharatp0316@gmail.com",
    whatsapp: "https://wa.me/918073750997",
  },

  assets: {
    logo: "/images/logo.webp",
    photo: "/images/bharat.webp",
    resume: "/docs/Bharat_Poojari_Resume.pdf",
    favicon: "/icon.svg",
  },

  careerObjective:
    "Seeking an entry-level opportunity in frontend development, web development, software development or quality assurance and software testing.",

  summary:
    "BCA graduate with a foundation in programming, web development and software engineering. Experienced in building and deploying web applications using JavaScript, React.js and Node.js, with practical exposure to AI-assisted development, testing, debugging and application improvement.",

  introduction:
    "I am a computer applications graduate interested in building functional, accessible and reliable web applications. I work with modern JavaScript technologies and use AI-assisted development tools to support research, implementation, debugging and iterative improvement.",

  specializations: [
    "Frontend Development",
    "Web Application Development",
    "React.js",
    "Node.js",
    "JavaScript",
    "Software Testing",
    "Quality Assurance",
    "AI-Assisted Development",
    "Prompt Engineering",
  ],

  languages: [
    {
      name: "Kannada",
      proficiency: "Native",
    },
    {
      name: "English",
      proficiency: "Professional Working Proficiency",
    },
    {
      name: "Hindi",
      proficiency: "Intermediate",
    },
  ],

  availability: {
    employment: "Open to entry-level opportunities",
    preferredRoles: [
      "Frontend Developer",
      "Junior Web Developer",
      "React.js Developer",
      "Junior Software Developer",
      "Software Tester",
      "QA Tester",
    ],
  },

  copyright: {
    holder: "Bharat Chandru Poojari",
    startYear: 2026,
    text: "All rights reserved.",
  },
} as const;


/* =========================================================
   2. SEARCH ENGINE OPTIMIZATION
========================================================= */

export const seo = {
  title: site.title,

  description:
    "Explore the portfolio of Bharat Chandru Poojari, a BCA graduate from Karnataka interested in frontend development, React.js, Node.js, JavaScript, web application development, software testing and quality assurance.",

  keywords: [
    "Bharat Chandru Poojari",
    "Bharat Poojari",
    "Bharat Poojari portfolio",
    "Frontend Developer",
    "Junior Frontend Developer",
    "Web Developer",
    "React.js Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "BCA Graduate",
    "Software Development",
    "Web Application Development",
    "Software Testing",
    "Quality Assurance",
    "QA Tester",
    "Manual Testing",
    "AI-Assisted Development",
    "Prompt Engineering",
    "Developer Portfolio",
    "Sirsi Karnataka Developer",
  ],

  canonical: baseUrl,

  author: site.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website" as const,
    locale: "en_IN",
    siteName: site.name,
    title: site.title,
    description:
      "Personal portfolio of Bharat Poojari, showcasing web development, technical skills, education, internship experience and projects.",
    url: baseUrl,
    images: [
      {
        url: site.assets.photo,
        alt: "Bharat Chandru Poojari - Professional Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image" as const,
    title: site.title,
    description:
      "Frontend development, React.js, Node.js, web applications and software testing.",
    images: [site.assets.photo],
  },
} as const;


/* =========================================================
   3. NEXT.JS GLOBAL METADATA
========================================================= */

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: seo.title,
    template: "%s | Bharat Poojari",
  },

  description: seo.description,
  applicationName: site.name,

  keywords: [...seo.keywords],

  authors: [
    {
      name: site.name,
      url: baseUrl,
    },
  ],

  creator: site.name,
  publisher: site.name,

  alternates: {
    canonical: "/",
  },

  robots: seo.robots,

  openGraph: {
    type: seo.openGraph.type,
    locale: seo.openGraph.locale,
    siteName: seo.openGraph.siteName,
    title: seo.openGraph.title,
    description: seo.openGraph.description,
    url: seo.openGraph.url,
    images: [...seo.openGraph.images],
  },

  twitter: {
    card: seo.twitter.card,
    title: seo.twitter.title,
    description: seo.twitter.description,
    images: [...seo.twitter.images],
  },

  icons: {
    icon: site.assets.favicon,
  },

  category: "technology",
};


/* =========================================================
   4. SOCIAL PROFILES
========================================================= */

export const socials = [
  {
    id: "github",
    label: "GitHub",
    username: "bharat-poojari",
    href: "https://github.com/bharat-poojari",
    type: "professional",
    description: "Source code, repositories and development projects.",
  },

  {
    id: "linkedin",
    label: "LinkedIn",
    username: "bharat-poojari-397618359",
    href: "https://linkedin.com/in/bharat-poojari-397618359",
    type: "professional",
    description: "Professional profile and career information.",
  },

  {
    id: "kaggle",
    label: "Kaggle",
    username: "bharatpoojari03",
    href: "https://www.kaggle.com/bharatpoojari03",
    type: "professional",
    description: "Data science and machine learning projects.",
  },

  {
    id: "instagram",
    label: "Instagram",
    username: "bharat_x_16",
    href: "https://instagram.com/bharat_x_16",
    type: "personal",
    description: "Personal social profile.",
  },
] as const;


/* =========================================================
   5. CONTACT CHANNELS
========================================================= */

export const contactChannels = [
  {
    id: "email",
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    description: "For professional enquiries and opportunities.",
  },

  {
    id: "phone",
    label: "Phone",
    value: site.contact.phoneInternational,
    href: `tel:${site.contact.phoneInternational}`,
    description: "Direct contact.",
  },

  {
    id: "whatsapp",
    label: "WhatsApp",
    value: site.contact.phoneInternational,
    href: site.contact.whatsapp,
    description: "Direct messaging.",
  },
] as const;


/* =========================================================
   6. MAIN NAVIGATION
========================================================= */

export const nav = [
  {
    href: "/",
    label: "Home",
    title: "Home",
  },
  {
    href: "/about",
    label: "About",
    title: "About Bharat Poojari",
  },
  {
    href: "/education",
    label: "Education",
    title: "Academic Qualifications",
  },
  {
    href: "/experience",
    label: "Experience",
    title: "Professional Experience",
  },
  {
    href: "/skills",
    label: "Skills",
    title: "Technical Skills",
  },
  {
    href: "/projects",
    label: "Projects",
    title: "Development Projects",
  },
  {
    href: "/certifications",
    label: "Certifications",
    title: "Professional Certifications",
  },
  {
    href: "/contact",
    label: "Contact",
    title: "Contact Bharat Poojari",
  },
] as const;


/* =========================================================
   7. PORTFOLIO EVOLUTION & DEVELOPMENT HISTORY
========================================================= */

export const evolution = [
  {
    id: "version-1",
    version: "01",
    name: "The First System",
    host: "bharat-poojari-1.vercel.app",
    url: "https://bharat-poojari-1.vercel.app",

    period: "Initial portfolio",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    description:
      "The original portfolio built using core web technologies.",

    highlights: [
      "Hand-written HTML, CSS and JavaScript.",
      "Terminal-style welcome widget.",
      "Built-in document and certificate viewers.",
      "Basic portfolio navigation and content presentation.",
    ],

    note:
      "The first implementation focused on core web development and interactive portfolio functionality.",
  },

  {
    id: "version-2",
    version: "02",
    name: "The Anime Arc",
    host: "bharat-poojari-2.vercel.app",
    url: "https://bharat-poojari-2.vercel.app",

    period: "Experimental portfolio",

    technologies: [
      "Next.js",
      "TypeScript",
      "Three.js",
    ],

    description:
      "An experimental portfolio exploring immersive visual presentation and interactive storytelling.",

    highlights: [
      "Next.js-based application architecture.",
      "TypeScript for structured development.",
      "Three.js experimentation.",
      "Chapter-based navigation and storytelling.",
      "Origin, Codex, Campaigns and Training Arc sections.",
    ],

    note:
      "This version explored more advanced frontend technologies and interactive visual experiences.",
  },

  {
    id: "version-3",
    version: "03",
    name: "The Editorial Cut",
    host: "bharat-poojari-3.vercel.app",
    url: "https://bharat-poojari-3.vercel.app",

    period: "Award Winning Portfolio Style",

    technologies: [
      "Next.js",
      "TypeScript",
      "React.js",
      "Modern CSS",
    ],

    description:
      "A refined professional portfolio focused on readability, structured content, selected projects and technical presentation.",

    highlights: [
      "Professional editorial-style presentation.",
      "Selected development projects.",
      "Organised technology ecosystem.",
      "Developer lab terminal.",
      "Structured education and experience sections.",
      "Centralised website configuration.",
    ],

    note:
      "The current direction prioritises usability, professional presentation, maintainability and clear communication of technical experience.",
  },

{
  id: "version-4",
  version: "04",
  name: "The Interactive Portfolio",
  host: "bharat-poojari.vercel.app",
  url: "https://bharat-poojari.vercel.app",

  period: "Latest Version – Interactive Professional Portfolio",

  technologies: [
    "Next.js",
    "TypeScript",
    "React.js",
    "Tailwind CSS",
    "Lucide React",
  ],

  description:
    "The latest iteration of my personal portfolio, designed to present my development journey, technical skills, projects, education and experience through a polished, responsive and interactive interface.",

  highlights: [
    "Refined editorial-inspired visual presentation.",
    "Interactive project showcase with live search and category filters.",
    "Responsive project cards with image previews and smooth transitions.",
    "Structured education, experience and certification sections.",
    "Organised technology ecosystem and skills presentation.",
    "Developer lab and portfolio evolution showcase.",
    "Centralised website content and configuration.",
    "Improved navigation, accessibility and mobile usability.",
    "SEO-focused metadata and structured website content.",
  ],

  note:
    "The latest version focuses on creating a more engaging and accessible portfolio experience through interactive components, responsive layouts, maintainable content architecture and clear presentation of technical work.",
},
] as const;


/* =========================================================
   8. WEBSITE STRUCTURE
========================================================= */

export const website = {
  type: "Personal Developer Portfolio",

  owner: site.name,

  primaryPurpose:
    "Present professional background, academic qualifications, technical skills, projects and career interests.",

  sections: [
    "Professional Introduction",
    "About",
    "Education",
    "Experience",
    "Technical Skills",
    "Projects",
    "Certifications",
    "Portfolio Evolution",
    "Contact",
  ],

  primaryAudience: [
    "Recruiters",
    "Hiring Managers",
    "Technical Interviewers",
    "Software Development Teams",
    "Professional Networks",
  ],

  primaryActions: [
    {
      label: "Explore Projects",
      href: "/projects",
    },
    {
      label: "View Resume",
      href: site.assets.resume,
    },
    {
      label: "Contact Me",
      href: "/contact",
    },
  ],
} as const;


/* =========================================================
   9. STRUCTURED DATA - PERSON & WEBSITE
========================================================= */

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: site.name,
      alternateName: site.shortName,
      givenName: site.firstName,
      familyName: site.lastName,
      url: baseUrl,
      image: new URL(site.assets.photo, baseUrl).toString(),
      email: site.contact.email,
      telephone: site.contact.phoneInternational,
      jobTitle: site.professionalTitle,
      description: seo.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.state,
        postalCode: site.location.postalCode,
        addressCountry: "IN",
      },
      knowsAbout: [...site.specializations],
      sameAs: socials.map((social) => social.href),
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: site.name,
      alternateName: site.shortName,
      url: baseUrl,
      description: seo.description,
      inLanguage: site.language,
      publisher: {
        "@id": `${baseUrl}/#person`,
      },
    },
  ],
} as const;


/* =========================================================
   10. FOOTER CONFIGURATION
========================================================= */

export const footer = {
  name: site.name,

  description:
    "Personal portfolio showcasing education, development projects, technical skills and professional experience.",

  copyright: `© ${site.copyright.startYear} ${site.copyright.holder}. ${site.copyright.text}`,

  links: [
    {
      label: "GitHub",
      href: socials[0].href,
    },
    {
      label: "LinkedIn",
      href: socials[1].href,
    },
    {
      label: "Email",
      href: `mailto:${site.contact.email}`,
    },
  ],
} as const;

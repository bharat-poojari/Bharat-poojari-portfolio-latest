export const site = {
  name: "Bharat Chandru Poojari",
  short: "Bharat Poojari",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bharat-poojari.vercel.app",
  title: "Frontend Development | QA & Software Testing | Node.js & React.js",
  direction: "Seeking an entry-level opportunity in software development, web development or QA/testing.",
  summary:
    "BCA graduate with a strong foundation in web development and software fundamentals. I build and deploy web applications with JavaScript, React.js and Node.js, and I test and debug what I build.",
  location: "Sirsi, Karnataka, India – 581358",
  phone: "8073750997",
  phoneIntl: "+918073750997",
  email: "bharatp0316@gmail.com",
  resume: "/docs/Bharat_Poojari_Resume.pdf",
  photo: "/images/bharat.webp",
  languages: ["Kannada (native)", "English (professional working proficiency)", "Hindi (intermediate)"],
} as const;

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/bharat-poojari", handle: "bharat-poojari" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/bharat-poojari-397618359", handle: "bharat-poojari-397618359" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/bharat_x_16", handle: "bharat_x_16" },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/918073750997", handle: "+91 80737 50997" },
] as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/education", label: "Education" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
] as const;

export const evolution = [
  { url: "https://bharat-poojari-site.vercel.app", host: "bharat-poojari-site.vercel.app", name: "The first system", note: "Hand-written HTML, CSS and JavaScript, with a terminal-style welcome widget and built-in document and certificate viewers." },
  { url: "https://bharat-poojari-portfolio.vercel.app", host: "bharat-poojari-portfolio.vercel.app", name: "The anime arc", note: "A Next.js, TypeScript and Three.js experiment that told the story in chapters: Origin, Codex, Campaigns, Training Arc." },
  { url: "https://bharat-poojari.vercel.app", host: "bharat-poojari.vercel.app", name: "The editorial cut", note: "A quieter direction: selected work, a technology ecosystem and a developer lab terminal." },
] as const;

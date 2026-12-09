import type { Doc } from "./education";
export type Certification = {
  id: string; title: string; issuer: string; date: string; category: "AI" | "Web" | "Networking";
  credentialId?: string; verify?: string; document?: Doc;
  objectives: string; topics: string[]; skills: string[]; applications: string; relevance: string;
};
export const certifications: Certification[] = [
  {
    id: "prompt-engineering", title: "Prompt Engineering – Web Development", issuer: "ProEdge Learning", date: "June 2026", category: "AI",
    objectives: "Use prompt engineering to build and refine websites and web applications.",
    topics: ["Prompting AI tools for layouts and components", "AI-assisted debugging"],
    skills: ["Prompt Engineering", "AI-assisted development"],
    applications: "Applied during the internship and while building OffyAI.",
    relevance: "Follows the March to May 2026 internship with the same organization.",
  },
  {
    id: "frontend", title: "Frontend Developer Certification", issuer: "SIDH & Reliance Foundation Skilling Academy", date: "July 2025", category: "Web",
    document: { label: "Front-end Web Development certificate", images: ["/images/docs/frontend-1.webp"], download: "/docs/frontend-certificate.pdf", note: "Course completed 19 July 2025, 8 hours. Authorized through Skill India Digital Hub; the QR code on the certificate verifies it." },
    objectives: "Complete the online Front-end Web Development skilling course.",
    topics: ["Front-end web development"], skills: ["HTML5", "CSS3", "JavaScript"],
    applications: "Building responsive interfaces such as PrimeNews and the portfolio sites.",
    relevance: "Supports frontend and web development roles.",
  },
  {
    id: "iot", title: "IoT Network Specialist", issuer: "SIDH & Reliance Foundation Skilling Academy", date: "July 2025", category: "Networking",
    credentialId: "RFSA000252147",
    document: { label: "IoT-Network Specialist certificate", images: ["/images/docs/iot-1.webp"], download: "/docs/iot-certificate.pdf", note: "Date of completion: 19 July 2025." },
    objectives: "Complete the IoT-Network Specialist Certificate Programme.",
    topics: ["Internet of Things networking"], skills: ["IoT networking fundamentals"],
    applications: "Complements the Computer Networks coursework in the BCA.",
    relevance: "Adds networking context to application development and testing.",
  },
];

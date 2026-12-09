export type Chapter = { id: string; title: string; status: "documented" | "derived" | "pending"; items: string[] };

export const experience = {
  organization: "ProEdge Learning",
  parent: "A VisionPro Ventures Pvt. Ltd.",
  role: "Prompt Engineering Intern",
  duration: "March 2026 – May 2026",
  months: ["March 2026", "April 2026", "May 2026"],
  chapters: [
    { id: "organization", title: "Organization", status: "documented", items: ["ProEdge Learning, A VisionPro Ventures Pvt. Ltd."] },
    { id: "details", title: "Internship details", status: "documented", items: ["Role: Prompt Engineering Intern.", "Duration: March 2026 to May 2026.", "Focus: Prompt Engineering for web development."] },
    { id: "responsibilities", title: "Role and responsibilities", status: "documented", items: [
      "Used Claude and other AI tools to develop modern, responsive websites and web applications.",
      "Applied prompt engineering to generate and refine layouts, components and functionality.",
      "Used AI-assisted workflows to identify, troubleshoot and resolve coding issues.",
      "Independently developed OffyAI, a desktop application.",
      "Explored AI-powered approaches to streamline development tasks and improve code quality." ] },
    { id: "objectives", title: "Objectives", status: "derived", items: ["Gain practical experience of AI-assisted application development and testing workflows."] },
    { id: "tools", title: "Tools and technologies", status: "derived", items: ["Claude and other AI tools.", "OffyAI stack: JavaScript, Electron, React.js, Node.js, llama.cpp, GGUF, Hugging Face API."] },
    { id: "work", title: "Work performed", status: "documented", items: ["Generating and refining website layouts and components through prompts.", "Debugging and troubleshooting with AI assistance."] },
    { id: "implementations", title: "Practical implementations", status: "documented", items: ["OffyAI: a Windows desktop application for running local Large Language Models."] },
    { id: "skills", title: "Skills acquired", status: "derived", items: ["Prompt engineering.", "AI-assisted debugging.", "Application functionality testing."] },
    { id: "learnings", title: "Technical learnings", status: "derived", items: ["Practical exposure to AI-assisted application development and testing workflows."] },
    { id: "challenges", title: "Challenges and solutions", status: "pending", items: [] },
    { id: "development", title: "Professional development", status: "derived", items: ["Took a project, OffyAI, from idea to a working desktop application independently."] },
    { id: "relevance", title: "Career relevance", status: "derived", items: ["Directly relevant to entry-level web development and QA roles that use AI-assisted workflows."] },
    { id: "certificate", title: "Certificate", status: "documented", items: ["Prompt Engineering – Web Development, ProEdge Learning, June 2026. The certificate file has not been added to this site yet."] },
  ] satisfies Chapter[],
};

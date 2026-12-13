import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { certifications } from "@/content/certifications";

export type Entry = { type: string; title: string; href: string; text: string };

export const index: Entry[] = [
  ...projects.map((p) => ({ type: "Project", title: p.name, href: `/projects/${p.slug}`, text: [p.category, p.tagline, ...p.stack, ...p.features.map((f) => f.name)].join(" ") })),
  ...skills.map((s) => ({ type: "Skill", title: s.name, href: `/skills?skill=${s.id}`, text: [s.category, s.overview, s.purpose].join(" ") })),
  ...education.map((e) => ({ type: "Education", title: e.degree, href: `/education?level=${e.id}`, text: [e.short, e.institution, e.board, ...e.academicProfile.subjects].join(" ") })),
  { type: "Experience", title: `${experience.role}, ${experience.organization}`, href: "/experience", text: experience.chapters.flatMap((c) => c.items).join(" ") },
  ...certifications.map((c) => ({ type: "Certification", title: c.title, href: `/certifications#${c.id}`, text: [c.issuer, c.category, ...c.skills].join(" ") })),
];

/** Every word must match somewhere; title matches rank first. */
export function search(query: string, limit = 8): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .map((e) => {
      const title = e.title.toLowerCase();
      const all = `${title} ${e.type} ${e.text}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return null;
      const score = words.reduce((n, w) => n + (title.startsWith(w) ? 3 : title.includes(w) ? 2 : 0), 0);
      return { e, score };
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

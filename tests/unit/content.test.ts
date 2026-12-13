import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { projects, relatedProjects } from "@/content/projects";
import { skills } from "@/content/skills";
import { education } from "@/content/education";
import { certifications } from "@/content/certifications";
import { site } from "@/content/site";
import { index, search } from "@/lib/search";

const file = (p: string) =>
  existsSync(join(process.cwd(), "public", p.replace(/^[/\\]/, "")));

describe("content integrity", () => {
  it("references only files that exist", () => {
    const refs = [site.assets.photo, site.assets.resume,
      ...projects.flatMap((p) => p.shots.map((s) => s.src)),
      ...[...education, ...certifications].flatMap((x) => (x.document ? [...x.document.images, x.document.download!] : []))];
    expect(refs.filter((r) => r.startsWith("/") && !file(r))).toEqual([]);
  });
  it("has the required project routes with unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toEqual(expect.arrayContaining(["offyai", "furniqo", "primenews", "codepolish"]));
  });
  it("links skills only to real skills and projects", () => {
    const ids = new Set(skills.map((s) => s.id));
    for (const s of skills) {
      expect(s.related.filter((r) => !ids.has(r))).toEqual([]);
      expect(s.evidence.every((item) => item.projectId && item.projectName)).toBe(true);
    }
  });
  it("matches the résumé figures", () => {
    expect(education.map((e) => e.result.value)).toEqual(["93.76%", "88.33%", "9.02 / 10"]);
  });
  it("keeps marksheet tables consistent with their stated totals", () => {
    const total = (id: string) =>
      education.find((e) => e.id === id)!.performance.marks!.reduce((n, m) => n + m.obtained, 0);
    expect(total("sslc")).toBe(586);
    expect(total("puc")).toBe(530);
  });
  it("never lists a related project as itself", () => {
    for (const p of projects) expect(relatedProjects(p)).not.toContain(p);
  });
});

describe("search", () => {
  it("returns nothing for an empty query", () => expect(search("   ")).toEqual([]));
  it("ranks a title match first", () => expect(search("offyai")[0].href).toBe("/projects/offyai"));
  it("requires every word", () => expect(search("react zzzz")).toEqual([]));
  it("covers every content type", () => {
    expect(new Set(index.map((e) => e.type))).toEqual(new Set(["Project", "Skill", "Education", "Experience", "Certification"]));
  });
});

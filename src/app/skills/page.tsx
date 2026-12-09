import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/PageHead";
import SkillsExplorer from "@/components/SkillsExplorer";

export const metadata: Metadata = { title: "Skills", description: "Technologies, where each one is used and how they connect.", alternates: { canonical: "/skills" } };

export default function Page() {
  return (
    <>
      <PageHead chapter="Codex" title="Skills" lede="No percentage bars. Each technology shows what it is for and where you can check that I have used it." />
      <Suspense fallback={<p className="shell mt-10 min-h-screen text-muted" role="status">Loading skill map…</p>}><SkillsExplorer /></Suspense>
    </>
  );
}

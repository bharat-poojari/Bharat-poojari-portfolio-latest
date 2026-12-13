
import type { Metadata } from "next";
import { Suspense } from "react";

import PageHead from "@/components/PageHead";
import SkillsExplorer from "@/components/SkillsExplorer";

export const metadata: Metadata = {
  title: "Skills & Technologies",
  description:
    "Explore my technical skills, technologies, practical applications, and the projects where I have used them.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Skills & Technologies",
    description:
      "Explore the technologies I work with, how they connect, and where I have applied them in projects.",
    type: "website",
    url: "/skills",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function SkillsLoading() {
  return (
    <section
      className="shell min-h-[60vh] pt-8"
      aria-label="Loading skills"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">
        Loading skill explorer…
      </span>

      <div className="mb-6 flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-9 w-24 animate-pulse rounded-full border border-line bg-panel"
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-h-[360px] animate-pulse rounded-2xl border border-line bg-panel sm:min-h-[460px]" />

        <div className="space-y-4">
          <div className="h-48 animate-pulse rounded-2xl border border-line bg-panel" />
          <div className="h-40 animate-pulse rounded-2xl border border-line bg-panel" />
        </div>
      </div>
    </section>
  );
}

export default function SkillsPage() {
  return (
    <main>
      <PageHead
        chapter="Codex"
        title="Skills"
        tone="blue"
        lede="Explore the technologies I use, what I build with them, and where you can find evidence of that experience."
      />

      <Suspense fallback={<SkillsLoading />}>
        <SkillsExplorer />
      </Suspense>
    </main>
  );
}


import type { Metadata } from "next";
import { Suspense } from "react";

import PageHead from "@/components/PageHead";
import EducationExplorer from "@/components/EducationExplorer";

export const metadata: Metadata = {
  title: "Education | Academic Journey",
  description:
    "Explore my BCA, PUC, and SSLC qualifications, academic achievements, marks, and supporting documents.",

  alternates: {
    canonical: "/education",
  },

  openGraph: {
    title: "Education | Academic Journey",
    description:
      "Explore my academic qualifications, achievements, and educational milestones.",
    type: "website",
    url: "/education",
  },

  robots: {
    index: true,
    follow: true,
  },
};

function EducationLoading() {
  return (
    <section className="shell mt-5 min-h-[50vh]" role="status">
      <div className="animate-pulse">
        <div className="h-5 w-40 rounded bg-panel" />

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="h-16 rounded-xl bg-panel" />
          <div className="h-16 rounded-xl bg-panel" />
          <div className="h-16 rounded-xl bg-panel" />
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="min-h-[240px] rounded-2xl border border-line bg-panel" />
          <div className="min-h-[240px] rounded-2xl border border-line bg-panel" />
        </div>
      </div>

      <span className="sr-only">Loading academic journey…</span>
    </section>
  );
}

export default function EducationPage() {
  return (
    <main className="w-full">
      <PageHead
        chapter="Training arc"
        title="Education"
        lede="My academic journey spans SSLC, PUC, and BCA, highlighting my qualifications, achievements, and learning milestones."
      />

      <Suspense fallback={<EducationLoading />}>
        <EducationExplorer />
      </Suspense>
    </main>
  );
}

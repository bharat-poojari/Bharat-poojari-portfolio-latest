import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/PageHead";
import EducationExplorer from "@/components/EducationExplorer";

export const metadata: Metadata = { title: "Education", description: "BCA, PUC and SSLC with marks and documents.", alternates: { canonical: "/education" } };

export default function Page() {
  return (
    <>
      <PageHead chapter="Training arc" title="Education" lede="Three stages, from school in Bisalakoppa to a BCA in Chipgi. Pick a milestone to open its record." />
      <Suspense fallback={<p className="shell mt-10 min-h-screen text-muted" role="status">Loading academic journey…</p>}><EducationExplorer /></Suspense>
    </>
  );
}

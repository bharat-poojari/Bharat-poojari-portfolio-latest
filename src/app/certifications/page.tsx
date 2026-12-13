
import type { Metadata } from "next";

import PageHead from "@/components/PageHead";
import CertGallery from "@/components/CertGallery";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Explore my certifications in Prompt Engineering, Frontend Development, and IoT Network Specialization.",
  alternates: {
    canonical: "/certifications",
  },
};

export default function CertificationsPage() {
  return (
    <main>
      <PageHead
        chapter="Artifact vault"
        title="Certifications"
        lede="Explore my learning achievements and certifications. Open any certificate to view it in detail, zoom in, or download it."
      />

      <CertGallery />
    </main>
  );
}

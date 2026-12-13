
import PageHead from "@/components/PageHead";
import CertGallery from "@/components/CertGallery";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Certifications",
  description:
    "View Bharat Poojari's certifications in Excel and MIS reporting, prompt engineering, frontend development, and IoT networking.",
  path: "/certifications",
});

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

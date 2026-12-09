import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import CertGallery from "@/components/CertGallery";

export const metadata: Metadata = { title: "Certifications", description: "Prompt Engineering, Frontend Developer and IoT Network Specialist certificates.", alternates: { canonical: "/certifications" } };

export default function Page() {
  return (<><PageHead chapter="Artifact vault" title="Certifications" lede="Open a certificate to view it full screen, zoom in or download it." /><CertGallery /></>);
}

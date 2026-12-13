
import ExperienceClient from "@/components/ExperienceClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Professional Experience",
  description:
    "Review Bharat Poojari's professional experience, including a prompt engineering internship at ProEdge Learning.",
  path: "/experience",
});

export default function Page() {
  return <ExperienceClient />;
}

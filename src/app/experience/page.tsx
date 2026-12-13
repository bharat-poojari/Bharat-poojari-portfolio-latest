
import type { Metadata } from "next";
import ExperienceClient from "@/components/ExperienceClient";

export const metadata: Metadata = {
  title: "Experience",
  description: "Prompt Engineering internship at ProEdge Learning.",
  alternates: {
    canonical: "/experience",
  },
};

export default function Page() {
  return <ExperienceClient />;
}

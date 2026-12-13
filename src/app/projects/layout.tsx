import type { ReactNode } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Web Development Projects",
  description:
    "Explore Bharat Poojari's web development projects, including React, Node.js, AI, productivity, and frontend applications.",
  path: "/projects",
});

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

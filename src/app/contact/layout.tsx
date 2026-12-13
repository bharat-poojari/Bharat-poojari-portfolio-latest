import type { ReactNode } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Bharat Poojari",
  description:
    "Contact Bharat Poojari about frontend development, web projects, QA, software testing, or professional opportunities.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

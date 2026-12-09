import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import ContactForm from "@/components/ContactForm";
import { site, socials } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Email, phone, WhatsApp, LinkedIn, GitHub and Instagram.", alternates: { canonical: "/contact" } };

const channels = [
  { label: "Email", handle: site.email, href: `mailto:${site.email}` },
  { label: "Phone", handle: site.phone, href: `tel:${site.phoneIntl}` },
  ...socials,
];

export default function Page() {
  return (
    <>
      <PageHead chapter="Next arc" title="Contact" tone="violet" lede={site.direction} />
      <div className="shell mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <ul className="h-fit border-t border-line">
          {channels.map((c) => (
            <li key={c.label} className="border-b border-line">
              <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex flex-wrap justify-between gap-2 py-4 hover:text-blue">
                <span className="font-display text-lg font-semibold">{c.label}</span><span className="break-all text-muted">{c.handle}</span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </>
  );
}

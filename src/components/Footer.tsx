import Link from "next/link";
import { nav, site, socials } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="shell grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{site.name}</p>
          <p className="mt-2 text-sm text-muted">{site.location}</p>
          <p className="mt-2 text-sm"><a className="link py-1" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="text-sm"><a className="link py-1" href={`tel:${site.phoneIntl}`}>{site.phone}</a></p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {nav.map((n) => <li key={n.href}><Link className="text-muted hover:text-text" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <ul className="flex flex-wrap content-start gap-2 md:justify-end">
          {socials.map((s) => <li key={s.id}><a className="chip hover:text-text" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
        </ul>
      </div>
    </footer>
  );
}

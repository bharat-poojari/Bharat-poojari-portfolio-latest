import Link from "next/link";

type Crumb = { href: string; label: string };
export default function PageHead({ chapter, title, lede, crumbs = [], tone = "blue", children }: { chapter: string; title: string; lede: string; crumbs?: Crumb[]; tone?: "blue" | "violet"; children?: React.ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-40" />
      <div aria-hidden="true" className={`drift absolute -right-24 -top-32 -z-10 size-96 rounded-full opacity-20 blur-3xl ${tone === "blue" ? "bg-blue" : "bg-violet"}`} />
      <div className="shell py-12 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="hover:text-text">Home</Link></li>
            {crumbs.map((c) => <li key={c.href}>/ <Link href={c.href} className="hover:text-text">{c.label}</Link></li>)}
            <li aria-current="page">/ {title}</li>
          </ol>
        </nav>
        <p className={`mb-3 text-sm font-semibold ${tone === "blue" ? "text-blue" : "text-violet"}`}>{chapter}</p>
        <h1 className="h1">{title}</h1>
        <p className="lede mt-5">{lede}</p>
        {children}
      </div>
    </div>
  );
}

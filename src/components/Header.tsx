"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { nav, site } from "@/content/site";
import SearchDialog from "./SearchDialog";

const subscribeTheme = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
};

export default function Header() {
  const path = usePathname();
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme ?? "dark", () => "dark");
  const open = menuFor === path; // navigating closes the menu

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); }
      if (e.key === "Escape") setMenuFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  const links = nav.map((item) => {
    const active = path === item.href || path.startsWith(`${item.href}/`);
    return (
      <li key={item.href}>
        <Link href={item.href} aria-current={active ? "page" : undefined}
          className={`block rounded-full px-3 py-2 text-sm ${active ? "bg-surface-2 text-text" : "text-muted hover:text-text"}`}>
          {item.label}
        </Link>
      </li>
    );
  });
  const icon = "grid size-11 place-items-center rounded-full border border-line cursor-pointer hover:border-blue";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link href="/" className="font-display text-lg font-bold">
          BCP<span className="text-blue">.</span><span className="sr-only"> {site.short}, home</span>
        </Link>
        <nav aria-label="Primary" className="hidden lg:block"><ul className="flex gap-1">{links}</ul></nav>
        <div className="flex gap-2">
          <button type="button" className={icon} onClick={() => setSearching(true)} aria-label="Search the portfolio"><Search size={18} /></button>
          <button type="button" className={icon} onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className={`${icon} lg:hidden`} onClick={() => setMenuFor(open ? null : path)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line lg:hidden"><ul className="shell grid grid-cols-2 gap-1 py-3">{links}</ul></nav>}
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
    </header>
  );
}

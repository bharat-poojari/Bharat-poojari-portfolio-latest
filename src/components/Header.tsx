
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";

import { nav, site } from "@/content/site";
import SearchDialog from "./SearchDialog";

/* -------------------------------------------
   Theme subscription
------------------------------------------- */

const subscribeTheme = (callback: () => void) => {
  const observer = new MutationObserver(callback);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
};

const getThemeSnapshot = () =>
  document.documentElement.dataset.theme ?? "dark";

const getServerThemeSnapshot = () => "dark";

/* -------------------------------------------
   Header
------------------------------------------- */

export default function Header() {
  const pathname = usePathname();

  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");

  const currentTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  /* -------------------------------------------
     Platform initialization
  ------------------------------------------- */

  useEffect(() => {
    const isMac =
      /Mac|iPhone|iPad|iPod/i.test(navigator.platform);

    setShortcut(isMac ? "⌘ K" : "Ctrl K");
  }, []);

  useEffect(() => {
    const openSearch = () => setSearchOpen(true);

    window.addEventListener("portfolio:open-search", openSearch);

    return () => {
      window.removeEventListener("portfolio:open-search", openSearch);
    };
  }, []);

  /* -------------------------------------------
     Active navigation
  ------------------------------------------- */

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";

      return (
        pathname === href ||
        pathname.startsWith(`${href}/`)
      );
    },
    [pathname]
  );

  /* -------------------------------------------
     Scroll direction detection

     Scroll down: hide header.
     Scroll up: show header.
     Near top: always show header.
  ------------------------------------------- */

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const previousY = lastScrollY.current;
      const difference = currentY - previousY;

      setScrolled(currentY > 12);

      // Always show the header near the top.
      if (currentY < 80) {
        setHidden(false);
      } else if (!menuOpen && !searchOpen) {
        // Ignore tiny movements to prevent flickering.
        if (difference > 5) {
          // Scrolling down: hide.
          setHidden(true);
        } else if (difference < -5) {
          // Scrolling up: show.
          setHidden(false);
        }
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const handleScroll = () => {
      if (ticking.current) return;

      ticking.current = true;
      window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ticking.current = false;
    };
  }, [menuOpen, searchOpen]);

  /* -------------------------------------------
     Keep header visible when overlays are open
  ------------------------------------------- */

  useEffect(() => {
    if (menuOpen || searchOpen) {
      setHidden(false);
    }
  }, [menuOpen, searchOpen]);

  /* -------------------------------------------
     Route changes
  ------------------------------------------- */

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);
  }, [pathname]);

  /* -------------------------------------------
     Keyboard shortcuts
  ------------------------------------------- */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setMenuOpen(false);
        setHidden(false);
        setSearchOpen(true);
      }

      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* -------------------------------------------
     Close mobile menu on outside click
  ------------------------------------------- */

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [menuOpen]);

  /* -------------------------------------------
     Prevent background scrolling on mobile
  ------------------------------------------- */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  /* -------------------------------------------
     Theme toggle
  ------------------------------------------- */

  const toggleTheme = () => {
    const nextTheme =
      currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Theme switching still works without localStorage.
    }
  };

  /* -------------------------------------------
     Search
  ------------------------------------------- */

  const openSearch = () => {
    setMenuOpen(false);
    setHidden(false);
    setSearchOpen(true);
  };

  /* -------------------------------------------
     Navigation styles
  ------------------------------------------- */

  const navLinkClass = (active: boolean) =>
    [
      "group relative flex items-center gap-2",
      "rounded-full px-3.5 py-2",
      "text-[13px] font-medium tracking-wide",
      "transition-all duration-300 ease-out",
      "focus-visible:outline-none focus-visible:ring-2",
      "focus-visible:ring-blue focus-visible:ring-offset-2",
      "focus-visible:ring-offset-bg",
      active
        ? "bg-surface-2 text-text"
        : [
            "text-muted",
            "hover:bg-surface-2",
            "hover:text-text",
            "hover:-translate-y-0.5",
          ].join(" "),
    ].join(" ");

  /* -------------------------------------------
     Navigation renderer
  ------------------------------------------- */

  const renderLinks = (mobile = false) =>
    nav.map((item, index) => {
      const active = isActive(item.href);

      return (
        <li
          key={item.href}
          className={mobile ? "mobile-nav-item" : ""}
          style={
            mobile
              ? { animationDelay: `${index * 45}ms` }
              : undefined
          }
        >
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            className={[
              navLinkClass(active),
              mobile
                ? "w-full justify-between rounded-xl px-4 py-3.5 text-sm"
                : "",
            ].join(" ")}
          >
            <span>{item.label}</span>

            {mobile && (
              <ArrowUpRight
                size={15}
                className={[
                  "transition-all duration-300",
                  active
                    ? "text-blue"
                    : "text-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue",
                ].join(" ")}
              />
            )}

            {!mobile && (
              <span
                className={[
                  "absolute inset-x-4 -bottom-[1px]",
                  "h-[2px] origin-center rounded-full bg-blue",
                  "transition-transform duration-300",
                  active
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100",
                ].join(" ")}
              />
            )}
          </Link>
        </li>
      );
    });

  /* -------------------------------------------
     Shared icon button style
  ------------------------------------------- */

  const controlClass = [
    "group relative grid size-10 shrink-0 place-items-center",
    "rounded-full border border-line/80",
    "bg-surface/70 text-muted",
    "transition-all duration-300 ease-out",
    "hover:-translate-y-0.5 hover:scale-105",
    "hover:border-blue/60 hover:bg-surface-2",
    "hover:text-text hover:shadow-[0_5px_20px_rgba(59,130,246,0.10)]",
    "active:translate-y-0 active:scale-95",
    "focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-blue focus-visible:ring-offset-2",
    "focus-visible:ring-offset-bg",
  ].join(" ");

  /* -------------------------------------------
     Render
  ------------------------------------------- */

  return (
    <>
      {/* Fixed header - no reserved spacer */}

      <header
        ref={headerRef}
        className={[
          "fixed inset-x-0 top-0 z-50 w-full",
          "border-b backdrop-blur-xl",
          "transition-[transform,background-color,border-color,box-shadow]",
          "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-line/90 bg-bg/90 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            : "border-line/50 bg-bg/75",
          hidden ? "-translate-y-full" : "translate-y-0",
        ].join(" ")}
      >
        {/* Top accent */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue/60 to-transparent"
        />

        <div className="shell flex h-[68px] items-center justify-between gap-3">
          {/* Brand */}

          <Link
            href="/"
            aria-label={`${site.shortName} home`}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="grid size-9 shrink-0 place-items-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <Image
                src="/icon.svg"
                alt=""
                width={36}
                height={36}
                priority
                className="size-9 rounded-full object-contain"
              />
            </span>

            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight text-text">
                {site.shortName}
                <span className="text-blue">.</span>
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                Portfolio
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}

          <nav
            aria-label="Primary navigation"
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-1">
              {renderLinks()}
            </ul>
          </nav>

          {/* Actions */}

          <div className="flex shrink-0 items-center gap-2">
            {/* Search */}

            <button
              type="button"
              onClick={openSearch}
              aria-label={`Search portfolio (${shortcut})`}
              className={`${controlClass} search-control`}
            >
              <Search
                size={17}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              {/* Search tooltip */}

              <span
                aria-hidden="true"
                className={[
                  "pointer-events-none absolute right-0 top-full z-[60] mt-3",
                  "hidden whitespace-nowrap lg:flex",
                  "items-center gap-2 rounded-lg",
                  "border border-line bg-surface px-3 py-2",
                  "text-[11px] font-medium text-muted shadow-xl",
                  "opacity-0 translate-y-1 scale-95",
                  "transition-all duration-200",
                  "group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100",
                  "group-focus-visible:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100",
                ].join(" ")}
              >
                Search portfolio

                <kbd className="rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-text">
                  {shortcut}
                </kbd>
              </span>
            </button>

            {/* Theme */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${currentTheme === "dark" ? "light" : "dark"} theme`}
              className={`${controlClass} theme-control`}
            >
              <span className="transition-transform duration-500 group-hover:rotate-[35deg]">
                {currentTheme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
              </span>
            </button>

            {/* Mobile menu */}

            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen ? "Close navigation" : "Open navigation"
              }
              className={`${controlClass} lg:hidden`}
            >
              <span
                className={`transition-transform duration-300 ${
                  menuOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile navigation */}

        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          className={[
            "grid overflow-hidden border-t border-line/70 lg:hidden",
            "transition-[grid-template-rows,opacity] duration-300 ease-out",
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0",
          ].join(" ")}
        >
          <div className="min-h-0 overflow-hidden">
            <nav
              aria-label="Mobile navigation"
              className="shell py-4"
              inert={!menuOpen}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                  Navigation
                </span>

                <span className="text-[10px] text-muted">
                  {nav.length} sections
                </span>
              </div>

              <ul className="grid grid-cols-2 gap-2">
                {renderLinks(true)}
              </ul>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-line/70 bg-surface/50 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-text">
                    Explore the portfolio
                  </p>

                  <p className="mt-1 text-[10px] text-muted">
                    Projects, skills and development journey.
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-blue"
                />
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Search dialog */}

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* Animations and accessibility */}

      <style jsx global>{`
        @keyframes mobileNavEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-nav-item {
          animation: mobileNavEnter 380ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-nav-item {
            animation: none !important;
          }

          header {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
}

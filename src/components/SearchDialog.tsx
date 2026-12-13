
"use client";

import {
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { useRouter } from "next/navigation";

import {
  Search,
  X,
  ArrowUpRight,
  CornerDownLeft,
  Award,
  BriefcaseBusiness,
  Code2,
  FolderGit2,
  GraduationCap,
} from "lucide-react";

import { search } from "@/lib/search";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

type SearchResult = ReturnType<typeof search>[number];

// Highlight matching text without using dangerouslySetInnerHTML.
function Highlight({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  const term = query.trim();

  if (!term) return <>{text}</>;

  const index = text.toLowerCase().indexOf(term.toLowerCase());

  if (index === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-primary/15 text-foreground">
        {text.slice(index, index + term.length)}
      </mark>
      {text.slice(index + term.length)}
    </>
  );
}

function ResultTypeIcon({ type }: { type: string }) {
  const className = "size-[18px]";

  switch (type) {
    case "Project":
      return <FolderGit2 className={className} aria-hidden="true" />;
    case "Skill":
      return <Code2 className={className} aria-hidden="true" />;
    case "Education":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "Experience":
      return <BriefcaseBusiness className={className} aria-hidden="true" />;
    case "Certification":
      return <Award className={className} aria-hidden="true" />;
    default:
      return <Search className={className} aria-hidden="true" />;
  }
}

export default function SearchDialog({
  open,
  onClose,
}: SearchDialogProps) {
  const router = useRouter();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Prevent duplicate callbacks when the parent controls closing.
  const suppressCloseRef = useRef(false);

  const id = useId();
  const listId = `${id}-listbox`;

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const deferredQuery = useDeferredValue(query);
  const isSearching = deferredQuery !== query;

  const results = useMemo(
    () => search(deferredQuery.trim()),
    [deferredQuery]
  );

  const hasQuery = query.trim().length > 0;
  const hasResults = results.length > 0;

  const safeActive = Math.min(
    active,
    Math.max(0, results.length - 1)
  );

  const activeResult = results[safeActive];

  // Reset search state.
  const reset = useCallback(() => {
    setQuery("");
    setActive(0);
  }, []);

  // Restore focus to the element that opened the dialog.
  const restoreFocus = useCallback(() => {
    const previous = previousFocusRef.current;

    if (previous?.isConnected) {
      previous.focus();
    }

    previousFocusRef.current = null;
  }, []);

  // Sync native dialog with controlled open prop.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      dialog.showModal();

      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }

    if (!open && dialog.open) {
      suppressCloseRef.current = true;
      dialog.close();
    }
  }, [open]);

  // Global keyboard shortcut: Ctrl/Cmd + K.
  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target;

      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();

        if (!open) {
          // Let the parent control the dialog.
          // The shortcut event is dispatched below.
          window.dispatchEvent(
            new CustomEvent("portfolio:open-search")
          );
        }

        return;
      }

      // Escape is handled by the native dialog.
      if (isEditable || open) return;
    };

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [open]);

  // Scroll active item into view.
  useEffect(() => {
    if (!open || !hasResults || isSearching) return;

    document
      .getElementById(`${listId}-${safeActive}`)
      ?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
  }, [open, hasResults, isSearching, safeActive, listId]);

  // Navigate to selected result.
  const go = useCallback(
    (result: SearchResult) => {
      if (!result?.href || isSearching) return;

      reset();

      const dialog = dialogRef.current;

      if (dialog?.open) {
        dialog.close("navigate");
      } else {
        onClose();
      }

      router.push(result.href);
    },
    [isSearching, onClose, reset, router]
  );

  // Keyboard navigation.
  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();

        if (hasResults && !isSearching) {
          setActive((current) => (current + 1) % results.length);
        }

        break;
      }

      case "ArrowUp": {
        event.preventDefault();

        if (hasResults && !isSearching) {
          setActive(
            (current) =>
              (current - 1 + results.length) % results.length
          );
        }

        break;
      }

      case "Home": {
        if (hasResults && !isSearching) {
          event.preventDefault();
          setActive(0);
        }

        break;
      }

      case "End": {
        if (hasResults && !isSearching) {
          event.preventDefault();
          setActive(results.length - 1);
        }

        break;
      }

      case "Enter": {
        if (activeResult && !isSearching) {
          event.preventDefault();
          go(activeResult);
        }

        break;
      }
    }
  };

  // Native dialog close event.
  const handleClose = () => {
    const wasSuppressed = suppressCloseRef.current;

    suppressCloseRef.current = false;

    reset();
    restoreFocus();

    if (!wasSuppressed) {
      onClose();
    }
  };

  // Close when clicking the backdrop.
  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDialogElement>
  ) => {
    if (event.target === dialogRef.current) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="
        search-dialog
        m-auto
        w-[min(42rem,calc(100vw-1rem))]
        max-h-[min(86vh,44rem)]
        overflow-hidden
        rounded-[1.35rem]
        border border-line/80
        bg-surface
        p-0
        text-foreground
        shadow-[0_28px_90px_rgba(0,0,0,0.42)]
        backdrop:bg-black/65
        backdrop:backdrop-blur-md
      "
    >
      <div className="flex flex-col">
        <div className="px-5 pb-3 pt-5">
          <div
            id={`${id}-title`}
            role="heading"
            aria-level={2}
            className="text-sm font-semibold tracking-tight text-foreground"
          >
            Search the portfolio
          </div>
          <p
            id={`${id}-description`}
            className="mt-1 text-xs leading-5 text-muted"
          >
            Find projects, skills, education, experience, and certifications.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <Search
              size={18}
              aria-hidden="true"
              className="shrink-0 text-blue"
            />

            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-label="Search portfolio"
              aria-autocomplete="list"
              aria-haspopup="listbox"
              aria-expanded={hasResults}
              aria-controls={hasResults ? listId : undefined}
              aria-activedescendant={
                hasResults && !isSearching
                  ? `${listId}-${safeActive}`
                  : undefined
              }
              autoComplete="off"
              spellCheck={false}
              placeholder="Search by title, skill, or keyword..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={handleKeyDown}
              className="h-12 min-w-0 flex-1 border-b border-line bg-transparent text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-blue/60"
            />

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close search"
              className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-background/50 text-muted transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Search status for screen readers */}
        <div
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {isSearching
            ? "Searching..."
            : hasQuery
              ? `${results.length} results found`
              : "Search portfolio"}
        </div>

        <div
          className="flex items-center justify-between gap-3 border-t border-line/70 px-5 py-3"
          aria-hidden="true"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            {hasQuery ? "Matching results" : "Search across"}
          </span>
          <span className="text-xs text-muted">
            {isSearching
              ? "Updating…"
              : hasQuery
                ? `${results.length} ${results.length === 1 ? "match" : "matches"}`
                : "Projects · Skills · Education"}
          </span>
        </div>

        {/* Results container */}
        <div
          className="
            min-h-36
            max-h-[min(55vh,32rem)]
            overflow-y-auto
            overscroll-contain
            p-2
          "
          data-lenis-prevent
        >
          {hasResults ? (
            <ul
              id={listId}
              role="listbox"
              aria-label="Portfolio search results"
              aria-busy={isSearching}
              className="space-y-1.5"
            >
              {results.map((result, index) => {
                const selected = index === safeActive;

                return (
                  <li
                    key={`${result.href}-${result.title}`}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={selected}
                    aria-disabled={isSearching}
                    onMouseMove={() => {
                      if (!isSearching) setActive(index);
                    }}
                    onClick={() => go(result)}
                    className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 transition-colors duration-150 ${
                      selected
                        ? "border-blue/20 bg-blue/5"
                        : "border-transparent hover:bg-surface-2/70"
                    } ${
                      isSearching ? "pointer-events-none opacity-50" : ""
                    }`}
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl border transition-colors ${
                        selected
                          ? "border-blue/15 bg-blue/10 text-blue"
                          : "border-line bg-surface-2 text-muted"
                      }`}
                    >
                      <ResultTypeIcon type={result.type} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        <Highlight
                          text={result.title}
                          query={deferredQuery}
                        />
                      </span>
                      <span className="mt-1 block truncate text-xs leading-5 text-muted">
                        {result.text}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full border border-line bg-background/70 px-2.5 py-1 text-[10px] font-medium text-muted">
                        {result.type}
                      </span>

                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className={`transition-all duration-150 ${
                          selected
                            ? "translate-x-0 text-blue opacity-100"
                            : "-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex min-h-36 flex-col items-center justify-center px-5 py-7 text-center">
              <span className="mb-3 grid size-11 place-items-center rounded-2xl border border-line bg-surface-2 text-muted">
                <Search
                  size={19}
                  className={isSearching ? "animate-pulse" : ""}
                  aria-hidden="true"
                />
              </span>

              <p className="text-sm font-medium text-foreground">
                {isSearching
                  ? "Searching..."
                  : hasQuery
                    ? "No matches found"
                    : "What are you looking for?"}
              </p>

              <p className="mt-1 max-w-xs text-xs leading-5 text-muted">
                {hasQuery
                  ? "Try a different name, technology, or keyword."
                  : "Search projects, skills, education, experience, and certifications."}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-[11px] text-muted sm:px-5">
          <span>
            {isSearching
              ? "Updating results..."
              : hasQuery
                ? `${results.length} ${results.length === 1 ? "result" : "results"}`
                : "Search anything"}
          </span>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="rounded-md border border-line bg-background px-1.5 py-1 text-[10px]">
                ↑↓
              </kbd>
              <span className="hidden sm:inline">Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CornerDownLeft size={12} aria-hidden="true" />
              <span className="hidden sm:inline">Open</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="rounded-md border border-line bg-background px-1.5 py-1 text-[10px]">
                Esc
              </kbd>
              <span className="hidden sm:inline">Close</span>
            </span>
          </div>
        </div>
      </div>
    </dialog>
  );
}

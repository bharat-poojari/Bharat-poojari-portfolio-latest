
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
  Command,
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
      aria-label="Portfolio search"
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="
        search-dialog
        m-auto
        w-[min(38rem,calc(100vw-1.5rem))]
        max-h-[min(82vh,44rem)]
        overflow-hidden
        rounded-2xl
        border border-border
        bg-background
        p-0
        text-foreground
        shadow-2xl
        backdrop:bg-black/60
        backdrop:backdrop-blur-sm
      "
    >
      <div className="flex flex-col">

        {/* Search header */}
        <div className="
          flex items-center gap-3
          border-b border-border
          px-4
        ">
          <Search
            size={19}
            aria-hidden="true"
            className="shrink-0 text-muted"
          />

          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search portfolio"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={open && hasResults}
            aria-controls={listId}
            aria-activedescendant={
              hasResults && !isSearching
                ? `${listId}-${safeActive}`
                : undefined
            }
            autoComplete="off"
            spellCheck={false}
            placeholder="Search projects, skills, education..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            className="
              h-[4.25rem]
              min-w-0 flex-1
              bg-transparent
              text-base
              outline-none
              placeholder:text-muted
            "
          />

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close search"
            className="
              flex size-9 shrink-0
              items-center justify-center
              rounded-lg
              text-muted
              transition-colors
              hover:bg-surface-2
              hover:text-foreground
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
            "
          >
            <X size={18} aria-hidden="true" />
          </button>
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

        {/* Results container */}
        <div
          className="
            min-h-32
            max-h-[55vh]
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
              className="space-y-1"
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
                    className={`
                      group flex cursor-pointer
                      items-center justify-between
                      gap-3 rounded-xl
                      px-3 py-3
                      transition-colors duration-150
                      ${
                        selected
                          ? "bg-surface-2"
                          : "hover:bg-surface-2/70"
                      }
                      ${
                        isSearching
                          ? "pointer-events-none opacity-50"
                          : ""
                      }
                    `}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        <Highlight
                          text={result.title}
                          query={deferredQuery}
                        />
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="
                        rounded-md
                        bg-surface-2
                        px-2 py-1
                        text-xs text-muted
                      ">
                        {result.type}
                      </span>

                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className={`
                          transition-all duration-150
                          ${
                            selected
                              ? "translate-x-0 opacity-100"
                              : "-translate-x-1 opacity-0"
                          }
                        `}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="
              flex min-h-32
              flex-col items-center
              justify-center
              px-4 py-6
              text-center
            ">
              {isSearching ? (
                <Search
                  size={22}
                  className="mb-3 animate-pulse text-muted"
                  aria-hidden="true"
                />
              ) : (
                <Search
                  size={22}
                  className="mb-3 text-muted"
                  aria-hidden="true"
                />
              )}

              <p className="text-sm font-medium">
                {isSearching
                  ? "Searching..."
                  : hasQuery
                    ? "No results found"
                    : "Explore the portfolio"}
              </p>

              <p className="mt-1 text-sm text-muted">
                {hasQuery
                  ? "Try another keyword or technology."
                  : "Start typing to find something interesting."}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="
          flex flex-wrap
          items-center justify-between
          gap-3
          border-t border-border
          px-4 py-3
          text-xs text-muted
        ">
          <span>
            {isSearching
              ? "Updating results..."
              : hasQuery
                ? `${results.length} results`
                : "Search anything"}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1">
              <Command size={13} aria-hidden="true" />
              <kbd className="rounded border border-border px-1.5 py-1">
                K
              </kbd>
              <span>Open</span>
            </span>

            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1.5 py-1">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>

            <span className="flex items-center gap-1">
              <CornerDownLeft size={13} aria-hidden="true" />
              <span>Select</span>
            </span>

            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1.5 py-1">
                Esc
              </kbd>
              <span>Close</span>
            </span>
          </div>
        </div>
      </div>
    </dialog>
  );
}

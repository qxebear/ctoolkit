import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { Icon } from "./icon";
import { searchTools } from "@/lib/search";
import { ALL_TOOLS } from "@/lib/tool-registry";
import { useTheme, ColorMode } from "@/theme/theme-context";

type Action = {
  id: string;
  label: string;
  icon: string;
  hint?: string;
  run: () => void;
};

export function useCommandPalette(): {
  open: boolean;
  setOpen: (v: boolean) => void;
} {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function handler(e: KeyboardEvent): void {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  return { open, setOpen };
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}): React.ReactPortal | null {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const theme = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const baseActions: Action[] = useMemo(
    () => [
      {
        id: "home",
        label: "Go to Home",
        icon: "home",
        run: () => navigate("/"),
      },
      {
        id: "toggle-theme",
        label: theme.resolvedDark
          ? "Switch to light mode"
          : "Switch to dark mode",
        icon: theme.resolvedDark ? "light_mode" : "dark_mode",
        run: () =>
          theme.setMode(theme.resolvedDark ? ColorMode.Light : ColorMode.Dark),
      },
      {
        id: "about",
        label: "About this toolkit",
        icon: "info",
        run: () => navigate("/about"),
      },
    ],
    [navigate, theme],
  );

  const toolResults = query.trim() ? searchTools(query) : [];
  const items: Action[] = query.trim()
    ? toolResults.map((t) => ({
        id: t.id,
        label: t.name,
        icon: t.icon,
        hint: t.sectionName,
        run: () => navigate(`/tools/${t.sectionId}/${t.id}`),
      }))
    : [
        ...baseActions,
        ...ALL_TOOLS.slice(0, 6).map((t) => ({
          id: t.id,
          label: t.name,
          icon: t.icon,
          hint: t.sectionName,
          run: () => navigate(`/tools/${t.sectionId}/${t.id}`),
        })),
      ];

  function handleKeyDown(e: React.KeyboardEvent): void {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(items.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = items[activeIndex];
      if (item) {
        item.run();
        onClose();
      }
    }
  }

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-scrim/50 backdrop-blur-sm animate-[fade-in_0.15s_ease]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl rounded-2xl bg-surface-container-high shadow-2xl overflow-hidden animate-rise-in">
        <div className="flex items-center gap-3 border-b border-outline-variant px-4">
          <Icon name="search" className="text-on-surface-variant" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search tools or type a command…"
            className="flex-1 bg-transparent py-4 text-base outline-none placeholder:text-on-surface-variant/60"
          />
          <kbd className="rounded border border-outline-variant px-1.5 py-0.5 text-xs text-on-surface-variant">
            Esc
          </kbd>
        </div>
        <div className="max-h-96 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-on-surface-variant">
              No matching tools.
            </p>
          ) : (
            items.map((item, i) => (
              <button
                key={item.id}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer
                  ${i === activeIndex ? "bg-secondary-container text-on-secondary-container" : "text-on-surface hover:bg-surface-container-highest"}`}
              >
                <Icon name={item.icon} size={20} />
                <span className="flex-1 text-sm">{item.label}</span>
                {item.hint ? (
                  <span className="text-xs text-on-surface-variant">
                    {item.hint}
                  </span>
                ) : null}
              </button>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

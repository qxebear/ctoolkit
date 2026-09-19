import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { Icon } from "./icon";
import { searchTools } from "@/lib/search";
import { ALL_TOOLS } from "@/lib/tool-registry";
import { useTheme } from "@/theme/theme-store";
import { ColorMode } from "@/theme/theme-types";

type Action = {
  id: string;
  label: string;
  icon: string;
  hint?: string;
  run: () => void;
};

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

  // The parent only mounts this component while `open` is true (see top-nav.tsx /
  // not-found.tsx), so every mount is already a fresh palette — query and activeIndex
  // start clean via their initial state above, with no reset-on-reopen effect needed.
  useEffect(() => {
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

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
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-scrim/50 absolute inset-0 animate-[fade-in_0.15s_ease] backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="bg-surface-container-high animate-rise-in relative w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl">
        <div className="border-outline-variant flex items-center gap-3 border-b px-4">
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
            className="placeholder:text-on-surface-variant/60 flex-1 bg-transparent py-4 text-base outline-none"
          />
          <kbd className="border-outline-variant text-on-surface-variant rounded border px-1.5 py-0.5 text-xs">
            Esc
          </kbd>
        </div>
        <div className="max-h-96 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="text-on-surface-variant px-3 py-6 text-center text-sm">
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
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${i === activeIndex ? "bg-secondary-container text-on-secondary-container" : "text-on-surface hover:bg-surface-container-highest"}`}
              >
                <Icon name={item.icon} size={20} />
                <span className="flex-1 text-sm">{item.label}</span>
                {item.hint ? (
                  <span className="text-on-surface-variant text-xs">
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

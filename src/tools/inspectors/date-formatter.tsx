import { useMemo, useState } from "react";
import { format, parseISO, isValid } from "date-fns";
import { TextField } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";

const PRESETS = [
  "yyyy-MM-dd",
  "yyyy-MM-dd'T'HH:mm:ssXXX",
  "MMMM d, yyyy",
  "EEEE, MMMM d, yyyy",
  "MM/dd/yyyy",
  "dd/MM/yyyy",
  "HH:mm:ss",
  "h:mm a",
];

export function DateFormatterTool(): React.JSX.Element {
  const [input, setInput] = useState(new Date().toISOString());
  const [pattern, setPattern] = useState("EEEE, MMMM d, yyyy");

  const date = useMemo(() => {
    const iso = parseISO(input);
    if (isValid(iso)) return iso;
    const fallback = new Date(input);
    return isValid(fallback) ? fallback : null;
  }, [input]);

  const formatted = useMemo(() => {
    if (!date) return null;
    try {
      return format(date, pattern);
    } catch {
      return null;
    }
  }, [date, pattern]);

  return (
    <div className="flex flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-on-surface-variant text-sm font-medium">
          Input date (ISO string, or anything Date can parse)
        </span>
        <TextField
          className="font-mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-on-surface-variant text-sm font-medium">
          Format pattern (date-fns tokens)
        </span>
        <TextField
          className="font-mono"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
        />
      </label>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => setPattern(p)}
            className="border-outline-variant text-on-surface-variant hover:bg-surface-container-high h-8 rounded-full border px-3 font-mono text-xs"
          >
            {p}
          </button>
        ))}
      </div>

      <Surface
        tone="low"
        className="border-outline-variant flex items-center justify-between border p-4"
      >
        <div className="min-w-0">
          <div className="text-on-surface-variant text-xs">Result</div>
          <div className="text-on-surface truncate text-lg">
            {date ? (
              (formatted ?? (
                <span className="text-error text-sm">Invalid pattern</span>
              ))
            ) : (
              <span className="text-error text-sm">
                Could not parse that date
              </span>
            )}
          </div>
        </div>
        {formatted ? <CopyButton getText={() => formatted} /> : null}
      </Surface>
    </div>
  );
}

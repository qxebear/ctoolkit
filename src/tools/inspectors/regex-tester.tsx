import { useMemo, useState } from "react";
import { TextArea } from "@/components/fields";
import { Icon } from "@/components/icon";
import { Surface } from "@/components/surface";

const FLAG_OPTIONS = [
  { id: "g", label: "g — global" },
  { id: "i", label: "i — ignore case" },
  { id: "m", label: "m — multiline" },
  { id: "s", label: "s — dotAll" },
  { id: "u", label: "u — unicode" },
];

export function RegexTester(): React.JSX.Element {
  const [pattern, setPattern] = useState("(\\w+)@(\\w+)\\.com");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(
    "Contact us at bear@example.com or support@example.com for help.",
  );

  function toggleFlag(f: string): void {
    setFlags((cur) => (cur.includes(f) ? cur.replace(f, "") : cur + f));
  }

  const { error, matches } = useMemo(() => {
    if (!pattern)
      return {
        error: null as string | null,
        matches: [] as RegExpMatchArray[],
      };
    try {
      const re = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      const all = Array.from(text.matchAll(re));
      return { error: null as string | null, matches: all };
    } catch (err) {
      return {
        error:
          err instanceof Error ? err.message : "Invalid regular expression",
        matches: [] as RegExpMatchArray[],
      };
    }
  }, [pattern, flags, text]);

  const highlighted = useMemo(() => {
    if (error || matches.length === 0) return [{ text, isMatch: false }];
    const parts: { text: string; isMatch: boolean }[] = [];
    let lastIndex = 0;
    for (const m of matches) {
      const index = m.index ?? 0;
      if (index > lastIndex)
        parts.push({ text: text.slice(lastIndex, index), isMatch: false });
      parts.push({ text: m[0], isMatch: true });
      lastIndex = index + m[0].length;
    }
    if (lastIndex < text.length)
      parts.push({ text: text.slice(lastIndex), isMatch: false });
    return parts;
  }, [text, matches, error]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-on-surface-variant text-sm font-medium">
          Pattern
        </span>
        <div
          className="bg-surface-container-low border-outline-variant flex items-center gap-2 rounded-full border px-4"
          style={{ height: "var(--control-h)" }}
        >
          <span className="text-on-surface-variant">/</span>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="flex-1 bg-transparent font-mono text-sm outline-none"
            spellCheck={false}
          />
          <span className="text-on-surface-variant">/{flags}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {FLAG_OPTIONS.map((f) => (
            <label
              key={f.id}
              className="text-on-surface-variant flex items-center gap-1.5 text-xs"
            >
              <input
                type="checkbox"
                checked={flags.includes(f.id)}
                onChange={() => toggleFlag(f.id)}
              />
              {f.label}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-on-surface-variant text-sm font-medium">
          Test string
        </span>
        <TextArea
          rows={6}
          monospace={false}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {error ? (
        <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
          <Icon name="error" size={20} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-on-surface-variant text-sm font-medium">
              Highlighted matches ({matches.length})
            </span>
            <div className="border-outline-variant bg-surface-container-low rounded-md border p-4 text-sm leading-relaxed break-words whitespace-pre-wrap">
              {highlighted.map((p, i) =>
                p.isMatch ? (
                  <mark
                    key={i}
                    className="bg-secondary-container text-on-secondary-container rounded px-0.5"
                  >
                    {p.text}
                  </mark>
                ) : (
                  <span key={i}>{p.text}</span>
                ),
              )}
            </div>
          </div>

          {matches.length > 0 ? (
            <div className="flex flex-col gap-2">
              <span className="text-on-surface-variant text-sm font-medium">
                Match details
              </span>
              <div className="flex max-h-64 flex-col gap-2 overflow-auto">
                {matches.map((m, i) => (
                  <Surface
                    key={i}
                    tone="low"
                    className="border-outline-variant border p-3 text-sm"
                  >
                    <div className="text-on-surface font-mono">
                      Match {i + 1}: "{m[0]}" at index {m.index}
                    </div>
                    {m.length > 1 ? (
                      <div className="text-on-surface-variant mt-1 font-mono text-xs">
                        Groups:{" "}
                        {m
                          .slice(1)
                          .map((g, gi) => `[${gi + 1}] ${g ?? "(undefined)"}`)
                          .join("  ")}
                      </div>
                    ) : null}
                  </Surface>
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

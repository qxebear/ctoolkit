import { useMemo, useState } from "react";
import { diffLines, diffWordsWithSpace } from "diff";
import { TextArea, Chip } from "@/components/fields";

type Granularity = "line" | "word";

export function DiffChecker(): React.JSX.Element {
  const [before, setBefore] = useState(
    "The quick brown fox\njumps over the lazy dog.",
  );
  const [after, setAfter] = useState(
    "The quick brown fox\nleaps over one lazy dog!",
  );
  const [granularity, setGranularity] = useState<Granularity>("line");

  const parts = useMemo(() => {
    return granularity === "line"
      ? diffLines(before, after)
      : diffWordsWithSpace(before, after);
  }, [before, after, granularity]);

  const stats = useMemo(() => {
    let added = 0;
    let removed = 0;
    for (const p of parts) {
      if (p.added) added += p.count ?? 0;
      if (p.removed) removed += p.count ?? 0;
    }
    return { added, removed };
  }, [parts]);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Original
          </span>
          <TextArea
            rows={10}
            monospace={false}
            value={before}
            onChange={(e) => setBefore(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Changed
          </span>
          <TextArea
            rows={10}
            monospace={false}
            value={after}
            onChange={(e) => setAfter(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Chip
            active={granularity === "line"}
            onClick={() => setGranularity("line")}
          >
            Line-by-line
          </Chip>
          <Chip
            active={granularity === "word"}
            onClick={() => setGranularity("word")}
          >
            Word-by-word
          </Chip>
        </div>
        <div className="flex gap-4 text-sm">
          <span className="text-primary">+{stats.added} added</span>
          <span className="text-error">−{stats.removed} removed</span>
        </div>
      </div>

      <div className="border-outline-variant bg-surface-container-low rounded-md border p-4 font-mono text-sm leading-relaxed break-words whitespace-pre-wrap">
        {parts.map((p, i) => (
          <span
            key={i}
            className={
              p.added
                ? "bg-primary-container/60 text-on-primary-container"
                : p.removed
                  ? "bg-error-container/60 text-on-error-container line-through decoration-1"
                  : "text-on-surface"
            }
          >
            {p.value}
          </span>
        ))}
      </div>
    </div>
  );
}

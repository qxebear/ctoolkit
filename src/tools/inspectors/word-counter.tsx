import { useMemo, useState } from "react";
import { TextArea } from "@/components/fields";
import { Surface } from "@/components/surface";

const SAMPLE =
  "Bear is building a developer toolkit. It has formatters, converters, generators, and inspectors!";

export function WordCounter(): React.JSX.Element {
  const [text, setText] = useState(SAMPLE);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const lines = text ? text.split("\n").length : 0;
    const sentences = text.trim()
      ? (text.match(/[^.!?]+[.!?]+/g) ?? (text.trim() ? [text.trim()] : []))
          .length
      : 0;
    const paragraphs = text.trim()
      ? text.split(/\n\s*\n/).filter((p) => p.trim()).length
      : 0;
    const readingTimeMin = Math.max(1, Math.round(words.length / 200));
    return {
      words: words.length,
      chars,
      charsNoSpaces,
      lines,
      sentences,
      paragraphs,
      readingTimeMin,
    };
  }, [text]);

  const rows: [string, string | number][] = [
    ["Words", stats.words],
    ["Characters", stats.chars],
    ["Characters (no spaces)", stats.charsNoSpaces],
    ["Lines", stats.lines],
    ["Sentences", stats.sentences],
    ["Paragraphs", stats.paragraphs],
    ["Est. reading time", `${stats.readingTimeMin} min`],
  ];

  return (
    <div className="flex flex-col gap-4">
      <TextArea
        rows={12}
        monospace={false}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing or paste text…"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {rows.map(([label, value]) => (
          <Surface
            key={label}
            tone="low"
            className="border-outline-variant border p-4"
          >
            <div className="text-on-surface text-2xl font-semibold">
              {value}
            </div>
            <div className="text-on-surface-variant text-xs">{label}</div>
          </Surface>
        ))}
      </div>
    </div>
  );
}

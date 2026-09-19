import { useMemo, useState } from "react";
import { TextArea } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";

const SAMPLE = "Bear builds a Developer Toolkit App";

function splitWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/[_\-.]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

const CASES: {
  id: string;
  label: string;
  convert: (words: string[], raw: string) => string;
}[] = [
  {
    id: "camel",
    label: "camelCase",
    convert: (w) =>
      w
        .map((word, i) =>
          i === 0 ? word : word[0].toUpperCase() + word.slice(1),
        )
        .join(""),
  },
  {
    id: "pascal",
    label: "PascalCase",
    convert: (w) =>
      w.map((word) => word[0].toUpperCase() + word.slice(1)).join(""),
  },
  { id: "snake", label: "snake_case", convert: (w) => w.join("_") },
  { id: "kebab", label: "kebab-case", convert: (w) => w.join("-") },
  {
    id: "constant",
    label: "CONSTANT_CASE",
    convert: (w) => w.join("_").toUpperCase(),
  },
  { id: "lower", label: "lower case", convert: (w) => w.join(" ") },
  {
    id: "upper",
    label: "UPPER CASE",
    convert: (w) => w.join(" ").toUpperCase(),
  },
  {
    id: "title",
    label: "Title Case",
    convert: (w) =>
      w.map((word) => word[0].toUpperCase() + word.slice(1)).join(" "),
  },
  {
    id: "sentence",
    label: "Sentence case",
    convert: (w) => {
      const s = w.join(" ");
      return s ? s[0].toUpperCase() + s.slice(1) : s;
    },
  },
  { id: "dot", label: "dot.case", convert: (w) => w.join(".") },
];

export function CaseConverter(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE);

  const words = useMemo(() => splitWords(input), [input]);

  return (
    <div className="flex flex-col gap-4">
      <TextArea
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste text…"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {CASES.map((c) => {
          const value = words.length ? c.convert(words, input) : "";
          return (
            <Surface
              key={c.id}
              tone="low"
              className="border-outline-variant flex items-center justify-between gap-3 border px-4 py-3"
            >
              <div className="min-w-0">
                <div className="text-on-surface-variant text-xs">{c.label}</div>
                <div className="text-on-surface truncate font-mono text-sm">
                  {value || "—"}
                </div>
              </div>
              <CopyButton getText={() => value} label="" />
            </Surface>
          );
        })}
      </div>
    </div>
  );
}

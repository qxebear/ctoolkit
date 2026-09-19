import { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { TextArea } from "@/components/fields";
import { Chip } from "@/components/fields";

const SAMPLE = `# cToolKit\n\nA **fully client-side** dev toolbox with _GFM_ support:\n\n- [x] Tables\n- [x] Task lists\n- [ ] World domination\n\n| Tool | Category |\n|---|---|\n| JSON Formatter | Formatters |\n| Regex Tester | Inspectors |\n\n\`\`\`ts\nconst greet = (name: string): string => \`hi \${name}\`\n\`\`\`\n\n> Blockquotes work too.\n`;

type View = "preview" | "split" | "source";

marked.setOptions({ gfm: true, breaks: false });

export function MarkdownPreview(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE);
  const [view, setView] = useState<View>("split");
  const [html, setHtml] = useState("");

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve(marked.parse(input)).then((raw) => {
      if (cancelled) return;
      setHtml(DOMPurify.sanitize(raw));
    });
    return () => {
      cancelled = true;
    };
  }, [input]);

  const showEditor = view !== "preview";
  const showPreview = view !== "source";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Chip active={view === "split"} onClick={() => setView("split")}>
          Split
        </Chip>
        <Chip active={view === "source"} onClick={() => setView("source")}>
          Source only
        </Chip>
        <Chip active={view === "preview"} onClick={() => setView("preview")}>
          Preview only
        </Chip>
      </div>
      <div
        className={`grid gap-4 ${showEditor && showPreview ? "lg:grid-cols-2" : ""}`}
      >
        {showEditor ? (
          <TextArea
            rows={20}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write Markdown…"
          />
        ) : null}
        {showPreview ? (
          <div
            className="prose prose-sm border-outline-variant bg-surface prose-headings:text-on-surface prose-p:text-on-surface prose-li:text-on-surface prose-strong:text-on-surface prose-a:text-primary prose-code:text-on-surface prose-code:bg-surface-container-high prose-code:rounded prose-code:px-1 prose-pre:bg-surface-container-highest prose-blockquote:border-outline prose-table:text-on-surface prose-th:text-on-surface max-w-none overflow-auto rounded-md border p-5"
            style={{ minHeight: 480 }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : null}
      </div>
    </div>
  );
}

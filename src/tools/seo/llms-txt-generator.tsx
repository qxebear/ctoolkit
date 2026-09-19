import { useMemo, useState } from "react";
import { TextArea, TextField } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type LinkRow = { id: string; title: string; url: string; note: string };

let rowId = 0;
function newRow(): LinkRow {
  rowId += 1;
  return { id: `l${rowId}`, title: "", url: "", note: "" };
}

export function LlmsTxtGenerator(): React.JSX.Element {
  const [name, setName] = useState("cToolKit");
  const [summary, setSummary] = useState(
    "A client-side developer toolbox: formatters, converters, generators, and inspectors.",
  );
  const [details, setDetails] = useState(
    "Everything runs in the browser — no data ever leaves the device.",
  );
  const [sections, setSections] = useState<
    { id: string; title: string; rows: LinkRow[] }[]
  >([{ id: "s1", title: "Docs", rows: [newRow()] }]);

  function updateSectionTitle(id: string, title: string): void {
    setSections((s) =>
      s.map((sec) => (sec.id === id ? { ...sec, title } : sec)),
    );
  }
  function updateRow(
    sectionId: string,
    rowIdVal: string,
    patch: Partial<LinkRow>,
  ): void {
    setSections((s) =>
      s.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              rows: sec.rows.map((r) =>
                r.id === rowIdVal ? { ...r, ...patch } : r,
              ),
            }
          : sec,
      ),
    );
  }

  const output = useMemo(() => {
    const lines = [`# ${name}`, "", `> ${summary}`, "", details, ""];
    for (const sec of sections) {
      if (!sec.rows.some((r) => r.url.trim())) continue;
      lines.push(`## ${sec.title}`, "");
      for (const r of sec.rows) {
        if (!r.url.trim()) continue;
        lines.push(
          `- [${r.title || r.url}](${r.url})${r.note ? `: ${r.note}` : ""}`,
        );
      }
      lines.push("");
    }
    return lines.join("\n").trimEnd() + "\n";
  }, [name, summary, details, sections]);

  function download(): void {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "llms.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Site / project name
          </span>
          <TextField value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Summary (one line)
          </span>
          <TextField
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Details
          </span>
          <TextArea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </label>

        {sections.map((sec) => (
          <div
            key={sec.id}
            className="border-outline-variant flex flex-col gap-2 rounded-md border p-3"
          >
            <TextField
              value={sec.title}
              onChange={(e) => updateSectionTitle(sec.id, e.target.value)}
              placeholder="Section title (e.g. Docs)"
            />
            {sec.rows.map((r) => (
              <div key={r.id} className="flex flex-wrap gap-2">
                <TextField
                  className="min-w-28 flex-1"
                  placeholder="Title"
                  value={r.title}
                  onChange={(e) =>
                    updateRow(sec.id, r.id, { title: e.target.value })
                  }
                />
                <TextField
                  className="min-w-40 flex-1"
                  placeholder="https://…"
                  value={r.url}
                  onChange={(e) =>
                    updateRow(sec.id, r.id, { url: e.target.value })
                  }
                />
                <TextField
                  className="min-w-28 flex-1"
                  placeholder="Note (optional)"
                  value={r.note}
                  onChange={(e) =>
                    updateRow(sec.id, r.id, { note: e.target.value })
                  }
                />
              </div>
            ))}
            <Button
              variant="text"
              icon="add"
              onClick={() =>
                setSections((s) =>
                  s.map((x) =>
                    x.id === sec.id ? { ...x, rows: [...x.rows, newRow()] } : x,
                  ),
                )
              }
            >
              Add link
            </Button>
          </div>
        ))}
        <Button
          variant="tonal"
          icon="add"
          onClick={() =>
            setSections((s) => [
              ...s,
              {
                id: `s${s.length + 1}-${Date.now()}`,
                title: "New Section",
                rows: [newRow()],
              },
            ])
          }
        >
          Add section
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant text-sm font-medium">
            llms.txt
          </span>
          <div className="flex gap-2">
            <CopyButton getText={() => output} />
            <Button variant="tonal" icon="download" onClick={download}>
              Download
            </Button>
          </div>
        </div>
        <TextArea readOnly rows={18} value={output} monospace={false} />
        <div className="text-on-surface-variant flex items-start gap-2 text-xs">
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          <span>
            llms.txt is a proposed convention that gives AI crawlers a concise,
            structured map of your site's key content.
          </span>
        </div>
      </div>
    </div>
  );
}

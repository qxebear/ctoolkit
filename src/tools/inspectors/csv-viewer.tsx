import { useMemo, useRef, useState } from "react";
import Papa from "papaparse";
import { TextArea } from "@/components/fields";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";

const SAMPLE = `name,category,rating\nJSON Formatter,Formatters,5\nRegex Tester,Inspectors,5\nPassword Generator,Generators,4\nColor Converter,Inspectors,5\n`;

type SortState = { column: string; dir: "asc" | "desc" } | null;

export function CsvViewer(): React.JSX.Element {
  const [csv, setCsv] = useState(SAMPLE);
  const [sort, setSort] = useState<SortState>(null);
  const [filter, setFilter] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const parsed = useMemo(
    () =>
      Papa.parse<Record<string, string>>(csv, {
        header: true,
        skipEmptyLines: true,
      }),
    [csv],
  );
  const columns = parsed.meta.fields ?? [];

  const rows = useMemo(() => {
    let data = parsed.data;
    if (filter.trim()) {
      const q = filter.toLowerCase();
      data = data.filter((row) =>
        Object.values(row).some((v) =>
          String(v ?? "")
            .toLowerCase()
            .includes(q),
        ),
      );
    }
    if (sort) {
      data = [...data].sort((a, b) => {
        const av = a[sort.column] ?? "";
        const bv = b[sort.column] ?? "";
        const na = Number(av);
        const nb = Number(bv);
        const cmp =
          !Number.isNaN(na) && !Number.isNaN(nb) && av !== "" && bv !== ""
            ? na - nb
            : String(av).localeCompare(String(bv));
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return data;
  }, [parsed.data, filter, sort]);

  function toggleSort(col: string): void {
    setSort((s) =>
      s?.column === col
        ? s.dir === "asc"
          ? { column: col, dir: "desc" }
          : null
        : { column: col, dir: "asc" },
    );
  }

  function handleFile(file: File): void {
    const reader = new FileReader();
    reader.onload = () => setCsv(String(reader.result));
    reader.readAsText(file);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="tonal"
          icon="upload_file"
          onClick={() => inputRef.current?.click()}
        >
          Upload CSV
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter rows…"
          className="bg-surface-container-low border-outline-variant focus:border-primary ml-auto h-10 min-w-48 rounded-full border px-4 text-sm outline-none"
        />
      </div>

      <TextArea rows={6} value={csv} onChange={(e) => setCsv(e.target.value)} />

      {parsed.errors.length > 0 ? (
        <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
          <Icon name="error" size={20} className="mt-0.5 shrink-0" />
          <span>
            {parsed.errors[0].message} (row {parsed.errors[0].row})
          </span>
        </div>
      ) : null}

      <div className="border-outline-variant overflow-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-surface-container-high">
            <tr>
              {columns.map((c) => (
                <th
                  key={c}
                  onClick={() => toggleSort(c)}
                  className="text-on-surface cursor-pointer px-3 py-2 text-left font-medium whitespace-nowrap select-none"
                >
                  <span className="inline-flex items-center gap-1">
                    {c}
                    {sort?.column === c ? (
                      <Icon
                        name={
                          sort.dir === "asc" ? "arrow_upward" : "arrow_downward"
                        }
                        size={14}
                      />
                    ) : null}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className="border-outline-variant odd:bg-surface-container-lowest border-t"
              >
                {columns.map((c) => (
                  <td
                    key={c}
                    className="text-on-surface-variant px-3 py-2 whitespace-nowrap"
                  >
                    {row[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <span className="text-on-surface-variant text-xs">
        {rows.length} of {parsed.data.length} rows shown
      </span>
    </div>
  );
}

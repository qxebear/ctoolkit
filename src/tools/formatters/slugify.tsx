import { useMemo, useState } from "react";
import { TextArea, TextField, Switch } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";

const SAMPLE = "Bear's 10 Favorite VS Code Extensions (2026 Edition)!";

export function Slugify(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE);
  const [separator, setSeparator] = useState("-");
  const [lowercase, setLowercase] = useState(true);
  const [strict, setStrict] = useState(true);

  const slug = useMemo(() => {
    let s = input.normalize("NFKD").replace(/[\u0300-\u036f]/g, ""); // strip diacritics
    s = strict ? s.replace(/[^a-zA-Z0-9\s-_]/g, "") : s.replace(/["'`]/g, "");
    s = s.trim().replace(/[\s_]+/g, separator || "-");
    s = s.replace(
      new RegExp(`\\${separator || "-"}{2,}`, "g"),
      separator || "-",
    );
    if (lowercase) s = s.toLowerCase();
    return s;
  }, [input, separator, lowercase, strict]);

  return (
    <div className="flex flex-col gap-4">
      <TextArea
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a title or phrase…"
      />

      <div className="flex flex-wrap items-center gap-5">
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          Separator
          <TextField
            className="w-16 text-center"
            value={separator}
            maxLength={1}
            onChange={(e) => setSeparator(e.target.value || "-")}
          />
        </label>
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          <Switch
            checked={lowercase}
            onChange={setLowercase}
            label="Lowercase"
          />{" "}
          Lowercase
        </label>
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          <Switch
            checked={strict}
            onChange={setStrict}
            label="Strict (letters, numbers only)"
          />{" "}
          Strict mode
        </label>
      </div>

      <div className="border-outline-variant bg-surface-container-low flex items-center justify-between gap-3 rounded-md border px-4 py-3">
        <code className="text-on-surface truncate text-sm">{slug || "—"}</code>
        <CopyButton getText={() => slug} />
      </div>
    </div>
  );
}

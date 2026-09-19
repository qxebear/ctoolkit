import { useState } from "react";
import { TextField } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Switch } from "@/components/fields";

export function UuidGenerator(): React.JSX.Element {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [ids, setIds] = useState<string[]>(() =>
    Array.from({ length: 5 }, () => crypto.randomUUID()),
  );

  function format(id: string): string {
    let out = hyphens ? id : id.replace(/-/g, "");
    if (uppercase) out = out.toUpperCase();
    return out;
  }

  function regenerate(): void {
    const n = Math.min(500, Math.max(1, count));
    setIds(Array.from({ length: n }, () => crypto.randomUUID()));
  }

  const formatted = ids.map(format);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          Count
          <TextField
            type="number"
            min={1}
            max={500}
            className="w-24 text-center"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          <Switch
            checked={uppercase}
            onChange={setUppercase}
            label="Uppercase"
          />{" "}
          Uppercase
        </label>
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          <Switch checked={hyphens} onChange={setHyphens} label="Hyphens" />{" "}
          Hyphens
        </label>
        <Button icon="refresh" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-on-surface-variant text-sm">
          {formatted.length} UUID{formatted.length === 1 ? "" : "s"}
        </span>
        <CopyButton getText={() => formatted.join("\n")} label="Copy all" />
      </div>

      <div className="border-outline-variant divide-outline-variant max-h-96 divide-y overflow-auto rounded-md border">
        {formatted.map((id, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-2 px-4 py-2 font-mono text-sm"
          >
            <span className="truncate">{id}</span>
            <CopyButton getText={() => id} label="" />
          </div>
        ))}
      </div>
    </div>
  );
}

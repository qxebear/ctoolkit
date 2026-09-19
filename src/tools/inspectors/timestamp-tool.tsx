import { useEffect, useState } from "react";
import { TextField } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";

export function TimestampTool(): React.JSX.Element {
  const [now, setNow] = useState(() => Date.now());
  const [seconds, setSeconds] = useState(() =>
    String(Math.floor(Date.now() / 1000)),
  );
  const [iso, setIso] = useState(() => new Date().toISOString());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  function fromSeconds(value: string): void {
    setSeconds(value);
    const n = Number(value);
    if (!Number.isFinite(n)) return;
    const ms = value.length > 10 ? n : n * 1000;
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) setIso(d.toISOString());
  }

  function fromIso(value: string): void {
    setIso(value);
    const d = new Date(value);
    if (!Number.isNaN(d.getTime()))
      setSeconds(String(Math.floor(d.getTime() / 1000)));
  }

  function useNow(): void {
    const d = new Date();
    setSeconds(String(Math.floor(d.getTime() / 1000)));
    setIso(d.toISOString());
  }

  const d = new Date(iso);
  const valid = !Number.isNaN(d.getTime());

  return (
    <div className="flex flex-col gap-6">
      <Surface
        tone="low"
        className="border-outline-variant flex items-center justify-between border p-4"
      >
        <div>
          <div className="text-on-surface-variant text-xs">
            Current Unix timestamp
          </div>
          <div className="text-on-surface font-mono text-lg">
            {Math.floor(now / 1000)}
          </div>
        </div>
        <Button variant="tonal" icon="schedule" onClick={useNow}>
          Use now
        </Button>
      </Surface>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Unix timestamp (seconds or ms)
          </span>
          <TextField
            className="font-mono"
            value={seconds}
            onChange={(e) => fromSeconds(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            ISO 8601 date
          </span>
          <TextField
            className="font-mono"
            value={iso}
            onChange={(e) => fromIso(e.target.value)}
          />
        </label>
      </div>

      {valid ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: "UTC", value: d.toUTCString() },
            { label: "Local time", value: d.toString() },
            { label: "ISO 8601", value: d.toISOString() },
            { label: "Relative", value: relativeTime(d) },
          ].map((row) => (
            <Surface
              key={row.label}
              tone="low"
              className="border-outline-variant flex items-center justify-between gap-3 border px-4 py-3"
            >
              <div className="min-w-0">
                <div className="text-on-surface-variant text-xs">
                  {row.label}
                </div>
                <div className="text-on-surface truncate text-sm">
                  {row.value}
                </div>
              </div>
              <CopyButton getText={() => row.value} label="" />
            </Surface>
          ))}
        </div>
      ) : (
        <p className="text-error text-sm">
          Enter a valid timestamp or ISO date.
        </p>
      )}
    </div>
  );
}

function relativeTime(d: Date): string {
  const diffSec = Math.round((d.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, secs] of units) {
    if (abs >= secs || unit === "second") {
      return rtf.format(Math.round(diffSec / secs), unit);
    }
  }
  return "now";
}

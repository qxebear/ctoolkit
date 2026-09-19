import { useMemo, useState } from "react";
import { Select } from "@/components/fields";
import { Surface } from "@/components/surface";
import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";

const COMMON_ZONES = [
  "UTC",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Africa/Cairo",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Bangkok",
  "Asia/Jakarta",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function nowLocalDatetimeValue(): string {
  const d = new Date();
  const pad = (n: number): string => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function TimezoneConverter(): React.JSX.Element {
  const [datetimeLocal, setDatetimeLocal] = useState(nowLocalDatetimeValue());
  const [sourceZone, setSourceZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  );
  const [targets, setTargets] = useState<string[]>([
    "UTC",
    "America/New_York",
    "Asia/Tokyo",
  ]);

  const instant = useMemo(() => {
    // Interpret the naive local datetime as a wall-clock time in sourceZone.
    const [datePart, timePart] = datetimeLocal.split("T");
    if (!datePart || !timePart) return null;
    const [y, m, d] = datePart.split("-").map(Number);
    const [h, min] = timePart.split(":").map(Number);
    // Approximate by using the offset for that date in sourceZone via Intl, iterating once for DST correctness.
    let guess = Date.UTC(y, m - 1, d, h, min);
    for (let i = 0; i < 2; i++) {
      const offsetMinutes = getOffsetMinutes(new Date(guess), sourceZone);
      guess = Date.UTC(y, m - 1, d, h, min) - offsetMinutes * 60000;
    }
    return new Date(guess);
  }, [datetimeLocal, sourceZone]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Date & time
          </span>
          <input
            type="datetime-local"
            value={datetimeLocal}
            onChange={(e) => setDatetimeLocal(e.target.value)}
            className="bg-surface-container-low border-outline-variant focus:border-primary rounded-full border px-4 text-sm outline-none"
            style={{ height: "var(--control-h)" }}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            In this timezone
          </span>
          <Select
            value={sourceZone}
            onChange={(e) => setSourceZone(e.target.value)}
          >
            {COMMON_ZONES.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </Select>
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-on-surface-variant text-sm font-medium">
          Converted times
        </span>
        {targets.map((zone, i) => (
          <Surface
            key={i}
            tone="low"
            className="border-outline-variant flex items-center gap-3 border p-3"
          >
            <Select
              value={zone}
              onChange={(e) =>
                setTargets((t) =>
                  t.map((z, idx) => (idx === i ? e.target.value : z)),
                )
              }
              className="w-52"
            >
              {COMMON_ZONES.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </Select>
            <div className="text-on-surface flex-1 truncate font-mono text-sm">
              {instant ? formatInZone(instant, zone) : "—"}
            </div>
            <CopyButton
              getText={() => (instant ? formatInZone(instant, zone) : "")}
              label=""
            />
            <button
              onClick={() => setTargets((t) => t.filter((_, idx) => idx !== i))}
              className="text-on-surface-variant hover:text-error"
            >
              <Icon name="delete" size={20} />
            </button>
          </Surface>
        ))}
        <Button
          variant="text"
          icon="add"
          onClick={() => setTargets((t) => [...t, "UTC"])}
        >
          Add timezone
        </Button>
      </div>
    </div>
  );
}

function getOffsetMinutes(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = Object.fromEntries(
    dtf.formatToParts(date).map((p) => [p.type, p.value]),
  );
  const asUTC = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second),
  );
  return (asUTC - date.getTime()) / 60000;
}

function formatInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    dateStyle: "medium",
    timeStyle: "long",
  }).format(date);
}

import { useMemo, useState } from "react";
import {
  converter,
  parse,
  formatHex,
  formatHex8,
  formatRgb,
  formatHsl,
  formatCss,
} from "culori";
import type { Color } from "culori";
import { TextField } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";
import { Icon } from "@/components/icon";

const toLab = converter("lab");
const toOklab = converter("oklab");
const toOklch = converter("oklch");
const toHsl = converter("hsl");

function round(n: number | undefined, digits = 3): number {
  if (n === undefined || Number.isNaN(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

function formatLab(c: Color): string {
  const lab = toLab(c);
  return `lab(${round(lab.l, 1)}% ${round(lab.a)} ${round(lab.b)})`;
}
function formatOklab(c: Color): string {
  const ok = toOklab(c);
  return `oklab(${round(ok.l, 3)} ${round(ok.a, 4)} ${round(ok.b, 4)})`;
}
function formatOklch(c: Color): string {
  const ok = toOklch(c);
  return `oklch(${round(ok.l, 3)} ${round(ok.c, 4)} ${round(ok.h ?? 0, 1)})`;
}
function formatHslLong(c: Color): string {
  const hsl = toHsl(c);
  return (
    formatHsl({ ...hsl, mode: "hsl" }) ||
    `hsl(${round(hsl.h ?? 0, 1)} ${round((hsl.s ?? 0) * 100, 1)}% ${round((hsl.l ?? 0) * 100, 1)}%)`
  );
}

export function ColorConverter(): React.JSX.Element {
  const [input, setInput] = useState("#3D6B4F");

  const parsed = useMemo(() => parse(input.trim()), [input]);

  const rows = useMemo(() => {
    if (!parsed) return null;
    return [
      { label: "HEX", value: formatHex(parsed) },
      { label: "HEX (with alpha)", value: formatHex8(parsed) },
      { label: "RGB", value: formatRgb(parsed) },
      { label: "HSL", value: formatHslLong(parsed) },
      { label: "LAB", value: formatLab(parsed) },
      { label: "OKLAB", value: formatOklab(parsed) },
      { label: "OKLCH", value: formatOklch(parsed) },
      { label: "CSS color()", value: formatCss(parsed) ?? formatRgb(parsed) },
    ];
  }, [parsed]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="color"
          value={parsed ? formatHex(parsed) : "#000000"}
          onChange={(e) => setInput(e.target.value)}
          className="border-outline-variant h-12 w-12 cursor-pointer rounded-xl border bg-transparent"
        />
        <TextField
          className="min-w-56 flex-1 font-mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="#3D6B4F, rgb(61 107 79), oklch(0.5 0.1 150) …"
        />
      </div>

      {!parsed ? (
        <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
          <Icon name="error" size={20} className="mt-0.5 shrink-0" />
          <span>
            Could not parse that as a color. Try a hex code, rgb(), hsl(),
            lab(), or oklch() value.
          </span>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div
            className="border-outline-variant h-24 rounded-2xl border"
            style={{ backgroundColor: formatRgb(parsed) }}
          />
          {rows!.map((r) => (
            <Surface
              key={r.label}
              tone="low"
              className="border-outline-variant flex items-center justify-between gap-3 border px-4 py-3"
            >
              <div className="min-w-0">
                <div className="text-on-surface-variant text-xs">{r.label}</div>
                <div className="text-on-surface truncate font-mono text-sm">
                  {r.value}
                </div>
              </div>
              <CopyButton getText={() => r.value} label="" />
            </Surface>
          ))}
        </div>
      )}
    </div>
  );
}

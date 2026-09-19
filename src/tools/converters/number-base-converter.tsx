import { useState } from "react";
import { TextField } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";
import { Icon } from "@/components/icon";

type Base = { id: string; label: string; radix: number; prefix: string };
const BASES: Base[] = [
  { id: "dec", label: "Decimal", radix: 10, prefix: "" },
  { id: "hex", label: "Hexadecimal", radix: 16, prefix: "0x" },
  { id: "oct", label: "Octal", radix: 8, prefix: "0o" },
  { id: "bin", label: "Binary", radix: 2, prefix: "0b" },
];

export function NumberBaseConverter(): React.JSX.Element {
  const [values, setValues] = useState<Record<string, string>>({
    dec: "255",
    hex: "ff",
    oct: "377",
    bin: "11111111",
  });
  const [error, setError] = useState<string | null>(null);

  function handleChange(base: Base, raw: string): void {
    const cleaned = raw.replace(
      new RegExp(`^0${base.prefix.slice(1)}`, "i"),
      "",
    );
    if (cleaned.trim() === "") {
      setValues({ dec: "", hex: "", oct: "", bin: "" });
      setError(null);
      return;
    }
    const valid = new RegExp(`^[0-9a-fA-F]+$`).test(cleaned);
    if (!valid) {
      setValues((v) => ({ ...v, [base.id]: raw }));
      setError(`Invalid ${base.label.toLowerCase()} digit`);
      return;
    }
    const parsed = parseInt(cleaned, base.radix);
    if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
      setValues((v) => ({ ...v, [base.id]: raw }));
      setError(`Invalid ${base.label.toLowerCase()} number`);
      return;
    }
    setError(null);
    setValues(
      Object.fromEntries(BASES.map((b) => [b.id, parsed.toString(b.radix)])),
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {BASES.map((base) => (
        <Surface
          key={base.id}
          tone="low"
          className="border-outline-variant flex items-center gap-3 border p-4"
        >
          <div className="w-32 shrink-0">
            <div className="text-on-surface text-sm font-medium">
              {base.label}
            </div>
            <div className="text-on-surface-variant text-xs">
              base {base.radix}
            </div>
          </div>
          <TextField
            className="flex-1 font-mono"
            value={values[base.id] ?? ""}
            onChange={(e) => handleChange(base, e.target.value)}
            placeholder={`e.g. ${(255).toString(base.radix)}`}
          />
          <CopyButton getText={() => values[base.id] ?? ""} label="" />
        </Surface>
      ))}
      {error ? (
        <div className="text-error flex items-center gap-2 text-sm">
          <Icon name="error" size={18} /> {error}
        </div>
      ) : null}
    </div>
  );
}

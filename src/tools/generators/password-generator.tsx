import { useMemo, useState } from "react";
import { Switch, TextField } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const AMBIGUOUS = "Il1O0";

function randomInt(max: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function generate(
  length: number,
  opts: {
    lower: boolean;
    upper: boolean;
    digits: boolean;
    symbols: boolean;
    excludeAmbiguous: boolean;
  },
): string {
  let pool = "";
  if (opts.lower) pool += LOWER;
  if (opts.upper) pool += UPPER;
  if (opts.digits) pool += DIGITS;
  if (opts.symbols) pool += SYMBOLS;
  if (opts.excludeAmbiguous)
    pool = pool
      .split("")
      .filter((c) => !AMBIGUOUS.includes(c))
      .join("");
  if (!pool) return "";
  return Array.from({ length }, () => pool[randomInt(pool.length)]).join("");
}

function estimateEntropyBits(
  length: number,
  opts: { lower: boolean; upper: boolean; digits: boolean; symbols: boolean },
): number {
  let poolSize = 0;
  if (opts.lower) poolSize += 26;
  if (opts.upper) poolSize += 26;
  if (opts.digits) poolSize += 10;
  if (opts.symbols) poolSize += SYMBOLS.length;
  if (poolSize === 0) return 0;
  return Math.round(length * Math.log2(poolSize));
}

export function PasswordGenerator(): React.JSX.Element {
  const [length, setLength] = useState(20);
  const [lower, setLower] = useState(true);
  const [upper, setUpper] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [password, setPassword] = useState(() =>
    generate(20, {
      lower: true,
      upper: true,
      digits: true,
      symbols: true,
      excludeAmbiguous: false,
    }),
  );

  const bits = useMemo(
    () => estimateEntropyBits(length, { lower, upper, digits, symbols }),
    [length, lower, upper, digits, symbols],
  );
  const strength =
    bits < 40
      ? "Weak"
      : bits < 70
        ? "Fair"
        : bits < 100
          ? "Strong"
          : "Very strong";
  const strengthColor =
    bits < 40 ? "bg-error" : bits < 70 ? "bg-secondary" : "bg-primary";
  const strengthPct = Math.min(100, Math.round((bits / 128) * 100));

  function regenerate(): void {
    setPassword(
      generate(length, { lower, upper, digits, symbols, excludeAmbiguous }),
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 rounded-md border border-outline-variant bg-surface-container-low px-4 py-4">
        <code className="flex-1 truncate text-lg font-mono text-on-surface">
          {password || "—"}
        </code>
        <CopyButton getText={() => password} />
      </div>

      <div className="flex flex-col gap-1">
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
          <div
            className={`h-full rounded-full transition-all duration-300 ${strengthColor}`}
            style={{ width: `${strengthPct}%` }}
          />
        </div>
        <span className="text-xs text-on-surface-variant">
          {strength} · ~{bits} bits of entropy
        </span>
      </div>

      <label className="flex items-center gap-3 text-sm text-on-surface-variant">
        Length: <span className="font-medium text-on-surface">{length}</span>
        <input
          type="range"
          min={4}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="flex-1 accent-primary"
        />
        <TextField
          type="number"
          min={4}
          max={64}
          className="w-20 text-center"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
      </label>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Switch checked={lower} onChange={setLower} label="Lowercase" /> a-z
        </label>
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Switch checked={upper} onChange={setUpper} label="Uppercase" /> A-Z
        </label>
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Switch checked={digits} onChange={setDigits} label="Digits" /> 0-9
        </label>
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Switch checked={symbols} onChange={setSymbols} label="Symbols" /> !@#
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm text-on-surface-variant">
        <Switch
          checked={excludeAmbiguous}
          onChange={setExcludeAmbiguous}
          label="Exclude ambiguous characters"
        />{" "}
        Exclude ambiguous characters (Il1O0)
      </label>

      <Button icon="refresh" onClick={regenerate}>
        Generate new password
      </Button>
    </div>
  );
}

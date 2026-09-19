import { useMemo, useState } from "react";
import { TextArea, Select } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Format = "text" | "hex" | "binary" | "unicode" | "morse";

const MORSE: Record<string, string> = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "'": ".----.",
  "!": "-.-.--",
  "/": "-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "&": ".-...",
  ":": "---...",
  ";": "-.-.-.",
  "=": "-...-",
  "+": ".-.-.",
  "-": "-....-",
  _: "..--.-",
  '"': ".-..-.",
  "@": ".--.-.",
  " ": "/",
};
const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([k, v]) => [v, k]),
);

function textToHex(s: string): string {
  return Array.from(new TextEncoder().encode(s))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(" ");
}
function hexToText(s: string): string {
  const bytes = s
    .trim()
    .split(/\s+/)
    .map((h) => parseInt(h, 16));
  if (bytes.some((b) => Number.isNaN(b))) throw new Error("Invalid hex");
  return new TextDecoder().decode(new Uint8Array(bytes));
}
function textToBinary(s: string): string {
  return Array.from(new TextEncoder().encode(s))
    .map((b) => b.toString(2).padStart(8, "0"))
    .join(" ");
}
function binaryToText(s: string): string {
  const bytes = s
    .trim()
    .split(/\s+/)
    .map((b) => parseInt(b, 2));
  if (bytes.some((b) => Number.isNaN(b))) throw new Error("Invalid binary");
  return new TextDecoder().decode(new Uint8Array(bytes));
}
function textToUnicode(s: string): string {
  return Array.from(s)
    .map((ch) => `\\u${ch.codePointAt(0)!.toString(16).padStart(4, "0")}`)
    .join("");
}
function unicodeToText(s: string): string {
  return s.replace(/\\u([0-9a-fA-F]{4})/g, (_m, hex: string) =>
    String.fromCodePoint(parseInt(hex, 16)),
  );
}
function textToMorse(s: string): string {
  return s
    .toUpperCase()
    .split("")
    .map((ch) => MORSE[ch] ?? "")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
function morseToText(s: string): string {
  return s
    .trim()
    .split(/\s+/)
    .map((code) => MORSE_REVERSE[code] ?? "")
    .join("");
}

const CONVERTERS: Record<
  Format,
  {
    toText: (s: string) => string;
    fromText: (s: string) => string;
    label: string;
    mono: boolean;
  }
> = {
  text: {
    toText: (s) => s,
    fromText: (s) => s,
    label: "Plain text",
    mono: false,
  },
  hex: {
    toText: hexToText,
    fromText: textToHex,
    label: "Hex bytes",
    mono: true,
  },
  binary: {
    toText: binaryToText,
    fromText: textToBinary,
    label: "Binary",
    mono: true,
  },
  unicode: {
    toText: unicodeToText,
    fromText: textToUnicode,
    label: "Unicode escapes (\\uXXXX)",
    mono: true,
  },
  morse: {
    toText: morseToText,
    fromText: textToMorse,
    label: "International Morse code",
    mono: true,
  },
};

export function Textify(): React.JSX.Element {
  const [from, setFrom] = useState<Format>("text");
  const [to, setTo] = useState<Format>("morse");
  const [input, setInput] = useState("Hello Bear");

  const result = useMemo(() => {
    try {
      const plain = CONVERTERS[from].toText(input);
      return {
        output: CONVERTERS[to].fromText(plain),
        error: null as string | null,
      };
    } catch (err) {
      return {
        output: "",
        error: err instanceof Error ? err.message : "Conversion failed",
      };
    }
  }, [input, from, to]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          From
          <Select
            value={from}
            onChange={(e) => setFrom(e.target.value as Format)}
          >
            {Object.entries(CONVERTERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </Select>
        </label>
        <Icon name="arrow_right_alt" />
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          To
          <Select value={to} onChange={(e) => setTo(e.target.value as Format)}>
            {Object.entries(CONVERTERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </Select>
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Input
          </span>
          <TextArea
            rows={10}
            monospace={CONVERTERS[from].mono}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant text-sm font-medium">
              {result.error ? "Error" : "Output"}
            </span>
            {!result.error && result.output ? (
              <CopyButton getText={() => result.output} />
            ) : null}
          </div>
          {result.error ? (
            <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
              <Icon name="error" size={20} className="mt-0.5 shrink-0" />
              <span>{result.error}</span>
            </div>
          ) : (
            <TextArea
              readOnly
              rows={10}
              monospace={CONVERTERS[to].mono}
              value={result.output}
            />
          )}
        </div>
      </div>
    </div>
  );
}

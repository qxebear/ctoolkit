import { useMemo, useState } from "react";
import punycode from "punycode";
import { TextArea, Chip } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Mode = "encode" | "decode";

function hasNonAscii(label: string): boolean {
  return Array.from(label).some((ch) => ch.codePointAt(0)! > 127);
}

export function PunycodeConverter(): React.JSX.Element {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState("café.com");

  const result = useMemo(() => {
    try {
      if (mode === "encode") {
        return {
          output: input
            .split(".")
            .map((label) =>
              hasNonAscii(label) ? `xn--${punycode.encode(label)}` : label,
            )
            .join("."),
          error: null as string | null,
        };
      }
      return {
        output: input
          .split(".")
          .map((label) =>
            label.startsWith("xn--") ? punycode.decode(label.slice(4)) : label,
          )
          .join("."),
        error: null as string | null,
      };
    } catch (err) {
      return {
        output: "",
        error:
          err instanceof Error ? err.message : "Could not convert this input",
      };
    }
  }, [input, mode]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Chip active={mode === "encode"} onClick={() => setMode("encode")}>
          Unicode → Punycode
        </Chip>
        <Chip active={mode === "decode"} onClick={() => setMode("decode")}>
          Punycode → Unicode
        </Chip>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <TextArea
          rows={4}
          monospace
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? "café.com" : "xn--caf-dma.com"}
        />
        <div className="flex flex-col gap-2">
          {result.error ? (
            <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
              <Icon name="error" size={20} className="mt-0.5 shrink-0" />
              <span>{result.error}</span>
            </div>
          ) : (
            <TextArea readOnly rows={4} value={result.output} />
          )}
          {!result.error && result.output ? (
            <div className="self-end">
              <CopyButton getText={() => result.output} />
            </div>
          ) : null}
        </div>
      </div>
      <p className="text-on-surface-variant text-xs">
        Works per domain label (the parts between dots), matching how browsers
        encode internationalized domain names (IDN).
      </p>
    </div>
  );
}

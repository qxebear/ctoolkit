import { useMemo, useState } from "react";
import { TextArea, Chip } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Mode = "encode" | "decode";

export function Base64Text(): React.JSX.Element {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState("Hello, bear!");

  const result = useMemo(() => {
    try {
      if (mode === "encode") {
        return {
          output: btoa(unescape(encodeURIComponent(input))),
          error: null as string | null,
        };
      }
      return {
        output: decodeURIComponent(escape(atob(input.trim()))),
        error: null as string | null,
      };
    } catch {
      return {
        output: "",
        error:
          mode === "encode"
            ? "Could not encode this input"
            : "Invalid Base64 string",
      };
    }
  }, [input, mode]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Chip active={mode === "encode"} onClick={() => setMode("encode")}>
          Encode
        </Chip>
        <Chip active={mode === "decode"} onClick={() => setMode("decode")}>
          Decode
        </Chip>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            {mode === "encode" ? "Plain text" : "Base64"}
          </span>
          <TextArea
            rows={12}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant text-sm font-medium">
              {result.error
                ? "Error"
                : mode === "encode"
                  ? "Base64"
                  : "Plain text"}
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
            <TextArea readOnly rows={12} value={result.output} />
          )}
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import { TextArea, Chip } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Mode = "encode" | "decode";
type Scope = "component" | "full-uri";

export function UrlEncodeDecode(): React.JSX.Element {
  const [mode, setMode] = useState<Mode>("encode");
  const [scope, setScope] = useState<Scope>("component");
  const [input, setInput] = useState(
    "https://example.com/search?q=hello world&lang=en",
  );

  const result = useMemo(() => {
    try {
      if (mode === "encode") {
        return {
          output:
            scope === "component"
              ? encodeURIComponent(input)
              : encodeURI(input),
          error: null as string | null,
        };
      }
      return {
        output:
          scope === "component" ? decodeURIComponent(input) : decodeURI(input),
        error: null as string | null,
      };
    } catch {
      return {
        output: "",
        error:
          "Could not process this input — check for malformed % sequences.",
      };
    }
  }, [input, mode, scope]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Chip active={mode === "encode"} onClick={() => setMode("encode")}>
          Encode
        </Chip>
        <Chip active={mode === "decode"} onClick={() => setMode("decode")}>
          Decode
        </Chip>
        <span className="bg-outline-variant mx-2 w-px" />
        <Chip
          active={scope === "component"}
          onClick={() => setScope("component")}
        >
          Component
        </Chip>
        <Chip
          active={scope === "full-uri"}
          onClick={() => setScope("full-uri")}
        >
          Full URI
        </Chip>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <TextArea
          rows={10}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex flex-col gap-2">
          {result.error ? (
            <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
              <Icon name="error" size={20} className="mt-0.5 shrink-0" />
              <span>{result.error}</span>
            </div>
          ) : (
            <TextArea readOnly rows={10} value={result.output} />
          )}
          {!result.error && result.output ? (
            <div className="self-end">
              <CopyButton getText={() => result.output} />
            </div>
          ) : null}
        </div>
      </div>
      <p className="text-on-surface-variant text-xs">
        "Component" encodes reserved URI characters like{" "}
        <code>&amp; ? / :</code> (use for query values). "Full URI" leaves those
        characters untouched (use for whole URLs).
      </p>
    </div>
  );
}

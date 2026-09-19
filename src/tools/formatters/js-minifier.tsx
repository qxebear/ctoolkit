import { useState } from "react";
import { TextArea } from "@/components/fields";
import { Switch } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

const SAMPLE = `function add(a, b) {\n  // returns the sum\n  return a + b;\n}\n\nconst greeting = "hello";\nconsole.log(greeting, add(2, 3));\n`;

export function JsMinifier(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mangle, setMangle] = useState(true);
  const [busy, setBusy] = useState(false);

  async function minify(): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      const { minify: terserMinify } = await import("terser");
      const result = await terserMinify(input, {
        mangle,
        compress: true,
        format: { comments: false },
      });
      setOutput(result.code ?? "");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not minify — check your JS syntax",
      );
    } finally {
      setBusy(false);
    }
  }

  const savedPct =
    output && input
      ? Math.max(0, Math.round((1 - output.length / input.length) * 100))
      : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Input JavaScript
          </span>
          <TextArea
            rows={14}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant text-sm font-medium">
              {error
                ? "Error"
                : savedPct !== null
                  ? `Minified (−${savedPct}% size)`
                  : "Minified output"}
            </span>
            {output && !error ? <CopyButton getText={() => output} /> : null}
          </div>
          {error ? (
            <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
              <Icon name="error" size={20} className="mt-0.5 shrink-0" />
              <span className="whitespace-pre-wrap">{error}</span>
            </div>
          ) : (
            <TextArea
              readOnly
              rows={14}
              value={output}
              placeholder="Minified code will appear here…"
            />
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={minify} disabled={busy} icon="compress">
          {busy ? "Minifying…" : "Minify"}
        </Button>
        <label className="text-on-surface-variant flex items-center gap-2 text-sm">
          <Switch
            checked={mangle}
            onChange={setMangle}
            label="Mangle variable names"
          />
          Mangle variable names
        </label>
      </div>
    </div>
  );
}

import { useState } from "react";
import { TextArea } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Chip } from "@/components/fields";
import { Icon } from "@/components/icon";

type Lang = "html" | "css" | "js" | "ts" | "json";

const SAMPLES: Record<Lang, string> = {
  html: '<!doctype html><html><head><title>Hi</title></head><body><div class="a"   ><p>Hello   world</p></div></body></html>',
  css: ".a{color :red;margin:0 0 0   0} .b , .c{display:flex;gap:8px}",
  js: 'function greet(name){if(name){console.log("hi "+name)}else{console.log("hi")}}',
  ts: "type User={name:string,age:number}; function greet(u:User):string{return `hi ${u.name}`}",
  json: '{"a":1,"b":[1,2,3],"c":{"d":true}}',
};

export function CodeFormatter(): React.JSX.Element {
  const [lang, setLang] = useState<Lang>("html");
  const [input, setInput] = useState(SAMPLES.html);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function changeLang(next: Lang): void {
    setLang(next);
    setInput(SAMPLES[next]);
    setOutput("");
    setError(null);
  }

  async function format(): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      const prettier = await import("prettier/standalone");
      let plugins: import("prettier").Plugin[];
      let parser: string;
      if (lang === "html") {
        plugins = [(await import("prettier/plugins/html")).default];
        parser = "html";
      } else if (lang === "css") {
        plugins = [(await import("prettier/plugins/postcss")).default];
        parser = "css";
      } else if (lang === "json") {
        plugins = [
          (await import("prettier/plugins/babel")).default,
          (await import("prettier/plugins/estree")).default,
        ];
        parser = "json";
      } else if (lang === "ts") {
        plugins = [
          (await import("prettier/plugins/typescript")).default,
          (await import("prettier/plugins/estree")).default,
        ];
        parser = "typescript";
      } else {
        plugins = [
          (await import("prettier/plugins/babel")).default,
          (await import("prettier/plugins/estree")).default,
        ];
        parser = "babel";
      }
      const formatted = await prettier.format(input, {
        parser,
        plugins,
        semi: !!true,
        singleQuote: true,
        printWidth: 90,
      });
      setOutput(formatted);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not format this code",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {(["html", "css", "js", "ts", "json"] as Lang[]).map((l) => (
          <Chip key={l} active={lang === l} onClick={() => changeLang(l)}>
            {l.toUpperCase()}
          </Chip>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Input
          </span>
          <TextArea
            rows={16}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant text-sm font-medium">
              {error ? "Error" : "Formatted output"}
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
              rows={16}
              value={output}
              placeholder="Formatted code will appear here…"
            />
          )}
        </div>
      </div>

      <div>
        <Button
          onClick={format}
          disabled={busy}
          icon={busy ? undefined : "auto_fix_high"}
        >
          {busy ? "Formatting…" : "Format code"}
        </Button>
      </div>
    </div>
  );
}

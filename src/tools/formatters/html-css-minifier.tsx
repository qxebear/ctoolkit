import { useState } from "react";
import { TextArea, Chip } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Lang = "html" | "css";

const SAMPLES: Record<Lang, string> = {
  html: '<!doctype html>\n<html>\n  <head>\n    <title>Hi</title>\n  </head>\n  <body>\n    <div class="a">\n      <p>Hello   world</p>\n    </div>\n  </body>\n</html>\n',
  css: ".a {\n  color: red;\n  margin: 0 0 0 0;\n}\n\n.b, .c {\n  display: flex;\n  gap: 8px;\n}\n",
};

export function HtmlCssMinifier(): React.JSX.Element {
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

  async function minify(): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      if (lang === "css") {
        const { default: init, transform } = await import("lightningcss-wasm");
        await init();

        const result = transform({
          filename: "style.css",
          code: new TextEncoder().encode(input),
          minify: true,
        });

        setOutput(new TextDecoder().decode(result.code));
      } else {
        const { minify: htmlMinify } = await import("@minify-html/wasm");

        const result = htmlMinify(new TextEncoder().encode(input), {
          keep_comments: false,
          keep_closing_tags: true,
          minify_css: true,
          minify_js: true,
        });

        setOutput(new TextDecoder().decode(result));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not minify this input",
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
      <div className="flex gap-2">
        <Chip active={lang === "html"} onClick={() => changeLang("html")}>
          HTML
        </Chip>
        <Chip active={lang === "css"} onClick={() => changeLang("css")}>
          CSS
        </Chip>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-on-surface-variant text-sm font-medium">
            Input {lang.toUpperCase()}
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
      <Button onClick={minify} disabled={busy} icon="compress">
        {busy ? "Minifying…" : "Minify"}
      </Button>
    </div>
  );
}

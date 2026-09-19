import { useEffect, useRef, useState } from "react";
import SparkMD5 from "spark-md5";
import { TextArea } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";
import { Icon } from "@/components/icon";

const ALGOS = [
  { id: "MD5", label: "MD5" },
  { id: "SHA-1", label: "SHA-1" },
  { id: "SHA-256", label: "SHA-256" },
  { id: "SHA-384", label: "SHA-384" },
  { id: "SHA-512", label: "SHA-512" },
] as const;

function bufferToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function HashGenerator(): React.JSX.Element {
  const [input, setInput] = useState("Bear builds cool tools");
  const [results, setResults] = useState<Record<string, string>>({});
  const requestId = useRef(0);

  useEffect(() => {
    const id = ++requestId.current;
    async function run(): Promise<void> {
      const encoder = new TextEncoder();
      const data = encoder.encode(input);
      const next: Record<string, string> = { MD5: SparkMD5.hash(input) };
      for (const algo of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) {
        const digest = await crypto.subtle.digest(algo, data);
        next[algo] = bufferToHex(digest);
      }
      if (requestId.current === id) setResults(next);
    }
    void run();
  }, [input]);

  return (
    <div className="flex flex-col gap-4">
      <TextArea
        rows={4}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type text to hash…"
      />
      <div className="flex flex-col gap-2">
        {ALGOS.map((a) => (
          <Surface
            key={a.id}
            tone="low"
            className="border-outline-variant flex items-center justify-between gap-3 border px-4 py-3"
          >
            <div className="min-w-0">
              <div className="text-on-surface-variant text-xs">{a.label}</div>
              <div className="text-on-surface truncate font-mono text-sm">
                {results[a.id] ?? "—"}
              </div>
            </div>
            <CopyButton getText={() => results[a.id] ?? ""} label="" />
          </Surface>
        ))}
      </div>
      <div className="text-on-surface-variant flex items-start gap-2 text-xs">
        <Icon name="info" size={16} className="mt-0.5 shrink-0" />
        <span>
          MD5 and SHA-1 are fast to brute-force and unsuitable for password
          storage — use them only for checksums/identifiers.
        </span>
      </div>
    </div>
  );
}

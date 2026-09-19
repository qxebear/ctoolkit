import { useRef, useState } from "react";
import SparkMD5 from "spark-md5";
import { Icon } from "@/components/icon";
import { Surface } from "@/components/surface";
import { CopyButton } from "@/components/copy-button";
import { Select } from "@/components/fields";

const ALGOS = ["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
type Algo = (typeof ALGOS)[number];

function bufferToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function FileChecksum(): React.JSX.Element {
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState(0);
  const [algo, setAlgo] = useState<Algo>("SHA-256");
  const [hash, setHash] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentFile = useRef<File | null>(null);

  async function computeFor(file: File, chosenAlgo: Algo): Promise<void> {
    setBusy(true);
    setHash(null);
    try {
      if (chosenAlgo === "MD5") {
        const buf = await file.arrayBuffer();
        setHash(SparkMD5.ArrayBuffer.hash(buf));
      } else {
        const buf = await file.arrayBuffer();
        const digest = await crypto.subtle.digest(chosenAlgo, buf);
        setHash(bufferToHex(digest));
      }
    } finally {
      setBusy(false);
    }
  }

  function handleFile(file: File): void {
    currentFile.current = file;
    setFileName(file.name);
    setFileSize(file.size);
    void computeFor(file, algo);
  }

  function handleAlgoChange(next: Algo): void {
    setAlgo(next);
    if (currentFile.current) void computeFor(currentFile.current, next);
  }

  return (
    <div className="flex flex-col gap-5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files[0];
          if (f) handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 transition-colors ${dragOver ? "border-primary bg-primary-container/20" : "border-outline-variant hover:bg-surface-container-low"}`}
      >
        <Icon name="draft" size={32} className="text-primary" />
        <p className="text-on-surface-variant text-sm">
          Drop any file here, or click to choose one — nothing is uploaded
          anywhere
        </p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
      </div>

      {fileName ? (
        <>
          <Surface
            tone="low"
            className="border-outline-variant flex items-center justify-between border p-4"
          >
            <div>
              <div className="text-on-surface text-sm">{fileName}</div>
              <div className="text-on-surface-variant text-xs">
                {(fileSize / 1024).toFixed(1)} KB
              </div>
            </div>
            <Select
              value={algo}
              onChange={(e) => handleAlgoChange(e.target.value as Algo)}
            >
              {ALGOS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </Select>
          </Surface>

          <Surface
            tone="low"
            className="border-outline-variant flex items-center justify-between gap-3 border p-4"
          >
            <code className="text-on-surface truncate text-sm">
              {busy ? "Computing…" : (hash ?? "—")}
            </code>
            {hash ? <CopyButton getText={() => hash} /> : null}
          </Surface>
        </>
      ) : null}
    </div>
  );
}

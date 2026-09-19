import { useRef, useState } from "react";
import { TextArea, Chip } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Mode = "encode" | "decode";

export function Base64Image(): React.JSX.Element {
  const [mode, setMode] = useState<Mode>("encode");
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File): void {
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setDataUrl(result);
      setText(result);
    };
    reader.onerror = () => setError("Could not read that file");
    reader.readAsDataURL(file);
  }

  function handleDecode(value: string): void {
    setText(value);
    setError(null);
    const trimmed = value.trim();
    if (!trimmed) {
      setDataUrl(null);
      return;
    }
    const withPrefix = trimmed.startsWith("data:")
      ? trimmed
      : `data:image/png;base64,${trimmed}`;
    setDataUrl(withPrefix);
  }

  function changeMode(next: Mode): void {
    setMode(next);
    setDataUrl(null);
    setText("");
    setError(null);
  }

  function download(): void {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    const ext = dataUrl.match(/data:image\/(\w+)/)?.[1] ?? "png";
    a.download = `image.${ext}`;
    a.click();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Chip active={mode === "encode"} onClick={() => changeMode("encode")}>
          Image → Base64
        </Chip>
        <Chip active={mode === "decode"} onClick={() => changeMode("decode")}>
          Base64 → Image
        </Chip>
      </div>

      {mode === "encode" ? (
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
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 transition-colors ${dragOver ? "border-primary bg-primary-container/20" : "border-outline-variant hover:bg-surface-container-low"}`}
        >
          <Icon name="image" size={32} className="text-primary" />
          <p className="text-on-surface-variant text-sm">
            Drop an image here, or click to choose one
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </div>
      ) : (
        <TextArea
          rows={6}
          value={text}
          onChange={(e) => handleDecode(e.target.value)}
          placeholder="Paste a data: URL or raw Base64 string…"
        />
      )}

      {error ? <p className="text-error text-sm">{error}</p> : null}

      {dataUrl ? (
        <div className="flex flex-col gap-3">
          <div className="border-outline-variant flex justify-center rounded-md border bg-[repeating-conic-gradient(#8883_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] p-4">
            <img
              src={dataUrl}
              alt="preview"
              className="max-h-64 object-contain"
              onError={() => setError("Could not decode this as an image")}
            />
          </div>
          {mode === "encode" ? (
            <>
              <TextArea readOnly rows={6} value={dataUrl} />
              <div className="flex justify-end">
                <CopyButton getText={() => dataUrl} />
              </div>
            </>
          ) : (
            <div className="flex justify-end">
              <button
                onClick={download}
                className="bg-surface-container-high hover:bg-surface-container-highest h-9 rounded-full px-4 text-sm"
              >
                Download image
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

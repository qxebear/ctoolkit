import { useState } from "react";
import { TextArea, Select } from "@/components/fields";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <circle cx="100" cy="100" r="80" fill="#3D6B4F" />
  <text x="100" y="112" font-size="28" text-anchor="middle" fill="white" font-family="sans-serif">bear</text>
</svg>`;

type Format = "png" | "webp" | "jpeg";

export function SvgToImage(): React.JSX.Element {
  const [svg, setSvg] = useState(SAMPLE_SVG);
  const [width, setWidth] = useState(512);
  const [format, setFormat] = useState<Format>("png");
  const [transparent, setTransparent] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function render(): Promise<string> {
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const aspect = (img.naturalHeight || 1) / (img.naturalWidth || 1);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round(width * aspect);
      const ctx = canvas.getContext("2d")!;
      if (!transparent || format === "jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL(`image/${format}`, 0.92);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function handleConvert(): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      setPreview(await render());
    } catch {
      setError("Could not parse that SVG. Make sure it is well-formed.");
    } finally {
      setBusy(false);
    }
  }

  function download(): void {
    if (!preview) return;
    const a = document.createElement("a");
    a.href = preview;
    a.download = `image.${format}`;
    a.click();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <span className="text-on-surface-variant text-sm font-medium">
          SVG source
        </span>
        <TextArea
          rows={12}
          value={svg}
          onChange={(e) => setSvg(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-on-surface-variant flex items-center gap-2 text-sm">
            Width (px)
            <input
              type="number"
              min={16}
              max={4096}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="bg-surface-container-low border-outline-variant h-9 w-24 rounded-full border px-3 text-sm"
            />
          </label>
          <label className="text-on-surface-variant flex items-center gap-2 text-sm">
            Format
            <Select
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
              <option value="jpeg">JPEG</option>
            </Select>
          </label>
          {format !== "jpeg" ? (
            <label className="text-on-surface-variant flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={transparent}
                onChange={(e) => setTransparent(e.target.checked)}
              />
              Transparent background
            </label>
          ) : null}
        </div>
        <Button onClick={handleConvert} disabled={busy} icon="image">
          {busy ? "Rendering…" : "Render image"}
        </Button>
        {error ? (
          <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
            <Icon name="error" size={20} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="border-outline-variant flex min-h-64 w-full flex-1 items-center justify-center rounded-md border bg-[repeating-conic-gradient(#8883_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] p-6">
          {preview ? (
            <img
              src={preview}
              alt="Rendered preview"
              className="max-h-72 object-contain"
            />
          ) : (
            <span className="text-on-surface-variant text-sm">
              Preview will appear here
            </span>
          )}
        </div>
        {preview ? (
          <Button variant="tonal" icon="download" onClick={download}>
            Download {format.toUpperCase()}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

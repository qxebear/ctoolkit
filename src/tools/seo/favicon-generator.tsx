import { useRef, useState } from "react";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Surface } from "@/components/surface";
import { encodeIco } from "@/lib/ico-encoder";

type Output = { name: string; blob: Blob; previewUrl: string };

const PNG_TARGETS = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "favicon-48x48.png", size: 48 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
  { name: "mstile-150x150.png", size: 150 },
];

async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function renderToCanvas(
  img: HTMLImageElement,
  size: number,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, size, size);
  // Cover-fit, centered, onto a transparent square canvas
  const scale = Math.max(size / img.width, size / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Could not encode image"))),
      "image/png",
    );
  });
}

export function FaviconGenerator(): React.JSX.Element {
  const [outputs, setOutputs] = useState<Output[]>([]);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function processFile(file: File): Promise<void> {
    setBusy(true);
    try {
      const img = await loadImage(file);
      const results: Output[] = [];
      const icoImages: { size: number; png: ArrayBuffer }[] = [];

      for (const target of PNG_TARGETS) {
        const canvas = renderToCanvas(img, target.size);
        const blob = await canvasToBlob(canvas);
        results.push({
          name: target.name,
          blob,
          previewUrl: URL.createObjectURL(blob),
        });
        if ([16, 32, 48].includes(target.size)) {
          icoImages.push({ size: target.size, png: await blob.arrayBuffer() });
        }
      }

      const icoBlob = encodeIco(icoImages);
      results.unshift({
        name: "favicon.ico",
        blob: icoBlob,
        previewUrl: URL.createObjectURL(icoBlob),
      });

      setOutputs(results);
    } finally {
      setBusy(false);
    }
  }

  function downloadOne(o: Output): void {
    const url = URL.createObjectURL(o.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = o.name;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function downloadZip(): Promise<void> {
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    for (const o of outputs) zip.file(o.name, o.blob);
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = "favicons.zip";
    a.click();
    URL.revokeObjectURL(url);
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
          const file = e.dataTransfer.files[0];
          if (file) void processFile(file);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 transition-colors ${dragOver ? "border-primary bg-primary-container/20" : "border-outline-variant hover:bg-surface-container-low"}`}
      >
        <Icon name="upload_file" size={36} className="text-primary" />
        <p className="text-on-surface-variant text-center text-sm">
          Drop a square image (PNG/JPG/SVG, ideally 512×512 or larger), or click
          to choose one
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void processFile(f);
          }}
        />
      </div>

      {busy ? (
        <p className="text-on-surface-variant text-sm">Generating sizes…</p>
      ) : null}

      {outputs.length > 0 ? (
        <>
          <div className="flex justify-end">
            <Button variant="tonal" icon="folder_zip" onClick={downloadZip}>
              Download all (.zip)
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {outputs.map((o) => (
              <Surface
                key={o.name}
                tone="low"
                className="border-outline-variant flex flex-col items-center gap-2 border p-4"
              >
                <img
                  src={o.previewUrl}
                  alt={o.name}
                  className="h-14 w-14 object-contain"
                  style={{ imageRendering: "pixelated" }}
                />
                <span className="text-on-surface-variant text-center text-xs break-all">
                  {o.name}
                </span>
                <button
                  onClick={() => downloadOne(o)}
                  className="bg-surface-container-high hover:bg-surface-container-highest h-7 rounded-full px-3 text-xs"
                >
                  Download
                </button>
              </Surface>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

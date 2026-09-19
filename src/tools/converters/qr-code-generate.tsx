import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { TextArea, Select } from "@/components/fields";
import { Button } from "@/components/button";

export function QrCodeGenerate(): React.JSX.Element {
  const [text, setText] = useState("https://example.com");
  const [errorLevel, setErrorLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (!text.trim()) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      return;
    }
    QRCode.toCanvas(canvasRef.current, text, {
      width: 288,
      margin: 2,
      errorCorrectionLevel: errorLevel,
      color: { dark: fg, light: bg },
    })
      .then(() => setError(null))
      .catch((err: Error) => setError(err.message));
  }, [text, errorLevel, fg, bg]);

  function download(format: "png" | "svg"): void {
    if (format === "png") {
      const url = canvasRef.current?.toDataURL("image/png");
      if (!url) return;
      const a = document.createElement("a");
      a.href = url;
      a.download = "qrcode.png";
      a.click();
    } else {
      QRCode.toString(text, {
        type: "svg",
        errorCorrectionLevel: errorLevel,
        color: { dark: fg, light: bg },
      }).then((svg) => {
        const blob = new Blob([svg], { type: "image/svg+xml" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "qrcode.svg";
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Content (URL, text, wifi:// etc.)
          </span>
          <TextArea
            rows={4}
            monospace={false}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-on-surface-variant flex items-center gap-2 text-sm">
            Error correction
            <Select
              value={errorLevel}
              onChange={(e) =>
                setErrorLevel(e.target.value as "L" | "M" | "Q" | "H")
              }
            >
              <option value="L">L — 7%</option>
              <option value="M">M — 15%</option>
              <option value="Q">Q — 25%</option>
              <option value="H">H — 30%</option>
            </Select>
          </label>
          <label className="text-on-surface-variant flex items-center gap-2 text-sm">
            Foreground
            <input
              type="color"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="border-outline-variant h-9 w-9 rounded-md border bg-transparent"
            />
          </label>
          <label className="text-on-surface-variant flex items-center gap-2 text-sm">
            Background
            <input
              type="color"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="border-outline-variant h-9 w-9 rounded-md border bg-transparent"
            />
          </label>
        </div>
        {error ? <p className="text-error text-sm">{error}</p> : null}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="rounded-2xl bg-white p-4 shadow-md">
          <canvas ref={canvasRef} width={288} height={288} />
        </div>
        <div className="flex gap-2">
          <Button
            variant="tonal"
            icon="download"
            onClick={() => download("png")}
          >
            PNG
          </Button>
          <Button
            variant="tonal"
            icon="download"
            onClick={() => download("svg")}
          >
            SVG
          </Button>
        </div>
      </div>
    </div>
  );
}

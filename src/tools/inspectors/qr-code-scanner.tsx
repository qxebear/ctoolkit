import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { CopyButton } from "@/components/copy-button";
import { Surface } from "@/components/surface";

export function QrCodeScanner(): React.JSX.Element {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  function stopCamera(): void {
    setScanning(false);
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  useEffect(() => () => stopCamera(), []);

  async function startCamera(): Promise<void> {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanning(true);
      tick();
    } catch {
      setError(
        "Could not access the camera. You can still upload an image below.",
      );
    }
  }

  function tick(): void {
    const video = videoRef.current;
    if (!video || video.readyState !== video.HAVE_ENOUGH_DATA) {
      rafRef.current = requestAnimationFrame(tick);
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);
    if (code) {
      setResult(code.data);
      stopCamera();
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }

  async function handleFile(file: File): Promise<void> {
    setError(null);
    setResult(null);
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      if (code) setResult(code.data);
      else setError("No QR code found in that image.");
    } catch {
      setError("Could not read that image file.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {!scanning ? (
          <Button icon="videocam" onClick={startCamera}>
            Scan with camera
          </Button>
        ) : (
          <Button variant="danger" icon="videocam_off" onClick={stopCamera}>
            Stop camera
          </Button>
        )}
        <Button
          variant="tonal"
          icon="upload_file"
          onClick={() => inputRef.current?.click()}
        >
          Upload image
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />
      </div>

      {scanning ? (
        <div className="border-outline-variant max-w-md overflow-hidden rounded-2xl border">
          <video ref={videoRef} className="w-full" muted playsInline />
        </div>
      ) : null}

      {error ? (
        <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
          <Icon name="error" size={20} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {result ? (
        <Surface
          tone="low"
          className="border-outline-variant flex items-center justify-between gap-3 border p-4"
        >
          <span className="text-on-surface text-sm break-all">{result}</span>
          <CopyButton getText={() => result} />
        </Surface>
      ) : null}
    </div>
  );
}

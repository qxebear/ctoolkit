import { useMemo, useState } from "react";
import { TextArea, TextField, Select } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";

type IconEntry = { sizes: string; src: string; type: string; purpose: string };

export function ManifestGenerator(): React.JSX.Element {
  const [name, setName] = useState("cToolKit");
  const [shortName, setShortName] = useState("cToolKit");
  const [description, setDescription] = useState(
    "Client-side developer tools that work offline.",
  );
  const [startUrl, setStartUrl] = useState("/");
  const [display, setDisplay] = useState("standalone");
  const [orientation, setOrientation] = useState("any");
  const [themeColor, setThemeColor] = useState("#1b1b1f");
  const [backgroundColor, setBackgroundColor] = useState("#1b1b1f");
  const [icons, setIcons] = useState<IconEntry[]>([
    {
      sizes: "192x192",
      src: "/icons/icon-192.png",
      type: "image/png",
      purpose: "any",
    },
    {
      sizes: "512x512",
      src: "/icons/icon-512.png",
      type: "image/png",
      purpose: "any",
    },
    {
      sizes: "512x512",
      src: "/icons/icon-512-maskable.png",
      type: "image/png",
      purpose: "maskable",
    },
  ]);

  function updateIcon(i: number, patch: Partial<IconEntry>): void {
    setIcons((arr) =>
      arr.map((icon, idx) => (idx === i ? { ...icon, ...patch } : icon)),
    );
  }

  const manifest = useMemo(
    () => ({
      name,
      short_name: shortName,
      description,
      start_url: startUrl,
      display,
      orientation,
      theme_color: themeColor,
      background_color: backgroundColor,
      icons: icons.filter((i) => i.src.trim()),
    }),
    [
      name,
      shortName,
      description,
      startUrl,
      display,
      orientation,
      themeColor,
      backgroundColor,
      icons,
    ],
  );

  const output = JSON.stringify(manifest, null, 2);

  function download(): void {
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "manifest.webmanifest";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Name
          </span>
          <TextField value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Short name
          </span>
          <TextField
            value={shortName}
            onChange={(e) => setShortName(e.target.value)}
            maxLength={12}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Description
          </span>
          <TextArea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            monospace={false}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Start URL
            </span>
            <TextField
              value={startUrl}
              onChange={(e) => setStartUrl(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Display
            </span>
            <Select
              value={display}
              onChange={(e) => setDisplay(e.target.value)}
            >
              <option value="standalone">standalone</option>
              <option value="fullscreen">fullscreen</option>
              <option value="minimal-ui">minimal-ui</option>
              <option value="browser">browser</option>
            </Select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Orientation
            </span>
            <Select
              value={orientation}
              onChange={(e) => setOrientation(e.target.value)}
            >
              <option value="any">any</option>
              <option value="portrait">portrait</option>
              <option value="landscape">landscape</option>
            </Select>
          </label>
          <div />
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Theme color
            </span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={themeColor}
                onChange={(e) => setThemeColor(e.target.value)}
                className="border-outline-variant h-10 w-10 rounded-md border bg-transparent"
              />
              <TextField
                value={themeColor}
                onChange={(e) => setThemeColor(e.target.value)}
                className="flex-1"
              />
            </div>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Background color
            </span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="border-outline-variant h-10 w-10 rounded-md border bg-transparent"
              />
              <TextField
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="flex-1"
              />
            </div>
          </label>
        </div>

        <span className="text-on-surface-variant mt-2 text-sm font-medium">
          Icons
        </span>
        {icons.map((icon, i) => (
          <div key={i} className="flex flex-wrap gap-2">
            <TextField
              className="min-w-40 flex-1"
              value={icon.src}
              onChange={(e) => updateIcon(i, { src: e.target.value })}
              placeholder="/icons/icon-192.png"
            />
            <TextField
              className="w-28"
              value={icon.sizes}
              onChange={(e) => updateIcon(i, { sizes: e.target.value })}
              placeholder="192x192"
            />
            <Select
              value={icon.purpose}
              onChange={(e) => updateIcon(i, { purpose: e.target.value })}
            >
              <option value="any">any</option>
              <option value="maskable">maskable</option>
            </Select>
          </div>
        ))}
        <Button
          variant="text"
          icon="add"
          onClick={() =>
            setIcons((arr) => [
              ...arr,
              { sizes: "", src: "", type: "image/png", purpose: "any" },
            ])
          }
        >
          Add icon
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant text-sm font-medium">
            manifest.webmanifest
          </span>
          <div className="flex gap-2">
            <CopyButton getText={() => output} />
            <Button variant="tonal" icon="download" onClick={download}>
              Download
            </Button>
          </div>
        </div>
        <TextArea readOnly rows={20} value={output} />
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import { TextArea, TextField, Select } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";

export function MetaTagGenerator(): React.JSX.Element {
  const [title, setTitle] = useState("My Website");
  const [description, setDescription] = useState(
    "This is the description of my website!",
  );
  const [url, setUrl] = useState("https://example.com/");
  const [siteName, setSiteName] = useState("Website");
  const [image, setImage] = useState("https://example.com/og-image.png");
  const [twitterHandle, setTwitterHandle] = useState("@yourhandle");
  const [twitterCard, setTwitterCard] = useState("summary_large_image");
  const [themeColor, setThemeColor] = useState("#1b1b1f");
  const [robots, setRobots] = useState("index, follow");

  const output = useMemo(() => {
    const lines = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<meta name="robots" content="${robots}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta name="theme-color" content="${themeColor}" />`,
      "",
      "<!-- Open Graph -->",
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:site_name" content="${siteName}" />`,
      `<meta property="og:image" content="${image}" />`,
      "",
      "<!-- Twitter -->",
      `<meta name="twitter:card" content="${twitterCard}" />`,
      twitterHandle
        ? `<meta name="twitter:site" content="${twitterHandle}" />`
        : "",
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      "",
      "<!-- Icons -->",
      `<link rel="icon" href="/favicon.ico" sizes="any" />`,
      `<link rel="icon" type="image/png" href="/favicon-32x32.png" sizes="32x32" />`,
      `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
      `<link rel="manifest" href="/manifest.webmanifest" />`,
    ].filter((l) => l !== "");
    return lines.join("\n") + "\n";
  }, [
    title,
    description,
    url,
    siteName,
    image,
    twitterHandle,
    twitterCard,
    themeColor,
    robots,
  ]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Page title
          </span>
          <TextField value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Description
          </span>
          <TextArea
            rows={2}
            monospace={false}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Canonical URL
          </span>
          <TextField value={url} onChange={(e) => setUrl(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Site name
          </span>
          <TextField
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Social preview image URL
          </span>
          <TextField value={image} onChange={(e) => setImage(e.target.value)} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Twitter handle
            </span>
            <TextField
              value={twitterHandle}
              onChange={(e) => setTwitterHandle(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-on-surface-variant text-sm font-medium">
              Twitter card type
            </span>
            <Select
              value={twitterCard}
              onChange={(e) => setTwitterCard(e.target.value)}
            >
              <option value="summary_large_image">summary_large_image</option>
              <option value="summary">summary</option>
            </Select>
          </label>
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
              Robots
            </span>
            <Select value={robots} onChange={(e) => setRobots(e.target.value)}>
              <option value="index, follow">index, follow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
              <option value="noindex, follow">noindex, follow</option>
            </Select>
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant text-sm font-medium">
            HTML head tags
          </span>
          <CopyButton getText={() => output} />
        </div>
        <TextArea readOnly rows={24} value={output} />
      </div>
    </div>
  );
}

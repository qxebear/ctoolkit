import { useMemo, useState } from "react";
import { TextArea, TextField, Select } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Freq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never"
  | "";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function SitemapGenerator(): React.JSX.Element {
  const [urls, setUrls] = useState(
    "https://example.com/\nhttps://example.com/about\nhttps://example.com/blog",
  );
  const [freq, setFreq] = useState<Freq>("weekly");
  const [priority, setPriority] = useState("0.7");
  const [includeLastmod, setIncludeLastmod] = useState(true);
  const [discoverUrl, setDiscoverUrl] = useState("");
  const [discoverError, setDiscoverError] = useState<string | null>(null);
  const [discovering, setDiscovering] = useState(false);

  const lastmod = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const urlList = useMemo(
    () =>
      urls
        .split("\n")
        .map((u) => u.trim())
        .filter(Boolean),
    [urls],
  );

  const xml = useMemo(() => {
    const entries = urlList
      .map((u) => {
        const parts = [`    <loc>${escapeXml(u)}</loc>`];
        if (includeLastmod) parts.push(`    <lastmod>${lastmod}</lastmod>`);
        if (freq) parts.push(`    <changefreq>${freq}</changefreq>`);
        if (priority) parts.push(`    <priority>${priority}</priority>`);
        return `  <url>\n${parts.join("\n")}\n  </url>`;
      })
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  }, [urlList, freq, priority, includeLastmod, lastmod]);

  async function discover(): Promise<void> {
    if (!discoverUrl.trim()) return;
    setDiscovering(true);
    setDiscoverError(null);
    try {
      const res = await fetch(discoverUrl.trim());
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const base = new URL(discoverUrl.trim());
      const found = new Set<string>();
      doc.querySelectorAll("a[href]").forEach((a) => {
        const href = a.getAttribute("href");
        if (!href) return;
        try {
          const abs = new URL(href, base);
          if (abs.origin === base.origin && !abs.hash)
            found.add(abs.toString());
        } catch {
          /* ignore invalid hrefs */
        }
      });
      if (found.size === 0)
        throw new Error("No same-origin links found on that page.");
      setUrls((prev) =>
        Array.from(
          new Set([...prev.split("\n").filter(Boolean), ...found]),
        ).join("\n"),
      );
    } catch (err) {
      setDiscoverError(
        err instanceof Error
          ? `${err.message} — many sites block cross-origin requests (CORS), so this best-effort crawl may not work everywhere. Paste URLs manually below instead.`
          : "Could not fetch that page.",
      );
    } finally {
      setDiscovering(false);
    }
  }

  function download(): void {
    const blob = new Blob([xml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-on-surface-variant text-sm font-medium">
          Try to discover links from a URL (best-effort, same-origin only — most
          sites block this via CORS)
        </span>
        <div className="flex flex-wrap gap-2">
          <TextField
            className="min-w-56 flex-1"
            value={discoverUrl}
            onChange={(e) => setDiscoverUrl(e.target.value)}
            placeholder="https://example.com"
          />
          <Button
            variant="tonal"
            icon="travel_explore"
            onClick={discover}
            disabled={discovering}
          >
            {discovering ? "Scanning…" : "Scan page"}
          </Button>
        </div>
        {discoverError ? (
          <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-3 text-xs">
            <Icon name="info" size={16} className="mt-0.5 shrink-0" />
            <span>{discoverError}</span>
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="text-on-surface-variant text-sm font-medium">
            URLs (one per line)
          </span>
          <TextArea
            rows={12}
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-4">
            <label className="text-on-surface-variant flex items-center gap-2 text-sm">
              Change frequency
              <Select
                value={freq}
                onChange={(e) => setFreq(e.target.value as Freq)}
              >
                <option value="">None</option>
                <option value="always">Always</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="never">Never</option>
              </Select>
            </label>
            <label className="text-on-surface-variant flex items-center gap-2 text-sm">
              Priority
              <TextField
                className="w-20"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              />
            </label>
            <label className="text-on-surface-variant flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={includeLastmod}
                onChange={(e) => setIncludeLastmod(e.target.checked)}
              />
              Include lastmod
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant text-sm font-medium">
              sitemap.xml ({urlList.length} URLs)
            </span>
            <div className="flex gap-2">
              <CopyButton getText={() => xml} />
              <Button variant="tonal" icon="download" onClick={download}>
                Download
              </Button>
            </div>
          </div>
          <TextArea readOnly rows={16} value={xml} />
        </div>
      </div>
    </div>
  );
}

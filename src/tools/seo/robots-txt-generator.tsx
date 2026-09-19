import { useMemo, useState } from "react";
import { TextArea, TextField } from "@/components/fields";
import { Button } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";

type Rule = { id: string; agent: string; allow: boolean; path: string };

const COMMON_AGENTS = [
  { label: "All bots", value: "*" },
  { label: "Googlebot", value: "Googlebot" },
  { label: "Bingbot", value: "Bingbot" },
  { label: "GPTBot (OpenAI)", value: "GPTBot" },
  { label: "ChatGPT-User", value: "ChatGPT-User" },
  { label: "CCBot (Common Crawl)", value: "CCBot" },
  { label: "ClaudeBot", value: "ClaudeBot" },
  { label: "Google-Extended (AI training)", value: "Google-Extended" },
  { label: "Bytespider (TikTok/ByteDance)", value: "Bytespider" },
  { label: "facebookexternalhit", value: "facebookexternalhit" },
  { label: "Twitterbot", value: "Twitterbot" },
  { label: "AhrefsBot", value: "AhrefsBot" },
  { label: "SemrushBot", value: "SemrushBot" },
];

let ruleId = 0;
function newRule(agent = "*", allow = true, path = "/"): Rule {
  ruleId += 1;
  return { id: `r${ruleId}`, agent, allow, path };
}

export function RobotsTxtGenerator(): React.JSX.Element {
  const [rules, setRules] = useState<Rule[]>([
    newRule("*", true, "/"),
    newRule("GPTBot", false, "/"),
  ]);
  const [sitemapUrl, setSitemapUrl] = useState(
    "https://example.com/sitemap.xml",
  );
  const [crawlDelay, setCrawlDelay] = useState("");

  function update(id: string, patch: Partial<Rule>): void {
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  const output = useMemo(() => {
    const byAgent = new Map<string, Rule[]>();
    for (const r of rules) {
      if (!byAgent.has(r.agent)) byAgent.set(r.agent, []);
      byAgent.get(r.agent)!.push(r);
    }
    const blocks: string[] = [];
    for (const [agent, agentRules] of byAgent) {
      const lines = [`User-agent: ${agent || "*"}`];
      for (const r of agentRules) {
        lines.push(`${r.allow ? "Allow" : "Disallow"}: ${r.path || "/"}`);
      }
      if (crawlDelay.trim()) lines.push(`Crawl-delay: ${crawlDelay.trim()}`);
      blocks.push(lines.join("\n"));
    }
    if (sitemapUrl.trim()) blocks.push(`Sitemap: ${sitemapUrl.trim()}`);
    return blocks.join("\n\n") + "\n";
  }, [rules, sitemapUrl, crawlDelay]);

  function download(): void {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <span className="text-on-surface-variant text-sm font-medium">
          Rules
        </span>
        {rules.map((r) => (
          <div
            key={r.id}
            className="border-outline-variant flex flex-wrap items-center gap-2 rounded-md border p-3"
          >
            <select
              value={r.agent}
              onChange={(e) => update(r.id, { agent: e.target.value })}
              className="bg-surface-container-low border-outline-variant h-9 min-w-40 rounded-full border px-3 text-sm"
            >
              {COMMON_AGENTS.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
            <select
              value={r.allow ? "allow" : "disallow"}
              onChange={(e) =>
                update(r.id, { allow: e.target.value === "allow" })
              }
              className="bg-surface-container-low border-outline-variant h-9 rounded-full border px-3 text-sm"
            >
              <option value="allow">Allow</option>
              <option value="disallow">Disallow</option>
            </select>
            <TextField
              className="!h-9 min-w-32 flex-1"
              value={r.path}
              onChange={(e) => update(r.id, { path: e.target.value })}
              placeholder="/path"
            />
            <button
              onClick={() => setRules((rs) => rs.filter((x) => x.id !== r.id))}
              className="text-on-surface-variant hover:text-error ml-auto"
              aria-label="Remove rule"
            >
              <Icon name="delete" size={20} />
            </button>
          </div>
        ))}
        <Button
          variant="tonal"
          icon="add"
          onClick={() => setRules((rs) => [...rs, newRule()])}
        >
          Add rule
        </Button>

        <label className="mt-2 flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Sitemap URL
          </span>
          <TextField
            value={sitemapUrl}
            onChange={(e) => setSitemapUrl(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-on-surface-variant text-sm font-medium">
            Crawl-delay (seconds, optional)
          </span>
          <TextField
            value={crawlDelay}
            onChange={(e) => setCrawlDelay(e.target.value)}
            placeholder="e.g. 10"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant text-sm font-medium">
            robots.txt
          </span>
          <div className="flex gap-2">
            <CopyButton getText={() => output} />
            <Button variant="tonal" icon="download" onClick={download}>
              Download
            </Button>
          </div>
        </div>
        <TextArea readOnly rows={18} value={output} />
      </div>
    </div>
  );
}

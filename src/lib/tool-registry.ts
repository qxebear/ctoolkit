import { lazy } from "react";
import type { ToolSection } from "./tool-types";

export const SECTIONS: ToolSection[] = [
  {
    id: "formatters",
    name: "Formatters & Converters",
    description: "Clean up, format, and transform code and text.",
    icon: "text_fields",
    tools: [
      {
        id: "json-formatter",
        name: "JSON Formatter",
        shortDescription: "Pretty-print, validate, and minify JSON.",
        longDescription:
          "Format, validate, and minify JSON with adjustable indentation and key sorting.",
        icon: "data_object",
        keywords: ["json", "pretty print", "validate"],
        howToUse: [
          "Paste or type JSON into the input box.",
          "Choose an indent width and whether to sort keys.",
          "Copy the formatted result, or minify it back down.",
        ],
        features: [
          "Instant validation with clear error messages",
          "Adjustable indentation (2, 4, or tab)",
          "Optional recursive key sorting",
          "One-click minify",
        ],
        faqs: [
          {
            question: "Does this send my JSON anywhere?",
            answer:
              "No — parsing and formatting happen entirely in your browser using the native JSON parser.",
          },
          {
            question: "Can it fix invalid JSON?",
            answer:
              "It reports what's wrong (with position info) so you can fix it, but it won't guess at your intent.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/formatters/json-formatter").then((m) => ({
            default: m.JsonFormatter,
          })),
        ),
      },
      {
        id: "code-formatter",
        name: "HTML / CSS / JS Formatter",
        shortDescription: "Format HTML, CSS, JS, TS, or JSON with Prettier.",
        longDescription:
          "Format HTML, CSS, JavaScript, TypeScript, or JSON using Prettier — the same formatter many editors use, running fully offline in your browser.",
        icon: "code",
        keywords: [
          "prettier",
          "beautify",
          "html",
          "css",
          "javascript",
          "typescript",
        ],
        howToUse: [
          "Pick a language tab.",
          "Paste your code.",
          "Click Format code.",
        ],
        features: [
          "Powered by Prettier standalone (loaded on demand)",
          "Supports HTML, CSS, JS, TS, and JSON",
          "Consistent, opinionated formatting",
        ],
        faqs: [
          {
            question: "Is my code uploaded anywhere?",
            answer:
              "No — Prettier runs as a WebAssembly-free JS bundle entirely in your browser tab.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/formatters/code-formatter").then((m) => ({
            default: m.CodeFormatter,
          })),
        ),
      },
      {
        id: "js-minifier",
        name: "JS Minifier",
        shortDescription: "Shrink JavaScript with Terser.",
        longDescription:
          "Minify JavaScript using Terser — the same minifier used by most modern bundlers — directly in your browser.",
        icon: "compress",
        keywords: ["terser", "uglify", "minify javascript"],
        howToUse: [
          "Paste your JavaScript.",
          "Toggle variable mangling if desired.",
          "Click Minify.",
        ],
        features: [
          "Real Terser compression + mangling",
          "Shows size reduction percentage",
          "Strips comments automatically",
        ],
        faqs: [
          {
            question: "Will mangling break my code?",
            answer:
              "Mangling renames local variables only, so it is safe for most code, but avoid it if you rely on Function.prototype.toString() output.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/formatters/js-minifier").then((m) => ({
            default: m.JsMinifier,
          })),
        ),
      },
      {
        id: "html-css-minifier",
        name: "HTML/CSS Minifier",
        shortDescription: "Strip whitespace and comments from HTML or CSS.",
        longDescription:
          "Minify HTML or CSS by stripping whitespace, comments, and redundant syntax.",
        icon: "unfold_less",
        keywords: ["minify html", "minify css", "whitespace"],
        howToUse: [
          "Choose HTML or CSS.",
          "Paste your markup or styles.",
          "Click Minify.",
        ],
        features: [
          "Collapses whitespace and removes comments",
          "Optimizes CSS with clean-css (level 2)",
          "Shows size reduction percentage",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/formatters/html-css-minifier").then((m) => ({
            default: m.HtmlCssMinifier,
          })),
        ),
      },
      {
        id: "markdown-preview",
        name: "Markdown Preview",
        shortDescription: "Live CommonMark + GFM preview.",
        longDescription:
          "Write Markdown (CommonMark + GitHub Flavored Markdown) and see a live, sanitized HTML preview side by side.",
        icon: "article",
        keywords: ["commonmark", "gfm", "markdown"],
        howToUse: [
          "Write Markdown in the editor.",
          "Watch the live preview update.",
          "Switch to source-only or preview-only view if needed.",
        ],
        features: [
          "GitHub Flavored Markdown: tables, task lists, strikethrough",
          "Sanitized output (DOMPurify) — safe to paste untrusted Markdown",
          "Split, source, or preview-only layouts",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/formatters/markdown-preview").then((m) => ({
            default: m.MarkdownPreview,
          })),
        ),
      },
      {
        id: "case-converter",
        name: "Case Converter",
        shortDescription: "Convert text between naming conventions.",
        longDescription:
          "Convert any text between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, and more — instantly, for every case at once.",
        icon: "match_case",
        keywords: [
          "camelcase",
          "snake_case",
          "kebab-case",
          "pascalcase",
          "title case",
        ],
        howToUse: [
          "Type or paste text.",
          "Copy whichever case format you need.",
        ],
        features: [
          "10 case formats generated simultaneously",
          "Smart word-boundary detection for camelCase/PascalCase input",
          "One-click copy per format",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/formatters/case-converter").then((m) => ({
            default: m.CaseConverter,
          })),
        ),
      },
      {
        id: "slugify",
        name: "Slugify",
        shortDescription: "Generate URL-friendly slugs from text.",
        longDescription:
          "Turn any title or phrase into a clean, URL-friendly slug.",
        icon: "link",
        keywords: ["url slug", "permalink"],
        howToUse: [
          "Type a title or phrase.",
          "Adjust separator, casing, and strictness as needed.",
          "Copy the resulting slug.",
        ],
        features: [
          "Strips accents and diacritics",
          "Custom separator character",
          "Strict mode removes all non-alphanumeric characters",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/formatters/slugify").then((m) => ({
            default: m.Slugify,
          })),
        ),
      },
    ],
  },
  {
    id: "seo",
    name: "Website & SEO",
    description:
      "Generate the files search engines, AI crawlers, and social platforms look for.",
    icon: "travel_explore",
    tools: [
      {
        id: "robots-txt-generator",
        name: "Robots.txt Generator",
        shortDescription:
          "Allow or block search engines, AI bots, and crawlers.",
        longDescription:
          "Build a robots.txt file that allows or blocks specific search engines, AI training bots, and social media crawlers.",
        icon: "smart_toy",
        keywords: ["robots.txt", "crawlers", "ai bots", "gptbot"],
        howToUse: [
          "Add a rule for each bot you want to allow or block.",
          "Set an optional sitemap URL and crawl delay.",
          "Copy or download the result.",
        ],
        features: [
          "Presets for common bots (Googlebot, GPTBot, ClaudeBot, CCBot, etc.)",
          "Multiple rules per agent",
          "Sitemap and crawl-delay directives",
        ],
        faqs: [
          {
            question: "Do all bots respect robots.txt?",
            answer:
              "No — it is a voluntary convention. Well-behaved crawlers honor it, but it is not a security mechanism.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/seo/robots-txt-generator").then((m) => ({
            default: m.RobotsTxtGenerator,
          })),
        ),
      },
      {
        id: "sitemap-generator",
        name: "Sitemap.xml Generator",
        shortDescription: "Build a sitemap from a list of URLs.",
        longDescription:
          "Generate a sitemap.xml from a list of URLs you paste in, with an optional best-effort same-origin link scan.",
        icon: "map",
        keywords: ["sitemap.xml", "sitemap"],
        howToUse: [
          "Paste your URLs, one per line, or try scanning a page for same-origin links.",
          "Set change frequency and priority.",
          "Copy or download sitemap.xml.",
        ],
        features: [
          "Best-effort client-side link discovery (where CORS allows)",
          "Configurable changefreq, priority, and lastmod",
          "Valid sitemaps.org XML output",
        ],
        faqs: [
          {
            question: "Why can't it crawl any website?",
            answer:
              "Browsers block cross-origin requests (CORS) by default for security, so most sites cannot be scanned directly from another origin. Paste the URLs manually as a reliable fallback.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/seo/sitemap-generator").then((m) => ({
            default: m.SitemapGenerator,
          })),
        ),
      },
      {
        id: "llms-txt-generator",
        name: "LLMs.txt Generator",
        shortDescription: "Give AI crawlers a structured map of your site.",
        longDescription:
          "Build an llms.txt file — a proposed convention that gives AI systems a concise, structured summary of your site's key pages.",
        icon: "smart_toy",
        keywords: ["llms.txt", "ai crawlers"],
        howToUse: [
          "Fill in your site name, summary, and details.",
          "Add sections of links (e.g. Docs, Guides).",
          "Copy or download llms.txt.",
        ],
        features: [
          "Structured Markdown output matching the llms.txt spec",
          "Multiple link sections",
          "One-click download",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/seo/llms-txt-generator").then((m) => ({
            default: m.LlmsTxtGenerator,
          })),
        ),
      },
      {
        id: "manifest-generator",
        name: "Manifest.json Generator",
        shortDescription: "Build a web app manifest for PWAs.",
        longDescription:
          "Create a web app manifest (manifest.json / manifest.webmanifest) that describes your app to browsers and app stores.",
        icon: "widgets",
        keywords: ["pwa", "manifest.json", "web app manifest"],
        howToUse: [
          "Fill in name, colors, and display mode.",
          "Add your icon URLs and sizes.",
          "Copy or download the manifest.",
        ],
        features: [
          "Covers all core manifest fields",
          "Supports maskable icon purpose",
          "Live JSON preview",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/seo/manifest-generator").then((m) => ({
            default: m.ManifestGenerator,
          })),
        ),
      },
      {
        id: "favicon-generator",
        name: "Favicon Generator",
        shortDescription:
          "Generate every standard favicon size from one image.",
        longDescription:
          "Upload one square image and generate favicon.ico plus every standard PNG size for browsers, iOS, Android, and Windows tiles.",
        icon: "photo_size_select_large",
        keywords: ["favicon", "apple-touch-icon", "android-chrome"],
        howToUse: [
          "Drop or select a square source image (512×512 or larger recommended).",
          "Wait for all sizes to render.",
          "Download individually or as a zip.",
        ],
        features: [
          "Generates a real multi-image .ico file",
          "Covers favicon, Apple touch icon, Android Chrome, and MS tile sizes",
          "Download all at once as a zip, or pick individual files",
        ],
        faqs: [
          {
            question: "What image size should I start with?",
            answer:
              "A square PNG or SVG at least 512×512 gives the sharpest results across all generated sizes.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/seo/favicon-generator").then((m) => ({
            default: m.FaviconGenerator,
          })),
        ),
      },
      {
        id: "meta-tag-generator",
        name: "Meta Tag Generator",
        shortDescription: "Open Graph, Twitter Card, and SEO meta tags.",
        longDescription:
          "Generate the full set of HTML head tags for SEO, Open Graph, Twitter Cards, and favicons.",
        icon: "html",
        keywords: ["open graph", "twitter card", "meta tags", "seo"],
        howToUse: [
          "Fill in your title, description, URL, and preview image.",
          "Adjust Twitter and robots settings.",
          "Copy the generated tags into your <head>.",
        ],
        features: [
          "Open Graph + Twitter Card tags",
          "Canonical URL and robots directives",
          "Favicon and manifest link tags included",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/seo/meta-tag-generator").then((m) => ({
            default: m.MetaTagGenerator,
          })),
        ),
      },
    ],
  },
  {
    id: "generators",
    name: "Generators",
    description: "Create hashes, identifiers, and secure passwords.",
    icon: "auto_awesome",
    tools: [
      {
        id: "hash-generator",
        name: "Hash Generator",
        shortDescription: "MD5, SHA-1, SHA-256, SHA-384, SHA-512.",
        longDescription:
          "Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes of any text, all at once.",
        icon: "tag",
        keywords: ["md5", "sha256", "sha1", "checksum"],
        howToUse: ["Type or paste text.", "Copy any of the computed hashes."],
        features: [
          "Five algorithms computed simultaneously",
          "Uses the native Web Crypto API for SHA family",
          "Nothing leaves your browser",
        ],
        faqs: [
          {
            question: "Is MD5 secure?",
            answer:
              "No — MD5 and SHA-1 are broken for cryptographic purposes. Use SHA-256 or better for anything security-sensitive.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/generators/hash-generator").then((m) => ({
            default: m.HashGenerator,
          })),
        ),
      },
      {
        id: "uuid-generator",
        name: "UUID Generator",
        shortDescription: "Generate v4 UUIDs in bulk.",
        longDescription:
          "Generate cryptographically random UUID v4 identifiers, one at a time or in bulk.",
        icon: "fingerprint",
        keywords: ["uuid", "guid", "unique id"],
        howToUse: [
          "Set how many UUIDs you need.",
          "Click Generate.",
          "Copy one or all of them.",
        ],
        features: [
          "Uses crypto.randomUUID() under the hood",
          "Generate up to 500 at once",
          "Optional uppercase and no-hyphen formatting",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/generators/uuid-generator").then((m) => ({
            default: m.UuidGenerator,
          })),
        ),
      },
      {
        id: "password-generator",
        name: "Password Generator",
        shortDescription: "Generate strong, random passwords.",
        longDescription:
          "Generate strong, cryptographically random passwords with a live entropy estimate.",
        icon: "password",
        keywords: ["password", "random password", "secure password"],
        howToUse: [
          "Adjust length and character sets.",
          "Click Generate new password.",
          "Copy it to your clipboard or password manager.",
        ],
        features: [
          "Uses crypto.getRandomValues() for true randomness",
          "Live entropy estimate and strength meter",
          "Optional exclusion of visually ambiguous characters",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/generators/password-generator").then((m) => ({
            default: m.PasswordGenerator,
          })),
        ),
      },
    ],
  },
  {
    id: "converters",
    name: "Converters",
    description: "Convert between text, image, and data formats.",
    icon: "sync_alt",
    tools: [
      {
        id: "base64-text",
        name: "Base64 Encode/Decode",
        shortDescription: "Encode or decode text as Base64.",
        longDescription:
          "Encode plain text to Base64, or decode Base64 back to text — with full Unicode support.",
        icon: "data_object",
        keywords: ["base64"],
        howToUse: [
          "Choose Encode or Decode.",
          "Paste your text or Base64 string.",
        ],
        features: ["Full UTF-8 support", "Instant, live conversion"],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/base64-text").then((m) => ({
            default: m.Base64Text,
          })),
        ),
      },
      {
        id: "qr-code-generate",
        name: "QR Code Generator",
        shortDescription: "Turn any text or URL into a QR code.",
        longDescription:
          "Generate a QR code from any text, URL, or Wi-Fi string, with adjustable colors and error correction.",
        icon: "qr_code_2",
        keywords: ["qr code"],
        howToUse: [
          "Type or paste content.",
          "Adjust colors and error correction if needed.",
          "Download as PNG or SVG.",
        ],
        features: [
          "Adjustable error correction level",
          "Custom foreground/background colors",
          "PNG and SVG export",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/qr-code-generate").then((m) => ({
            default: m.QrCodeGenerate,
          })),
        ),
      },
      {
        id: "url-encode-decode",
        name: "URL Encode/Decode",
        shortDescription: "Percent-encode or decode URLs and components.",
        longDescription:
          "Percent-encode or decode text for safe use in URLs, with separate modes for full URIs and individual components.",
        icon: "link",
        keywords: ["url encode", "percent encoding", "uri"],
        howToUse: [
          "Choose Encode or Decode.",
          "Choose Component or Full URI scope.",
          "Paste your text.",
        ],
        features: [
          "Component vs full-URI encoding modes",
          "Handles malformed input gracefully",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/url-encode-decode").then((m) => ({
            default: m.UrlEncodeDecode,
          })),
        ),
      },
      {
        id: "base64-image",
        name: "Base64 Image Encode/Decode",
        shortDescription: "Convert images to/from Base64 data URLs.",
        longDescription:
          "Convert an image file to a Base64 data URL, or decode a data URL / raw Base64 string back into a viewable, downloadable image.",
        icon: "image",
        keywords: ["base64 image", "data url"],
        howToUse: [
          "Pick a direction: Image → Base64 or Base64 → Image.",
          "Drop a file or paste a Base64 string.",
          "Copy the result or download the image.",
        ],
        features: [
          "Drag-and-drop upload",
          "Live image preview with transparency checkerboard",
          "Accepts raw Base64 or full data: URLs",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/base64-image").then((m) => ({
            default: m.Base64Image,
          })),
        ),
      },
      {
        id: "textify",
        name: "Textify",
        shortDescription:
          "Convert between text, hex, binary, unicode, and Morse.",
        longDescription:
          "Convert text between plain text, hex bytes, binary, Unicode escapes (\\uXXXX), and International Morse code.",
        icon: "transform",
        keywords: ["hex", "binary", "morse code", "unicode escape"],
        howToUse: [
          'Pick a "From" and "To" format.',
          "Type or paste your input.",
        ],
        features: [
          "Five interchangeable formats",
          "Full International Morse code alphabet",
          "UTF-8 aware hex/binary conversion",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/textify").then((m) => ({
            default: m.Textify,
          })),
        ),
      },
      {
        id: "number-base-converter",
        name: "Number Base Converter",
        shortDescription: "Convert between decimal, hex, octal, and binary.",
        longDescription:
          "Convert a number between decimal, hexadecimal, octal, and binary — all fields update live as you type.",
        icon: "pin",
        keywords: ["hex to decimal", "binary converter", "octal"],
        howToUse: [
          "Type a number into any field.",
          "The other bases update automatically.",
        ],
        features: [
          "Live two-way conversion across four bases",
          "Input validation per base",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/number-base-converter").then((m) => ({
            default: m.NumberBaseConverter,
          })),
        ),
      },
      {
        id: "json-to-table",
        name: "JSON to Table",
        shortDescription: "View JSON arrays as a table, export to CSV.",
        longDescription:
          "Turn a JSON array of objects into a readable table and export it as CSV.",
        icon: "table_chart",
        keywords: ["json to csv", "json table"],
        howToUse: [
          "Paste a JSON array of objects.",
          "Review the generated table.",
          "Copy or download the CSV.",
        ],
        features: [
          "Automatic column detection across rows",
          "CSV export via download or clipboard",
          "Nested values shown as inline JSON",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/json-to-table").then((m) => ({
            default: m.JsonToTable,
          })),
        ),
      },
      {
        id: "svg-to-image",
        name: "SVG to Image",
        shortDescription: "Rasterize SVG to PNG, WebP, or JPEG.",
        longDescription:
          "Rasterize SVG markup into a PNG, WebP, or JPEG image at any resolution, using the browser's own canvas.",
        icon: "image",
        keywords: ["svg to png", "rasterize svg"],
        howToUse: [
          "Paste your SVG source.",
          "Set the target width and format.",
          "Render and download.",
        ],
        features: [
          "Adjustable output width (height scales automatically)",
          "Transparent background support for PNG/WebP",
          "No server round-trip — rendered on canvas",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/svg-to-image").then((m) => ({
            default: m.SvgToImage,
          })),
        ),
      },
      {
        id: "punycode-converter",
        name: "Punycode Encode/Decode",
        shortDescription: "Convert internationalized domain labels.",
        longDescription:
          "Encode Unicode domain names to Punycode (xn--…) or decode Punycode back to Unicode, per domain label.",
        icon: "language",
        keywords: ["punycode", "idn", "internationalized domain"],
        howToUse: [
          "Pick a direction.",
          "Type a domain like café.com or xn--caf-dma.com.",
        ],
        features: [
          "Per-label domain handling (splits on dots)",
          "Matches browser IDNA behavior",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/converters/punycode-converter").then((m) => ({
            default: m.PunycodeConverter,
          })),
        ),
      },
    ],
  },
  {
    id: "inspectors",
    name: "Inspectors & Analyzers",
    description: "Test, inspect, and analyze code, data, and files.",
    icon: "search",
    tools: [
      {
        id: "regex-tester",
        name: "Regex Tester",
        shortDescription: "Test regular expressions with live highlighting.",
        longDescription:
          "Test a regular expression against sample text, with live match highlighting, flags, and capture groups.",
        icon: "regular_expression",
        keywords: ["regex", "regular expression"],
        howToUse: [
          "Type a pattern and select flags.",
          "Paste test text.",
          "Review highlighted matches and capture groups below.",
        ],
        features: [
          "Live highlighting of all matches",
          "Toggle g/i/m/s/u flags",
          "Capture group breakdown per match",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/regex-tester").then((m) => ({
            default: m.RegexTester,
          })),
        ),
      },
      {
        id: "diff-checker",
        name: "Diff Checker",
        shortDescription: "Compare two texts, line by line or word by word.",
        longDescription:
          "Compare two blocks of text and see exactly what changed, at either line or word granularity.",
        icon: "difference",
        keywords: ["diff", "compare text"],
        howToUse: [
          "Paste the original text on the left.",
          "Paste the changed text on the right.",
          "Choose line or word granularity.",
        ],
        features: [
          "Line-by-line or word-by-word comparison",
          "Added/removed counts",
          "Inline highlighted diff view",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/diff-checker").then((m) => ({
            default: m.DiffChecker,
          })),
        ),
      },
      {
        id: "timestamp-tool",
        name: "Timestamp Converter",
        shortDescription: "Convert Unix timestamps to and from dates.",
        longDescription:
          "Convert between Unix timestamps and human-readable dates, with a live current-time clock.",
        icon: "schedule",
        keywords: ["unix timestamp", "epoch"],
        howToUse: [
          "Type a timestamp (seconds or milliseconds) or an ISO date.",
          "The other field updates automatically.",
        ],
        features: [
          "Live current timestamp clock",
          "Accepts seconds or milliseconds",
          "Shows UTC, local, ISO, and relative time",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/timestamp-tool").then((m) => ({
            default: m.TimestampTool,
          })),
        ),
      },
      {
        id: "date-formatter",
        name: "Date Formatter",
        shortDescription: "Format dates with custom patterns.",
        longDescription:
          "Format any date using custom date-fns style tokens, with handy presets.",
        icon: "calendar_month",
        keywords: ["date format", "date-fns"],
        howToUse: [
          "Enter a date.",
          "Type or pick a format pattern.",
          "Copy the formatted result.",
        ],
        features: [
          "Full date-fns token support",
          "One-click common presets",
          "Live validation",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/date-formatter").then((m) => ({
            default: m.DateFormatterTool,
          })),
        ),
      },
      {
        id: "timezone-converter",
        name: "Timezone Converter",
        shortDescription: "Convert a time across multiple timezones.",
        longDescription:
          "Convert a specific date and time from one timezone into several others at once.",
        icon: "public",
        keywords: ["timezone", "utc offset"],
        howToUse: [
          "Pick a date, time, and source timezone.",
          "Add as many target timezones as you like.",
        ],
        features: [
          "DST-aware conversion via Intl API",
          "Add unlimited target timezones",
          "Uses your system timezone by default",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/timezone-converter").then((m) => ({
            default: m.TimezoneConverter,
          })),
        ),
      },
      {
        id: "word-counter",
        name: "Word Counter",
        shortDescription: "Count words, characters, lines, and sentences.",
        longDescription:
          "Count words, characters, lines, sentences, and paragraphs in any text, with an estimated reading time.",
        icon: "short_text",
        keywords: ["word count", "character count"],
        howToUse: [
          "Type or paste text into the box.",
          "Stats update live below.",
        ],
        features: [
          "Seven live statistics",
          "Estimated reading time",
          "No length limit",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/word-counter").then((m) => ({
            default: m.WordCounter,
          })),
        ),
      },
      {
        id: "qr-code-scanner",
        name: "QR Code Scanner",
        shortDescription: "Scan QR codes with your camera or an image.",
        longDescription:
          "Scan a QR code using your device camera, or decode one from an uploaded image.",
        icon: "qr_code_scanner",
        keywords: ["qr scanner", "decode qr"],
        howToUse: [
          'Click "Scan with camera" and point at a QR code, or upload an image instead.',
        ],
        features: [
          "Live camera scanning",
          "Image upload fallback",
          "Nothing is uploaded — decoding happens on-device",
        ],
        faqs: [
          {
            question: "Why can't it access my camera?",
            answer:
              "Camera access requires a secure (HTTPS) context and your permission — check your browser's site settings if it was blocked.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/inspectors/qr-code-scanner").then((m) => ({
            default: m.QrCodeScanner,
          })),
        ),
      },
      {
        id: "file-checksum",
        name: "File Checksum",
        shortDescription: "Compute a file's hash without uploading it.",
        longDescription:
          "Compute the MD5, SHA-1, SHA-256, SHA-384, or SHA-512 checksum of any file, entirely on-device.",
        icon: "verified",
        keywords: ["checksum", "file hash"],
        howToUse: [
          "Drop or select a file.",
          "Choose a hash algorithm.",
          "Copy the resulting checksum.",
        ],
        features: [
          "Works on files of any type",
          "Switch algorithms without re-uploading",
          "File never leaves your device",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/file-checksum").then((m) => ({
            default: m.FileChecksum,
          })),
        ),
      },
      {
        id: "jwt-decoder",
        name: "JWT'd — Decoder & Verifier",
        shortDescription: "Decode and verify JSON Web Tokens.",
        longDescription:
          "Decode a JWT's header and payload, check its expiry, and verify HMAC (HS256/384/512) signatures with a shared secret.",
        icon: "key",
        keywords: ["jwt", "json web token"],
        howToUse: [
          "Paste a JWT.",
          "Review the decoded header and payload.",
          "Optionally enter the HMAC secret to verify the signature.",
        ],
        features: [
          "Decodes header, payload, and expiry",
          "HMAC signature verification (HS256/384/512)",
          'Clear "unsupported algorithm" messaging for RS/ES tokens',
        ],
        faqs: [
          {
            question: "Can it verify RS256 tokens?",
            answer:
              "Not yet — RSA/ECDSA verification needs a public key rather than a shared secret; only HMAC algorithms are supported today.",
          },
        ],
        Component: lazy(() =>
          import("@/tools/inspectors/jwt-decoder").then((m) => ({
            default: m.JwtDecoder,
          })),
        ),
      },
      {
        id: "color-converter",
        name: "Color Converter",
        shortDescription: "Convert between hex, rgb, hsl, lab, oklab, oklch.",
        longDescription:
          "Convert a color between hex, rgb(a), hsl(a), lab, oklab, and oklch notations.",
        icon: "palette",
        keywords: ["color picker", "oklch", "hex to rgb"],
        howToUse: [
          "Type or pick a color.",
          "Read off any of the converted formats.",
        ],
        features: [
          "Supports modern CSS Color Module 4 spaces (oklab, oklch, lab)",
          "Native color picker input",
          "Accepts nearly any CSS color string",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/color-converter").then((m) => ({
            default: m.ColorConverter,
          })),
        ),
      },
      {
        id: "json-path-tool",
        name: "JSON Path",
        shortDescription: "Query JSON with JSONPath expressions.",
        longDescription:
          "Query a JSON document using JSONPath expressions, including filters and wildcards.",
        icon: "account_tree",
        keywords: ["jsonpath", "json query"],
        howToUse: [
          "Paste your JSON.",
          "Write a JSONPath expression.",
          "Review the matched results.",
        ],
        features: [
          "Full JSONPath syntax including filter expressions",
          "Live match count",
          "Clear error messages for invalid JSON or paths",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/json-path-tool").then((m) => ({
            default: m.JsonPathTool,
          })),
        ),
      },
      {
        id: "csv-viewer",
        name: "CSV Viewer",
        shortDescription: "Browse, sort, and filter CSV data.",
        longDescription:
          "Paste or upload CSV data and browse it as a sortable, filterable table.",
        icon: "table_rows",
        keywords: ["csv", "view csv"],
        howToUse: [
          "Paste CSV text or upload a .csv file.",
          "Click a column header to sort.",
          "Type in the filter box to search all columns.",
        ],
        features: [
          "Click-to-sort columns (numeric-aware)",
          "Full-text filter across all columns",
          "Handles quoted fields and edge cases via PapaParse",
        ],
        faqs: [],
        Component: lazy(() =>
          import("@/tools/inspectors/csv-viewer").then((m) => ({
            default: m.CsvViewer,
          })),
        ),
      },
    ],
  },
];

export const ALL_TOOLS = SECTIONS.flatMap((s) =>
  s.tools.map((t) => ({ ...t, sectionId: s.id, sectionName: s.name })),
);

export function findTool(id: string): (typeof ALL_TOOLS)[number] | undefined {
  return ALL_TOOLS.find((t) => t.id === id);
}

import { LegalPage, type LegalSection } from "@/components/legal-page";

const LAST_UPDATED = "September 19, 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <p>
        This toolkit is a <strong>100% client-side</strong> application. There
        is no backend server for your tool data to reach — every formatter,
        converter, generator, and inspector runs entirely inside your browser
        tab, using standard browser APIs (Web Crypto, Canvas, File, etc.). We
        built it this way on purpose: it means we never see, store, or transmit
        the text, files, or images you work with here.
      </p>
    ),
  },
  {
    id: "what-we-dont-collect",
    title: "What we don't collect",
    content: (
      <>
        <p>
          We do not operate a server that receives your tool input, so we cannot
          and do not collect:
        </p>
        <ul>
          <li>
            Text, code, JSON, or other content you paste or type into any tool
          </li>
          <li>
            Files or images you upload (favicons, files for checksums, images
            for Base64/SVG conversion, etc.)
          </li>
          <li>
            Generated output — passwords, hashes, UUIDs, QR codes, or any
            downloaded file
          </li>
          <li>
            Account information — there are no accounts, sign-ups, or logins on
            this site
          </li>
        </ul>
        <p>
          Everything listed above is processed in memory in your browser and
          discarded the moment you close the tab or navigate away, unless you
          explicitly download it.
        </p>
      </>
    ),
  },
  {
    id: "local-storage",
    title: "What we store locally, on your device",
    content: (
      <>
        <p>
          The app uses your browser's own <code>localStorage</code> — not a
          server — to remember a small amount of information between visits.
          This is split into two buckets, matching the cookie/storage banner you
          see on first visit:
        </p>
        <ul>
          <li>
            <strong>Essential (always on):</strong> your theme settings (accent
            color, light/dark mode, density, font), your list of recently used
            tools, and your saved storage preference itself. None of this is
            sent anywhere — it only ever lives in your browser.
          </li>
          <li>
            <strong>Statistics (only if you opt in):</strong> anonymous,
            aggregate counts of which tools are opened, used only to understand
            which tools are useful. This bucket is off by default and can be
            changed anytime from "Cookie Settings" in the footer.
          </li>
        </ul>
        <p>
          You can clear all of this at any time by clearing your browser's site
          data for this domain, or by using your browser's private/incognito
          mode.
        </p>
      </>
    ),
  },
  {
    id: "network-requests",
    title: "When this app makes network requests",
    content: (
      <>
        <p>
          Almost every tool makes zero network requests after the page has
          loaded. The one exception is the <strong>Sitemap Generator's</strong>{" "}
          optional "scan a page for links" feature: if you type in a URL and
          click "Scan page," your browser sends a request{" "}
          <em>directly to that URL</em> to read its links. That request goes
          straight from your browser to the site you specified — it never passes
          through us, and we have no visibility into it. This only happens when
          you explicitly provide a URL and click the button.
        </p>
        <p>
          Aside from that, the only other requests this app makes are the
          initial download of the app itself (its code, fonts, and icons), which
          is standard for loading any website.
        </p>
      </>
    ),
  },
  {
    id: "offline-support",
    title: "Offline support & the service worker",
    content: (
      <p>
        This app registers a service worker so it keeps working with no internet
        connection, and can be installed as a Progressive Web App. The service
        worker's cache only ever contains <strong>application assets</strong> —
        JavaScript, CSS, fonts, and icons needed to run the app — never your
        personal data, tool input, or generated output.
      </p>
    ),
  },
  {
    id: "cookies-tracking",
    title: "Cookies & tracking",
    content: (
      <p>
        We don't use tracking cookies, third-party analytics scripts,
        advertising pixels, or fingerprinting of any kind. The "cookie" banner
        you may have seen is really about the local storage described above — we
        kept the familiar name and format because it's what people expect, but
        nothing described here is shared with advertisers or analytics
        companies, because there are none integrated into this app.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's privacy",
    content: (
      <p>
        This toolkit is a general-purpose developer utility and is not directed
        at children. Since it collects no personal information from any user
        regardless of age, there is no age-gating mechanism, but the service is
        not intended for use by children under 13 (or the relevant minimum age
        in your jurisdiction).
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        If this policy changes — for example, if a future tool needs to make a
        network request it doesn't today — we'll update this page and the "Last
        updated" date above. Since there are no accounts, we have no way to
        notify you individually, so please check back if you rely on this policy
        for compliance purposes.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>Questions about this policy can be directed to the site maintainer.</p>
    ),
  },
];

export function Privacy(): React.JSX.Element {
  return (
    <LegalPage
      icon="privacy_tip"
      title="Privacy Policy"
      intro="A short version of this whole page: your data never leaves your browser. Here's the detailed version."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    />
  );
}

import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "@/components/legal-page";

const LAST_UPDATED = "September 19, 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    content: (
      <p>
        By using this toolkit, you agree to these terms. If you don't agree,
        please don't use the site — there's no account to cancel and no data of
        yours stored on a server, so simply closing the tab is enough to stop.
      </p>
    ),
  },
  {
    id: "the-service",
    title: "The service",
    content: (
      <p>
        This toolkit provides a collection of client-side developer utilities —
        formatters, converters, generators, and inspectors — offered free of
        charge, for personal and commercial use, with no account required. It is
        provided "as is" and may be changed, expanded, or discontinued at any
        time without notice.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: (
      <>
        <p>You agree not to use this toolkit to:</p>
        <ul>
          <li>Violate any applicable law or regulation</li>
          <li>Generate content intended to deceive, defraud, or harm others</li>
          <li>
            Attempt to disrupt, reverse-engineer for malicious purposes, or
            overload the service
          </li>
        </ul>
        <p>
          Because everything runs locally in your browser, we have no ability to
          monitor or restrict what you do with any tool — this section describes
          your responsibility, not a technical enforcement mechanism.
        </p>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content and output",
    content: (
      <p>
        Anything you type, upload, or generate using this toolkit — JSON, code,
        images, passwords, hashes, QR codes, and so on — is entirely yours. We
        never receive a copy of it (see the{" "}
        <Link to="/privacy">Privacy Policy</Link> for details), so we make no
        claim to it and take no responsibility for how you use it. You are
        solely responsible for verifying that any tool's output is correct and
        safe for your use case before relying on it.
      </p>
    ),
  },
  {
    id: "no-warranty",
    title: "No warranty",
    content: (
      <p>
        This software is provided without warranty of any kind, express or
        implied, including but not limited to warranties of merchantability,
        fitness for a particular purpose, and non-infringement. We do not
        guarantee the accuracy, reliability, or completeness of any tool's
        output. In particular, always independently verify results that matter
        for security or correctness — checksums, generated passwords, JWT
        verification results, and minified/formatted code — before relying on
        them in production.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the fullest extent permitted by law, we are not liable for any
        direct, indirect, incidental, or consequential damages arising from your
        use of, or inability to use, this toolkit — including data loss, lost
        profits, or business interruption — even where all processing happens
        locally on your own device and outside of our control.
      </p>
    ),
  },
  {
    id: "open-source",
    title: "Open-source software",
    content: (
      <>
        <p>
          This toolkit is built with, and would not exist without, several
          open-source libraries, each under its own license — among them
          Prettier, Terser, clean-css, html-minifier-terser, marked, DOMPurify,
          qrcode, jsQR, culori, date-fns, jsonpath-plus, PapaParse, JSZip,
          punycode.js, and Google's Material Color Utilities. We're grateful to
          their maintainers.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <p>
        The toolkit's own code, design, and branding are provided for your use
        through the site as-is. This doesn't transfer ownership of that code or
        design to you beyond what's needed to use the site normally in your
        browser. It has no bearing on ownership of your own content or output,
        which remains entirely yours as described above.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time; the "Last updated" date
        above will reflect the most recent revision. Continued use of the
        toolkit after a change is posted constitutes acceptance of the updated
        terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>Questions about these terms can be directed to the site maintainer.</p>
    ),
  },
];

export function Terms(): React.JSX.Element {
  return (
    <LegalPage
      icon="gavel"
      title="Terms of Service"
      intro="The plain-language version: use it as-is, verify anything security-sensitive yourself, and be reasonable."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    />
  );
}

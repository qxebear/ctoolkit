export function Terms(): React.JSX.Element {
  return (
    <div
      className="mx-auto max-w-2xl px-4 sm:px-6 py-12 animate-rise-in prose prose-sm max-w-none
      prose-headings:text-on-surface prose-p:text-on-surface-variant prose-li:text-on-surface-variant prose-strong:text-on-surface"
    >
      <h1 className="text-3xl! font-semibold! tracking-tight! text-on-surface">
        Terms of Service
      </h1>
      <p>
        Last updated:{" "}
        {new Date().toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <h2>Use of this service</h2>
      <p>
        This toolkit is provided free of charge, "as is," for personal and
        commercial use. You are responsible for how you use the output of any
        tool (generated files, code, hashes, or other data).
      </p>

      <h2>No warranty</h2>
      <p>
        This software is provided without warranty of any kind, express or
        implied. We do not guarantee the accuracy, reliability, or fitness for a
        particular purpose of any tool's output — always verify results that
        matter (e.g. checksums used for security, or generated passwords) before
        relying on them.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We are not liable for any damages arising from the use or inability to
        use this toolkit, including but not limited to data loss, since all
        processing happens locally on your own device.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the
        toolkit constitutes acceptance of the current terms.
      </p>
    </div>
  );
}

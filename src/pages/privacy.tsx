export function Privacy(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 animate-rise-in prose prose-sm max-w-none
      prose-headings:text-on-surface prose-p:text-on-surface-variant prose-li:text-on-surface-variant prose-strong:text-on-surface">
      <h1 className="!text-3xl !font-semibold !tracking-tight text-on-surface">Privacy Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <h2>What we collect</h2>
      <p>
        This application is 100% client-side. Text, files, and images you paste or upload into any tool are
        processed entirely within your browser and are never transmitted to us or any third party.
      </p>

      <h2>Local storage</h2>
      <p>We use your browser's local storage for:</p>
      <ul>
        <li><strong>Essential data</strong>: your theme, density, and font preferences; your recently used tools; and your cookie preference itself.</li>
        <li><strong>Statistics</strong> (only if you opt in): anonymous, aggregate usage counts to help us understand which tools are useful.</li>
      </ul>
      <p>None of this data ever leaves your device unless you explicitly export it (e.g. downloading a generated file).</p>

      <h2>Offline & service workers</h2>
      <p>
        This app registers a service worker so it keeps working offline. The service worker caches application
        assets (code, fonts, icons) — never your personal data or tool input.
      </p>

      <h2>Third parties</h2>
      <p>We do not use third-party analytics, advertising, or tracking scripts.</p>

      <h2>Contact</h2>
      <p>Questions about this policy can be directed to the site maintainer.</p>
    </div>
  )
}

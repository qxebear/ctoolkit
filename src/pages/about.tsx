import { Icon } from "@/components/icon";

export function About(): React.JSX.Element {
  return (
    <div className="animate-rise-in mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-on-surface mb-4 text-3xl font-semibold tracking-tight">
        About cToolKit
      </h1>
      <p className="text-on-surface-variant mb-4 leading-relaxed">
        This toolkit is a collection of everyday developer utilities —
        formatters, converters, generators, and inspectors — built to run
        entirely on your device. There's no backend, no API calls, and no
        account.
      </p>
      <p className="text-on-surface-variant mb-4 leading-relaxed">
        It's also a Progressive Web App: install it, and it keeps working even
        with no connection at all. Every tool you use is saved locally so it's
        ready the moment you open the app again.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          {
            icon: "lock",
            title: "Private by design",
            body: "Nothing you type is ever sent to a server.",
          },
          {
            icon: "wifi_off",
            title: "Works offline",
            body: "Installable as an app, cached for offline use.",
          },
          {
            icon: "keyboard",
            title: "Keyboard-first",
            body: "A command palette (Ctrl/Cmd+K) reaches every tool.",
          },
          {
            icon: "palette",
            title: "Customizable",
            body: "Accent color, density, font, and light/dark mode.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="border-outline-variant flex gap-3 rounded-xl border p-4"
          >
            <Icon name={f.icon} className="text-primary shrink-0" />
            <div>
              <div className="text-on-surface text-sm font-medium">
                {f.title}
              </div>
              <div className="text-on-surface-variant text-sm">{f.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

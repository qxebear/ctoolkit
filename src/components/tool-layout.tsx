import type { ReactNode } from "react";
import type { ToolMeta } from "@/lib/tool-types";
import { Icon } from "./icon";
import { Surface } from "./surface";
import { Collapsible } from "./collapsible";

export function ToolLayout({
  tool,
  children,
}: {
  tool: ToolMeta;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <div className="animate-rise-in mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="mb-6 flex items-start gap-4">
        <div className="bg-primary-container text-on-primary-container flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
          <Icon name={tool.icon} size={28} />
        </div>
        <div>
          <h1 className="text-on-surface text-2xl font-semibold tracking-tight sm:text-3xl">
            {tool.name}
          </h1>
          <p className="text-on-surface-variant mt-1 max-w-2xl">
            {tool.longDescription}
          </p>
        </div>
      </header>

      <Surface tone="low" className="border-outline-variant border p-4 sm:p-6">
        {children}
      </Surface>

      <section className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-on-surface mb-3 text-lg font-semibold">
            How to use
          </h2>
          <ol className="space-y-2.5">
            {tool.howToUse.map((step, i) => (
              <li
                key={i}
                className="text-on-surface-variant flex gap-3 text-sm"
              >
                <span className="bg-secondary-container text-on-secondary-container flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-on-surface mb-3 text-lg font-semibold">
            Features
          </h2>
          <ul className="space-y-2.5">
            {tool.features.map((feature, i) => (
              <li
                key={i}
                className="text-on-surface-variant flex gap-3 text-sm"
              >
                <Icon
                  name="check_circle"
                  size={18}
                  className="text-primary mt-0.5 shrink-0"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {tool.faqs.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-on-surface mb-2 text-lg font-semibold">
            Frequently asked questions
          </h2>
          <Surface
            tone="low"
            className="border-outline-variant divide-outline-variant divide-y border px-4 sm:px-6"
          >
            {tool.faqs.map((faq, i) => (
              <Collapsible key={i} title={faq.question}>
                {faq.answer}
              </Collapsible>
            ))}
          </Surface>
        </section>
      ) : null}
    </div>
  );
}

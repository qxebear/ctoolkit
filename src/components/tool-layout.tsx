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
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 animate-rise-in">
      <header className="mb-6 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
          <Icon name={tool.icon} size={28} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-on-surface">
            {tool.name}
          </h1>
          <p className="mt-1 text-on-surface-variant max-w-2xl">
            {tool.longDescription}
          </p>
        </div>
      </header>

      <Surface tone="low" className="p-4 sm:p-6 border border-outline-variant">
        {children}
      </Surface>

      <section className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold mb-3 text-on-surface">
            How to use
          </h2>
          <ol className="space-y-2.5">
            {tool.howToUse.map((step, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-on-surface-variant"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-3 text-on-surface">
            Features
          </h2>
          <ul className="space-y-2.5">
            {tool.features.map((feature, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-on-surface-variant"
              >
                <Icon
                  name="check_circle"
                  size={18}
                  className="shrink-0 mt-0.5 text-primary"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {tool.faqs.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-2 text-on-surface">
            Frequently asked questions
          </h2>
          <Surface
            tone="low"
            className="px-4 sm:px-6 border border-outline-variant divide-y divide-outline-variant"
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

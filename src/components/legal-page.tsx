import type { ReactNode } from "react";
import { Icon } from "./icon";
import { Surface } from "./surface";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

export function LegalPage({
  icon,
  title,
  intro,
  lastUpdated,
  sections,
}: {
  icon: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}): React.JSX.Element {
  return (
    <div className="animate-rise-in mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex items-start gap-4">
        <div className="bg-primary-container text-on-primary-container flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
          <Icon name={icon} size={28} />
        </div>
        <div>
          <h1 className="text-on-surface text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="text-on-surface-variant mt-1 max-w-2xl">{intro}</p>
          <span className="bg-surface-container-high text-on-surface-variant mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs">
            <Icon name="history" size={14} />
            Last updated: {lastUpdated}
          </span>
        </div>
      </header>

      <div className="flex gap-8">
        <nav aria-label="Sections" className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-24 flex flex-col gap-0.5">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface rounded-full px-3 py-1.5 text-sm transition-colors duration-150"
              >
                {s.title}
              </a>
            ))}
          </div>
        </nav>

        <Surface
          tone="low"
          className="divide-outline-variant border-outline-variant min-w-0 flex-1 divide-y border px-5 sm:px-8"
        >
          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 py-6 first:pt-7 last:pb-7"
            >
              <h2 className="text-on-surface mb-3 text-lg font-semibold">
                {s.title}
              </h2>
              <div className="text-on-surface-variant [&_strong]:text-on-surface [&_a]:text-primary [&_code]:text-on-surface [&_code]:bg-surface-container-high flex flex-col gap-3 text-sm leading-relaxed [&_a:hover]:underline [&_code]:rounded [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5">
                {s.content}
              </div>
            </section>
          ))}
        </Surface>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { SECTIONS, findTool } from "@/lib/tool-registry";
import { useRecentTools } from "@/lib/recent-tools";
import { Icon } from "@/components/icon";
import { Surface } from "@/components/surface";

function ToolCard({
  tool,
  sectionId,
}: {
  tool: { id: string; name: string; shortDescription: string; icon: string };
  sectionId: string;
}): React.JSX.Element {
  return (
    <Link to={`/tools/${sectionId}/${tool.id}`}>
      <Surface
        tone="low"
        className="group border-outline-variant hover:border-primary/40 flex h-full flex-col gap-3 border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="bg-primary-container text-on-primary-container flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105">
          <Icon name={tool.icon} size={22} />
        </span>
        <div>
          <h3 className="text-on-surface font-medium">{tool.name}</h3>
          <p className="text-on-surface-variant mt-0.5 line-clamp-2 text-sm">
            {tool.shortDescription}
          </p>
        </div>
      </Surface>
    </Link>
  );
}

export function Home(): React.JSX.Element {
  const recentIds = useRecentTools();
  const recentTools = recentIds
    .map((id) => findTool(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="animate-rise-in mb-12 text-center">
        <div className="bg-primary text-on-primary mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl shadow-lg">
          <Icon name="handyman" size={32} />
        </div>
        <h1 className="text-on-surface text-3xl font-semibold tracking-tight sm:text-4xl">
          cToolKit
        </h1>
        <p className="text-on-surface-variant mx-auto mt-3 max-w-xl">
          Formatters, converters, generators, and inspectors — 100% client-side,
          fully offline, and yours to keep. Nothing you type here ever leaves
          your device.
        </p>
      </section>

      {recentTools.length > 0 ? (
        <section className="mb-12">
          <h2 className="text-on-surface mb-4 flex items-center gap-2 text-lg font-semibold">
            <Icon name="history" size={20} />
            Recently used
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {recentTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} sectionId={tool.sectionId} />
            ))}
          </div>
        </section>
      ) : null}

      {SECTIONS.map((section) => (
        <section key={section.id} className="mb-12">
          <div className="mb-1 flex items-center gap-2">
            <Icon name={section.icon} size={20} className="text-primary" />
            <h2 className="text-on-surface text-lg font-semibold">
              {section.name}
            </h2>
          </div>
          <p className="text-on-surface-variant mb-4 text-sm">
            {section.description}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {section.tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} sectionId={section.id} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

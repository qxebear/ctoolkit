import { Link } from 'react-router-dom'
import { SECTIONS, findTool } from '@/lib/tool-registry'
import { useRecentTools } from '@/lib/recent-tools'
import { Icon } from '@/components/icon'
import { Surface } from '@/components/surface'

function ToolCard({ tool, sectionId }: { tool: { id: string; name: string; shortDescription: string; icon: string }; sectionId: string }): React.JSX.Element {
  return (
    <Link to={`/tools/${sectionId}/${tool.id}`}>
      <Surface
        tone="low"
        className="group flex h-full flex-col gap-3 border border-outline-variant p-5 transition-all duration-200
          hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-container text-on-primary-container transition-transform duration-200 group-hover:scale-105">
          <Icon name={tool.icon} size={22} />
        </span>
        <div>
          <h3 className="font-medium text-on-surface">{tool.name}</h3>
          <p className="mt-0.5 text-sm text-on-surface-variant line-clamp-2">{tool.shortDescription}</p>
        </div>
      </Surface>
    </Link>
  )
}

export function Home(): React.JSX.Element {
  const recentIds = useRecentTools()
  const recentTools = recentIds.map((id) => findTool(id)).filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <section className="mb-12 text-center animate-rise-in">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-on-primary shadow-lg">
          <Icon name="handyman" size={32} />
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-on-surface">
          cToolKit
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-on-surface-variant">
          Formatters, converters, generators, and inspectors — 100% client-side,
          fully offline, and yours to keep. Nothing you type here ever leaves
          your device.
        </p>
      </section>

      {recentTools.length > 0 ? (
        <section className="mb-12">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-on-surface">
            <Icon name="history" size={20} />
            Recently used
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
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
            <h2 className="text-lg font-semibold text-on-surface">
              {section.name}
            </h2>
          </div>
          <p className="mb-4 text-sm text-on-surface-variant">
            {section.description}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {section.tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} sectionId={section.id} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

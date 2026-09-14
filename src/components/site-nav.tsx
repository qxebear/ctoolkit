import { NavLink } from 'react-router-dom'
import { SECTIONS } from '@/lib/tool-registry'
import { Icon } from './icon'

export function SiteNav({ onNavigate }: { onNavigate?: () => void }): React.JSX.Element {
  return (
    <nav aria-label="Tools" className="flex flex-col gap-6 p-4">
      {SECTIONS.map((section) => (
        <div key={section.id}>
          <h3 className="mb-1.5 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
            <Icon name={section.icon} size={16} />
            {section.name}
          </h3>
          <ul className="flex flex-col gap-0.5">
            {section.tools.map((tool) => (
              <li key={tool.id}>
                <NavLink
                  to={`/tools/${section.id}/${tool.id}`}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-full px-3 py-2 text-sm transition-colors duration-150
                    ${isActive ? 'bg-secondary-container text-on-secondary-container font-medium' : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}`
                  }
                >
                  <Icon name={tool.icon} size={18} />
                  <span className="truncate">{tool.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

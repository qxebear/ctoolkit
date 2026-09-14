import { useState } from 'react'
import { Icon } from './icon'

export function Collapsible({ title, children }: { title: string; children: React.ReactNode }): React.JSX.Element {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-outline-variant last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
      >
        <span className="font-medium text-on-surface">{title}</span>
        <Icon name="expand_more" className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="pb-4 -mt-1 text-sm text-on-surface-variant leading-relaxed animate-rise-in">{children}</div> : null}
    </div>
  )
}

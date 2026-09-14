import { Icon } from './icon'

export function SearchBox({ onOpen }: { onOpen: () => void }): React.JSX.Element {
  return (
    <button
      onClick={onOpen}
      className="flex items-center gap-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest
        px-4 text-sm text-on-surface-variant transition-colors duration-150 cursor-pointer w-full max-w-xs"
      style={{ height: 'var(--control-h)' }}
      aria-label="Search tools"
    >
      <Icon name="search" size={20} />
      <span className="flex-1 text-left">Search tools…</span>
      <kbd className="hidden sm:inline rounded border border-outline-variant px-1.5 py-0.5 text-[10px]">Ctrl K</kbd>
    </button>
  )
}

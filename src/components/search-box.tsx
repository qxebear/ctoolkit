import { Icon } from "./icon";

export function SearchBox({
  onOpen,
}: {
  onOpen: () => void;
}): React.JSX.Element {
  return (
    <button
      onClick={onOpen}
      className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant flex w-full max-w-xs cursor-pointer items-center gap-2 rounded-full px-4 text-sm transition-colors duration-150"
      style={{ height: "var(--control-h)" }}
      aria-label="Search tools"
    >
      <Icon name="search" size={20} />
      <span className="flex-1 text-left">Search tools…</span>
      <kbd className="border-outline-variant hidden rounded border px-1.5 py-0.5 text-[10px] sm:inline">
        Ctrl K
      </kbd>
    </button>
  );
}

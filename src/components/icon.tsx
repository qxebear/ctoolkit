import { MdHelpOutline } from "react-icons/md";
import { ICON_MAP } from "./icon-map";

type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
};

/**
 * Renders an icon by name. Backed by react-icons (tree-shaken SVGs bundled at build time)
 * rather than an icon font, so only the ~80 icons actually used ship in the bundle instead
 * of an entire font file — and it still works fully offline from the very first load.
 */
export function Icon({
  name,
  className = "",
  size = 24,
}: IconProps): React.JSX.Element {
  const Component = ICON_MAP[name] ?? MdHelpOutline;
  return (
    <Component
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
      size={size}
    />
  );
}

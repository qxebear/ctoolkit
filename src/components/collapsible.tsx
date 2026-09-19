import { useState } from "react";
import { Icon } from "./icon";

export function Collapsible({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-outline-variant border-b last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-on-surface font-medium">{title}</span>
        <Icon
          name="expand_more"
          className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div className="text-on-surface-variant animate-rise-in -mt-1 pb-4 text-sm leading-relaxed">
          {children}
        </div>
      ) : null}
    </div>
  );
}

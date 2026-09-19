import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldWrapProps = {
  label?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export function FieldWrap({
  label,
  hint,
  error,
  children,
  className = "",
}: FieldWrapProps): React.JSX.Element {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <span className="text-on-surface-variant text-sm font-medium">
          {label}
        </span>
      ) : null}
      {children}
      {error ? (
        <span className="text-error text-xs">{error}</span>
      ) : hint ? (
        <span className="text-on-surface-variant text-xs">{hint}</span>
      ) : null}
    </label>
  );
}

export function TextArea({
  className = "",
  monospace = true,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  monospace?: boolean;
}): React.JSX.Element {
  return (
    <textarea
      spellCheck={false}
      className={`bg-surface-container-low border-outline-variant focus:border-primary placeholder:text-on-surface-variant/60 w-full resize-y rounded-md border px-4 py-3 text-sm transition-colors duration-150 outline-none ${monospace ? "font-mono" : ""} ${className}`}
      {...rest}
    />
  );
}

export function TextField({
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement>): React.JSX.Element {
  return (
    <input
      className={`bg-surface-container-low border-outline-variant focus:border-primary placeholder:text-on-surface-variant/60 rounded-full border px-4 text-sm transition-colors duration-150 outline-none ${className}`}
      style={{ height: "var(--control-h)" }}
      {...rest}
    />
  );
}

export function Select({
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>): React.JSX.Element {
  return (
    <select
      className={`bg-surface-container-low border-outline-variant focus:border-primary cursor-pointer rounded-full border px-4 text-sm transition-colors duration-150 outline-none ${className}`}
      style={{ height: "var(--control-h)" }}
      {...rest}
    >
      {children}
    </select>
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}): React.JSX.Element {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-8 w-14 cursor-pointer items-center rounded-full transition-colors duration-200 ${checked ? "bg-primary" : "bg-surface-container-highest border-outline border"}`}
    >
      <span
        className={`bg-on-primary inline-block h-6 w-6 transform rounded-full shadow transition-transform duration-200 ease-[var(--ease-spring)] ${checked ? "translate-x-7" : "translate-x-1"}`}
      />
    </button>
  );
}

export function Chip({
  active,
  onClick,
  children,
  icon,
}: {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  icon?: ReactNode;
}): React.JSX.Element {
  return (
    <button
      onClick={onClick}
      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-all duration-150 ${active ? "bg-secondary-container text-on-secondary-container border-transparent" : "border-outline text-on-surface hover:bg-surface-container-high"}`}
    >
      {icon}
      {children}
    </button>
  );
}

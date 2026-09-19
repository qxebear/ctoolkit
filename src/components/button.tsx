import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "./icon";

type Variant = "filled" | "tonal" | "outlined" | "text" | "elevated" | "danger";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: string;
  iconTrailing?: string;
  children?: ReactNode;
};

const VARIANT_CLASSES: Record<Variant, string> = {
  filled:
    "bg-primary text-on-primary hover:brightness-105 active:brightness-95 shadow-sm",
  tonal:
    "bg-secondary-container text-on-secondary-container hover:brightness-105",
  outlined:
    "border border-outline text-on-surface hover:bg-surface-container-high",
  text: "text-primary hover:bg-primary-container/30",
  elevated: "bg-surface-container-low text-primary shadow-md hover:shadow-lg",
  danger: "bg-error text-on-error hover:brightness-105",
};

export function Button({
  variant = "filled",
  icon,
  iconTrailing,
  className = "",
  children,
  ...rest
}: ButtonProps): React.JSX.Element {
  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-all duration-200 ease-[var(--ease-standard)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 ${VARIANT_CLASSES[variant]} ${className}`}
      style={{ height: "var(--control-h)" }}
      {...rest}
    >
      {icon ? <Icon name={icon} size={20} /> : null}
      {children}
      {iconTrailing ? <Icon name={iconTrailing} size={20} /> : null}
    </button>
  );
}

export function IconButton({
  icon,
  label,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: string;
  label: string;
}): React.JSX.Element {
  return (
    <button
      aria-label={label}
      title={label}
      className={`hover:bg-surface-container-high text-on-surface-variant inline-flex cursor-pointer items-center justify-center rounded-full transition-all duration-150 active:scale-90 ${className}`}
      style={{ width: "var(--control-h)", height: "var(--control-h)" }}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
}

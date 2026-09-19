import type { HTMLAttributes } from "react";

type Tone = "lowest" | "low" | "base" | "high" | "highest";

const TONE_CLASSES: Record<Tone, string> = {
  lowest: "bg-surface-container-lowest",
  low: "bg-surface-container-low",
  base: "bg-surface-container",
  high: "bg-surface-container-high",
  highest: "bg-surface-container-highest",
};

export function Surface({
  tone = "base",
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: Tone }): React.JSX.Element {
  return (
    <div
      className={`rounded-xl ${TONE_CLASSES[tone]} ${className}`}
      {...rest}
    />
  );
}

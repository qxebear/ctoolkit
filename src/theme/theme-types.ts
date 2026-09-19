export const ColorMode = {
  Light: "light",
  Dark: "dark",
  System: "system",
} as const;
export type ColorMode = (typeof ColorMode)[keyof typeof ColorMode];

export const Density = {
  Comfortable: "comfortable",
  Standard: "standard",
  Compact: "compact",
} as const;
export type Density = (typeof Density)[keyof typeof Density];

export const FontChoice = {
  Default: "default",
  Serif: "serif",
  Mono: "mono",
} as const;
export type FontChoice = (typeof FontChoice)[keyof typeof FontChoice];

export type ThemeState = {
  accent: string;
  mode: ColorMode;
  density: Density;
  font: FontChoice;
  resolvedDark: boolean;
};

export type ThemeContextValue = ThemeState & {
  setAccent: (hex: string) => void;
  setMode: (mode: ColorMode) => void;
  setDensity: (density: Density) => void;
  setFont: (font: FontChoice) => void;
  reset: () => void;
};

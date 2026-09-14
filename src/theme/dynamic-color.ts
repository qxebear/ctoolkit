import {
  argbFromHex,
  hexFromArgb,
  Hct,
  DynamicScheme,
  TonalPalette,
  Variant,
} from "@material/material-color-utilities";

export type ColorRoleMap = Record<string, string>;

const ROLE_NAMES = [
  "primary",
  "onPrimary",
  "primaryContainer",
  "onPrimaryContainer",
  "secondary",
  "onSecondary",
  "secondaryContainer",
  "onSecondaryContainer",
  "tertiary",
  "onTertiary",
  "tertiaryContainer",
  "onTertiaryContainer",
  "error",
  "onError",
  "errorContainer",
  "onErrorContainer",
  "background",
  "onBackground",
  "surface",
  "onSurface",
  "surfaceVariant",
  "onSurfaceVariant",
  "surfaceDim",
  "surfaceBright",
  "surfaceContainerLowest",
  "surfaceContainerLow",
  "surfaceContainer",
  "surfaceContainerHigh",
  "surfaceContainerHighest",
  "outline",
  "outlineVariant",
  "inverseSurface",
  "inverseOnSurface",
  "inversePrimary",
  "shadow",
  "scrim",
  "surfaceTint",
] as const;

/** Converts camelCase role name to a kebab-case CSS custom property, e.g. onPrimaryContainer -> --md-on-primary-container */
function cssVarName(role: string): string {
  return `--md-${role.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
}

/**
 * Builds the Material 3 "Expressive" dynamic color scheme from a seed hex color.
 *
 * Google's own `SchemeExpressive` variant deliberately rotates the primary hue far away
 * from the seed color (it's designed to be "intentionally detached from the source
 * color") — so a green seed can produce a purple primary, which reads as broken rather
 * than intentional in a small, focused product like this one. Instead we build the
 * palettes directly: primary stays anchored to the seed's own hue (boosted chroma for
 * vibrancy), secondary is a muted tone of that same hue, and tertiary sits at the true
 * complementary hue (+180°) for genuine contrast — while keeping every other M3 color
 * role (surfaces, outlines, error, etc.) from the same real HCT engine.
 */
export function buildScheme(seedHex: string, isDark: boolean): ColorRoleMap {
  const sourceHct = Hct.fromInt(argbFromHex(seedHex));
  const seedHue = sourceHct.hue;
  const seedChroma = sourceHct.chroma;

  const scheme = new DynamicScheme({
    sourceColorHct: sourceHct,
    variant: Variant.EXPRESSIVE,
    isDark,
    contrastLevel: 0,
    primaryPalette: TonalPalette.fromHueAndChroma(
      seedHue,
      Math.max(seedChroma, 48),
    ),
    secondaryPalette: TonalPalette.fromHueAndChroma(seedHue, 20),
    tertiaryPalette: TonalPalette.fromHueAndChroma(
      (seedHue + 180) % 360,
      Math.max(seedChroma, 40),
    ),
    neutralPalette: TonalPalette.fromHueAndChroma(seedHue, 6),
    neutralVariantPalette: TonalPalette.fromHueAndChroma(seedHue, 10),
  });

  const map: ColorRoleMap = {};
  for (const role of ROLE_NAMES) {
    const value = (scheme as unknown as Record<string, number>)[role];
    map[role] = hexFromArgb(value);
  }
  return map;
}

/** Applies a role map to the document root as CSS custom properties. */
export function applyScheme(map: ColorRoleMap): void {
  const root = document.documentElement;
  for (const [role, hex] of Object.entries(map)) {
    root.style.setProperty(cssVarName(role), hex);
  }
}

export const PRESET_ACCENTS: { name: string; hex: string }[] = [
  { name: "Botanical", hex: "#3D6B4F" },
  { name: "Denim", hex: "#3A5A9B" },
  { name: "Plum", hex: "#7C4DA6" },
  { name: "Terracotta", hex: "#B4552F" },
  { name: "Marigold", hex: "#C68E17" },
  { name: "Rose", hex: "#B5456A" },
  { name: "Teal", hex: "#1E8A82" },
  { name: "Slate", hex: "#546070" },
];

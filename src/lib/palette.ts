/**
 * Palette — Johns Interlocking (Quarry Face / Earth)
 *
 * Used by:
 * - opengraph-image.tsx (server-side, can't read CSS vars)
 * - Any server component needing colour values
 *
 * Keep in sync with src/styles/colour-tokens.css
 */

export const palette = {
  primary:       { oklch: "oklch(50% 0.07 95)", hex: "#7a6e55" },
  primaryLight:  { oklch: "oklch(65% 0.07 95)", hex: "#a19678" },
  primaryMuted:  { oklch: "oklch(50% 0.035 95)", hex: "#7d7567" },
  accent:        { oklch: "oklch(70% 0.12 80)", hex: "#c5a55e" },
  accentMuted:   { oklch: "oklch(70% 0.072 80)", hex: "#b5a578" },
  surface1:      { oklch: "oklch(95% 0.008 95)", hex: "#f2f0eb" },
  surface2:      { oklch: "oklch(92% 0.012 95)", hex: "#ebe8e1" },
  surface3:      { oklch: "oklch(87% 0.018 95)", hex: "#dad5c9" },
  surface4:      { oklch: "oklch(82% 0.022 95)", hex: "#c9c2b3" },
  textPrimary:   { oklch: "oklch(18% 0.01 95)", hex: "#2a2722" },
  textSecondary: { oklch: "oklch(38% 0.015 95)", hex: "#5c5548" },
  textMuted:     { oklch: "oklch(52% 0.015 95)", hex: "#837b6d" },
} as const;

/** OG image gradients — hex/rgba for Satori compatibility */
export const ogGradients = {
  background: "linear-gradient(150deg, #2a2722 0%, #5c5548 50%, #7a6e55 100%)",
  glow: "radial-gradient(circle, rgba(197,165,94,0.25) 0%, transparent 60%)",
  accentText: "#c5a55e",
  gridLine: "rgba(122,110,85,0.12)",
} as const;

export type PaletteToken = keyof typeof palette;

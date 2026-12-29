export type PaletteId =
  | "matte-cream"
  | "pure-white"
  | "obsidian-gloss"
  | "matte-carbon"
  | "solar-amber";

export interface PortfolioTheme {
  id: PaletteId;
  name: string;
  finish: string;
  description: string;
  isDark: boolean;
  swatches: {
    bg: string;
    ink: string;
    accent: string;
  };
}

export const DEFAULT_PALETTE: PaletteId = "matte-cream";

export const PORTFOLIO_THEMES: readonly PortfolioTheme[] = [
  {
    id: "matte-cream",
    name: "Matte Cream",
    finish: "Matte · Light",
    description: "Warm paper cream, soft black ink, subtle terracotta orange",
    isDark: false,
    swatches: {
      bg: "#FAF7F2",
      ink: "#1F1D1B",
      accent: "#CC4B1F",
    },
  },
  {
    id: "pure-white",
    name: "Pure White",
    finish: "Bright · Light",
    description: "Crisp gallery white, ink black, vivid tangerine orange",
    isDark: false,
    swatches: {
      bg: "#FFFFFF",
      ink: "#121212",
      accent: "#E04A14",
    },
  },
  {
    id: "obsidian-gloss",
    name: "Obsidian Gloss",
    finish: "Shiny · Dark",
    description: "Sleek obsidian black, crisp white, glossy bright orange",
    isDark: true,
    swatches: {
      bg: "#0D0D0D",
      ink: "#F7F7F7",
      accent: "#FF6A1A",
    },
  },
  {
    id: "matte-carbon",
    name: "Matte Carbon",
    finish: "Matte · Dark",
    description: "Velvet matte charcoal, warm white, understated amber-orange",
    isDark: true,
    swatches: {
      bg: "#181715",
      ink: "#F2EDE6",
      accent: "#DF7344",
    },
  },
  {
    id: "solar-amber",
    name: "Solar Amber",
    finish: "Bold · Dark",
    description: "Pitch espresso black, stark cream-white, sharp solar orange",
    isDark: true,
    swatches: {
      bg: "#0A0908",
      ink: "#FAF6F0",
      accent: "#FF841F",
    },
  },
] as const;

export function getThemeById(id: string | null | undefined): PortfolioTheme {
  return (
    PORTFOLIO_THEMES.find((theme) => theme.id === id) ?? PORTFOLIO_THEMES[0]
  );
}

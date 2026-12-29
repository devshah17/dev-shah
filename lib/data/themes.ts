export type PaletteId = "pure-white" | "obsidian-gloss";

export interface PortfolioTheme {
  id: PaletteId;
  name: string;
  finish: string;
  isDark: boolean;
}

export const DEFAULT_PALETTE: PaletteId = "pure-white";

export const PORTFOLIO_THEMES: readonly PortfolioTheme[] = [
  {
    id: "pure-white",
    name: "Pure White",
    finish: "Bright · Light",
    isDark: false,
  },
  {
    id: "obsidian-gloss",
    name: "Obsidian Gloss",
    finish: "Shiny · Dark",
    isDark: true,
  },
] as const;

export function getThemeById(id: string | null | undefined): PortfolioTheme {
  return id === "obsidian-gloss" ? PORTFOLIO_THEMES[1] : PORTFOLIO_THEMES[0];
}

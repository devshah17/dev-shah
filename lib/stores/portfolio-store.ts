import { create } from "zustand";

interface PortfolioStoreState {
  projectCategory: string;
  projectTech: string;
  projectQuery: string;
  insightCategory: string;
  insightQuery: string;
  setProjectCategory: (category: string) => void;
  setProjectTech: (tech: string) => void;
  setProjectQuery: (query: string) => void;
  resetProjectFilters: () => void;
  setInsightCategory: (category: string) => void;
  setInsightQuery: (query: string) => void;
  resetInsightFilters: () => void;
}

export const usePortfolioStore = create<PortfolioStoreState>((set) => ({
  projectCategory: "All",
  projectTech: "All",
  projectQuery: "",
  insightCategory: "All",
  insightQuery: "",

  setProjectCategory: (projectCategory) => set({ projectCategory }),
  setProjectTech: (projectTech) => set({ projectTech }),
  setProjectQuery: (projectQuery) => set({ projectQuery }),
  resetProjectFilters: () =>
    set({ projectCategory: "All", projectTech: "All", projectQuery: "" }),

  setInsightCategory: (insightCategory) => set({ insightCategory }),
  setInsightQuery: (insightQuery) => set({ insightQuery }),
  resetInsightFilters: () => set({ insightCategory: "All", insightQuery: "" }),
}));

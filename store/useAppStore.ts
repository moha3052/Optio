import { create } from 'zustand'

interface AppStore {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void

  searchTitle: string
  searchLocation: string
  searchWorkType: 'any' | 'remote' | 'hybrid' | 'onsite'
  searchExperience: 'any' | 'junior' | 'mid' | 'senior' | 'lead'
  searchIsLoading: boolean
  setSearchField: (fields: {
    searchTitle?: string
    searchLocation?: string
    searchWorkType?: 'any' | 'remote' | 'hybrid' | 'onsite'
    searchExperience?: 'any' | 'junior' | 'mid' | 'senior' | 'lead'
  }) => void
  setSearchIsLoading: (v: boolean) => void
}

export const useAppStore = create<AppStore>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  searchTitle: '',
  searchLocation: '',
  searchWorkType: 'any',
  searchExperience: 'any',
  searchIsLoading: false,
  setSearchField: (fields) => set(fields),
  setSearchIsLoading: (v) => set({ searchIsLoading: v }),
}))

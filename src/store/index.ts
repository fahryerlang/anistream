import { create } from "zustand";
import { persist } from "zustand/middleware";

// Player State
interface PlayerState {
  volume: number;
  muted: boolean;
  autoplay: boolean;
  quality: string;
  subtitleLanguage: string | null;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setAutoplay: (autoplay: boolean) => void;
  setQuality: (quality: string) => void;
  setSubtitleLanguage: (language: string | null) => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      volume: 1,
      muted: false,
      autoplay: true,
      quality: "auto",
      subtitleLanguage: null,
      setVolume: (volume) => set({ volume }),
      setMuted: (muted) => set({ muted }),
      setAutoplay: (autoplay) => set({ autoplay }),
      setQuality: (quality) => set({ quality }),
      setSubtitleLanguage: (language) => set({ subtitleLanguage: language }),
    }),
    {
      name: "anistream-player",
    }
  )
);

// UI State
interface UIState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  toggleSearch: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  searchOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
}));

// Profile State (for multi-profile support)
interface ProfileState {
  activeProfileId: string | null;
  setActiveProfile: (profileId: string | null) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      activeProfileId: null,
      setActiveProfile: (profileId) => set({ activeProfileId: profileId }),
    }),
    {
      name: "anistream-profile",
    }
  )
);

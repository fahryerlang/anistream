// Content Types
export interface Content {
  id: string;
  title: string;
  description: string | null;
  type: "MOVIE" | "SERIES";
  releaseDate: Date | null;
  ageRating: "G" | "PG" | "PG13" | "R" | "NC17";
  thumbnailUrl: string | null;
  backdropUrl: string | null;
  trailerUrl: string | null;
  duration: number | null;
  videoUrl: string | null;
  rating: number | null;
  viewCount: number;
  isFeatured: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  genres?: Genre[];
  seasons?: Season[];
  episodes?: Episode[];
}

export interface Genre {
  id: string;
  name: string;
  slug: string;
}

export interface Season {
  id: string;
  contentId: string;
  seasonNumber: number;
  title: string | null;
  description: string | null;
  thumbnailUrl: string | null;
  releaseDate: Date | null;
  episodes?: Episode[];
}

export interface Episode {
  id: string;
  contentId: string;
  seasonId: string | null;
  episodeNumber: number;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  videoUrl: string;
  duration: number;
  releaseDate: Date | null;
  subtitles?: Subtitle[];
  videoQualities?: VideoQuality[];
}

export interface Subtitle {
  id: string;
  episodeId: string;
  language: string;
  label: string;
  url: string;
}

export interface VideoQuality {
  id: string;
  episodeId: string;
  quality: string;
  url: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  subscriptionStatus: "FREE" | "BASIC" | "PREMIUM";
  role: "USER" | "ADMIN";
  profiles?: Profile[];
}

export interface Profile {
  id: string;
  name: string;
  avatar: string | null;
  isKids: boolean;
  userId: string;
}

// Watch History Types
export interface WatchHistory {
  id: string;
  userId: string;
  profileId: string | null;
  contentId: string;
  episodeId: string;
  timestamp: number;
  isFinished: boolean;
  watchedAt: Date;
  content?: Content;
  episode?: Episode;
}

export interface Watchlist {
  id: string;
  userId: string;
  profileId: string | null;
  contentId: string;
  addedAt: Date;
  content?: Content;
}

// Cast Types
export interface Cast {
  id: string;
  name: string;
  imageUrl: string | null;
  role?: string;
  character?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Component Props Types
export interface ContentCardProps {
  content: Content;
  variant?: "poster" | "backdrop" | "wide";
  showProgress?: boolean;
  progress?: number;
}

export interface CarouselProps {
  title: string;
  items: Content[];
  variant?: "poster" | "backdrop";
  showAll?: boolean;
  onShowAll?: () => void;
}

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  episodeTitle?: string;
  onProgress?: (currentTime: number, duration: number) => void;
  onEnded?: () => void;
  startTime?: number;
  subtitles?: Subtitle[];
  qualities?: VideoQuality[];
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Play, Plus, ChevronDown, Check, Film } from "lucide-react";
import { useState } from "react";
import { cn, getAgeRatingColor } from "@/lib/utils";
import type { Content } from "@/types";

interface ContentCardProps {
  content: Content;
  variant?: "poster" | "backdrop" | "wide";
  showProgress?: boolean;
  progress?: number;
  index?: number;
}

// Placeholder component ketika tidak ada gambar
function ImagePlaceholder({ title, variant }: { title: string; variant: string }) {
  return (
    <div className={cn(
      "absolute inset-0 flex flex-col items-center justify-center",
      "bg-gradient-to-br from-purple-900 via-slate-800 to-slate-900"
    )}>
      <Film className="w-12 h-12 text-slate-500 mb-2" />
      <span className={cn(
        "text-slate-400 font-medium text-center px-2",
        variant === "poster" ? "text-xs" : "text-sm"
      )}>
        {title}
      </span>
    </div>
  );
}

export function ContentCard({
  content,
  variant = "poster",
  showProgress = false,
  progress = 0,
  index,
}: ContentCardProps) {
  const router = useRouter();
  const [inWatchlist, setInWatchlist] = useState(false);

  const aspectRatio = {
    poster: "aspect-[2/3]",
    backdrop: "aspect-video",
    wide: "aspect-[16/9]",
  };

  const imageUrl = variant === "poster" ? content.thumbnailUrl : content.backdropUrl;

  const handleAddToWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setInWatchlist(!inWatchlist);
    // TODO: Implement API call
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/watch/${content.id}`);
  };

  const handleInfoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/content/${content.id}`);
  };

  return (
    <Link
      href={`/content/${content.id}`}
      className="group relative block"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-md bg-slate-800",
          aspectRatio[variant],
          "transition-transform duration-300 ease-out",
          "group-hover:scale-105 group-hover:z-10"
        )}
      >
        {/* Image atau Placeholder */}
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={content.title}
            fill
            className="object-cover"
            sizes={variant === "poster" ? "(max-width: 768px) 40vw, 15vw" : "(max-width: 768px) 80vw, 25vw"}
          />
        ) : (
          <ImagePlaceholder title={content.title} variant={variant} />
        )}

        {/* Top 10 Badge */}
        {index !== undefined && index < 10 && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            <span>TOP</span>
            <span>{index + 1}</span>
          </div>
        )}

        {/* Age Rating Badge */}
        <div
          className={cn(
            "absolute top-2 right-2 px-1.5 py-0.5 text-xs font-semibold text-white rounded",
            getAgeRatingColor(content.ageRating)
          )}
        >
          {content.ageRating}
        </div>

        {/* Progress Bar */}
        {showProgress && progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-700">
            <div
              className="h-full bg-red-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        )}

        {/* Hover Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          )}
        />

        {/* Hover Content */}
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 p-3",
            "opacity-0 group-hover:opacity-100 transition-all duration-300",
            "transform translate-y-2 group-hover:translate-y-0"
          )}
        >
          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={handlePlayClick}
              className="p-2 rounded-full bg-white text-slate-900 hover:bg-slate-200 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={handleAddToWatchlist}
              className={cn(
                "p-2 rounded-full border transition-colors",
                inWatchlist
                  ? "bg-white text-slate-900 border-white"
                  : "bg-slate-800/80 text-white border-slate-600 hover:border-white"
              )}
            >
              {inWatchlist ? (
                <Check className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={handleInfoClick}
              className="p-2 rounded-full bg-slate-800/80 text-white border border-slate-600 hover:border-white transition-colors ml-auto"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Info */}
          <h3 className="text-sm font-semibold text-white truncate">
            {content.title}
          </h3>
          {content.genres && content.genres.length > 0 && (
            <p className="text-xs text-slate-400 truncate">
              {content.genres.slice(0, 2).map((g) => g.name).join(" • ")}
            </p>
          )}
        </div>
      </div>

      {/* Title (visible on mobile or when not hovered) */}
      <h3
        className={cn(
          "mt-2 text-sm font-medium text-slate-200 truncate",
          "md:opacity-100 md:group-hover:opacity-0 transition-opacity"
        )}
      >
        {content.title}
      </h3>
    </Link>
  );
}

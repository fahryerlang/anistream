"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Info, Volume2, VolumeX, Film } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn, truncateText } from "@/lib/utils";
import type { Content } from "@/types";

interface HeroBannerProps {
  content: Content;
  showTrailer?: boolean;
}

// Hero placeholder component ketika tidak ada gambar
function HeroPlaceholder({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950">
      <div className="text-center">
        <Film className="w-32 h-32 text-slate-700 mx-auto mb-4" />
        <span className="text-slate-600 text-xl font-medium">{title}</span>
      </div>
    </div>
  );
}

export function HeroBanner({ content, showTrailer = true }: HeroBannerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Delay video autoplay for better UX
    if (showTrailer && content.trailerUrl) {
      const timer = setTimeout(() => {
        setShowVideo(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showTrailer, content.trailerUrl]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
      {/* Background Image/Video */}
      <div className="absolute inset-0">
        {showVideo && content.trailerUrl ? (
          <video
            ref={videoRef}
            src={content.trailerUrl}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            className="w-full h-full object-cover"
            onEnded={() => setShowVideo(false)}
          />
        ) : content.backdropUrl ? (
          <Image
            src={content.backdropUrl}
            alt={content.title}
            fill
            priority
            className="object-cover"
          />
        ) : (
          <HeroPlaceholder title={content.title} />
        )}

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-20 md:pb-32">
        <div className="max-w-2xl space-y-4">
          {/* Age Rating Badge */}
          {content.ageRating && (
            <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-red-600 text-white rounded">
              {content.ageRating}
            </span>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            {content.title}
          </h1>

          {/* Genres */}
          {content.genres && content.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {content.genres.slice(0, 4).map((genre) => (
                <span
                  key={genre.id}
                  className="text-sm text-slate-300"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          {content.description && (
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              {truncateText(content.description, 200)}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href={`/watch/${content.id}`}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-md font-semibold",
                "bg-white text-slate-900 hover:bg-slate-200",
                "transition-colors duration-200"
              )}
            >
              <Play className="w-5 h-5 fill-current" />
              Putar
            </Link>

            <Link
              href={`/content/${content.id}`}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-md font-semibold",
                "bg-slate-600/80 text-white hover:bg-slate-600",
                "transition-colors duration-200"
              )}
            >
              <Info className="w-5 h-5" />
              Info Selengkapnya
            </Link>
          </div>
        </div>

        {/* Mute Button (when video is playing) */}
        {showVideo && content.trailerUrl && (
          <button
            onClick={toggleMute}
            className="absolute right-4 bottom-20 md:bottom-32 p-3 rounded-full bg-slate-800/50 border border-slate-600 text-white hover:bg-slate-700/50 transition-colors"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentCard } from "./ContentCard";
import { cn } from "@/lib/utils";
import type { Content } from "@/types";

interface ContentCarouselProps {
  title: string;
  items: Content[];
  variant?: "poster" | "backdrop";
  showAll?: boolean;
  href?: string;
  showRank?: boolean;
}

export function ContentCarousel({
  title,
  items,
  variant = "poster",
  showAll = true,
  href,
  showRank = false,
}: ContentCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (items.length === 0) return null;

  return (
    <section className="relative py-6">
      {/* Header */}
      <div className="container mx-auto px-4 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            {title}
          </h2>
          {showAll && href && (
            <Link
              href={href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Lihat Semua
            </Link>
          )}
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative group">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll("left")}
          className={cn(
            "absolute left-0 top-0 bottom-0 z-10 w-12 md:w-16",
            "flex items-center justify-center",
            "bg-gradient-to-r from-slate-950 to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity",
            "text-white hover:text-red-500"
          )}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <button
          onClick={() => scroll("right")}
          className={cn(
            "absolute right-0 top-0 bottom-0 z-10 w-12 md:w-16",
            "flex items-center justify-center",
            "bg-gradient-to-l from-slate-950 to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity",
            "text-white hover:text-red-500"
          )}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Scrollable Content */}
        <div
          ref={scrollRef}
          className={cn(
            "flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide scroll-smooth",
            "px-4 md:px-8"
          )}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "flex-shrink-0",
                variant === "poster" ? "w-32 md:w-44" : "w-64 md:w-80"
              )}
            >
              <ContentCard
                content={item}
                variant={variant}
                index={showRank ? index : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, Plus, Star, Calendar, Clock, ChevronRight, Film } from "lucide-react";
import { dummyContents } from "@/lib/dummy-data";
import { formatDate, getAgeRatingColor, getAgeRatingLabel, cn } from "@/lib/utils";
import { ContentCarousel } from "@/components/content";
import type { Episode } from "@/types";

// Dummy episodes untuk demo (tanpa gambar - admin bisa upload via CRUD)
const dummyEpisodes: Episode[] = Array.from({ length: 12 }, (_, i) => ({
  id: `ep-${i + 1}`,
  contentId: "1",
  seasonId: "s1",
  episodeNumber: i + 1,
  title: `Episode ${i + 1}`,
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  thumbnailUrl: null,
  videoUrl: "",
  duration: 1440, // 24 minutes
  releaseDate: new Date(2024, 0, 6 + i * 7),
}));

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ContentDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  // Find content from dummy data
  const content = dummyContents.find((c) => c.id === id);
  
  if (!content) {
    notFound();
  }

  // Get similar content (same genre)
  const similarContent = dummyContents
    .filter((c) => 
      c.id !== content.id && 
      c.genres?.some((g) => content.genres?.some((cg) => cg.id === g.id))
    )
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section with Backdrop */}
      <section className="relative h-[60vh] md:h-[70vh]">
        <div className="absolute inset-0">
          {content.backdropUrl ? (
            <Image
              src={content.backdropUrl}
              alt={content.title}
              fill
              priority
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950">
              <Film className="w-32 h-32 text-slate-700" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
        </div>

        <div className="relative h-full container mx-auto px-4 flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Poster */}
            <div className="hidden md:block flex-shrink-0 w-64 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl bg-slate-800">
              {content.thumbnailUrl ? (
                <Image
                  src={content.thumbnailUrl}
                  alt={content.title}
                  width={256}
                  height={384}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/50 via-slate-800 to-slate-900">
                  <Film className="w-16 h-16 text-slate-600 mb-2" />
                  <span className="text-slate-500 text-sm">No Image</span>
                </div>
              )}
            </div>

            {/* Content Info */}
            <div className="flex-1 space-y-4">
              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {content.title}
              </h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                {/* Rating */}
                {content.rating && (
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-5 h-5 fill-current" />
                    <span className="font-semibold">{content.rating.toFixed(1)}</span>
                  </div>
                )}

                {/* Year */}
                {content.releaseDate && (
                  <div className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(content.releaseDate).getFullYear()}</span>
                  </div>
                )}

                {/* Duration (for movies) */}
                {content.type === "MOVIE" && content.duration && (
                  <div className="flex items-center gap-1 text-slate-300">
                    <Clock className="w-4 h-4" />
                    <span>{content.duration} menit</span>
                  </div>
                )}

                {/* Age Rating */}
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs font-semibold text-white rounded",
                    getAgeRatingColor(content.ageRating)
                  )}
                  title={getAgeRatingLabel(content.ageRating)}
                >
                  {content.ageRating}
                </span>

                {/* Type */}
                <span className="px-2 py-0.5 text-xs font-medium text-slate-300 bg-slate-800 rounded">
                  {content.type === "MOVIE" ? "Film" : "Serial"}
                </span>
              </div>

              {/* Genres */}
              {content.genres && content.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {content.genres.map((genre) => (
                    <Link
                      key={genre.id}
                      href={`/browse?genre=${genre.slug}`}
                      className="px-3 py-1 text-sm text-slate-300 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-colors"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Description */}
              {content.description && (
                <p className="text-slate-300 max-w-2xl leading-relaxed">
                  {content.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={`/watch/${content.id}`}
                  className="flex items-center gap-2 px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Tonton Sekarang
                </Link>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-700/80 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors">
                  <Plus className="w-5 h-5" />
                  Tambah ke Daftar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Episodes Section (for Series) */}
      {content.type === "SERIES" && (
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Episode</h2>
            <select className="px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-red-500">
              <option value="1">Season 1</option>
            </select>
          </div>

          <div className="grid gap-4">
            {dummyEpisodes.map((episode) => (
              <Link
                key={episode.id}
                href={`/watch/${content.id}?ep=${episode.episodeNumber}`}
                className="flex gap-4 p-4 bg-slate-900/50 hover:bg-slate-800/50 rounded-lg transition-colors group"
              >
                {/* Thumbnail */}
                <div className="relative flex-shrink-0 w-40 md:w-48 aspect-video rounded-md overflow-hidden">
                  {episode.thumbnailUrl ? (
                    <Image
                      src={episode.thumbnailUrl}
                      alt={episode.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/50 via-slate-800 to-slate-900">
                      <Film className="w-8 h-8 text-slate-600" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-10 h-10 text-white fill-current" />
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 text-xs bg-black/80 text-white rounded">
                    {Math.floor(episode.duration / 60)}:{(episode.duration % 60).toString().padStart(2, "0")}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-red-500 transition-colors">
                        {episode.episodeNumber}. {episode.title}
                      </h3>
                      {episode.releaseDate && (
                        <p className="text-sm text-slate-500 mt-1">
                          {formatDate(episode.releaseDate)}
                        </p>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0" />
                  </div>
                  {episode.description && (
                    <p className="text-sm text-slate-400 mt-2 line-clamp-2">
                      {episode.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Similar Content */}
      {similarContent.length > 0 && (
        <ContentCarousel
          title="Mirip Dengan Ini"
          items={similarContent}
          variant="poster"
        />
      )}
    </div>
  );
}

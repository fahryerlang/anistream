import Link from "next/link";
import { Filter } from "lucide-react";
import { ContentCard } from "@/components/content";
import { dummyContents, getAnime } from "@/lib/dummy-data";

// Genre list for filter
const genres = [
  { id: "all", name: "Semua", slug: "all" },
  { id: "1", name: "Action", slug: "action" },
  { id: "2", name: "Fantasy", slug: "fantasy" },
  { id: "3", name: "Supernatural", slug: "supernatural" },
  { id: "5", name: "Drama", slug: "drama" },
  { id: "6", name: "Adventure", slug: "adventure" },
  { id: "7", name: "Comedy", slug: "comedy" },
  { id: "8", name: "School", slug: "school" },
  { id: "9", name: "Slice of Life", slug: "slice-of-life" },
  { id: "10", name: "Horror", slug: "horror" },
  { id: "11", name: "Romance", slug: "romance" },
];

interface PageProps {
  searchParams: Promise<{ genre?: string; sort?: string }>;
}

export default async function AnimePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const selectedGenre = params.genre || "all";
  const sortBy = params.sort || "popular";

  // Get anime only (series)
  let animeList = getAnime();

  // Filter by genre
  if (selectedGenre !== "all") {
    animeList = animeList.filter((anime) =>
      anime.genres?.some((g) => g.slug === selectedGenre)
    );
  }

  // Sort
  if (sortBy === "rating") {
    animeList = [...animeList].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sortBy === "newest") {
    animeList = [...animeList].sort(
      (a, b) =>
        new Date(b.releaseDate || 0).getTime() -
        new Date(a.releaseDate || 0).getTime()
    );
  } else if (sortBy === "az") {
    animeList = [...animeList].sort((a, b) => a.title.localeCompare(b.title));
  } else {
    // popular (default) - by viewCount
    animeList = [...animeList].sort((a, b) => b.viewCount - a.viewCount);
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-20">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Anime
        </h1>
        <p className="text-slate-400">
          Jelajahi koleksi anime lengkap kami
        </p>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 pb-8">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <Link
                key={genre.id}
                href={`/anime?genre=${genre.slug}&sort=${sortBy}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedGenre === genre.slug
                    ? "bg-red-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {genre.name}
              </Link>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              defaultValue={sortBy}
              onChange={(e) => {
                window.location.href = `/anime?genre=${selectedGenre}&sort=${e.target.value}`;
              }}
              className="px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-red-500"
            >
              <option value="popular">Paling Populer</option>
              <option value="rating">Rating Tertinggi</option>
              <option value="newest">Terbaru</option>
              <option value="az">A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-4 pb-16">
        {animeList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {animeList.map((anime) => (
              <ContentCard key={anime.id} content={anime} variant="poster" />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">
              Tidak ada anime ditemukan untuk filter ini
            </p>
            <Link
              href="/anime"
              className="inline-block mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Reset Filter
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

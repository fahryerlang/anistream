import { HeroBanner } from "@/components/home";
import { ContentCarousel } from "@/components/content";
import {
  dummyContents,
  getFeaturedContent,
  getTrendingContent,
  getNewReleases,
  getTopRated,
  getContentByGenre,
} from "@/lib/dummy-data";

export default function Home() {
  const featured = getFeaturedContent();
  const trending = getTrendingContent();
  const newReleases = getNewReleases();
  const topRated = getTopRated();
  const actionAnime = getContentByGenre("action");
  const fantasyAnime = getContentByGenre("fantasy");

  // Select a featured content for hero banner
  const heroContent = featured[0] || dummyContents[0];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Banner */}
      <HeroBanner content={heroContent} />

      {/* Content Sections */}
      <div className="relative z-10 -mt-32 pb-20 space-y-2">
        {/* Trending Now */}
        <ContentCarousel
          title="🔥 Trending Sekarang"
          items={trending}
          variant="poster"
          href="/browse?sort=trending"
          showRank
        />

        {/* New Releases */}
        <ContentCarousel
          title="✨ Baru Dirilis"
          items={newReleases}
          variant="backdrop"
          href="/browse?sort=new"
        />

        {/* Top Rated */}
        <ContentCarousel
          title="⭐ Rating Tertinggi"
          items={topRated}
          variant="poster"
          href="/browse?sort=rating"
        />

        {/* Action Anime */}
        <ContentCarousel
          title="💥 Action"
          items={actionAnime}
          variant="poster"
          href="/browse?genre=action"
        />

        {/* Fantasy Anime */}
        <ContentCarousel
          title="🧙 Fantasy"
          items={fantasyAnime}
          variant="poster"
          href="/browse?genre=fantasy"
        />

        {/* Featured Section */}
        <ContentCarousel
          title="🎬 Pilihan Editor"
          items={featured}
          variant="backdrop"
          href="/browse?featured=true"
        />
      </div>
    </div>
  );
}

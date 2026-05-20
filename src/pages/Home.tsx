import { useEffect, useState } from 'react';
import { Anime, fetchTopAnime } from '@/lib/api';
import { AnimeCard } from '@/components/AnimeCard';
import { Button } from '@/components/ui/button';
import { Play, Info, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [trending, setTrending] = useState<Anime[]>([]);
  const [popular, setPopular] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [trendingData, popularData] = await Promise.all([
          fetchTopAnime('airing'),
          fetchTopAnime('bypopularity')
        ]);
        setTrending(trendingData);
        setPopular(popularData);
      } catch (error) {
        console.error('Failed to fetch anime:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const heroAnime = trending[0];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        {loading ? (
          <Skeleton className="h-full w-full" />
        ) : heroAnime ? (
          <>
            <img
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/637511d2-8feb-482b-855d-fa575cce75e1/hero-banner-535a22ec-1779290989782.webp"
              alt="Hero"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-6 sm:p-12 max-w-2xl space-y-4">
              <span className="bg-primary/20 text-primary border border-primary/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Trending Now
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
                {heroAnime.title}
              </h1>
              <p className="text-muted-foreground line-clamp-3 text-lg">
                {heroAnime.synopsis}
              </p>
              <div className="flex items-center gap-4 pt-4">
                <Link to={`/watch/${heroAnime.mal_id}`}>
                  <Button size="lg" className="gap-2 px-8 font-bold">
                    <Play className="h-5 w-5 fill-current" /> Play Now
                  </Button>
                </Link>
                <Link to={`/anime/${heroAnime.mal_id}`}>
                  <Button size="lg" variant="secondary" className="gap-2 px-8 font-bold backdrop-blur-md bg-secondary/80">
                    <Info className="h-5 w-5" /> Details
                  </Button>
                </Link>
              </div>
            </div>
          </>
        ) : null}
      </section>

      {/* Anime Rows */}
      <div className="px-4 sm:px-8 lg:px-12 -mt-20 relative z-10 space-y-12">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Trending Airing <ChevronRight className="h-5 w-5 text-primary" />
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {loading 
              ? Array(6).fill(0).map((_, i) => <Skeleton key={i} className="aspect-[2/3] rounded-xl" />)
              : trending.map(anime => <AnimeCard key={anime.mal_id} anime={anime} />)
            }
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              All Time Popular <ChevronRight className="h-5 w-5 text-primary" />
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {loading 
              ? Array(6).fill(0).map((_, i) => <Skeleton key={i} className="aspect-[2/3] rounded-xl" />)
              : popular.map(anime => <AnimeCard key={anime.mal_id} anime={anime} />)
            }
          </div>
        </section>
      </div>
    </div>
  );
}
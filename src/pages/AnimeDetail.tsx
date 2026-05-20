import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Anime, fetchAnimeDetails, fetchAnimeEpisodes } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Play, Star, Plus, Share2, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnimeDetail() {
  const { id } = useParams();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      try {
        const [details, eps] = await Promise.all([
          fetchAnimeDetails(id),
          fetchAnimeEpisodes(id)
        ]);
        setAnime(details);
        setEpisodes(eps);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const addToWatchlist = () => {
    if (!anime) return;
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    if (!watchlist.some((item: Anime) => item.mal_id === anime.mal_id)) {
      watchlist.push(anime);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      toast.success(`Added ${anime.title} to watchlist!`);
    } else {
      toast.info(`${anime.title} is already in your watchlist.`);
    }
  };

  if (loading) return (
    <div className="pt-24 px-4 max-w-7xl mx-auto space-y-8">
      <Skeleton className="h-[400px] w-full rounded-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    </div>
  );

  if (!anime) return <div className="pt-24 text-center">Anime not found.</div>;

  return (
    <div className="relative min-h-screen pb-20">
      {/* Backdrop */}
      <div className="absolute top-0 w-full h-[60vh]">
        <img
          src={anime.images.webp.large_image_url}
          alt=""
          className="w-full h-full object-cover blur-2xl opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="relative pt-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ChevronLeft className="h-5 w-5" /> Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12">
          {/* Poster Column */}
          <div className="space-y-6">
            <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img
                src={anime.images.webp.large_image_url}
                alt={anime.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <Link to={`/watch/${anime.mal_id}`}>
                <Button className="w-full gap-2 font-bold py-6 text-lg">
                  <Play className="h-5 w-5 fill-current" /> Watch Now
                </Button>
              </Link>
              <Button variant="secondary" className="w-full gap-2 py-6" onClick={addToWatchlist}>
                <Plus className="h-5 w-5" /> Add to List
              </Button>
              <Button variant="outline" className="w-full gap-2 py-6">
                <Share2 className="h-5 w-5" /> Share
              </Button>
            </div>
          </div>

          {/* Info Column */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-500 px-3 py-1 rounded-full text-sm font-bold">
                  <Star className="h-4 w-4 fill-current" /> {anime.score}
                </div>
                <span className="text-muted-foreground font-medium">{anime.status}</span>
                <span className="text-muted-foreground font-medium">{anime.year}</span>
                <span className="text-muted-foreground font-medium">{anime.episodes} Episodes</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black">{anime.title}</h1>
              <div className="flex flex-wrap gap-2">
                {anime.genres.map(g => (
                  <span key={g.name} className="bg-secondary px-3 py-1 rounded-lg text-xs font-medium border">
                    {g.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold">Synopsis</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {anime.synopsis}
              </p>
            </div>

            {episodes.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Recent Episodes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {episodes.slice(0, 8).map((ep: any) => (
                    <Link
                      key={ep.mal_id}
                      to={`/watch/${anime.mal_id}?ep=${ep.mal_id}`}
                      className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border hover:bg-secondary transition-colors group"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {ep.mal_id}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium line-clamp-1">{ep.title}</h4>
                        <p className="text-xs text-muted-foreground">Episode {ep.mal_id}</p>
                      </div>
                      <Play className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
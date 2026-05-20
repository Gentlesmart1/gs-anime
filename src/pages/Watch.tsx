import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Anime, fetchAnimeDetails, fetchAnimeEpisodes } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Info, List, Monitor } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Watch() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const ep = searchParams.get('ep') || '1';
  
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

  if (loading) return (
    <div className="pt-24 px-4 max-w-7xl mx-auto space-y-4">
      <Skeleton className="aspect-video w-full rounded-2xl" />
      <Skeleton className="h-12 w-1/3" />
    </div>
  );

  if (!anime) return <div className="pt-24 text-center">Anime not found.</div>;

  return (
    <div className="min-h-screen pt-20 pb-10 bg-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-4 mb-6">
          <Link to={`/anime/${id}`}>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold">{anime.title}</h1>
            <p className="text-sm text-muted-foreground">Episode {ep}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Player Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative group">
              {anime.trailer?.embed_url ? (
                <iframe
                  src={`${anime.trailer.embed_url}&autoplay=0`}
                  title="Trailer"
                  className="w-full h-full"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-muted-foreground p-12 text-center">
                  <Monitor className="h-20 w-20 opacity-20" />
                  <div>
                    <p className="text-lg font-bold text-foreground">Video Stream Simulator</p>
                    <p>In a real app, this would be the HLS/MP4 player for Episode {ep}.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-card rounded-2xl border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">About this Episode</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Auto Next</Button>
                  <Button variant="outline" size="sm">Auto Skip</Button>
                </div>
              </div>
              <p className="text-muted-foreground">
                You are watching {anime.title} Episode {ep}. 
                Enjoy high-quality streaming experience with AnimeVue. 
                Don't forget to add this to your watchlist to keep track of your progress!
              </p>
            </div>
          </div>

          {/* Episode List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <List className="h-4 w-4" /> Episodes
              </h3>
              <span className="text-xs text-muted-foreground">{episodes.length} Total</span>
            </div>
            
            <div className="bg-card border rounded-2xl overflow-hidden">
              <div className="max-h-[600px] overflow-y-auto p-2 space-y-2">
                {episodes.length > 0 ? (
                  episodes.map((episode: any) => (
                    <Link
                      key={episode.mal_id}
                      to={`/watch/${id}?ep=${episode.mal_id}`}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        ep === episode.mal_id.toString() 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-secondary'
                      }`}
                    >
                      <div className={`h-8 w-8 rounded flex items-center justify-center font-bold text-xs ${
                        ep === episode.mal_id.toString() ? 'bg-white/20' : 'bg-muted'
                      }`}>
                        {episode.mal_id}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{episode.title}</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  Array(12).fill(0).map((_, i) => (
                    <Link
                      key={i}
                      to={`/watch/${id}?ep=${i + 1}`}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        ep === (i + 1).toString() 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-secondary'
                      }`}
                    >
                      <div className={`h-8 w-8 rounded flex items-center justify-center font-bold text-xs ${
                        ep === (i + 1).toString() ? 'bg-white/20' : 'bg-muted'
                      }`}>
                        {i + 1}
                      </div>
                      <div className="flex-1 text-sm">Episode {i + 1}</div>
                    </Link>
                  ))
                )}
              </div>
            </div>
            
            <Link to={`/anime/${id}`}>
              <Button variant="outline" className="w-full gap-2">
                <Info className="h-4 w-4" /> Full Information
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
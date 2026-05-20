import { useEffect, useState } from 'react';
import { Anime } from '@/lib/api';
import { AnimeCard } from '@/components/AnimeCard';
import { Heart, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<Anime[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setWatchlist(saved);
  }, []);

  const clearWatchlist = () => {
    localStorage.setItem('watchlist', '[]');
    setWatchlist([]);
    toast.success('Watchlist cleared');
  };

  const removeFromWatchlist = (id: number) => {
    const updated = watchlist.filter(item => item.mal_id !== id);
    localStorage.setItem('watchlist', JSON.stringify(updated));
    setWatchlist(updated);
    toast.success('Removed from watchlist');
  };

  return (
    <div className="pt-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-primary fill-current" />
          <h1 className="text-3xl font-bold">My Watchlist</h1>
        </div>
        {watchlist.length > 0 && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={clearWatchlist} 
            className="gap-2 text-destructive border-destructive hover:bg-destructive hover:text-white"
          >
            <Trash2 className="h-4 w-4" /> Clear All
          </Button>
        )}
      </div>

      {watchlist.length === 0 ? (
        <div className="text-center py-20 space-y-4 border-2 border-dashed rounded-3xl">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-secondary">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="text-xl text-muted-foreground">Your watchlist is empty.</p>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">
            Discover your next favorite anime and add it to your list to keep track!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {watchlist.map(anime => (
            <div key={anime.mal_id} className="relative group">
              <AnimeCard anime={anime} />
              <button
                onClick={() => removeFromWatchlist(anime.mal_id)}
                className="absolute -top-2 -right-2 h-8 w-8 bg-destructive text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-20 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
import { Link } from 'react-router-dom';
import { Play, Star, Plus, Heart } from 'lucide-react';
import { Anime } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

interface AnimeCardProps {
  anime: Anime;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const addToWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    if (!watchlist.some((item: Anime) => item.mal_id === anime.mal_id)) {
      watchlist.push(anime);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      toast.success(`Added ${anime.title} to watchlist!`);
    } else {
      toast.info(`${anime.title} is already in your watchlist.`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      className="group relative flex flex-col gap-2"
    >
      <Link to={`/anime/${anime.mal_id}`} className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted">
        <img
          src={anime.images.webp.large_image_url}
          alt={anime.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-4">
          <Button size="icon" className="rounded-full h-12 w-12 bg-primary hover:bg-primary/90">
            <Play className="h-6 w-6 fill-current" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full h-12 w-12 backdrop-blur-md bg-white/20"
            onClick={addToWatchlist}
          >
            <Plus className="h-6 w-6" />
          </Button>
        </div>
        {anime.score && (
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-yellow-400">
            <Star className="h-3 w-3 fill-current" />
            {anime.score}
          </div>
        )}
      </Link>
      <div className="px-1">
        <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
          {anime.title}
        </h3>
        <p className="text-xs text-muted-foreground">
          {anime.episodes ? `${anime.episodes} Eps` : 'Ongoing'} • {anime.year || 'TBA'}
        </p>
      </div>
    </motion.div>
  );
}
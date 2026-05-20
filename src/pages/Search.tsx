import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Anime, fetchAnimeSearch, fetchTopAnime } from '@/lib/api';
import { AnimeCard } from '@/components/AnimeCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Search as SearchIcon } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResults = async () => {
      setLoading(true);
      try {
        if (query === 'trending') {
          const data = await fetchTopAnime('bypopularity');
          setResults(data);
        } else {
          const data = await fetchAnimeSearch(query);
          setResults(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadResults();
  }, [query]);

  return (
    <div className="pt-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-20">
      <div className="flex items-center gap-3 mb-8">
        <SearchIcon className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-bold">
          {query === 'trending' ? 'Trending Anime' : `Search results for "${query}"`}
        </h1>
      </div>

      {!loading && results.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No results found. Try searching for something else!</p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {loading 
          ? Array(12).fill(0).map((_, i) => <Skeleton key={i} className="aspect-[2/3] rounded-xl" />)
          : results.map(anime => <AnimeCard key={anime.mal_id} anime={anime} />)
        }
      </div>
    </div>
  );
}
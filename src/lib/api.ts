const BASE_URL = 'https://api.jikan.moe/v4';

export interface Anime {
  mal_id: number;
  title: string;
  images: {
    webp: {
      image_url: string;
      large_image_url: string;
    };
  };
  score: number;
  synopsis: string;
  genres: { name: string }[];
  episodes: number;
  status: string;
  year: number;
  trailer: {
    youtube_id: string;
    url: string;
    embed_url: string;
  };
}

export const fetchTopAnime = async (filter: string = 'airing'): Promise<Anime[]> => {
  const response = await fetch(`${BASE_URL}/top/anime?filter=${filter}&limit=12`);
  const data = await response.json();
  return data.data || [];
};

export const fetchAnimeSearch = async (query: string): Promise<Anime[]> => {
  if (!query) return [];
  const response = await fetch(`${BASE_URL}/anime?q=${query}&limit=12`);
  const data = await response.json();
  return data.data || [];
};

export const fetchAnimeDetails = async (id: string): Promise<Anime> => {
  const response = await fetch(`${BASE_URL}/anime/${id}`);
  const data = await response.json();
  return data.data;
};

export const fetchAnimeEpisodes = async (id: string) => {
  const response = await fetch(`${BASE_URL}/anime/${id}/episodes`);
  const data = await response.json();
  return data.data || [];
};
import { useEffect, useState } from 'react';
import { fetchTrending } from '../api/tmdbApi';

export default function HeroCarousel() {
  const IMG = import.meta.env.VITE_BASEIMGURL;

  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetchTrending().then((data) => {
      setMovies(data.slice(0, 5));
    });
  }, []);

  // auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies.length) return null;

  const movie = movies[index];

  return (
    <div
      className="h-[60vh] md:h-[75vh] bg-cover bg-center flex items-end transition-all duration-700"
      style={{
        backgroundImage: `url(${IMG}${movie.backdrop_path})`,
      }}
    >
      <div className="bg-gradient-to-t from-black via-black/60 to-transparent w-full p-6 md:p-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{movie.title}</h1>

        <p className="max-w-xl text-sm md:text-base text-gray-300 line-clamp-3">{movie.overview}</p>
      </div>
    </div>
  );
}

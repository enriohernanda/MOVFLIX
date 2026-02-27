import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchMovieDetail } from '../api/tmdbApi';

export default function MovieDetail() {
  const { id } = useParams();

  const IMG = import.meta.env.VITE_BASEIMGURL;

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchMovieDetail(id).then(setMovie);
  }, [id]);

  if (!movie) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="bg-black text-white min-h-screen pt-24">
      {/* HERO BACKDROP */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${IMG}${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

        <div className="relative z-10 p-6 md:p-12 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{movie.title}</h1>

          <p className="text-gray-300 line-clamp-4">{movie.overview}</p>

          <div className="flex gap-4 mt-6 text-gray-400">
            <span>{movie.release_date}</span>
            <span>•</span>
            <span>{movie.runtime} min</span>
            <span>•</span>
            <span>⭐ {movie.vote_average}</span>
          </div>
        </div>
      </div>

      {/* DETAIL SECTION */}
      <div className="px-6 md:px-12 py-10 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-4">Movie Overview</h2>

        <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
      </div>
    </div>
  );
}

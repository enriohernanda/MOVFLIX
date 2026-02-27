import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchMovie } from '../api/tmdbApi';
import MovieCard from '../components/MovieCard';

export default function Search() {
  const location = useLocation();

  const query = new URLSearchParams(location.search).get('q');

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (query) {
      searchMovie(query).then(setMovies);
    }
  }, [query]);

  return (
    <div className="pt-24 px-6 md:px-16 bg-black text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-8">Search Result: {query}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

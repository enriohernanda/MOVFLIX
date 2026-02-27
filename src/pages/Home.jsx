import { useEffect, useState } from 'react';
import MovieRow from '../components/MovieRow';
import HeroCarousel from '../components/HeroCarousel';

import { fetchByGenre } from '../api/tmdbApi';
import { genres } from '../api/genres';

export default function Home() {
  const [genreMovies, setGenreMovies] = useState({});

  useEffect(() => {
    const loadMovies = async () => {
      // FETCH PER GENRE
      const data = {};

      for (const genre of genres) {
        data[genre.name] = await fetchByGenre(genre.id);
      }

      setGenreMovies(data);
    };

    loadMovies();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen pt-24">
      <HeroCarousel />

      {Object.entries(genreMovies).map(([genre, movies]) => (
        <MovieRow key={genre} title={genre} movies={movies} />
      ))}
    </div>
  );
}

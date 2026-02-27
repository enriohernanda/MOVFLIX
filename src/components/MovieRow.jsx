import { useRef } from 'react';
import MovieCard from './MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function MovieRow({ title, movies }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;

    const scrollAmount = 600;

    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="px-4 md:px-8 lg:px-12 mt-12 relative group">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">{title}</h2>

      {/* LEFT BUTTON */}
      <button
        onClick={() => scroll('left')}
        className="
          hidden group-hover:flex
          absolute left-2 top-1/2 -translate-y-1/2
          z-40
          bg-black/70 hover:bg-black
          p-3 rounded-full
          transition
        "
      >
        <FaChevronLeft size={18} />
      </button>

      {/* MOVIE LIST */}
      <div
        ref={rowRef}
        className="
          flex gap-4
          overflow-x-auto
          scrollbar-hide
          scroll-smooth
        "
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => scroll('right')}
        className="
          hidden group-hover:flex
          absolute right-2 top-1/2 -translate-y-1/2
          z-40
          bg-black/70 hover:bg-black
          p-3 rounded-full
          transition
        "
      >
        <FaChevronRight size={18} />
      </button>
    </div>
  );
}

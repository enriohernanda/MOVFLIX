import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const saved = isInWatchlist(movie.id);

  const IMG = import.meta.env.VITE_BASEIMGURL;

  return (
    <div
      className="min-w-[150px] md:min-w-[200px] h-[225px] md:h-[300px] bg-gray-800 rounded-lg relative cursor-pointer movie-glow transition
      hover:scale-110
      hover:z-50"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img src={IMG + movie.poster_path} alt={movie.title} className="w-full h-full object-cover rounded-lg" />

      {saved ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            removeFromWatchlist(movie.id);
          }}
          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path
              fillRule="evenodd"
              d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToWatchlist(movie);
          }}
          className="absolute top-2 right-2 bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm3.03 10.53a.75.75 0 00-1.06-1.06L11 14.94l-2.97-2.97a.75.75 0 10-1.06 1.06L9.94 16l-2.97 2.97a.75.75 0 101.06 1.06L11 17.06l2.97 2.97a.75.75 0 001.06-1.06L12.06 16l2.97-2.97z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

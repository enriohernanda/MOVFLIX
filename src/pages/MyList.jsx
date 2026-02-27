import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function MyList() {
  const { watchlist } = useWatchlist();

  return (
    <div className="pt-24 px-6 md:px-16 bg-black text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-8">My List</h1>

      {watchlist.length === 0 ? (
        <p className="text-gray-400">No movies added yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

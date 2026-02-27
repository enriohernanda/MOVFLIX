import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${query}`);
      setQuery('');
      setOpen(false);
    }
  };

  return (
    <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-16 h-16">
        {/* LOGO */}
        <h1 onClick={() => navigate('/')} className="text-red-500 font-bold text-xl md:text-2xl cursor-pointer">
          MOVFLIX
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">
          <input
            type="text"
            placeholder="Search movies..."
            className="
              bg-gray-800
              text-white
              px-4 py-2
              rounded
              outline-none
              w-56 lg:w-80
            "
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
          />

          <button onClick={() => navigate('/my-list')} className="text-white hover:text-red-500 cursor-pointer">
            My List
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden text-white text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-black">
          <input type="text" placeholder="Search movies..." className="w-full bg-gray-800 text-white px-4 py-2 rounded outline-none" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleSearch} />

          <button
            onClick={() => {
              navigate('/my-list');
              setOpen(false);
            }}
            className="text-white hover:text-red-500 cursor-pointer"
          >
            My List
          </button>
        </div>
      )}
    </div>
  );
}

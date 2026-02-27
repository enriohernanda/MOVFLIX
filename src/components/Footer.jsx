import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* TOP SECTION */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* BRAND */}
          <div>
            <h1 className="text-red-500 font-bold text-2xl mb-4">MOVFLIX</h1>
            <p className="text-sm">Movie streaming UI inspired by Netflix. Built using React, Vite & TMDB API.</p>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Popular</li>
              <li className="hover:text-white cursor-pointer">Top Rated</li>
              <li className="hover:text-white cursor-pointer">Upcoming</li>
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">My List</li>
              <li className="hover:text-white cursor-pointer">Profile</li>
              <li className="hover:text-white cursor-pointer">Settings</li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>

            <div className="flex gap-4 text-xl">
              <a href="https://github.com/enriohernanda" target="_blank" className="hover:text-white transition">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/enriohernanda/" target="_blank" className="hover:text-white transition">
                <FaLinkedin />
              </a>

              <a href="https://www.instagram.com/enriohernandaa/" target="_blank" className="hover:text-white transition">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">© {new Date().getFullYear()} MOVFLIX — Built by Enrio Hernanda</div>
      </div>
    </footer>
  );
}

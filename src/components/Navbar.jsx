
import { Link } from "react-router-dom";
import { useState } from "react";
 import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = false; 

  return (
    <nav className="bg-gradient-to-r from-rose-400 to-red-500text-white px-8 py-4 flex items-center sticky top-0 z-50 border-b border-white/30">
      
      {/* LEFT - LOGO */}
      <div className="flex items-center gap-2">
        <span className="text-white-500 text-xl font-bold">🎬 Mini MovieWorld</span>
      </div>

      {/* CENTER - MENU */}
      {/* <div className="flex-1 flex justify-center gap-10 text-lg hidden sm:flex gap-4">
        <Link to="/" className="hover:text-red-500">Home</Link>
        <Link to="/movies" className="hover:text-red-500">Movies</Link>
        <Link to="/series" className="hover:text-red-500">Series</Link> */}
        {/* Menu */}
      <div className="flex-1 flex justify-center gap-10 text-lg hidden sm:flex gap-4 ">
         <button onClick={() => navigate("/")}>
            Home
         </button>

         <button onClick={() => navigate("/?type=movie")}>
           Movies
         </button>

         <button onClick={() => navigate("/?type=series")}>
            Series
        </button>

      </div>
      

      {/* RIGHT - PROFILE */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center"
        >
          👩‍💻
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow">
            {!isLoggedIn ? (
              <Link
                to="/login"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                sign out
              </Link>
            ) : (
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                Sign Out
              </button>
            )}
          </div>
        )}
      </div>

    </nav>
  );
}

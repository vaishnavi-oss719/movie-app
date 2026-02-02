import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?i=${id}&apikey=899c4fc7`
    );
    const data = await res.json();
    setMovie(data);
  };

  // 🔥 LOADING UI
  if (!movie)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black ">
        <h1 className="text-white text-2xl animate-pulse">
          Loading Movie...
        </h1>
      </div>
    );

  return (
    <div className="relative min-h-screen text-white">

      {/* BACKGROUND POSTER BLUR */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-lg scale-110"
        style={{
          backgroundImage: `url(${movie.Poster})`,
        }}
      ></div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto p-6">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-white text-black px-4 py-2 rounded hover:scale-105 transition"
        >
          ⬅ Back
        </button>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* POSTER */}
          <img
       src={movie.Poster}alt={movie.Title}
        onError={(e) => {
         e.target.src = "https://via.placeholder.com/400x600?text=No+Image";
                   }}
       className="rounded-2xl shadow-2xl hover:scale-105 transition duration-300"
/>

          

          {/* DETAILS */}
          <div className="backdrop-blur-md bg-white/10 p-6 rounded-2xl shadow-lg">

            {/* TITLE */}
            <h1 className="text-4xl font-bold mb-3">
              {movie.Title}
            </h1>

            {/* BADGES */}
            <div className="flex gap-3 mb-4 flex-wrap">
              <span className="bg-yellow-400 text-black px-3 py-1 rounded">
                ⭐ {movie.imdbRating}
              </span>

              <span className="bg-red-600 px-3 py-1 rounded">
                {movie.Year}
              </span>

              <span className="bg-blue-600 px-3 py-1 rounded">
                {movie.Runtime}
              </span>
            </div>

            <p className="mb-2">
              🎬 <b>Genre:</b> {movie.Genre}
            </p>

            <p className="mb-2">
              🎭 <b>Actors:</b> {movie.Actors}
            </p>

            <p className="mb-4">
              🎤 <b>Director:</b> {movie.Director}
            </p>

            {/* PLOT */}
            <p className="text-gray-200 leading-7">
              {movie.Plot}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const NO_IMAGE =
    "https://m.media-amazon.com/images/M/MV5BM2VmMzRkYzgtMzg2ZC00OTFkLTkwMTYtNTMxNjM2YzI1MjgyXkEyXkFqcGc@._V1_SX300.jpg";

  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="border rounded shadow hover:scale-105 transition p-2 ">
        <img
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : NO_IMAGE
          }
          alt={movie.Title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = NO_IMAGE;
          }}
          className="
            w-full
            h-[260px]
            sm:h-[300px]
            md:h-[340px]
            lg:h-[380px]
            object-cover
            rounded
          "
        />

        <h2 className="font-semibold mt-2 text-sm sm:text-base">
          {movie.Title}
        </h2>

        <p className="text-xs sm:text-sm text-gray-500">
          {movie.Year}
        </p>
      </div>
    </Link>
  );
}

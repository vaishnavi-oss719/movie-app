const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query, page, type) => {
  const res = await fetch(
    `${BASE_URL}?s=${query}&page=${page}&type=${type}&apikey=${API_KEY}`
  );
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error);
  return data;
};

export const getMovieDetails = async (id) => {
  const res = await fetch(
    `${BASE_URL}?i=${id}&apikey=${API_KEY}`
  );
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error);
  return data;
};

import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASEURL;
const API_KEY = import.meta.env.VITE_APIKEY;

const api = axios.create({
  baseURL: BASE_URL,
});

/* ========================
   TRENDING
======================== */
export const fetchTrending = async () => {
  const res = await api.get(`/trending/movie/week?api_key=${API_KEY}`);
  return res.data.results;
};

/* ========================
   GENRE
======================== */
export const fetchByGenre = async (genreId) => {
  const res = await api.get(`/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`);
  return res.data.results;
};

/* ========================
   MOVIE DETAIL
======================== */
export const fetchMovieDetail = async (id) => {
  const res = await api.get(`/movie/${id}?api_key=${API_KEY}`);
  return res.data;
};

/* ========================
   SEARCH
======================== */
export const searchMovie = async (query) => {
  const res = await api.get(`/search/movie?api_key=${API_KEY}&query=${query}`);
  return res.data.results;
};

/* ========================
   POPULAR
======================== */
export const getPopularMovies = async () => {
  const res = await api.get(`/movie/popular?api_key=${API_KEY}`);
  return res.data.results;
};

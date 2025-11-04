import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:4000" });

export const getMovies = (params) => API.get("/movies", { params });
export const getMovie = (id) => API.get(`/movies/${id}`);
export const addMovie = (movie) => API.post("/movies", movie);
export const updateMovie = (id, movie) => API.put(`/movies/${id}`, movie);
export const patchMovie = (id, patch) => API.patch(`/movies/${id}`, patch);
export const deleteMovie = (id) => API.delete(`/movies/${id}`);

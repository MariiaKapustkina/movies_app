import React, { useEffect, useState } from "react";
import { getMovies, deleteMovie, patchMovie } from "../../api/movies";
import { useNavigate } from "react-router-dom";
import "./MovieList.css";
import MovieCard from "../MovieCard/MovieCard";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await getMovies();
      setMovies(res.data);
    } catch (err) {
      console.error(err);
      alert("Error loading movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete movie?")) return;
    await deleteMovie(id);
    setMovies((s) => s.filter((m) => m.id !== id));
  };

  const toggleFavourite = async (movie) => {
    await patchMovie(movie.id, { favourite: !movie.favourite });
    setMovies((s) =>
      s.map((m) =>
        m.id === movie.id ? { ...m, favourite: !m.favourite } : m
      )
    );
  };

  if (loading) return <div>Loading...</div>;
  if (movies.length === 0) return <div>No movies found.</div>;

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={() => onDelete(movie.id)}
          onToggleFav={() => toggleFavourite(movie)}
          onOpen={() => navigate(`/movies/${movie.id}`)}
          onEdit={() => navigate(`/movies/${movie.id}/edit`)}
        />
      ))}
    </div>
  );
}

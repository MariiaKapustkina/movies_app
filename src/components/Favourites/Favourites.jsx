import React, { useEffect, useState } from "react";
import { getMovies } from "../../api/movies";
import "./Favourites.css";
import MovieCard from "../MovieCard/MovieCard";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies({ favourite: true }).then(res => setMovies(res.data));
  }, []);

  if (!movies.length) {
    return <div className="no-favourites">No favourites yet.</div>;
  }

  return (
    <div className="favorites-grid">
      {movies.map(m => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}

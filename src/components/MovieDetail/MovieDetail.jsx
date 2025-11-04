import React, { useEffect, useState } from "react";
import { getMovie, patchMovie } from "../../api/movies";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDetail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovie(id)
      .then((res) => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch(console.error);
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!movie) return <div>Movie not found</div>;

  const toggleFav = async () => {
    const res = await patchMovie(movie.id, { favourite: !movie.favourite });
    setMovie(res.data);
  };

  return (
    <div className="movie-detail">
      <img
        src={movie.image}
        alt={movie.title}
        className="movie-detail__image"
      />
      <div className="movie-detail__info">
        <h1 className="movie-detail__title">{movie.title}</h1>

        <div className="movie-detail__meta"><strong>Rating:</strong> {movie.rating}</div>
        <div className="movie-detail__meta"><strong>Release date:</strong> {movie.releaseDate}</div>
        <div className="movie-detail__meta"><strong>Director:</strong> {movie.director}</div>
        <div className="movie-detail__meta"><strong>Actors:</strong> {movie.actors.join(", ")}</div>
        <div className="movie-detail__meta"><strong>Genre:</strong> {movie.genre.join(", ")}</div>

        <p className="movie-detail__description">{movie.description}</p>

        <div className="movie-detail__buttons">
          <button onClick={() => navigate(`/movies/${movie.id}/edit`)}>Edit</button>
          <button onClick={toggleFav}>
            {movie.favourite ? "Unfavourite" : "Add to favourites"}
          </button>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import "./MovieCard.css";

export default function MovieCard({ movie, onDelete, onToggleFav, onOpen, onEdit }) {
  return (
    <div className="movie-card">
      <img
        src={movie.image}
        alt={movie.title}
        className="movie-card__image"
        onClick={onOpen}
      />
      <div className="movie-card__content">
        <div className="movie-card__header">
          <h3 className="movie-card__title">{movie.title}</h3>
          <div className="movie-card__rating">{movie.rating}</div>
        </div>
        <div className="movie-card__date">{movie.releaseDate}</div>
        <div className="movie-card__buttons">
          <button onClick={onEdit}>Edit</button>
          <button onClick={onDelete}>Delete</button>
          <button onClick={onToggleFav}>
            {movie.favourite ? "★" : "☆"} Fav
          </button>
        </div>
      </div>
    </div>
  );
}

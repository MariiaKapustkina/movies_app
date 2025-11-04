import React, { useEffect, useState } from "react";
import { addMovie, getMovie, updateMovie } from "../../api/movies";
import { useNavigate, useParams } from "react-router-dom";
import "./MovieForm.css";

export default function MovieForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    rating: "",
    releaseDate: "",
    image: "",
    description: "",
    actors: "",
    director: "",
    genre: "",
    favourite: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      getMovie(id).then((res) => {
        const m = res.data;
        setForm({
          ...m,
          actors: m.actors.join(", "),
          genre: m.genre.join(", "),
        });
      });
    }
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      rating: parseFloat(form.rating) || 0,
      actors: form.actors
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      genre: form.genre
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      favourite: !!form.favourite,
    };
    try {
      if (id) {
        await updateMovie(id, payload);
      } else {
        await addMovie(payload);
      }
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error saving movie");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="movie-form">
      <h2>{id ? "Edit movie" : "Add movie"}</h2>

      <input
        name="title"
        value={form.title}
        onChange={onChange}
        placeholder="Title"
        required
      />
      <input
        name="rating"
        value={form.rating}
        onChange={onChange}
        placeholder="Rating (e.g. 7.5)"
      />
      <input
        name="releaseDate"
        value={form.releaseDate}
        onChange={onChange}
        placeholder="YYYY-MM-DD"
      />
      <input
        name="image"
        value={form.image}
        onChange={onChange}
        placeholder="Image URL"
      />
      <input
        name="director"
        value={form.director}
        onChange={onChange}
        placeholder="Director"
      />
      <input
        name="actors"
        value={form.actors}
        onChange={onChange}
        placeholder="Actors (comma separated)"
      />
      <input
        name="genre"
        value={form.genre}
        onChange={onChange}
        placeholder="Genre (comma separated)"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={onChange}
        placeholder="Description"
        rows="5"
      />

      <label className="movie-form__favourite">
        <input
          type="checkbox"
          checked={form.favourite}
          onChange={(e) => setForm({ ...form, favourite: e.target.checked })}
        />{" "}
        Favourite
      </label>

      <div className="movie-form__buttons">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>
    </form>
  );
}

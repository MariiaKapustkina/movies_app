import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import MovieList from "./components/MovieList/MovieList";
import MovieDetail from "./components/MovieDetail/MovieDetail";
import MovieForm from "./components/MovieForm/MovieForm";
import Favorites from "./components/Favourites/Favourites";

export default function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: "16px" }}>
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movies/new" element={<MovieForm />} />
          <Route path="/movies/:id/edit" element={<MovieForm editMode />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

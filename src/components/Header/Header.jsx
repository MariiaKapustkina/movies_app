import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <NavLink to="/" className="header__logo">
          Movies
        </NavLink>

        <nav className="header__nav">
          <NavLink to="/favorites" className="header__link">
            Favorites
          </NavLink>
          <NavLink to="/movies/new" className="header__link">
            Add Movie
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

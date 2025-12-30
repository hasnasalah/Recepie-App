import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>

        <NavLink
          to="/favorite"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Favorites
        </NavLink>

        <NavLink
          to="/search"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Search
        </NavLink>
      </div>
    </nav>
  );
}

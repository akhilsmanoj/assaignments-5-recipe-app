import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Recipe App</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
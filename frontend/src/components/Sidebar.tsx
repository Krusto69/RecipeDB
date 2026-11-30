import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>RecipeDB</h2>

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/explore">Explore</Link>
          </li>
          <li>
            <Link to="/my-recipes">My Recipes</Link>
          </li>
          <li>
            <Link to="/saved">Saved Recipes</Link>
          </li>
          <li>
            <Link to="/create-recipe">Create Recipe</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;

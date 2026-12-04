import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>RecipeDB</h2>
      <nav>
        <ul>
          <li>
            <Link className="sidebar-link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="sidebar-link" to="/explore">
              Explore
            </Link>
          </li>
          <li>
            <Link className="sidebar-link" to="/my-recipes">
              My Recipes
            </Link>
          </li>
          <li>
            <Link className="sidebar-link" to="/create-recipe">
              Create Recipe
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;

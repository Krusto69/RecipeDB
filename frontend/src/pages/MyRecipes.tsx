import { useState, useEffect } from "react";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "./MyRecipes.css";

function MyRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    getRecipes(false)
      .then((data) => {
        setRecipes(data);
      })
      .catch((error) => {
        console.error("Failed to fetch recipes:", error);
        setError(true);
      });
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const query = searchQuery.toLowerCase();

    const matchesName = recipe.name.toLowerCase().includes(query);
    const matchesDescription = recipe.description
      ?.toLowerCase()
      .includes(query);
    const matchesIngredients = recipe.ingredients.some((ingredient) =>
      ingredient.ingredient_name.toLowerCase().includes(query),
    );

    return matchesName || matchesDescription || matchesIngredients;
  });

  const handleDelete = (recipeId: number) => {
    setRecipes((currentRecipes) =>
      currentRecipes.filter((recipe) => recipe.id !== recipeId),
    );
  };

  return (
    <>
      <header className="feed-header">
        <SearchBar
          searchQuery={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search your recipes..."
        />
      </header>
      <div>
        {error ? (
          <div className="empty-state">
            <h2>Something went wrong</h2>
            <p>We couldn't load your recipes. Please try again later.</p>
          </div>
        ) : recipes.length === 0 ? (
          <div className="empty-state">
            <h2>You haven't created any recipes yet</h2>
            <Link to="/create-recipe">Create your first recipe</Link>
          </div>
        ) : filteredRecipes.length === 0 ? (
          <div className="empty-state">
            <h2>No recipes found</h2>
            <p>Try searching for something else.</p>
          </div>
        ) : (
          filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              showView
              showEdit
              showDelete
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </>
  );
}

export default MyRecipes;

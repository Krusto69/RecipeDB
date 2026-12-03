import { useState, useEffect } from "react";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../components/RecipeCard";

function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getRecipes().then((data) => {
      setRecipes(data);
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

  return (
    <>
      <header className="feed-header">
        <input
          type="text"
          placeholder="Search recipes..."
          className="search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </header>

      <div>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} showView />
        ))}
      </div>
    </>
  );
}

export default Home;

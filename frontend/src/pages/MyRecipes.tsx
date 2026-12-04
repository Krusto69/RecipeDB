import { useState, useEffect } from "react";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "./MyRecipes.css";
import RecipeFilters, {
  type RecipeFiltersData,
} from "../components/RecipeFilters";

function MyRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<RecipeFiltersData>({
    selectedTags: [],
    selectedDifficulties: [],
    selectedPrepTimes: [],
    selectedCookTimes: [],
    selectedServings: [],
  });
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

    const matchesSearch =
      matchesName || matchesDescription || matchesIngredients;

    // Difficulty
    const matchesDifficulty =
      filters.selectedDifficulties.length === 0 ||
      filters.selectedDifficulties.includes(recipe.difficulty ?? "");

    // Preparation time
    const matchesPrepTime =
      filters.selectedPrepTimes.length === 0 ||
      filters.selectedPrepTimes.some((time) => {
        const prep = recipe.prep_time;

        if (prep === null) return false;

        switch (time) {
          case "Under 15 min":
            return prep < 15;
          case "15-30 min":
            return prep >= 15 && prep < 30;
          case "30-60 min":
            return prep >= 30 && prep < 60;
          case "60+ min":
            return prep >= 60;
          default:
            return false;
        }
      });

    // Total cooking time
    const matchesCookTime =
      filters.selectedCookTimes.length === 0 ||
      filters.selectedCookTimes.some((time) => {
        if (recipe.prep_time === null || recipe.cook_time === null) {
          return false;
        }

        const total = recipe.prep_time + recipe.cook_time;

        switch (time) {
          case "Under 30 min":
            return total < 30;
          case "30-60 min":
            return total >= 30 && total < 60;
          case "60-90 min":
            return total >= 60 && total < 90;
          case "90+ min":
            return total >= 90;
          default:
            return false;
        }
      });

    // Servings
    const matchesServings =
      filters.selectedServings.length === 0 ||
      filters.selectedServings.some((range) => {
        const servings = recipe.servings;

        if (servings === null) return false;

        switch (range) {
          case "1-2":
            return servings >= 1 && servings <= 2;
          case "3-4":
            return servings >= 3 && servings <= 4;
          case "5-6":
            return servings >= 5 && servings <= 6;
          case "7+":
            return servings >= 7;
          default:
            return false;
        }
      });

    // Tags
    const matchesTags =
      filters.selectedTags.length === 0 ||
      recipe.tags.some((tag) => filters.selectedTags.includes(tag.id));

    return (
      matchesSearch &&
      matchesDifficulty &&
      matchesPrepTime &&
      matchesCookTime &&
      matchesServings &&
      matchesTags
    );
  });

  const handleDelete = (recipeId: number) => {
    setRecipes((currentRecipes) =>
      currentRecipes.filter((recipe) => recipe.id !== recipeId),
    );
  };

  return (
    <>
      <header className="feed-header">
        <RecipeFilters onChange={setFilters} />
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

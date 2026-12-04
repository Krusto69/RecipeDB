import { useState, useEffect } from "react";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../components/RecipeCard";
import RecipeFilters, {
  type RecipeFiltersData,
} from "../components/RecipeFilters";
import "./Explore.css";
import SearchBar from "../components/SearchBar";

function Explore() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [filters, setFilters] = useState<RecipeFiltersData>({
    selectedTags: [],
    selectedDifficulties: [],
    selectedPrepTimes: [],
    selectedCookTimes: [],
    selectedServings: [],
  });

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

  return (
    <>
      <header className="feed-header">
        <RecipeFilters onChange={setFilters} />
        <SearchBar
          searchQuery={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search recipes..."
        />
      </header>

      <div>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}

export default Explore;

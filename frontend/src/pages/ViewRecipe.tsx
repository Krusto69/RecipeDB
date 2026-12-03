import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getRecipe } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import { getImageUrl } from "../services/images";
import "./ViewRecipe.css";

function ViewRecipe() {
  const { recipeId } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    getRecipe(Number(recipeId))
      .then((data) => {
        setRecipe(data);
      })
      .catch((error) => {
        console.error("Failed to fetch recipe:", error);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [recipeId]);
  if (loading) {
    return <p>Loading recipe...</p>;
  }

  if (error || !recipe) {
    return <p>Recipe not found or something went wrong.</p>;
  }

  return (
    <div className="view-recipe">
      <header className="recipe-header">
        {recipe.image_path && (
          <img
            src={getImageUrl(recipe)}
            alt={recipe.name}
            className="recipe-detail-image"
          />
        )}
        <div>
          <h1>{recipe.name}</h1>
          <p>{recipe.description}</p>
        </div>
        <div className="recipe-meta">
          <p>Difficulty: {recipe.difficulty ?? "Not specified"}</p>
          <p>Prep time: {recipe.prep_time ?? "—"} minutes</p>
          <p>Cook time: {recipe.cook_time ?? "—"} minutes</p>
          <p>Servings: {recipe.servings ?? "—"}</p>
        </div>
      </header>

      <div className="recipe-content">
        <section className="ingredients-section">
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                {ingredient.quantity} {ingredient.unit}{" "}
                {ingredient.ingredient_name}
              </li>
            ))}
          </ul>
        </section>

        <section className="instructions-section">
          <h2>Instructions</h2>
          <ol>
            {[...recipe.steps]
              .sort((a, b) => a.step_number - b.step_number)
              .map((step) => (
                <li key={step.id}>{step.instruction}</li>
              ))}
          </ol>
        </section>
      </div>

      <section className="nutrition-section">
        <h2>Nutrition (per serving)</h2>
        <div className="recipe-nutrition-grid">
          <p>Calories: {recipe.calories ?? "—"} kcal</p>
          <p>Protein: {recipe.protein ?? "—"} g</p>
          <p>Carbs: {recipe.carbs ?? "—"} g</p>
          <p>Fat: {recipe.fat ?? "—"} g</p>
          <p>Fibre: {recipe.fibre ?? "—"} g</p>
          <p>Saturates: {recipe.saturates ?? "—"} g</p>
          <p>Salt: {recipe.salt ?? "—"} g</p>
        </div>
      </section>
    </div>
  );
}

export default ViewRecipe;

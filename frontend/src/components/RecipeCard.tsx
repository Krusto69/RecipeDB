import { getImageUrl } from "../services/images";
import type { Recipe } from "../types/Recipe";

interface RecipeCardProps {
  recipe: Recipe;
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="recipe-card">
      {recipe.image_path && (
        <img
          src={getImageUrl(recipe)}
          alt={recipe.name}
          className="recipe-image"
        />
      )}

      <div className="recipe-info">
        <h2>{recipe.name}</h2>
        <div className="recipe-description">
          <h3>Description:</h3>
          <p>{recipe.description}</p>
        </div>
        <div className="recipe-details">
          <p>Difficulty: {recipe.difficulty}</p>
          <p>Prep-time: {recipe.prep_time}</p>
          <p>Cook-time: {recipe.cook_time}</p>
          <p>Servings: {recipe.servings}</p>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;

import { getImageUrl } from "../services/images";
import type { Recipe } from "../types/Recipe";
import { useState } from "react";
import DeleteRecipeModal from "./DeleteRecipeModal.tsx";
import { useNavigate } from "react-router-dom";
import "./RecipeCard.css";

interface RecipeCardProps {
  recipe: Recipe;
  showView?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
  onDelete?: (recipeId: number) => void;
}

function RecipeCard({
  recipe,
  showView = false,
  showEdit = false,
  showDelete = false,
  onDelete,
}: RecipeCardProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const navigate = useNavigate();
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
        <div className="recipe-actions">
          {showView && (
            <button onClick={() => navigate(`/recipes/${recipe.id}`)}>
              View
            </button>
          )}
          {showEdit && !recipe.is_seeded && (
            <button onClick={() => navigate(`/recipes/${recipe.id}/edit`)}>
              Edit
            </button>
          )}
          {showDelete && onDelete && (
            <button onClick={() => setShowDeleteModal(true)}>Delete</button>
          )}
        </div>
      </div>
      {showDeleteModal && onDelete && (
        <DeleteRecipeModal
          recipe={recipe}
          onClose={() => setShowDeleteModal(false)}
          onDelete={onDelete}
        />
      )}
    </div>
  );
}

export default RecipeCard;

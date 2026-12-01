import type { Recipe } from "../types/Recipe";
import { useState } from "react";
import { deleteRecipe } from "../services/recipes";

interface DeleteRecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
  onDelete: (recipeId: number) => void;
}

function DeleteRecipeModal({
  recipe,
  onClose,
  onDelete,
}: DeleteRecipeModalProps) {
  const [confirmationName, setConfirmationName] = useState("");
  const handleDelete = async () => {
    if (confirmationName !== recipe.name) {
      return;
    }

    try {
      await deleteRecipe(recipe.id);
      onDelete(recipe.id);
    } catch (error) {
      console.error("Failed to delete recipe:", error);
    }
  };
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Delete recipe?</h2>
        <p>
          Are you sure you want to delete <strong>{recipe.name}</strong>? This
          action cannot be undone.
        </p>
        <label htmlFor="confirmation-name">
          Type <strong>{recipe.name}</strong> to confirm:
        </label>

        <input
          id="confirmation-name"
          type="text"
          value={confirmationName}
          onChange={(e) => setConfirmationName(e.target.value)}
          placeholder="Recipe name"
        />
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>

          <button
            onClick={handleDelete}
            disabled={confirmationName !== recipe.name}
          >
            Delete recipe
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteRecipeModal;

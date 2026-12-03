import { useState, useEffect } from "react";
import { createRecipe, updateRecipe, getRecipe } from "../services/recipes";
import type { CreateRecipeData } from "../types/Recipe";
import { uploadImage, deleteImage, getImageUrl } from "../services/images";
import { useNavigate, useParams } from "react-router-dom";
import "./CreateRecipe.css";

function CreateRecipe() {
  const [removeExistingImage, setRemoveExistingImage] = useState(false);
  const { recipeId } = useParams();
  const isEditing = Boolean(recipeId);
  const [existingImagePath, setExistingImagePath] = useState<string | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [steps, setSteps] = useState([""]);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [description, setDescription] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState("");
  const [nutrition, setNutrition] = useState({
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    fibre: "",
    saturates: "",
    salt: "",
  });
  const updateNutrition = (field: keyof typeof nutrition, value: string) => {
    setNutrition({
      ...nutrition,
      [field]: value,
    });
  };
  const addTag = () => {
    const newTag = tagInput.trim();

    if (
      newTag &&
      !tags.some((tag) => tag.toLowerCase() === newTag.toLowerCase())
    ) {
      setTags([...tags, newTag]);
    }

    setTagInput("");
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };
  const [ingredients, setIngredients] = useState([
    {
      ingredient_name: "",
      quantity: "",
      unit: "",
    },
  ]);
  const addIngredient = () => {
    setIngredients([
      ...ingredients,
      {
        ingredient_name: "",
        quantity: "",
        unit: "",
      },
    ]);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };
  const addStep = () => {
    setSteps([...steps, ""]);
  };

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let imagePath = removeExistingImage ? null : existingImagePath;
    let newImageUploaded = false;

    try {
      setIsSubmitting(true);
      if (image) {
        const uploadedImage = await uploadImage(image);
        imagePath = uploadedImage.image_path;
        newImageUploaded = true;
      }
      const recipeData: CreateRecipeData = {
        name,
        difficulty: difficulty || null,
        description: description || null,
        prep_time: prepTime ? Number(prepTime) : null,
        cook_time: cookTime ? Number(cookTime) : null,
        servings: servings ? Number(servings) : null,

        calories: nutrition.calories ? Number(nutrition.calories) : null,
        protein: nutrition.protein ? Number(nutrition.protein) : null,
        carbs: nutrition.carbs ? Number(nutrition.carbs) : null,
        fat: nutrition.fat ? Number(nutrition.fat) : null,
        fibre: nutrition.fibre ? Number(nutrition.fibre) : null,
        saturates: nutrition.saturates ? Number(nutrition.saturates) : null,
        salt: nutrition.salt ? Number(nutrition.salt) : null,

        ingredients: ingredients
          .filter((ingredient) => ingredient.ingredient_name.trim() !== "")
          .map((ingredient) => ({
            ingredient_name: ingredient.ingredient_name,
            quantity: ingredient.quantity ? Number(ingredient.quantity) : null,
            unit: ingredient.unit || null,
          })),

        steps: steps
          .filter((step) => step.trim() !== "")
          .map((step, index) => ({
            step_number: index + 1,
            instruction: step,
          })),

        tags,
        image_path: imagePath || null,
      };
      if (isEditing) {
        await updateRecipe(Number(recipeId), recipeData);
      } else {
        await createRecipe(recipeData);
      }
      if (
        isEditing &&
        existingImagePath &&
        (newImageUploaded || removeExistingImage)
      ) {
        try {
          await deleteImage(existingImagePath);
        } catch (error) {
          console.error("Failed to delete old image:", error);
        }
      }
      setShowSuccess(true);
    } catch (error) {
      console.error("Failed to create recipe:", error);
      setErrorMessage(
        "Something went wrong while creating your recipe. Please try again.",
      );
      if (newImageUploaded && imagePath) {
        await deleteImage(imagePath);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!recipeId) return;

    const fetchRecipe = async () => {
      try {
        const recipe = await getRecipe(Number(recipeId));

        if (recipe.is_seeded) {
          navigate("/my-recipes", { replace: true });
          return;
        }

        setName(recipe.name);
        setDifficulty(recipe.difficulty ?? "");
        setDescription(recipe.description ?? "");
        setPrepTime(recipe.prep_time?.toString() ?? "");
        setCookTime(recipe.cook_time?.toString() ?? "");
        setServings(recipe.servings?.toString() ?? "");

        setNutrition({
          calories: recipe.calories?.toString() ?? "",
          protein: recipe.protein?.toString() ?? "",
          carbs: recipe.carbs?.toString() ?? "",
          fat: recipe.fat?.toString() ?? "",
          fibre: recipe.fibre?.toString() ?? "",
          saturates: recipe.saturates?.toString() ?? "",
          salt: recipe.salt?.toString() ?? "",
        });

        setTags(recipe.tags.map((tag) => tag.name));

        setIngredients(
          recipe.ingredients.length
            ? recipe.ingredients.map((ingredient) => ({
                ingredient_name: ingredient.ingredient_name,
                quantity: ingredient.quantity?.toString() ?? "",
                unit: ingredient.unit ?? "",
              }))
            : [{ ingredient_name: "", quantity: "", unit: "" }],
        );

        setSteps(
          recipe.steps.length
            ? [...recipe.steps]
                .sort((a, b) => a.step_number - b.step_number)
                .map((step) => step.instruction)
            : [""],
        );

        setExistingImagePath(recipe.image_path);
        if (recipe.image_path) {
          setImagePreview(getImageUrl(recipe));
        }
      } catch (error) {
        console.error("Failed to fetch recipe:", error);
        setErrorMessage("Failed to load recipe. Please try again.");
      }
    };

    fetchRecipe();
  }, [recipeId]);

  return (
    <div className="create-recipe">
      <header className="create-recipe-header">
        <h1>{isEditing ? "Edit Recipe" : "Create a Recipe"}</h1>
      </header>

      <form className="recipe-form" onSubmit={handleSubmit}>
        {/* Basic information */}
        <section className="form-section">
          <h2>Recipe details</h2>

          <div className="form-group">
            <label htmlFor="name">Recipe name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter recipe name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your recipe..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="difficulty">Difficulty</label>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                defaultValue=""
              >
                <option value="" disabled>
                  Select difficulty
                </option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="servings">Servings</label>
              <input
                type="number"
                id="servings"
                value={servings}
                onChange={(e) => setServings(e.target.value)}
                min="1"
                placeholder="e.g. 4"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prep-time">Preparation time (minutes)</label>
              <input
                type="number"
                id="prep-time"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                min="0"
                placeholder="e.g. 15"
              />
            </div>

            <div className="form-group">
              <label htmlFor="cook-time">Cooking time (minutes)</label>
              <input
                type="number"
                id="cook-time"
                value={cookTime}
                onChange={(e) => setCookTime(e.target.value)}
                min="0"
                placeholder="e.g. 30"
              />
            </div>
          </div>
        </section>
        {/* Recipe image */}
        <section className="form-section">
          <h2>Recipe image</h2>

          <div className="form-group">
            <label htmlFor="image">Upload an image</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                  setImage(file);
                  setImagePreview(URL.createObjectURL(file));
                }
              }}
            />
          </div>

          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Recipe preview" />
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                  setRemoveExistingImage(true);
                }}
              >
                Remove image
              </button>
            </div>
          )}
        </section>
        {/* Ingredients */}
        <section className="form-section">
          <h2>Ingredients</h2>

          {ingredients.map((ingredient, index) => (
            <div className="ingredient-row" key={index}>
              <div className="form-group">
                <label htmlFor={`ingredient-${index}`}>Ingredient</label>
                <input
                  type="text"
                  id={`ingredient-${index}`}
                  placeholder="e.g. Chicken breast"
                  value={ingredient.ingredient_name}
                  onChange={(e) => {
                    const updatedIngredients = [...ingredients];
                    updatedIngredients[index].ingredient_name = e.target.value;
                    setIngredients(updatedIngredients);
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor={`quantity-${index}`}>Quantity</label>
                <input
                  type="number"
                  id={`quantity-${index}`}
                  min="0"
                  step="any"
                  placeholder="e.g. 200"
                  value={ingredient.quantity}
                  onChange={(e) => {
                    const updatedIngredients = [...ingredients];
                    updatedIngredients[index].quantity = e.target.value;
                    setIngredients(updatedIngredients);
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor={`unit-${index}`}>Unit</label>
                <input
                  type="text"
                  id={`unit-${index}`}
                  placeholder="e.g. g"
                  value={ingredient.unit}
                  onChange={(e) => {
                    const updatedIngredients = [...ingredients];
                    updatedIngredients[index].unit = e.target.value;
                    setIngredients(updatedIngredients);
                  }}
                />
              </div>

              <button type="button" onClick={() => removeIngredient(index)}>
                Remove
              </button>
            </div>
          ))}

          <button type="button" onClick={addIngredient}>
            + Add ingredient
          </button>
        </section>
        {/* Method */}
        <section className="form-section">
          <h2>Method</h2>

          {steps.map((step, index) => (
            <div className="step-row" key={index}>
              <div className="form-group">
                <label htmlFor={`step-${index}`}>Step {index + 1}</label>
                <textarea
                  id={`step-${index}`}
                  placeholder="Describe this step..."
                  value={step}
                  onChange={(e) => {
                    const updatedSteps = [...steps];
                    updatedSteps[index] = e.target.value;
                    setSteps(updatedSteps);
                  }}
                />
              </div>

              <button type="button" onClick={() => removeStep(index)}>
                Remove
              </button>
            </div>
          ))}

          <button type="button" onClick={addStep}>
            + Add step
          </button>
        </section>
        {/* Tags */}
        <section className="form-section">
          <h2>Tags</h2>

          <div className="tag-input-container">
            <input
              type="text"
              placeholder="Add a tag and press Enter..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag();
                }
              }}
            />

            <button type="button" onClick={addTag}>
              Add tag
            </button>
          </div>

          <div className="recipe-tag-list">
            {tags.map((tag) => (
              <div className="tag-chip" key={tag}>
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  aria-label={`Remove ${tag}`}
                >
                  x
                </button>
              </div>
            ))}
          </div>
        </section>
        {/* Nutrition */}
        <section className="form-section">
          <h2>Nutrition information</h2>
          <p>All values are per serving.</p>

          <div className="nutrition-form-grid">
            <div className="form-group">
              <label htmlFor="calories">Calories (kcal)</label>
              <input
                type="number"
                id="calories"
                min="0"
                placeholder="e.g. 450"
                value={nutrition.calories}
                onChange={(e) => updateNutrition("calories", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="protein">Protein (g)</label>
              <input
                type="number"
                id="protein"
                min="0"
                step="any"
                placeholder="e.g. 25"
                value={nutrition.protein}
                onChange={(e) => updateNutrition("protein", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="carbs">Carbohydrates (g)</label>
              <input
                type="number"
                id="carbs"
                min="0"
                step="any"
                placeholder="e.g. 50"
                value={nutrition.carbs}
                onChange={(e) => updateNutrition("carbs", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="fat">Fat (g)</label>
              <input
                type="number"
                id="fat"
                min="0"
                step="any"
                placeholder="e.g. 15"
                value={nutrition.fat}
                onChange={(e) => updateNutrition("fat", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="fibre">Fibre (g)</label>
              <input
                type="number"
                id="fibre"
                min="0"
                step="any"
                placeholder="e.g. 5"
                value={nutrition.fibre}
                onChange={(e) => updateNutrition("fibre", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="saturates">Saturates (g)</label>
              <input
                type="number"
                id="saturates"
                min="0"
                step="any"
                placeholder="e.g. 4"
                value={nutrition.saturates}
                onChange={(e) => updateNutrition("saturates", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="salt">Salt (g)</label>
              <input
                type="number"
                id="salt"
                min="0"
                step="any"
                placeholder="e.g. 1.2"
                value={nutrition.salt}
                onChange={(e) => updateNutrition("salt", e.target.value)}
              />
            </div>
          </div>
        </section>
        <div className="form-actions">
          <button type="button" onClick={() => window.history.back()}>
            Cancel
          </button>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEditing
                ? "Save Changes"
                : "Save Recipe"}
          </button>
        </div>
      </form>
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal success-modal">
            <h2>
              {isEditing
                ? "Recipe updated successfully!"
                : "Recipe created successfully!"}
            </h2>
            <p>
              {isEditing
                ? "Your changes have been saved."
                : "Your recipe has been saved to your collection."}
            </p>
            <button onClick={() => navigate("/")}>Back to Home</button>
          </div>
        </div>
      )}
      {errorMessage && (
        <div className="modal-overlay">
          <div className="modal error-modal">
            <h2>Something went wrong</h2>
            <p>{errorMessage}</p>
            <button onClick={() => setErrorMessage(null)}>Try Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateRecipe;

import api from "./api";
import type { CreateRecipeData, Recipe } from "../types/Recipe";

export async function getRecipes() {
  const response = await api.get("/recipes/");
  return response.data;
}

export const createRecipe = async (
  recipeData: CreateRecipeData,
): Promise<Recipe> => {
  const response = await api.post<Recipe>("/recipes", recipeData);

  return response.data;
};

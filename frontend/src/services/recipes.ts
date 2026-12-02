import api from "./api";
import type { CreateRecipeData, Recipe } from "../types/Recipe";

export async function getRecipes(isSeeded?: boolean) {
  const response = await api.get("/recipes/", {
    params: isSeeded !== undefined ? { is_seeded: isSeeded } : {},
  });

  return response.data;
}

export const createRecipe = async (
  recipeData: CreateRecipeData,
): Promise<Recipe> => {
  const response = await api.post<Recipe>("/recipes", recipeData);

  return response.data;
};

export async function deleteRecipe(recipeId: number): Promise<void> {
  await api.delete(`/recipes/${recipeId}`);
}

export async function getRecipe(recipeId: number): Promise<Recipe> {
  const response = await api.get<Recipe>(`/recipes/${recipeId}`);
  return response.data;
}

export async function updateRecipe(
  recipeId: number,
  recipeData: CreateRecipeData,
): Promise<Recipe> {
  const response = await api.put<Recipe>(`/recipes/${recipeId}`, recipeData);

  return response.data;
}

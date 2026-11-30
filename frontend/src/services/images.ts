import type { Recipe } from "../types/Recipe";
import type { ImageResponse } from "../types/Image";
import api from "./api";

const IMAGE_BASE_URL = "http://127.0.0.1:8000/images";

export const getImageUrl = (recipe: Recipe): string => {
  const directory = recipe.is_seeded ? "seeded" : "uploads";

  return `${IMAGE_BASE_URL}/${directory}/${recipe.image_path}`;
};

export const uploadImage = async (image: File): Promise<ImageResponse> => {
  const formData = new FormData();
  formData.append("image", image);

  const response = await api.post<ImageResponse>("/images/", formData);

  return response.data;
};

export const deleteImage = async (filename: string): Promise<void> => {
  await api.delete(`/images/${filename}`);
};

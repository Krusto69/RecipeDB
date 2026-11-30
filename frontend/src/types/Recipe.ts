import type { Tag } from "./Tag";
import type { Ingredient } from "./Ingredient";
import type { Step } from "./Step";
export interface Recipe {
  id: number;
  name: string;
  difficulty: string | null;
  description: string | null;
  prep_time: number | null;
  cook_time: number | null;
  servings: number | null;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  fibre: number | null;
  saturates: number | null;
  salt: number | null;
  is_seeded: boolean;
  image_path: string | null;
  tags: Tag[];
  ingredients: Ingredient[];
  steps: Step[];
}

export interface CreateRecipeData {
  name: string;
  difficulty: string | null;
  description: string | null;
  prep_time: number | null;
  cook_time: number | null;
  servings: number | null;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  fibre: number | null;
  saturates: number | null;
  salt: number | null;
  image_path: string | null;
  ingredients: {
    ingredient_name: string;
    quantity: number | null;
    unit: string | null;
  }[];
  steps: {
    step_number: number;
    instruction: string;
  }[];
  tags: string[];
}

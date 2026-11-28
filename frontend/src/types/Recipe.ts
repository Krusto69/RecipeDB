import type { Tag } from "./Tag"
import type { Ingredient } from "./ingredient";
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
}


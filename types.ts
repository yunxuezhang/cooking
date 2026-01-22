export interface Ingredient {
  id: string;
  name: string;
  imageKeyword: string; // Keyword for fetching photos
  category: 'vegetable' | 'meat' | 'egg_dairy' | 'seafood' | 'staple';
}

export interface RecipeNutrition {
  calories: string;
  protein: string;
  fat: string;
  carbs: string;
}

export interface GeneratedRecipe {
  title: string;
  description: string;
  ingredientsList: string[];
  steps: string[];
  nutrition: RecipeNutrition;
  unsuitableFor: string;
  tips: string;
}

export interface IngredientCategoryData {
  id: string;
  label: string;
  color: string; // Tailwind text color class
}
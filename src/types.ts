export interface UserProfile {
  weight: string;
  weightUnit: "kg" | "lbs";
  height: string;
  heightUnit: "cm" | "in";
  gender: string;
  age: string;
  goal: string;
  activityLevel: string;
}

export interface MealSuggestion {
  recipeName: string;
  prepTime: string;
  cookTime: string;
  calories: number;
  macros: {
    protein: string;
    carbs: string;
    fat: string;
  };
  missingIngredients: string[];
  steps: string[];
  whyRecommended: string;
}

export interface RecipesResponse {
  dailyCalorieTarget: number;
  bmi: number;
  mealPlanAdvice: string;
  recipes: MealSuggestion[];
}

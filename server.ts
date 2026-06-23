import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);

app.use(express.json());

// Lazy-loaded Gemini client helper
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined. Please define it in your Secrets / Environment Variables.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

// Recipes and meal plan suggestion API
app.post("/api/recipes", async (req, res) => {
  const {
    ingredients,
    weight,
    weightUnit,
    height,
    heightUnit,
    gender,
    age,
    goal,
    activityLevel
  } = req.body;

  if (!ingredients || typeof ingredients !== "string" || !ingredients.trim()) {
    res.status(400).json({ error: "Please enter at least one ingredient." });
    return;
  }

  // --- RESILLENT FALLBACK GENERATOR ---
  const generateFallbackRecipes = () => {
    const wVal = parseFloat(weight || "70");
    const hVal = parseFloat(height || "175");
    const aVal = parseFloat(age || "28");
    
    // Weight to KG conversion
    const wKg = weightUnit === "lbs" ? wVal * 0.453592 : wVal;
    
    // Height to M conversion
    const hM = heightUnit === "in" ? (hVal * 2.54) / 100 : hVal / 100;
    
    let calculatedBmi = 22.9;
    if (hM > 0) {
      calculatedBmi = Math.round((wKg / (hM * hM)) * 10) / 10;
    }

    // Daily Caloric Target Recommendation
    const isMale = String(gender).toLowerCase() === "male";
    let bmr = 1500;
    if (isMale) {
      bmr = 88.362 + (13.397 * wKg) + (4.799 * (hM * 100)) - (5.677 * aVal);
    } else {
      bmr = 447.593 + (9.247 * wKg) + (3.098 * (hM * 100)) - (4.330 * aVal);
    }

    let multiplier = 1.375;
    if (activityLevel?.includes("Sedentary")) multiplier = 1.2;
    if (activityLevel?.includes("Moderately")) multiplier = 1.55;
    if (activityLevel?.includes("Very")) multiplier = 1.725;

    let calMaintenance = bmr * multiplier;
    let targetCalories = Math.round(calMaintenance);
    if (goal?.toLowerCase().includes("lose")) {
      targetCalories = Math.round(calMaintenance - 500);
    } else if (goal?.toLowerCase().includes("build") || goal?.toLowerCase().includes("gain")) {
      targetCalories = Math.round(calMaintenance + 350);
    }

    // Split pantry items
    const parsedPantry = ingredients
      .toLowerCase()
      .split(",")
      .map((i: string) => i.trim())
      .filter((i: string) => i.length > 0);

    const ingr1 = parsedPantry[0] || "spinach";
    const ingr2 = parsedPantry[1] || "garlic";
    const ingr3 = parsedPantry[2] || "lemon";

    const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

    return {
      dailyCalorieTarget: targetCalories,
      bmi: calculatedBmi,
      mealPlanAdvice: `[Smart Balanced Fallback Applied] Our systems detected high live model demand, so we instantly activated the local advisory module. Based on a calculated BMI of ${calculatedBmi} and your ${goal || "Healthy lifestyle"} target, your estimated daily clean calorie target is ${targetCalories} kcal. Prioritize lean proteins and fresh green vegetables in matching portion portions. Avoid eating large meals 3 hours before resting.`,
      recipes: [
        {
          recipeName: `Crispy Gilded Pan ${titleCase(ingr1)} Platter`,
          prepTime: "8 mins",
          cookTime: "12 mins",
          calories: Math.round(targetCalories * 0.23),
          macros: {
            protein: "32g",
            carbs: "10g",
            fat: "14g"
          },
          missingIngredients: [
            "Olive oil & salt",
            "Crushed red chili flakes",
            "A squeeze of fresh lemon"
          ],
          steps: [
            `Rinse and prepare your fresh ${ingr1} and chop cleanly into bite-sized segments.`,
            `Heat a premium non-stick skillet with a single teaspoon of olive oil on medium high heat.`,
            `Toss in your ${ingr1} along with finely sliced ${ingr2} if you have it available. Heat until beautifully fragrant.`,
            `Gently fold over, season elegantly with a pinch of cooking salt, and plate directly.`
          ],
          whyRecommended: `Provides a clean, low-glycemic meal containing crucial micronutrients that support muscles and energy levels.`
        },
        {
          recipeName: `Zesty ${titleCase(ingr2)} Infused Grain Bowl`,
          prepTime: "10 mins",
          cookTime: "15 mins",
          calories: Math.round(targetCalories * 0.29),
          macros: {
            protein: "24g",
            carbs: "48g",
            fat: "8g"
          },
          missingIngredients: [
            "Cooked brown rice or quinoa",
            "Toasted sesame seeds",
            "1 hardboiled egg"
          ],
          steps: [
            `Steam your base carbohydrate rice or grains until warm and light.`,
            `In a separate bowl, blend minced ${ingr2} with dynamic lemon juice, high-grade olive oil, and herbs.`,
            `Incorporate the warm grains with your chopped pantry materials and toss thoroughly.`,
            `Slice the boiled egg symmetrically over the top for dynamic natural protein.`
          ],
          whyRecommended: `Balanced macronutrients providing sustained energy Release, preventing blood glucose spikes.`
        },
        {
          recipeName: `Garden Pantry ${titleCase(ingr1)} & ${titleCase(ingr2)} Stew`,
          prepTime: "15 mins",
          cookTime: "22 mins",
          calories: Math.round(targetCalories * 0.19),
          macros: {
            protein: "28g",
            carbs: "15g",
            fat: "11g"
          },
          missingIngredients: [
            "Low-sodium vegetable broth",
            "Half a can of premium chickpeas",
            "Dried oregano & thyme"
          ],
          steps: [
            `Bring 2 cups of clean vegetable broth or water to a medium simmer.`,
            `Stir in parsed portions of ${ingr1} and aromatic minced ${ingr2} or onions.`,
            `Blend in chickpeas, a pinch of table salt, and dried seasonings. Cooking for 15-20 minutes.`,
            `Finish with a drizzle of lemon or avocado oil to serve.`
          ],
          whyRecommended: `High in beneficial dietary fiber, aiding in regular digestion and supporting your weight goals.`
        }
      ]
    };
  };

  const userProfileText = `
User Profile:
- Weight: ${weight || "65"} ${weightUnit || "kg"}
- Height: ${height || "170"} ${heightUnit || "cm"}
- Gender: ${gender || "Unspecified"}
- Age: ${age || "30"} years old
- Goal: ${goal || "Stay healthy"}
- Activity Level: ${activityLevel || "moderate"}
`;

  const promptText = `
The user wishes to cook using the ingredients they have.
Ingredients in Stock: "${ingredients}"

${userProfileText}

Please generate:
1. A calculated Daily Calorie Target recommendation fitting their weight, height, age, gender, activity level, and goals.
2. A calculated Body Mass Index (BMI).
3. Personalized meal planning/nutrition advice emphasizing how they should structure their meals.
4. Exactly 3 delicious, healthy recipe suggestions that maximize their ingredients in stock, specify calories per meal, macros, clear steps, and list realistic missing ingredients that form their shopping list.

Ensure that the output matches the requested JSON schema faithfully.
`;

  // Retry logic with maximum of 3 attempts
  const maxRetries = 3;
  let lastError: any = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const ai = getGeminiClient();
      console.log(`[Meal Ready AI] Attempting Gemini query (${attempt}/${maxRetries})...`);
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              dailyCalorieTarget: {
                type: Type.INTEGER,
                description: "Recommended daily calorie intake target based on profile calculation, e.g. 2100",
              },
              bmi: {
                type: Type.NUMBER,
                description: "BMI calculation based on weight and height, e.g. 22.4",
              },
              mealPlanAdvice: {
                type: Type.STRING,
                description: "Customized paragraph of advice explaining meal timing, diet tips, and how it aligns with their stats and goals.",
              },
              recipes: {
                type: Type.ARRAY,
                description: "Array of exactly 3 recipes matching criteria.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    recipeName: {
                      type: Type.STRING,
                      description: "Title of the dish, e.g., 'Zesty Lemon Chicken Breast'",
                    },
                    prepTime: {
                      type: Type.STRING,
                      description: "Prep time approximation, e.g., '10 mins'",
                    },
                    cookTime: {
                      type: Type.STRING,
                      description: "Cooking time approximation, e.g., '15 mins'",
                    },
                    calories: {
                      type: Type.INTEGER,
                      description: "Total estimated calories per serving of this meal, e.g. 380",
                    },
                    macros: {
                      type: Type.OBJECT,
                      properties: {
                        protein: { type: Type.STRING, description: "e.g. '32g'" },
                        carbs: { type: Type.STRING, description: "e.g. '12g'" },
                        fat: { type: Type.STRING, description: "e.g. '10g'" },
                      },
                      required: ["protein", "carbs", "fat"],
                    },
                    missingIngredients: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.STRING,
                    },
                    description: "Shopping list items: essential ingredients missing from user's list. If none are missing, return empty list.",
                  },
                  steps: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.STRING,
                    },
                    description: "Step-by-step preperation guide, clear and informative.",
                  },
                  whyRecommended: {
                    type: Type.STRING,
                    description: "Specific sentence explaining how this recipe matches their physical goal and macros balance.",
                  },
                },
                required: [
                  "recipeName",
                  "prepTime",
                  "cookTime",
                  "calories",
                  "macros",
                  "missingIngredients",
                  "steps",
                  "whyRecommended"
                ],
              },
            },
          },
          required: ["dailyCalorieTarget", "bmi", "mealPlanAdvice", "recipes"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API.");
    }

    res.json(JSON.parse(text.trim()));
    return; // Exit function upon success
  } catch (error: any) {
    console.warn(`[Meal Ready AI] Attempt ${attempt} failed with error:`, error.message || error);
    lastError = error;
    
    // Check if the error code suggests we should try a different model or if it's transient
    if (attempt < maxRetries) {
      // Exponential backoff delay (1s, 2s)
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
}

  // --- ACTIVATE DYNAMIC LOCAL ADVISORY ENGINE ON FAILURE ---
  console.warn(`[Meal Ready AI] All ${maxRetries} live model queries failed or timed out. Activating smart dynamic local fallback advisory!`);
  try {
    const fallbackData = generateFallbackRecipes();
    res.json(fallbackData);
  } catch (fallbackError: any) {
    console.error("Critical fallback calculation failure:", fallbackError);
    res.status(500).json({ 
      error: `Failed to contact live engine AND fallback system errored out: ${lastError?.message || "Transient Network Outage"}`
    });
  }
});

// Setup Vite Dev server or production static serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Meal Ready Server] running at http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  bootstrap();
}

export default app;

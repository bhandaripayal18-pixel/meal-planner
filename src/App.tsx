import React, { useState, useEffect } from "react";
import { 
  Utensils, 
  ChefHat, 
  Plus, 
  X, 
  ShoppingBag, 
  TrendingUp, 
  User, 
  Scale, 
  Ruler, 
  Sparkles, 
  CheckCircle, 
  Copy, 
  Check, 
  Activity, 
  Flame, 
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile, RecipesResponse, MealSuggestion } from "./types";
import DashboardTab from "./components/DashboardTab";
import HistoryTab, { CookedMeal } from "./components/HistoryTab";
import FaqTab from "./components/FaqTab";

const PRESET_INGREDIENTS = [
  "Chicken Breast", "Eggs", "Spinach", "Tomatoes", "Garlic", 
  "Lemon", "Brown Rice", "Avocado", "Salmon", "Pasta", 
  "Onions", "Olive Oil", "Yogurt", "Bell Peppers"
];

const DEFAULT_PROFILE: UserProfile = {
  weight: "70",
  weightUnit: "kg",
  height: "175",
  heightUnit: "cm",
  gender: "Female",
  age: "28",
  goal: "Lose Weight",
  activityLevel: "Moderately Active"
};

const getMealEmoji = (recipeName: string) => {
  const name = recipeName.toLowerCase();
  if (name.includes("salad") || name.includes("bowl") || name.includes("green") || name.includes("keto")) return "🥗";
  if (name.includes("soup") || name.includes("stew") || name.includes("curry") || name.includes("broth")) return "🍲";
  if (name.includes("pasta") || name.includes("noodle") || name.includes("spaghetti") || name.includes("ramen")) return "🍝";
  if (name.includes("chicken") || name.includes("poultry") || name.includes("turkey") || name.includes("breast")) return "🍗";
  if (name.includes("fish") || name.includes("salmon") || name.includes("shrimp") || name.includes("seafood") || name.includes("tuna")) return "🐟";
  if (name.includes("rice") || name.includes("risotto") || name.includes("stir")) return "🍚";
  if (name.includes("egg") || name.includes("scramble") || name.includes("breakfast") || name.includes("omelet") || name.includes("frittata")) return "🍳";
  if (name.includes("dessert") || name.includes("sweet") || name.includes("cookie") || name.includes("cake") || name.includes("custard")) return "🍰";
  if (name.includes("drink") || name.includes("smoothie") || name.includes("shake") || name.includes("juice") || name.includes("yogurt")) return "🥤";
  if (name.includes("bake") || name.includes("skillet") || name.includes("casserole")) return "🥘";
  if (name.includes("wrap") || name.includes("sandwich") || name.includes("taco") || name.includes("burger")) return "🥪";
  return "🍽️";
};

const getIngredientEmoji = (name: string): string => {
  const clean = name.toLowerCase().trim();
  if (clean.includes("chicken")) return "🍗";
  if (clean.includes("egg")) return "🥚";
  if (clean.includes("spinach")) return "🥬";
  if (clean.includes("tomato")) return "🍅";
  if (clean.includes("garlic")) return "🧄";
  if (clean.includes("lemon")) return "🍋";
  if (clean.includes("rice")) return "🍚";
  if (clean.includes("avocado")) return "🥑";
  if (clean.includes("salmon")) return "🐟";
  if (clean.includes("pasta") || clean.includes("spaghetti") || clean.includes("noodle")) return "🍝";
  if (clean.includes("onion")) return "🧅";
  if (clean.includes("pepper")) return "🫑";
  if (clean.includes("broccoli")) return "🥦";
  if (clean.includes("cheese")) return "🧀";
  if (clean.includes("potato")) return "🥔";
  if (clean.includes("bread")) return "🍞";
  if (clean.includes("milk")) return "🥛";
  if (clean.includes("yogurt")) return "🥛";
  if (clean.includes("beef") || clean.includes("steak")) return "🥩";
  if (clean.includes("carrot")) return "🥕";
  if (clean.includes("apple")) return "🍎";
  if (clean.includes("banana")) return "🍌";
  if (clean.includes("mushroom")) return "🍄";
  if (clean.includes("berry") || clean.includes("strawberry")) return "🍓";
  if (clean.includes("honey")) return "🍯";
  if (clean.includes("herb") || clean.includes("basil") || clean.includes("cilantro")) return "🌿";
  if (clean.includes("olive oil") || clean.includes("oil")) return "🫒";
  return "🌿";
};

const parseMacroNumber = (macroStr: string | undefined): number => {
  if (!macroStr) return 0;
  const num = parseInt(macroStr.replace(/[^0-9]/g, ""));
  return isNaN(num) ? 0 : num;
};

export default function App() {
  // Profile state with local storage fallback
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("meal_ready_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [isProfileSaved, setIsProfileSaved] = useState(false);
  const [isProfileExpanded, setIsProfileExpanded] = useState(true);

  // Layout Tab management
  const [activeTab, setActiveTab] = useState<"dashboard" | "planner" | "history" | "faq">("dashboard");

  // Cooked meal history logs
  const [cookedHistory, setCookedHistory] = useState<CookedMeal[]>(() => {
    const saved = localStorage.getItem("meal_ready_history");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Floating temporary chef notification for meal log actions
  const [showCookedNotification, setShowCookedNotification] = useState<string | null>(null);

  // Monitor and backup cookedHistory
  useEffect(() => {
    localStorage.setItem("meal_ready_history", JSON.stringify(cookedHistory));
  }, [cookedHistory]);

  const handleLogMeal = (recipe: MealSuggestion) => {
    if (!recipe) return;
    const newMeal: CookedMeal = {
      id: String(Date.now()),
      recipeName: recipe.recipeName,
      calories: recipe.calories,
      protein: recipe.macros.protein,
      carbs: recipe.macros.carbs,
      fat: recipe.macros.fat,
      cookedAt: new Date().toISOString(),
      rating: 5,
      notes: "",
      emoji: getMealEmoji(recipe.recipeName)
    };
    setCookedHistory(prev => [newMeal, ...prev]);
    setShowCookedNotification(recipe.recipeName);
    setTimeout(() => {
      setShowCookedNotification(null);
    }, 4000);
  };

  const handleClearHistory = () => {
    setCookedHistory([]);
  };

  const handleRemoveHistoryItem = (id: string) => {
    setCookedHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateHistoryItem = (updated: CookedMeal) => {
    setCookedHistory(prev => prev.map(item => item.id === updated.id ? updated : item));
  };

  const handleCookAgain = (recipeName: string, ingredients: string[]) => {
    // Save to kitchen pantry
    const lowercaseIngs = ingredients.map(i => i.toLowerCase());
    setIngredientsList(prev => {
      const merged = [...prev];
      lowercaseIngs.forEach(ing => {
        if (!merged.includes(ing)) merged.push(ing);
      });
      return merged;
    });
    // Navigate to planner
    setActiveTab("planner");
  };

  const handleQuickAddIngredients = (ingredients: string[]) => {
    const lowercaseIngs = ingredients.map(i => i.toLowerCase());
    setIngredientsList(prev => {
      const merged = [...prev];
      lowercaseIngs.forEach(ing => {
        if (!merged.includes(ing)) merged.push(ing);
      });
      return merged;
    });
    setActiveTab("planner");
  };

  // Ingredient state
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [ingredientsList, setIngredientsList] = useState<string[]>(["chicken breast", "spinach", "garlic"]);

  // API Call state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<RecipesResponse | null>(null);
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState<number>(0);

  // Success indicator for copy button
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Track checked steps and checked shopping ingredients
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [checkedShoppingItems, setCheckedShoppingItems] = useState<Record<string, boolean>>({});

  // Auto-save physical profile to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("meal_ready_profile", JSON.stringify(profile));
    setIsProfileSaved(true);
    const timer = setTimeout(() => setIsProfileSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [profile]);

  // Handle preset clicks
  const handleTogglePreset = (item: string) => {
    const lowerItem = item.toLowerCase();
    if (ingredientsList.includes(lowerItem)) {
      setIngredientsList(prev => prev.filter(i => i !== lowerItem));
    } else {
      setIngredientsList(prev => [...prev, lowerItem]);
    }
  };

  // Add customized manually-typed ingredient
  const handleAddIngredient = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = ingredientsInput.trim().toLowerCase();
    if (clean && !ingredientsList.includes(clean)) {
      setIngredientsList(prev => [...prev, clean]);
      setIngredientsInput("");
    }
  };

  // Remove ingredient
  const handleRemoveIngredient = (item: string) => {
    setIngredientsList(prev => prev.filter(i => i !== item));
  };

  // Prompt Gemini
  const handleGenerateMealPlans = async () => {
    if (ingredientsList.length === 0) {
      setError("Please add at least one ingredient to match.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setCompletedSteps({});
    setCheckedShoppingItems({});

    try {
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ingredients: ingredientsList.join(", "),
          weight: profile.weight,
          weightUnit: profile.weightUnit,
          height: profile.height,
          heightUnit: profile.heightUnit,
          gender: profile.gender,
          age: profile.age,
          goal: profile.goal,
          activityLevel: profile.activityLevel,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to establish communication with cooking server.");
      }

      const resData = await response.json() as RecipesResponse;
      setData(resData);
      setSelectedRecipeIndex(0);
      setIsProfileExpanded(false); // Collapse profile to show the marvelous recipes
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred while planning your recipe request.");
    } finally {
      setIsLoading(false);
    }
  };

  // Safe helper to copy shopping list items
  const handleCopyShoppingList = (recipe: MealSuggestion, index: number) => {
    if (!recipe.missingIngredients || recipe.missingIngredients.length === 0) return;
    const listString = `🛒 Shopping List for ${recipe.recipeName}:\n` + 
      recipe.missingIngredients.map(item => `- [ ] ${item}`).join("\n") + 
      "\n\nGenerated secure and fast via Meal Ready!";
    
    navigator.clipboard.writeText(listString).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  // Calculate local client BMR to provide real-time healthy benchmark in UI before Gemini runs
  const getBMR = () => {
    const w = parseFloat(profile.weight);
    const h = parseFloat(profile.height);
    const a = parseFloat(profile.age);
    if (!w || !h || !a) return 1600;

    // Harris-Benedict formulas
    const isMale = profile.gender.toLowerCase() === "male";
    const weightFactor = profile.weightUnit === "lbs" ? w * 0.453592 : w;
    const heightFactor = profile.heightUnit === "in" ? h * 2.54 : h;

    if (isMale) {
      return Math.round(88.362 + (13.397 * weightFactor) + (4.799 * heightFactor) - (5.677 * a));
    } else {
      return Math.round(447.593 + (9.247 * weightFactor) + (3.098 * heightFactor) - (4.330 * a));
    }
  };

  const getMultiplier = () => {
    switch (profile.activityLevel) {
      case "Sedentary": return 1.2;
      case "Lightly Active": return 1.375;
      case "Moderately Active": return 1.55;
      case "Very Active": return 1.725;
      default: return 1.55;
    }
  };

  const calculatedDailyTarget = () => {
    const maintenance = getBMR() * getMultiplier();
    if (profile.goal === "Lose Weight") return Math.round(maintenance - 500);
    if (profile.goal === "Build Muscle") return Math.round(maintenance + 350);
    return Math.round(maintenance);
  };

  const clientBMI = () => {
    const w = parseFloat(profile.weight);
    const h = parseFloat(profile.height);
    if (!w || !h) return 0;
    const wKg = profile.weightUnit === "lbs" ? w * 0.453592 : w;
    const hM = profile.heightUnit === "in" ? (h * 2.54) / 100 : h / 100;
    if (hM <= 0) return 0;
    return Math.round((wKg / (hM * hM)) * 10) / 10;
  };

  const getBMICategory = (bmiValue: number) => {
    if (bmiValue <= 0) return { label: "N/A", color: "text-zinc-400" };
    if (bmiValue < 18.5) return { label: "Underweight", color: "text-amber-500" };
    if (bmiValue < 25) return { label: "Healthy Weight", color: "text-emerald-600 font-medium" };
    if (bmiValue < 30) return { label: "Overweight", color: "text-orange-500" };
    return { label: "Obese", color: "text-red-500 font-semibold" };
  };

  const activeRecipe = data?.recipes[selectedRecipeIndex];

  const totalTargetCalories = data ? data.dailyCalorieTarget : calculatedDailyTarget();
  const targetProtein = Math.round((totalTargetCalories * 0.3) / 4);
  const targetCarbs = Math.round((totalTargetCalories * 0.45) / 4);
  const targetFat = Math.round((totalTargetCalories * 0.25) / 9);

  const activeProtein = activeRecipe ? parseMacroNumber(activeRecipe.macros.protein) : 0;
  const activeCarbs = activeRecipe ? parseMacroNumber(activeRecipe.macros.carbs) : 0;
  const activeFat = activeRecipe ? parseMacroNumber(activeRecipe.macros.fat) : 0;

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-stone-900 pb-16">
      {/* Primary Header */}
      <header className="h-16 bg-white/80 backdrop-blur-md border-b border-orange-100/60 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center text-xl">
            🍳
          </div>
          <h1 className="text-xl font-bold font-display text-stone-900 tracking-tight flex items-center gap-1">
            Meal Ready<span className="text-orange-500 font-extrabold text-2xl leading-none">.</span>
          </h1>
        </div>
        <div className="flex gap-4 md:gap-6 text-stone-500 font-display font-semibold text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`${activeTab === "dashboard" ? "text-orange-600 border-b-2 border-orange-500 pb-1 font-bold" : "hover:text-stone-900"} transition-all cursor-pointer tracking-wider`}
          >
            DASHBOARD
          </button>
          <button
            onClick={() => setActiveTab("planner")}
            className={`${activeTab === "planner" ? "text-orange-600 border-b-2 border-orange-500 pb-1 font-bold" : "hover:text-stone-900"} transition-all cursor-pointer tracking-wider`}
          >
            PLANNER
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`${activeTab === "history" ? "text-orange-600 border-b-2 border-orange-500 pb-1 font-bold" : "hover:text-stone-900"} transition-all cursor-pointer tracking-wider`}
          >
            HISTORY
          </button>
          <button
            onClick={() => setActiveTab("faq")}
            className={`${activeTab === "faq" ? "text-orange-600 border-b-2 border-orange-500 pb-1 font-bold" : "hover:text-stone-900"} transition-all cursor-pointer tracking-wider`}
          >
            FAQ & SOLUTIONS
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        
        {/* Floating Success Indicator banner */}
        {showCookedNotification && (
          <div className="fixed bottom-6 right-6 z-50 bg-stone-900 border border-amber-500/30 text-[#FFFDEB] py-3.5 px-5 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
            <span className="text-xl">🧑‍🍳</span>
            <div className="text-xs">
              <strong className="text-orange-400 font-extrabold uppercase tracking-wide block">Excellent Work Chef!</strong>
              <span>Cooked logs for <strong className="text-white font-black">"{showCookedNotification}"</strong> registered to history!</span>
            </div>
            <button 
              onClick={() => setShowCookedNotification(null)}
              className="text-stone-400 hover:text-white ml-2 text-xs font-bold bg-transparent border-none outline-none cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {activeTab === "dashboard" && (
          <DashboardTab
            profile={profile}
            totalTargetCalories={totalTargetCalories}
            calculatedDailyTarget={calculatedDailyTarget}
            clientBMI={clientBMI}
            getBMICategory={getBMICategory}
            onQuickAddIngredients={handleQuickAddIngredients}
            onNavigateToPlanner={() => setActiveTab("planner")}
            activeRecipeCal={activeRecipe ? activeRecipe.calories : 0}
            activeRecipeName={activeRecipe ? activeRecipe.recipeName : undefined}
          />
        )}

        {activeTab === "history" && (
          <HistoryTab
            cookedHistory={cookedHistory}
            onClearHistory={handleClearHistory}
            onRemoveHistoryItem={handleRemoveHistoryItem}
            onUpdateHistoryItem={handleUpdateHistoryItem}
            onCookAgain={handleCookAgain}
          />
        )}

        {activeTab === "faq" && (
          <FaqTab
            onQuickAddIngredients={handleQuickAddIngredients}
          />
        )}

        {activeTab === "planner" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Physical profile & Ingredient Stock */}
            <div className="lg:col-span-12 xl:col-span-5 space-y-6">

          {/* Chef Mascot Welcomer - inspired directly by Screen 3 layout */}
          <div className="bg-gradient-to-r from-pink-50/70 to-orange-50/70 border border-pink-100/80 p-5 rounded-3xl relative overflow-hidden flex gap-4 items-center">
            <div className="absolute right-2 top-2 opacity-15">
              <Sparkles className="w-12 h-12 text-pink-400" />
            </div>
            
            {/* Robot Mascot Bubble */}
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0 relative border border-pink-100">
              <span className="text-3xl animate-bounce" style={{ animationDuration: '6s' }}>🤖</span>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              </div>
            </div>

            <div>
              <h3 className="font-bold font-display text-stone-850 text-sm tracking-tight leading-snug">
                Not sure what to cook tonight?
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-normal font-medium">
                "I'm ready to craft dynamic custom recipes from your kitchen treasures! Set your calorie objectives and let me run calculations."
              </p>
            </div>
          </div>
          
          {/* Profile Section */}
          <section className="bg-white p-5 md:p-6 border-2 border-yellow-200 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden">
            
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                  <User className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-800 text-base">Your Personal Profile</h2>
                  <p className="text-xs text-slate-400">Used for customized meal plans BMR calculations</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-400">
                  {isProfileSaved ? (
                    <span className="text-emerald-600 font-medium flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Saved
                    </span>
                  ) : "Auto-saved"}
                </span>
                <button
                  id="btn_toggle_profile"
                  onClick={() => setIsProfileExpanded(!isProfileExpanded)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-500 focus:outline-none"
                  title="Toggle profile expansion"
                >
                  {isProfileExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isProfileExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4 overflow-hidden"
                >
                  {/* Grid for parameters */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Weight */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5 text-amber-500" /> Weight
                      </label>
                      <div className="flex border border-slate-200 rounded-lg overflow-hidden focus-within:border-orange-400 focus-within:ring-1 focus-within:ring-orange-200">
                        <input
                          id="input_weight"
                          type="number"
                          value={profile.weight}
                          onChange={(e) => setProfile(prev => ({ ...prev, weight: e.target.value }))}
                          placeholder="e.g. 70"
                          className="w-full px-3 py-1.5 text-sm bg-transparent border-none outline-none text-slate-800"
                        />
                        <select
                          id="select_weight_unit"
                          value={profile.weightUnit}
                          onChange={(e) => setProfile(prev => ({ ...prev, weightUnit: e.target.value as "kg" | "lbs" }))}
                          className="bg-slate-50 border-l border-slate-200 px-2 py-1.5 text-xs text-slate-600 outline-none font-medium cursor-pointer"
                        >
                          <option value="kg">kg</option>
                          <option value="lbs">lbs</option>
                        </select>
                      </div>
                    </div>

                    {/* Height */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                        <Ruler className="w-3.5 h-3.5 text-amber-500" /> Height
                      </label>
                      <div className="flex border border-slate-200 rounded-lg overflow-hidden focus-within:border-orange-400 focus-within:ring-1 focus-within:ring-orange-200">
                        <input
                          id="input_height"
                          type="number"
                          value={profile.height}
                          onChange={(e) => setProfile(prev => ({ ...prev, height: e.target.value }))}
                          placeholder="e.g. 175"
                          className="w-full px-3 py-1.5 text-sm bg-transparent border-none outline-none text-slate-800"
                        />
                        <select
                          id="select_height_unit"
                          value={profile.heightUnit}
                          onChange={(e) => setProfile(prev => ({ ...prev, heightUnit: e.target.value as "cm" | "in" }))}
                          className="bg-slate-50 border-l border-slate-200 px-2 py-1.5 text-xs text-slate-600 outline-none font-medium cursor-pointer"
                        >
                          <option value="cm">cm</option>
                          <option value="in">in</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Gender */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 block">Gender</label>
                      <select
                        id="select_gender"
                        value={profile.gender}
                        onChange={(e) => setProfile(prev => ({ ...prev, gender: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-200"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Non-binary">Non-binary</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>

                    {/* Age */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 block">Age (Years)</label>
                      <input
                        id="input_age"
                        type="number"
                        value={profile.age}
                        onChange={(e) => setProfile(prev => ({ ...prev, age: e.target.value }))}
                        placeholder="e.g. 28"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Goal */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 block">Fitness Goal</label>
                      <select
                        id="select_goal"
                        value={profile.goal}
                        onChange={(e) => setProfile(prev => ({ ...prev, goal: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-200"
                      >
                        <option value="Lose Weight">Lose Weight</option>
                        <option value="Maintain fitness">Maintain Healthy Weight</option>
                        <option value="Build Muscle">Build Muscle / Gym</option>
                        <option value="General Health">Balanced Clean Eating</option>
                      </select>
                    </div>

                    {/* Activity Level */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 block">Activity Level</label>
                      <select
                        id="select_activity"
                        value={profile.activityLevel}
                        onChange={(e) => setProfile(prev => ({ ...prev, activityLevel: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-200"
                      >
                        <option value="Sedentary">Sedentary (desk job)</option>
                        <option value="Lightly Active">Lightly Active (walks)</option>
                        <option value="Moderately Active">Moderately Active (workouts)</option>
                        <option value="Very Active">Very Active (athlete)</option>
                      </select>
                    </div>
                  </div>

                  {/* Calculations summary banner */}
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-100 rounded-xl p-3 flex flex-wrap items-center justify-between text-xs gap-2">
                    <span className="flex items-center gap-1.5 text-zinc-600">
                      <Activity className="w-4 h-4 text-orange-500" />
                      Est. Daily Target:
                    </span>
                    <strong className="text-orange-700 font-bold text-sm">
                      {calculatedDailyTarget()} kcal / day
                    </strong>
                    <div className="w-full border-t border-orange-100/40 my-1" />
                    <span className="text-[11px] text-slate-500">
                      Calculated BMI: <strong className="text-slate-800">{clientBMI()}</strong> (
                      <span className={getBMICategory(clientBMI()).color}>
                        {getBMICategory(clientBMI()).label}
                      </span>)
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!isProfileExpanded && (
              <button
                id="btn_summary_expand"
                onClick={() => setIsProfileExpanded(true)}
                className="w-full text-center mt-2 text-xs text-orange-600 font-medium hover:underline flex items-center justify-center gap-1"
              >
                View & Edit Physical Profile <ChevronDown className="w-4 h-4" />
              </button>
            )}
          </section>

          {/* Today Calorie - Plately Inspired Dashboard Widget */}
          <div className="bg-[#F8FAF3] p-6 border-2 border-emerald-100/60 rounded-3xl shadow-sm relative overflow-hidden space-y-4">
            <div className="grid grid-cols-5 gap-4 items-center">
              <div className="col-span-3">
                <p className="text-[10px] uppercase font-bold text-[#557F41] tracking-widest font-display">Today Calorie</p>
                <div className="flex items-baseline gap-1 mt-1 font-display">
                  <span className="text-3xl font-black text-stone-900 leading-none">
                    {activeRecipe ? activeRecipe.calories : "0"}
                  </span>
                  <span className="text-xs text-stone-400 font-medium">/ {totalTargetCalories} kcal</span>
                </div>
                <p className="text-[10px] mt-2 font-medium text-stone-500 leading-tight">
                  {activeRecipe 
                    ? `This matched recipe utilizes ${Math.min(100, Math.round((activeRecipe.calories / totalTargetCalories) * 100))}% of your target allowance.` 
                    : "Pantry target is set up & ready to auto-match meal suggestions."}
                </p>
              </div>
              
              {/* Circular Gauge */}
              <div className="col-span-2 flex flex-col items-center justify-center relative">
                {(() => {
                  const percentage = activeRecipe ? Math.min(100, Math.round((activeRecipe.calories / totalTargetCalories) * 100)) : 0;
                  const radius = 38;
                  const strokeWidth = 5;
                  const normalizedRadius = radius - strokeWidth * 2;
                  const circumference = normalizedRadius * 2 * Math.PI;
                  const strokeDashoffset = circumference - (percentage / 100) * circumference;
                  return (
                    <div className="relative flex items-center justify-center">
                      <svg
                        height={radius * 2}
                        width={radius * 2}
                        className="rotate-[-90deg]"
                      >
                        <circle
                          stroke="#EBF2E4"
                          fill="transparent"
                          strokeWidth={strokeWidth}
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                        />
                        <circle
                          stroke="#557F41"
                          fill="transparent"
                          strokeWidth={strokeWidth}
                          strokeDasharray={circumference + " " + circumference}
                          style={{ strokeDashoffset }}
                          strokeLinecap="round"
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                          className="transition-all duration-750 ease-out"
                        />
                      </svg>
                      {/* Center text */}
                      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-center justify-center mt-[-1px]">
                        <span className="text-sm font-black text-stone-900 leading-none">{percentage}%</span>
                        <span className="text-[7px] text-[#557F41] font-bold uppercase tracking-tighter">Utilized</span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Macro Goals Grid Breakdown */}
            <div className="border-t border-emerald-100/50 pt-4">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block mb-2.5">
                Macro Breakdown Guidance
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                
                {/* Protein summary column */}
                <div className="bg-rose-50/50 border border-rose-100 p-2.5 rounded-xl flex flex-col justify-between">
                  <span className="text-[8px] font-black text-rose-800 tracking-wider">PROTEIN</span>
                  <span className="text-xs font-bold text-stone-900 mt-0.5">
                    {activeProtein} <span className="text-[9px] text-stone-400 font-normal">/ {targetProtein}g</span>
                  </span>
                  <div className="w-full bg-rose-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                    <div 
                      className="bg-rose-500 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(100, Math.round((activeProtein / targetProtein) * 100))}%` }} 
                    />
                  </div>
                </div>

                {/* Carbs summary column */}
                <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded-xl flex flex-col justify-between">
                  <span className="text-[8px] font-black text-amber-800 tracking-wider">CARBS</span>
                  <span className="text-xs font-bold text-stone-900 mt-0.5">
                    {activeCarbs} <span className="text-[9px] text-stone-400 font-normal">/ {targetCarbs}g</span>
                  </span>
                  <div className="w-full bg-amber-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                    <div 
                      className="bg-amber-500 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(100, Math.round((activeCarbs / targetCarbs) * 100))}%` }} 
                    />
                  </div>
                </div>

                {/* Fat summary column */}
                <div className="bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-xl flex flex-col justify-between font-medium">
                  <span className="text-[8px] font-black text-emerald-800 tracking-wider">FATS</span>
                  <span className="text-xs font-bold text-stone-900 mt-0.5">
                    {activeFat} <span className="text-[9px] text-stone-400 font-normal">/ {targetFat}g</span>
                  </span>
                  <div className="w-full bg-emerald-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(100, Math.round((activeFat / targetFat) * 100))}%` }} 
                    />
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Pantry Stock & Quick Suggestions */}
          <section className="bg-white p-5 md:p-6 border-2 border-orange-100 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden">

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                <Utensils className="w-4.5 h-4.5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-base">Your Kitchen Pantry</h2>
                <p className="text-xs text-slate-400">Add the ingredients you currently have in stock</p>
              </div>
            </div>

            {/* Input field to add manually */}
            <form onSubmit={handleAddIngredient} className="flex gap-2 mb-4">
              <input
                id="input_ingredient_pantry"
                type="text"
                placeholder="type an ingredient, e.g. Broccoli, Eggs"
                value={ingredientsInput}
                onChange={(e) => setIngredientsInput(e.target.value)}
                className="w-full px-3 py-2 text-sm border-2 border-yellow-100 rounded-xl hover:border-orange-200 focus:border-orange-400 focus:outline-none text-slate-800 bg-yellow-50/40"
              />
              <button
                id="btn_add_ingredient"
                type="submit"
                className="px-4 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors font-bold flex items-center gap-1.5 focus:outline-none shadow-sm"
              >
                <Plus className="w-4 h-4 shrink-0" /> Add
              </button>
            </form>

            {/* Tag List of entered ingredients */}
            <div className="mb-6">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Ingredients Selected ({ingredientsList.length})
              </span>
              
              {ingredientsList.length === 0 ? (
                <div className="text-center py-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                  <p className="text-xs text-slate-400">Pantry is empty. Tap preset buttons below or type above!</p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                  {ingredientsList.map((item, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center gap-1.5 bg-[#FFFDE8] hover:bg-amber-50 text-[#8C5E0A] font-extrabold text-xs px-3 py-1.5 rounded-full border border-amber-200/70 shadow-sm transition-all"
                    >
                      <span className="text-sm">{getIngredientEmoji(item)}</span>
                      <span className="capitalize">{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(item)}
                        className="text-amber-500 hover:text-orange-700 focus:outline-none transition-all ml-0.5 hover:rotate-90"
                        title={`Remove ${item}`}
                      >
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Presets Grid */}
            <div className="border-t border-slate-100 pt-4">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Quick-Tap Presets
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_INGREDIENTS.map((item, idx) => {
                  const isSelected = ingredientsList.includes(item.toLowerCase());
                  return (
                    <button
                      key={idx}
                      id={`btn_preset_${idx}`}
                      type="button"
                      onClick={() => handleTogglePreset(item)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all flex items-center gap-1 font-semibold ${
                        isSelected 
                          ? "bg-orange-500 text-white border-transparent shadow"
                          : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      <span>{getIngredientEmoji(item)}</span>
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action submit button */}
            <button
              id="btn_request_meal_plans"
              disabled={isLoading || ingredientsList.length === 0}
              onClick={handleGenerateMealPlans}
              className={`w-full mt-6 py-3 px-4 rounded-xl text-white font-black tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-orange-200 uppercase ${
                ingredientsList.length === 0 
                  ? "bg-slate-300 pointer-events-none cursor-not-allowed shadow-none"
                  : "bg-orange-500 hover:bg-orange-600 shadow-orange-200 cursor-pointer hover:-translate-y-[1px] active:translate-y-[1px]"
              }`}
            >
              <Sparkles className="w-4 h-4 animate-spin-slow text-yellow-300" />
              Generate Recipes
            </button>
          </section>

        </div>

        {/* Right Column: Suggestions, detailed instructions & shopping lists */}
        <div className="lg:col-span-7">

          {/* Loader or state information */}
          {isLoading && (
            <div className="bg-white border border-orange-100 rounded-3xl p-8 md:p-12 text-center shadow-md flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full border-4 border-amber-100 border-t-orange-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChefHat className="w-8 h-8 text-orange-500 animate-bounce" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Preparing your Personalized Meal Plan...</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto mb-1">
                Our Gemini nutritionist is analyzing BMR metrics, cooking values, and calculating calories for 3 custom dishes.
              </p>
              <div className="flex gap-1 items-center justify-center mt-3 text-xs font-semibold text-amber-600">
                <SpinnerBadge label="Calculating calories & macros" />
                <span className="text-slate-300">•</span>
                <SpinnerBadge label="Assembling shopping lists" />
              </div>
            </div>
          )}

          {/* Initial state with no data */}
          {!isLoading && !data && !error && (
            <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center shadow-sm min-h-[400px] flex flex-col items-center justify-center text-slate-500">
              <ChefHat className="w-16 h-16 text-amber-300 stroke-[1.2] mb-4" />
              <h3 className="text-xl font-extrabold text-slate-800 tracking-tight mb-2">Tailored Culinary Ideas</h3>
              <p className="text-xs max-w-md text-slate-400">
                Specify what ingredients you have in stock, fill out your physical profile (weight, height, gender), and let Gemini calculate customized meal plans that respect your daily energetic goal!
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-sm">
                <span className="text-[11px] bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-100 font-medium">🔥 Exact Calorie Counts</span>
                <span className="text-[11px] bg-orange-50 text-orange-700 px-3 py-1 rounded-full border border-orange-100 font-medium">🛒 Auto-generated Shopping List</span>
                <span className="text-[11px] bg-slate-50 text-slate-600 px-3 py-1 rounded-full border border-slate-200 font-medium">📋 Step-by-Step interactive guide</span>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <h4 className="font-bold text-sm">Failed to generate meal plan</h4>
                  <p className="text-xs text-red-600/95 mt-1">{error}</p>
                  <button 
                    id="btn_retry_recipes"
                    onClick={handleGenerateMealPlans}
                    className="mt-3 text-xs bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1.5 rounded-lg font-bold transition-colors focus:outline-none"
                  >
                    Try Requesting Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Cooking suggestions data successfully loaded */}
          {!isLoading && data && (
            <div className="space-y-6">
              
              {/* Nutritional Advisory display based on user profile */}
              <div className="bg-gradient-to-br from-amber-50 via-amber-100/30 to-orange-50 border border-orange-100/70 p-5 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/20 rounded-full blur-2xl -z-1" />
                <h3 className="font-extrabold text-amber-900 text-base flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-orange-500" />
                  Your Custom Nutrition Plan Advice
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                  <div className="bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-orange-100/50">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Estimated Goal</span>
                    <strong className="text-slate-800 text-sm font-bold block">{profile.goal}</strong>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-orange-100/50">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Daily Target Calories</span>
                    <strong className="text-orange-600 text-sm font-bold block">🔥 {data.dailyCalorieTarget} kcal</strong>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-orange-100/50 col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Your Body Mass Index</span>
                    <strong className="text-slate-800 text-sm font-bold block">BMI {data.bmi} ({getBMICategory(data.bmi).label})</strong>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-white/50 backdrop-blur-sm p-3 rounded-xl border border-orange-100/45">
                  {data.mealPlanAdvice}
                </p>
              </div>

              {/* Recipe Ideas selector tabs */}
              <div>
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-widest mb-3">
                  Top 3 Match Options For You
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {data.recipes.map((recipe, index) => {
                    const isSelected = selectedRecipeIndex === index;
                    const emoji = getMealEmoji(recipe.recipeName);
                    return (
                      <button
                        key={index}
                        id={`btn_select_recipe_${index}`}
                        onClick={() => {
                          setSelectedRecipeIndex(index);
                          setCompletedSteps({});
                          setCheckedShoppingItems({});
                        }}
                        className={`text-left p-3.5 rounded-2xl border-2 transition-all relative cursor-pointer flex items-center gap-4 ${
                          isSelected 
                            ? "bg-white border-orange-500 shadow-md scale-[1.01]" 
                            : "bg-white/95 border-yellow-200/50 opacity-85 hover:opacity-100 hover:border-yellow-200/90 hover:shadow-sm"
                        }`}
                      >
                        {/* Emoji visual box */}
                        <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl shadow-inner ${
                          isSelected ? "bg-amber-100 border border-amber-200" : "bg-yellow-50/50 border border-yellow-105"
                        }`}>
                          {emoji}
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] bg-orange-100/70 text-[#C16200] px-1.5 py-0.5 rounded font-extrabold uppercase block w-max mb-1">
                            IDEA {index + 1}
                          </span>

                          <h4 className="font-bold text-stone-900 text-sm truncate pr-2 font-display">
                            {recipe.recipeName}
                          </h4>

                          {/* Calories highlight badge */}
                          <div className="flex items-center gap-1 mt-1 font-medium">
                            <Flame className="w-3 h-3 text-orange-500 fill-orange-500 animate-pulse" />
                            <span className="text-xs font-black text-orange-600">{recipe.calories} kcal</span>
                            <span className="text-[9px] text-stone-400 font-medium ml-1">({recipe.cookTime})</span>
                          </div>

                          {/* Elegant Mini Macros Row for visual alignment */}
                          <div className="flex gap-1 mt-2.5 overflow-x-auto scrollbar-none">
                            <span className="text-[9px] bg-rose-50 text-rose-600 border border-rose-100/50 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight shrink-0">
                              🍗 {recipe.macros.protein}
                            </span>
                            <span className="text-[9px] bg-amber-50 text-amber-600 border border-amber-100/50 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight shrink-0">
                              🌾 {recipe.macros.carbs}
                            </span>
                            <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100/50 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight shrink-0">
                              🥑 {recipe.macros.fat}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Advanced selected recipe visualizer */}
              {activeRecipe && (
                <div className="bg-white border border-orange-100 rounded-2xl shadow-sm overflow-hidden transition-all">
                  
                  {/* Active Header strip - inspired by Plately elegant card layout */}
                  <div className="bg-[#FAF9F5] border-b border-orange-100/60 p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-orange-100 text-[#C16200] text-[9.5px] px-2.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold font-display">
                            🔥 ACTIVE RECIPE SELECTION
                          </span>
                          <span className="text-stone-300 text-xs">•</span>
                          <span className="text-xs text-stone-500 font-medium font-sans">Ready to cook</span>
                        </div>
                        <h3 className="font-extrabold font-display text-stone-900 text-2xl mt-1.5 tracking-tight leading-snug">
                          {activeRecipe.recipeName}
                        </h3>
                        <p className="text-xs text-stone-600 mt-2 flex items-center gap-1.5 font-medium">
                          <Activity className="w-4 h-4 text-orange-500" />
                          Calorie load calculated: <strong className="text-[#C16200] font-black">{activeRecipe.calories} kcal</strong> per serving
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Interactive Copy Checklist */}
                        <button
                          id="btn_copy_checklist"
                          onClick={() => handleCopyShoppingList(activeRecipe, selectedRecipeIndex)}
                          className="bg-white hover:bg-stone-50 text-stone-850 hover:text-stone-950 px-3.5 py-2.5 rounded-xl transition-all border border-stone-200 hover:border-orange-200 flex items-center gap-1.5 text-xs font-bold shrink-0 shadow-sm cursor-pointer"
                          title="Copy entire shopping list to clipboard"
                        >
                          {copiedIndex === selectedRecipeIndex ? (
                            <>
                              <Check className="w-4 h-4 text-emerald-650" />
                              <span className="text-emerald-700">Copied List!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 text-stone-500" />
                              <span>Copy Ingredients</span>
                            </>
                          )}
                        </button>

                        {/* Cooked Log Button */}
                        <button
                          onClick={() => handleLogMeal(activeRecipe)}
                          className="bg-emerald-600 hover:bg-emerald-750 text-white hover:text-white px-3.5 py-2.5 rounded-xl transition-all border border-transparent flex items-center gap-1.5 text-xs font-bold shrink-0 shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                          title="Log this recipe as cooked in your history stats"
                        >
                          <span>🍳 I Cooked This Meal!</span>
                        </button>
                      </div>
                    </div>

                    {/* Nutrient progressive gauges */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6 border-t border-orange-100/40 pt-5">
                      
                      <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-2xl flex flex-col justify-between">
                        <div className="flex items-center gap-1.5 text-rose-850 text-xs font-bold leading-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                          PROTEIN
                        </div>
                        <span className="text-lg font-black text-rose-950 mt-1.5 font-display">
                          {activeRecipe.macros.protein}
                        </span>
                        <div className="w-full bg-rose-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                          <div 
                            className="bg-rose-500 h-full rounded-full transition-all duration-300" 
                            style={{ width: `${Math.min(100, Math.round((activeProtein / targetProtein) * 100))}%` }} 
                          />
                        </div>
                      </div>

                      <div className="bg-amber-50/50 border border-amber-100 p-3 rounded-2xl flex flex-col justify-between">
                        <div className="flex items-center gap-1.5 text-amber-850 text-xs font-bold leading-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          CARBOHYDRATES
                        </div>
                        <span className="text-lg font-black text-amber-950 mt-1.5 font-display">
                          {activeRecipe.macros.carbs}
                        </span>
                        <div className="w-full bg-amber-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                          <div 
                            className="bg-amber-500 h-full rounded-full transition-all duration-300" 
                            style={{ width: `${Math.min(100, Math.round((activeCarbs / targetCarbs) * 100))}%` }} 
                          />
                        </div>
                      </div>

                      <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-2xl flex flex-col justify-between">
                        <div className="flex items-center gap-1.5 text-emerald-850 text-xs font-bold leading-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          DIETARY FATS
                        </div>
                        <span className="text-lg font-black text-[#224419] mt-1.5 font-display">
                          {activeRecipe.macros.fat}
                        </span>
                        <div className="w-full bg-emerald-200/40 h-1.5 rounded-full overflow-hidden mt-2">
                          <div 
                            className="bg-emerald-550 h-full rounded-full transition-all duration-300" 
                            style={{ width: `${Math.min(100, Math.round((activeFat / targetFat) * 100))}%` }} 
                          />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Body area */}
                  <div className="p-5 md:p-6 space-y-6">

                    {/* Recommended for user segment */}
                    <div className="bg-yellow-50/50 border-2 border-yellow-100 p-4 rounded-2xl flex items-start gap-3">
                      <Info className="w-4 text-orange-500 mt-0.5 shrink-0" />
                      <span className="text-xs text-slate-700 font-medium leading-relaxed">
                        <strong className="text-orange-700 uppercase tracking-widest text-[10px] font-black block mb-1">Personalized Nutrition Match</strong>
                        {activeRecipe.whyRecommended}
                      </span>
                    </div>

                    {/* Step-by-step instructions vs Shopping list panels */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                      
                      {/* Step-by-Step interactive guide */}
                      <div className="space-y-3">
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide flex items-center gap-2">
                          <ChefHat className="w-4 h-4 text-orange-500" />
                          Step-by-Step Cooking Guide
                        </h4>
                        
                        <div className="space-y-2">
                          {activeRecipe.steps.map((step, idx) => {
                            const isDone = completedSteps[idx] || false;
                            return (
                              <div 
                                key={idx}
                                className={`p-3 border rounded-xl flex gap-2.5 cursor-pointer select-none transition-all ${
                                  isDone 
                                    ? "bg-slate-50 border-slate-100 opacity-60 line-through" 
                                    : "bg-white border-slate-200 hover:border-orange-200 hover:bg-slate-50/20"
                                }`}
                                onClick={() => setCompletedSteps(prev => ({ ...prev, [idx]: !isDone }))}
                              >
                                <div className="mt-0.5">
                                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    isDone 
                                      ? "bg-emerald-500 border-transparent text-white" 
                                      : "border-slate-300"
                                  }`}>
                                    {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                                  </div>
                                </div>
                                <span className="text-xs text-slate-600 leading-relaxed">
                                  <strong className="text-slate-800 font-bold block mb-0.5">Step {idx + 1}</strong>
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Small Missing Shopping list */}
                      <div className="space-y-3">
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-orange-500" />
                          Missing Items Shopping List
                        </h4>

                        {!activeRecipe.missingIngredients || activeRecipe.missingIngredients.length === 0 ? (
                          <div className="text-center py-8 border border-dashed border-emerald-100 bg-emerald-50/30 rounded-xl">
                            <span className="text-lg">🎉</span>
                            <h5 className="font-bold text-xs text-emerald-800 mt-1">Excellent Pantry Match!</h5>
                            <p className="text-[10px] text-emerald-600 mt-0.5">You have all the ingredients in stock for this meal suggestion.</p>
                          </div>
                        ) : (
                          <div className="border border-slate-200/80 rounded-xl overflow-hidden bg-slate-50/50">
                            <div className="bg-slate-100/80 px-3 py-2 text-[10px] text-slate-500 font-bold border-b border-slate-200 uppercase tracking-wider">
                              Need to Buy ({activeRecipe.missingIngredients.length})
                            </div>
                            
                            <div className="p-1 divide-y divide-slate-100">
                              {activeRecipe.missingIngredients.map((item, idx) => {
                                const isChecked = checkedShoppingItems[idx] || false;
                                return (
                                  <div 
                                    key={idx}
                                    onClick={() => setCheckedShoppingItems(prev => ({ ...prev, [idx]: !isChecked }))}
                                    className={`p-2.5 flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 select-none ${
                                      isChecked ? "opacity-40" : ""
                                    }`}
                                  >
                                    <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 ${
                                      isChecked 
                                        ? "bg-orange-500 border-transparent text-white" 
                                        : "border-slate-300 bg-white"
                                    }`}>
                                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[2]" />}
                                    </div>
                                    <span className={`text-xs text-slate-700 font-medium ${isChecked ? "line-through" : ""}`}>
                                      {item}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        <p className="text-[10px] text-slate-400 italic text-center pt-2 leading-normal">
                          Ingredients that are missing are dynamically calculated based on what you have and standard seasoning guidelines.
                        </p>

                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>
          )}

        </div>
        </div>
        )}

      </main>
    </div>
  );
}

// Simple internal helper components to keep logic clean and clear
function SpinnerBadge({ label }: { label: string }) {
  return (
    <span className="bg-amber-50 text-amber-600 border border-amber-100 px-2 py-0.5 rounded text-[11px] font-semibold">
      {label}
    </span>
  );
}

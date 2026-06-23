import React, { useState } from "react";
import { 
  Sparkles, 
  Flame, 
  Droplets,
  Activity, 
  Apple, 
  Compass, 
  ChevronRight,
  TrendingUp,
  Award,
  Heart,
  Scale,
  Smile
} from "lucide-react";
import { UserProfile } from "../types";

const saladBowlImage = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400";
const proteinBowlImage = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400";

interface DashboardTabProps {
  profile: UserProfile;
  totalTargetCalories: number;
  calculatedDailyTarget: () => number;
  clientBMI: () => number;
  getBMICategory: (bmiValue: number) => { label: string; color: string };
  onQuickAddIngredients: (ingredients: string[]) => void;
  onNavigateToPlanner: () => void;
  activeRecipeCal: number;
  activeRecipeName?: string;
}

export default function DashboardTab({
  profile,
  totalTargetCalories,
  calculatedDailyTarget,
  clientBMI,
  getBMICategory,
  onQuickAddIngredients,
  onNavigateToPlanner,
  activeRecipeCal,
  activeRecipeName
}: DashboardTabProps) {
  // Water tracker state
  const [waterCups, setWaterCups] = useState(() => {
    const saved = localStorage.getItem("meal_ready_water");
    return saved ? parseInt(saved, 10) : 3;
  });

  const updateWaterCups = (val: number) => {
    const newVal = Math.max(0, Math.min(12, val));
    setWaterCups(newVal);
    localStorage.setItem("meal_ready_water", String(newVal));
  };

  // Dashboard active meal selector tab
  const [dashboardMealTab, setDashboardMealTab] = useState<"breakfast" | "lunch" | "dinner" | "snacks">("breakfast");

  // Health solution tab selection
  const [suggestionCategory, setSuggestionCategory] = useState<"macros" | "digestion" | "immunity">("macros");

  const bmiValue = clientBMI();
  const bmiCategory = getBMICategory(bmiValue);

  // Suggested pre-made meal items for quick cooking planner injection
  const suggestedMeals = {
    breakfast: {
      name: "Avocado & Spinach Power Scramble",
      calories: 380,
      protein: "24g",
      carbs: "12g",
      fat: "22g",
      ingredients: ["eggs", "spinach", "avocado", "garlic"],
      image: proteinBowlImage,
      emoji: "🍳",
      tagline: "Healthy fats & proteins to start your day strong"
    },
    lunch: {
      name: "Crisp Garden Harvest Hummus Salad",
      calories: 450,
      protein: "14g",
      carbs: "42g",
      fat: "18g",
      ingredients: ["spinach", "tomatoes", "lemon", "onions", "avocado"],
      image: saladBowlImage,
      emoji: "🥗",
      tagline: "High fiber and crisp micronutrients to power your afternoon"
    },
    dinner: {
      name: "Pan-Grilled Herbed Salmon & Greens",
      calories: 520,
      protein: "38g",
      carbs: "15g",
      fat: "25g",
      ingredients: ["salmon", "spinach", "lemon", "garlic", "olive oil"],
      image: proteinBowlImage,
      emoji: "🐟",
      tagline: "Lean high-grade omega fatty acids and essential minerals"
    },
    snacks: {
      name: "Zesty Sesame Avocado Snack Platter",
      calories: 210,
      protein: "4g",
      carbs: "14g",
      fat: "16g",
      ingredients: ["avocado", "lemon", "olive oil"],
      image: saladBowlImage,
      emoji: "🥑",
      tagline: "Heart-healthy brain fuel for busy work afternoons"
    }
  };

  const currentMeal = suggestedMeals[dashboardMealTab];

  // Dynamic recommendations based on user BMI and goal
  const getBmiIntervention = () => {
    if (bmiValue < 18.5) {
      return {
        title: "Nutrient-Dense Muscle Build Solution",
        description: "Focus on caloric surplus through healthy proteins and nutrient-dense whole foods.",
        tips: [
          "Incorporate healthy fats like avocados, walnuts, and extra virgin olive oil.",
          "Eat meals every 3-4 hours to comfortably meet your weight goals.",
          "Drink mineral rich smoothies with milk, banana, and natural honey."
        ]
      };
    } else if (bmiValue < 25) {
      return {
        title: "Lean General Health Maintenance Plan",
        description: "Your current weight profile is mathematically balanced! Keep up high cardiovascular health.",
        tips: [
          "Aim for 30g of essential dietary fiber every single day.",
          "Maintain active workouts and balance clean carb inputs.",
          "Prioritize fresh green spinach and garlic for immune safety."
        ]
      };
    } else {
      return {
        title: "Metabolic Activation & Lean Cut Strategy",
        description: "Improve insulin sensitivity, utilize thermic energy, and reduce refined carbohydrate inputs.",
        tips: [
          "Keep high lean protein targets to safeguard muscles on lower calories.",
          "Drink 1 warm cup of lemon water immediately upon rising.",
          "Limit simple processed flours; stick to brown rice, greens, and veggies."
        ]
      };
    }
  };

  const intervention = getBmiIntervention();

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent rounded-3xl border border-orange-100/70 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute right-4 top-4 text-orange-200/40 pointer-events-none">
          <Sparkles className="w-24 h-24 stroke-[1]" />
        </div>
        
        <div className="flex-1 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-orange-150 text-orange-700 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-widest">
            🍳 PREMIUM CALORIE TRACKER
          </div>
          <h2 className="text-2xl md:text-3xl font-black font-display text-stone-900 tracking-tight leading-none">
            Welcome to your Cooking Hub!
          </h2>
          <p className="text-xs md:text-sm text-stone-600 max-w-lg leading-relaxed">
            Configure your pantry stock, track daily hydration, check customized health solutions, and generate secure, calculated recipes from Gemini!
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={onNavigateToPlanner}
              className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5 uppercase font-display tracking-wider"
            >
              Configure Kitchen Pantry <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Hero visual image placeholder */}
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-md shrink-0 border border-orange-150 relative bg-white flex items-center justify-center">
          <img 
            src={saladBowlImage} 
            alt="Healthy fresh ingredients" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-1.5 text-center">
            <span className="text-[10px] text-white font-bold opacity-95">Vibrant Crisp Salad</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Visual trackers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Card: Calorie Summary & Interactive Hydration */}
        <div className="space-y-6">
          
          {/* Calorie Progress Ring & Goal Panel */}
          <div className="bg-white border-2 border-stone-100 p-6 rounded-3xl shadow-sm space-y-5">
            <div>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest">Goal Energy Balance</p>
              <h3 className="text-lg font-black font-display text-stone-900 mt-0.5">Calorie Intake Status</h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
              {/* Progress Circle Visual */}
              <div className="relative flex items-center justify-center">
                {(() => {
                  const currentCalories = activeRecipeCal || 0;
                  const ratio = Math.min(100, Math.round((currentCalories / totalTargetCalories) * 100));
                  const radius = 60;
                  const strokeWidth = 8;
                  const normalizedRadius = radius - strokeWidth * 2;
                  const circumference = normalizedRadius * 2 * Math.PI;
                  const strokeDashoffset = circumference - (ratio / 100) * circumference;

                  return (
                    <div className="relative">
                      <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
                        <circle
                          stroke="#F2EFE8"
                          fill="transparent"
                          strokeWidth={strokeWidth}
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                        />
                        <circle
                          stroke="#F97316"
                          fill="transparent"
                          strokeWidth={strokeWidth}
                          strokeDasharray={circumference + " " + circumference}
                          style={{ strokeDashoffset }}
                          strokeLinecap="round"
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center mt-[-2px]">
                        <span className="text-xl font-black text-stone-900 leading-none">{ratio}%</span>
                        <span className="text-[8px] text-orange-600 font-bold uppercase tracking-widest mt-1">Goal MET</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Data Breakdown */}
              <div className="space-y-3 flex-1">
                <div className="flex justify-between text-xs font-semibold text-stone-600">
                  <span>Selected Recipe Intake:</span>
                  <span className="text-stone-900 font-bold">{activeRecipeCal || "0"} kcal</span>
                </div>
                <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-orange-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, ((activeRecipeCal || 0) / totalTargetCalories) * 100)}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-orange-50/50 p-2 rounded-xl text-center border border-orange-100">
                    <span className="text-[9px] text-orange-700 uppercase font-bold tracking-wider block">Recipe Target</span>
                    <strong className="text-stone-900 text-sm font-black">{totalTargetCalories} kcal</strong>
                  </div>
                  <div className="bg-amber-50/50 p-2 rounded-xl text-center border border-amber-100">
                    <span className="text-[9px] text-amber-700 uppercase font-bold tracking-wider block">Active Selection</span>
                    <strong className="text-stone-900 text-sm font-black">{activeRecipeName ? `${activeRecipeCal} kcal` : "None"}</strong>
                  </div>
                </div>
              </div>
            </div>

            {activeRecipeName ? (
              <div className="bg-emerald-50 text-emerald-800 p-3 rounded-2xl text-xs border border-emerald-100 flex items-center gap-2">
                <Smile className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Currently highlighting cooking step metrics for <strong>{activeRecipeName}</strong> ({activeRecipeCal} kcal).
                </span>
              </div>
            ) : (
              <p className="text-[11px] text-stone-500 leading-normal text-center">
                Configure your cooking ingredients in the <strong className="text-orange-600">Planner view</strong> to calculate customized caloric ratios!
              </p>
            )}
          </div>

          {/* Interactive Hydration Card */}
          <div className="bg-gradient-to-br from-sky-50 via-sky-100/10 to-transparent border-2 border-sky-100 p-6 rounded-3xl shadow-sm relative overflow-hidden">
            <div className="absolute right-4 top-4 text-sky-400 opacity-20 pointer-events-none">
              <Droplets className="w-16 h-16" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-sky-700 tracking-widest flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-sky-500" /> Hydration Guide
                </p>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <h3 className="text-lg font-black font-display text-stone-900">Track Water Intake</h3>
                  <span className="text-xs text-stone-400 font-medium font-mono">({waterCups * 250}ml / 3000ml)</span>
                </div>
              </div>

              {/* Water progress bar */}
              <div className="w-full bg-sky-200/40 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-sky-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(waterCups / 12) * 100}%` }}
                />
              </div>

              {/* Glass items list */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 bg-white/70 backdrop-blur-sm p-3.5 border border-sky-100 rounded-2xl">
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => updateWaterCups(i + 1)}
                      className={`w-7 h-9 rounded-md flex items-center justify-center text-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                        waterCups > i 
                          ? "bg-sky-500 shadow-sm"
                          : "bg-stone-150 border border-stone-200/60"
                      }`}
                      title={`Cup ${i + 1}`}
                    >
                      {waterCups > i ? "💧" : "🥛"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick actions buttons */}
              <div className="flex items-center justify-between text-xs font-semibold gap-3">
                <button 
                  onClick={() => updateWaterCups(waterCups - 1)}
                  className="bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 py-1.5 px-3 rounded-xl transition-all cursor-pointer"
                >
                  - Remove Cup
                </button>
                <button 
                  onClick={() => updateWaterCups(waterCups + 1)}
                  className="bg-sky-500 text-white font-extrabold hover:bg-sky-600 py-1.5 px-3 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  + Add 1 Cup (250ml)
                </button>
              </div>

              <p className="text-[10px] text-stone-500 text-center italic">
                Drinking plenty of pure water supports natural toxin discharge, metabolism speed, and healthy gastric functions.
              </p>
            </div>
          </div>

        </div>

        {/* Right Card: Dynamic Daily Suggestion Panel */}
        <div className="bg-white border-2 border-stone-100 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest">Culinary Suggestion Guides</p>
              <h3 className="text-lg font-black font-display text-stone-900 mt-0.5">Quick Inspiration Meals</h3>
              <p className="text-xs text-stone-500 mt-1 leading-normal">
                Choose a general meal category below. Click the Add button to copy its ingredients directly into your planner!
              </p>
            </div>

            {/* Custom Breakfast Lunch Dinner Snacks tab selectors */}
            <div className="grid grid-cols-4 bg-stone-50 p-1.5 border border-stone-200/60 rounded-2xl gap-1">
              {(["breakfast", "lunch", "dinner", "snacks"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDashboardMealTab(tab)}
                  className={`text-[10px] font-black uppercase py-2 rounded-xl transition-all cursor-pointer text-center ${
                    dashboardMealTab === tab
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Selected inspiration meal card */}
            <div className="border border-stone-150 rounded-2xl p-4 space-y-4 bg-[#FDFDFB]">
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow border border-orange-100 relative bg-white shrink-0 flex items-center justify-center">
                  <img
                    src={currentMeal.image}
                    alt={currentMeal.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-1 left-1 bg-white/95 rounded-md px-1 py-0.5 text-xs shadow-sm font-extrabold">
                    {currentMeal.emoji}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-extrabold font-display text-sm text-stone-900 tracking-tight leading-tight">
                    {currentMeal.name}
                  </h4>
                  <p className="text-[10px] text-stone-550 mt-1 leading-tight italic">
                    "{currentMeal.tagline}"
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-orange-650 font-black flex items-center gap-0.5">
                      <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" /> {currentMeal.calories} kcal
                    </span>
                  </div>
                </div>
              </div>

              {/* Inline macro bar components */}
              <div className="grid grid-cols-3 gap-2 border-t border-stone-100 pt-3 text-[10px]">
                <div className="bg-rose-50/50 p-2 rounded-xl border border-rose-100/50 text-center">
                  <span className="text-[8px] font-bold text-rose-800 block uppercase">Protein</span>
                  <strong className="text-stone-900 text-xs font-black">{currentMeal.protein}</strong>
                </div>
                <div className="bg-amber-50/50 p-2 rounded-xl border border-amber-100/50 text-center">
                  <span className="text-[8px] font-bold text-amber-800 block uppercase">Carbs</span>
                  <strong className="text-stone-900 text-xs font-black">{currentMeal.carbs}</strong>
                </div>
                <div className="bg-emerald-50/50 p-2 rounded-xl border border-emerald-100/80 text-center">
                  <span className="text-[8px] font-bold text-emerald-800 block uppercase">Fats</span>
                  <strong className="text-stone-900 text-xs font-black">{currentMeal.fat}</strong>
                </div>
              </div>

              {/* Ingredients tag visual list */}
              <div>
                <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider block mb-1.5">Needed Pantry Items</span>
                <div className="flex flex-wrap gap-1">
                  {currentMeal.ingredients.map((ing) => (
                    <span 
                      key={ing}
                      className="text-[9px] bg-[#FFFEE1] border border-amber-200/60 text-[#71470F] px-2 py-0.5 rounded-full font-bold uppercase capitalize"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onQuickAddIngredients(currentMeal.ingredients);
            }}
            className="w-full mt-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs py-3 rounded-2xl tracking-wide uppercase font-display cursor-pointer shadow-md transition-all flex items-center justify-center gap-1"
          >
            🍳 Load Ingredients & Open Planner
          </button>
        </div>

      </div>

      {/* Solutions & Suggestions Section */}
      <div className="bg-stone-50 border border-stone-200 p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 font-bold shrink-0">
            💪
          </div>
          <div>
            <h3 className="font-extrabold font-display text-stone-900 text-lg">BMI-Aware Physical Interventions</h3>
            <p className="text-xs text-stone-500">Structured solutions based on your demographic calculations and goal profile</p>
          </div>
        </div>

        {/* Personalized advice card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-sm">
          <h4 className="font-extrabold text-[#9F5A00] font-display text-sm uppercase tracking-wide flex items-center gap-1.5 mb-2.5">
            <Activity className="w-4 h-4 text-orange-500" />
            Advice Program: {intervention.title}
          </h4>
          <p className="text-xs text-stone-600 font-medium leading-relaxed mb-4">
            {intervention.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-stone-100 pt-4">
            {intervention.tips.map((tip, idx) => (
              <div key={idx} className="bg-stone-50/60 p-3 rounded-2xl border border-stone-150 relative space-y-1">
                <span className="text-[11px] bg-amber-100 text-amber-800 font-black px-1.5 py-0.5 rounded block w-max">
                  TIP 0{idx + 1}
                </span>
                <p className="text-xs text-stone-600 leading-normal font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Tab Advice */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["macros", "digestion", "immunity"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSuggestionCategory(cat)}
                className={`text-xs font-bold py-2 px-3.5 rounded-full border transition-all cursor-pointer ${
                  suggestionCategory === cat
                    ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                    : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"
                }`}
              >
                {cat === "macros" && "🌾 Caloric Macro Ratios"}
                {cat === "digestion" && "🥩 Digestive Health Solutions"}
                {cat === "immunity" && "🌿 Natural Immune Boosters"}
              </button>
            ))}
          </div>

          <div className="bg-white border border-stone-200/80 rounded-2xl p-5 text-stone-700 space-y-3">
            {suggestionCategory === "macros" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <h5 className="font-bold text-xs text-stone-900">Protein (30%)</h5>
                  <p className="text-xs text-stone-500 leading-normal">
                    Serves as the structural baseline for recovery. Ideal for maintaining skeletal density and metabolic rate during calorie control active states.
                  </p>
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-xs text-stone-900">Carbohydrates (45%)</h5>
                  <p className="text-xs text-stone-500 leading-normal">
                    Primary fast glucose source for brain logic and high-intensity stamina. Choose slow complex carbohydrates like oatmeal and wild brown grains.
                  </p>
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-xs text-stone-900">Health Fats (25%)</h5>
                  <p className="text-xs text-stone-500 leading-normal">
                    Assists vitamin transport, supports critical cellular barriers, and controls balanced hormone emission lines. Use organic olive fats.
                  </p>
                </div>
              </div>
            )}

            {suggestionCategory === "digestion" && (
              <div className="space-y-2">
                <h5 className="font-bold text-xs text-stone-900 flex items-center gap-1.5">
                  🛡️ Complete Microbiome Restoration Guide
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed font-semibold">
                  Sustaining regular bowel rhythms, minimizing flatulence, and improving direct food assimilation comes from simple diet choices:
                </p>
                <ul className="list-disc pl-4 text-xs text-stone-500 space-y-1.5 leading-normal">
                  <li><strong>Probiotic Inclusion:</strong> Incorporate unsweetened Greek yogurt and fermented foods to enrich healthy bacteria colonies.</li>
                  <li><strong>Prebiotic Starches:</strong> Nourish your gut with leeks, raw onions, and garlic elements from your pantry presets list.</li>
                  <li><strong>Hydration Speed:</strong> Consuming adequate water acts as a fluid vehicle that helps digest soluble dietary fiber cleanly.</li>
                </ul>
              </div>
            )}

            {suggestionCategory === "immunity" && (
              <div className="space-y-2">
                <h5 className="font-bold text-xs text-stone-900 flex items-center gap-1.5">
                  🧪 Natural Anti-Inflammatory Defenses
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed font-semibold">
                  Elevate natural virus defenses and combat metabolic oxidative stressors using simple raw ingredients available:
                </p>
                <ul className="list-disc pl-4 text-xs text-stone-500 space-y-1.5 leading-normal">
                  <li><strong>Allicin Rich Foods:</strong> Raw garlic contains organic sulfur-based allicin components which are proven immune triggers.</li>
                  <li><strong>Lemon Citrate:</strong> Highly rich in Vitamin C, neutralizing dangerous cellular free radicals and stabilizing acidity levels.</li>
                  <li><strong>Lycopene Red Antioxidants:</strong> Steamed and cooked tomatoes emit bio-available lycopene which blocks chronic cell corrosion.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

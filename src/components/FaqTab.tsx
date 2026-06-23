import React, { useState } from "react";
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Heart, 
  Activity, 
  Star,
  Plus,
  Compass,
  Sparkles,
  Award
} from "lucide-react";

interface FaqTabProps {
  onQuickAddIngredients: (ingredients: string[]) => void;
}

export default function FaqTab({ onQuickAddIngredients }: FaqTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSub, setSelectedSub] = useState<number | null>(null);
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>("fatigue");

  // Rich FAQ list with answers
  const faqs = [
    {
      question: "How are my daily recommended target calories calculated?",
      answer: "Your target calories are calculated instantly using your physical profile parameters. We apply the clinically trusted Harris-Benedict BMR equation to calculate your baseline metabolic function, then multiply it by your active lifestyle quotient (sedentary to highly athletic). Finally, we adjust it for your goal: subtracting 500 kcal for Weight Loss or adding 350 kcal for Muscle Building.",
      category: "Nutrition"
    },
    {
      question: "Why does the app ask about specific ingredients I have?",
      answer: "Meal Ready acts as a 'Zero-Waste Kitchen Planner'! Instead of giving you arbitrary recipes that require a trip to the store, we match suggestions to the ingredients currently sitting in your fridge or pantry. This saves you time and cuts down on household food waste.",
      category: "General"
    },
    {
      question: "What should my optimal macronutrient breakdown look like?",
      answer: "While individual guidelines depend on personal genetics, our default nutrition plan targets a clean balanced profile: 30% high-quality Lean Proteins (to recover muscle), 45% complex Carbohydrates (for long-circulating brain fuel), and 25% healthy Dietary Fats (for active hormonal regulation).",
      category: "Nutrition"
    },
    {
      question: "Can I use both Metric (kg/cm) and Imperial (lbs/in) parameters?",
      answer: "Yes, fully! Inside your profile panel, you can choose kilograms or pounds for mass, and centimeters or inches for altitude. The equations immediately resolve conversions to keep BMR & BMI perfectly precise.",
      category: "General"
    },
    {
      question: "Are the recipe step instructions dynamically computed?",
      answer: "Yes. When you provide ingredients and trigger the recipe calculation, our cooking server processes seasoning and preparation times to construct optimal culinary guides with integrated protein benchmarks.",
      category: "Cooking"
    },
    {
      question: "How can I log a meal into my History?",
      answer: "Once you lock in a generated recipe in the Planner tab, scroll down to the bottom of the Cooking Guide. You will find a green button labeled 'I Cooked This Meal'. Pressing it registers the recipe with macros, timestamps, and rating systems on your History tab.",
      category: "Cooking"
    },
    {
      question: "How much water do I need to drink per day?",
      answer: "The recommended baseline for moderate athletes is approximately 3,000ml (12 cups) per day. Tracking your cups in our Water Tracker dashboard helps regulate water levels and supports metabolic toxin flush-outs.",
      category: "Hydration"
    }
  ];

  // Filtering FAQS based on search input
  const filteredFaqs = faqs.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Nutritional Deficiency Solution tool data
  const symptomSolutions = {
    fatigue: {
      name: "Mild Fatigue / Low Energy Output",
      causes: "Often linked to reduced Vitamin B12, Iron mineral reserves, or insufficient dietary Magnesium.",
      solution: "Incorporate organic leafy spinach, high-grade salmon, and eggs into your daily rotation to jumpstart red blood cell counts.",
      recoFruits: ["Spinach", "Eggs", "Salmon"],
      advice: "Try avoiding simple sugars in the morning which invoke quick insulin crashes."
    },
    cramps: {
      name: "Muscle Cramping & Twitching",
      causes: "Typically triggered by electrolyte depletion, specifically lacking active Potassium, Magnesium, or adequate cellular hydration.",
      solution: "Eat plenty of avocados, fresh banana slices, and unpeeled potatoes. Keep your water glass tracking full (around 8-12 cups).",
      recoFruits: ["Avocado", "Brown Rice", "Lemon"],
      advice: "Take a warm glass of lemon water with a tiny pinch of clean sea salt to restore core minerals."
    },
    nails: {
      name: "Brittle Nails and Hair Shedding",
      causes: "Usually a mild shortage of essential Biotin compounds, Keratin-synthesizing proteins, or dietary Zinc.",
      solution: "Maintain rich sources of clean eggs (containing lecithin and sulfur complexes), grilled chicken breasts, and omega fatty acids.",
      recoFruits: ["Eggs", "Chicken Breast", "Olive Oil"],
      advice: "Ensure healthy fats are registered regularly so lipid vitamins absorb cleanly."
    },
    immunity: {
      name: "Weak Immunity & Recurrent Infections",
      causes: "Often relates to Vitamin C constraints, mild Zinc deficits, or flat anti-inflammatory lines.",
      solution: "Add citric lemons, crushed fresh garlic cloves (releasing allicin), and raw onions directly to cooked skillet dishes.",
      recoFruits: ["Garlic", "Lemon", "Onions"],
      advice: "Lightly sautéeing leafy greens preserves fragile water-soluble vitamins better than boiling."
    }
  };

  const symptom = selectedSymptom ? symptomSolutions[selectedSymptom as keyof typeof symptomSolutions] : null;

  return (
    <div className="space-y-8 pb-12">
      {/* Tab Header Banner */}
      <div>
        <h2 className="text-xl font-bold font-display text-stone-900 tracking-tight flex items-center gap-2">
          ❓ Frequently Asked Questions & Health Advisory
        </h2>
        <p className="text-xs text-stone-500">Expert nutrition advice, solutions, and wellness toolkits</p>
      </div>

      {/* Grid: FAQ & Deficiencies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: FAQ Accordion (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white p-5 md:p-6 border border-stone-250/60 rounded-3xl shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold font-display text-stone-900 text-sm">Interactive Help Desk</h3>
              <p className="text-[11px] text-stone-500">Search or filter through common nutrition and kitchen queries</p>
            </div>

            {/* Input search box */}
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type query to filter, e.g., calories, BMR, water..."
                className="w-full pl-10 pr-4 py-2.5 text-xs border border-stone-300 rounded-xl outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-200 text-stone-850"
              />
            </div>

            {/* FAQ Accordion list */}
            <div className="divide-y divide-stone-100 max-h-[440px] overflow-y-auto pr-1">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-xs text-stone-400">No matching questions found in database.</p>
                </div>
              ) : (
                filteredFaqs.map((item, idx) => {
                  const isOpen = selectedSub === idx;
                  return (
                    <div key={idx} className="py-3">
                      <button
                        onClick={() => setSelectedSub(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left gap-3 py-1 bg-transparent cursor-pointer group"
                      >
                        <span className="text-xs font-bold text-stone-800 group-hover:text-orange-650 transition-colors">
                          {item.question}
                        </span>
                        <div className="text-stone-400 group-hover:text-stone-900 shrink-0">
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="mt-2 pl-1 pr-4 py-1.5 text-xs text-stone-600 leading-relaxed font-medium bg-stone-50/50 rounded-xl p-3 border border-stone-150">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-5 rounded-2xl border border-orange-100 flex items-start gap-4">
            <span className="text-2xl">💡</span>
            <div>
              <h4 className="font-extrabold text-sm text-[#874A05] leading-snug">Need Specialized Recipe Calculations?</h4>
              <p className="text-xs text-stone-600 mt-1 leading-normal font-medium">
                Our AI model automatically calculates personalized formulas for you on demand. Go to the **Planner tab**, enter what ingredients you have, and tap **Generate Recipes**!
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Symptom & Deficiency Advice Advisor (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-stone-50 border border-stone-200/80 p-5 md:p-6 rounded-3xl shadow-sm space-y-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-stone-500 tracking-widest flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-stone-600 animate-pulse" /> Wellness Diagnostic Advisory
              </p>
              <h3 className="text-sm font-black font-display text-stone-900 mt-0.5">Symptom & Deficiencies Solver</h3>
              <p className="text-[11px] text-stone-500 leading-normal mt-1">
                Select a physical symptom you are experiencing to instantly identify clean nutritious solutions!
              </p>
            </div>

            {/* Quick symptom triggers */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "fatigue", label: "⚡ Fatigue / Sleepy", emoji: "🔋" },
                { id: "cramps", label: "🧘 Muscle Cramps", emoji: "🍌" },
                { id: "nails", label: "🥚 Brittle Nails", emoji: "💅" },
                { id: "immunity", label: "🛡️ Weak Immunity", emoji: "🧄" }
              ].map((sym) => (
                <button
                  key={sym.id}
                  onClick={() => setSelectedSymptom(sym.id)}
                  className={`text-left p-2.5 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedSymptom === sym.id
                      ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                      : "bg-white text-stone-700 border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <span>{sym.emoji}</span>
                  <span>{sym.label}</span>
                </button>
              ))}
            </div>

            {/* Selected symptom solution display */}
            {symptom && (
              <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3 shadow-inner">
                <div className="border-b border-stone-100 pb-2">
                  <span className="text-[9px] font-extrabold text-orange-600 block uppercase">Identified Condition</span>
                  <h4 className="font-bold text-stone-900 text-xs mt-0.5">{symptom.name}</h4>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-extrabold text-stone-400 uppercase tracking-tight block">Probable Root Cause</span>
                  <p className="text-xs text-stone-600 leading-normal">{symptom.causes}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-extrabold text-stone-400 uppercase tracking-tight block">Dietary Healing Solution</span>
                  <p className="text-xs text-stone-600 leading-normal font-medium">{symptom.solution}</p>
                </div>

                {/* Healing Ingredients Box */}
                <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/60">
                  <span className="text-[9px] font-extrabold text-amber-800 uppercase block mb-1">Target Healing Foods</span>
                  <div className="flex flex-wrap gap-1">
                    {symptom.recoFruits.map((fruit) => (
                      <span
                        key={fruit}
                        className="text-[10px] bg-white border border-amber-100 text-[#71470F] px-2 py-0.5 rounded-md font-semibold"
                      >
                        {fruit}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[10.5px] text-stone-500 italic bg-stone-50 p-2.5 rounded-xl border border-stone-100 leading-snug">
                  <strong>Daily Advice:</strong> {symptom.advice}
                </p>

                <button
                  onClick={() => onQuickAddIngredients(symptom.recoFruits)}
                  className="w-full mt-2 bg-stone-900 text-white font-extrabold text-[10px] uppercase py-2.5 rounded-xl tracking-wider hover:bg-stone-850 cursor-pointer flex items-center justify-center gap-1 transition-all"
                >
                  <Plus className="w-3.5 h-3.5 text-yellow-300" /> Save Ingredients to Pantry
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

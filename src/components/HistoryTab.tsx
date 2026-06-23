import React, { useState } from "react";
import { 
  Calendar, 
  Trash2, 
  Award, 
  Flame, 
  Star, 
  Smile, 
  TrendingUp, 
  Check, 
  Sparkles,
  Bookmark,
  ChevronRight
} from "lucide-react";

export interface CookedMeal {
  id: string;
  recipeName: string;
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
  cookedAt: string; // ISO string
  rating?: number;
  notes?: string;
  emoji?: string;
}

interface HistoryTabProps {
  cookedHistory: CookedMeal[];
  onClearHistory: () => void;
  onRemoveHistoryItem: (id: string) => void;
  onUpdateHistoryItem: (updated: CookedMeal) => void;
  onCookAgain: (recipeName: string, ingredients: string[]) => void;
}

export default function HistoryTab({
  cookedHistory,
  onClearHistory,
  onRemoveHistoryItem,
  onUpdateHistoryItem,
  onCookAgain
}: HistoryTabProps) {
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotesText, setTempNotesText] = useState("");

  // Cumulative sums
  const totalMeals = cookedHistory.length;
  const totalCalories = cookedHistory.reduce((sum, item) => sum + (item.calories || 0), 0);

  // Parsing helper to find numeric component of macro strings
  const getMacroNum = (macroStr: string | undefined): number => {
    if (!macroStr) return 0;
    const cleaned = parseInt(macroStr.replace(/[^0-9]/g, ""), 10);
    return isNaN(cleaned) ? 0 : cleaned;
  };

  const cumulativeProtein = cookedHistory.reduce((sum, item) => sum + getMacroNum(item.protein), 0);
  const cumulativeCarbs = cookedHistory.reduce((sum, item) => sum + getMacroNum(item.carbs), 0);
  const cumulativeFat = cookedHistory.reduce((sum, item) => sum + getMacroNum(item.fat), 0);

  // Start editing custom meal notes
  const startEditingNotes = (item: CookedMeal) => {
    setEditingNotesId(item.id);
    setTempNotesText(item.notes || "");
  };

  const saveNotes = (item: CookedMeal) => {
    onUpdateHistoryItem({
      ...item,
      notes: tempNotesText
    });
    setEditingNotesId(null);
  };

  // Change star rating feedback loop
  const handleSetRating = (item: CookedMeal, rating: number) => {
    onUpdateHistoryItem({
      ...item,
      rating
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header and Summary Cards */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-stone-900 tracking-tight flex items-center gap-2">
            📊 Your Culinary Cooking Log
          </h2>
          <p className="text-xs text-stone-500">History of recipes you have prepared and rated</p>
        </div>

        {cookedHistory.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to clear your entire cooking history?")) {
                onClearHistory();
              }
            }}
            className="text-xs text-red-600 font-bold flex items-center gap-1 bg-red-50 hover:bg-red-100 px-3.5 py-2 rounded-xl transition-all border border-red-100 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All History
          </button>
        )}
      </div>

      {cookedHistory.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-stone-200 rounded-3xl p-12 text-center text-stone-500 flex flex-col items-center justify-center min-h-[300px]">
          <Calendar className="w-16 h-16 text-stone-300 stroke-[1.2] mb-4" />
          <h3 className="text-lg font-extrabold text-stone-850 font-display">No Meals Cooked Yet</h3>
          <p className="text-xs max-w-sm text-stone-500 mt-1 leading-normal">
            Launch tailored recipes in the <strong className="text-orange-600">Planner view</strong>, then mark them as processed to log macros and calorie timeline metrics here!
          </p>
        </div>
      ) : (
        <>
          {/* Key Statistics Visual Widgets */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="bg-white border border-stone-150 p-4 rounded-2xl shadow-sm text-center">
              <span className="text-[10px] text-stone-400 uppercase font-black tracking-widest block mb-1">Total Prepared</span>
              <strong className="text-2xl font-black font-display text-stone-900 leading-none">{totalMeals}</strong>
              <span className="text-[9px] text-stone-500 block mt-1.5 font-medium">Balanced meals cooked</span>
            </div>

            <div className="bg-orange-50/40 border border-orange-100 p-4 rounded-2xl shadow-sm text-center">
              <span className="text-[10px] text-orange-700 uppercase font-black tracking-widest block mb-1">Total Caloric Load</span>
              <strong className="text-2xl font-black font-display text-orange-600 leading-none">🔥 {totalCalories}</strong>
              <span className="text-[9px] text-stone-500 block mt-1.5 font-medium">kcal metabolized</span>
            </div>

            <div className="bg-white border border-stone-150 p-4 rounded-2xl shadow-sm text-center col-span-2">
              <span className="text-[10px] text-stone-400 uppercase font-black tracking-widest block mb-1">Cumulative Macros Intake</span>
              
              <div className="grid grid-cols-3 gap-2.5 mt-2">
                <div className="bg-rose-50/50 rounded-lg p-1 border border-rose-100">
                  <span className="text-[8px] font-bold text-rose-800 uppercase block">Pro</span>
                  <strong className="text-stone-900 text-xs font-bold font-mono">{cumulativeProtein}g</strong>
                </div>
                <div className="bg-amber-50/50 rounded-lg p-1 border border-amber-100">
                  <span className="text-[8px] font-bold text-amber-800 uppercase block">Carb</span>
                  <strong className="text-stone-900 text-xs font-bold font-mono">{cumulativeCarbs}g</strong>
                </div>
                <div className="bg-emerald-50/50 rounded-lg p-1 border border-emerald-100">
                  <span className="text-[8px] font-bold text-emerald-800 uppercase block">Fat</span>
                  <strong className="text-stone-900 text-xs font-bold font-mono">{cumulativeFat}g</strong>
                </div>
              </div>
            </div>

          </div>

          {/* Timeline list block */}
          <div className="relative border-l border-orange-200 ml-4 pl-6 space-y-6">
            
            {cookedHistory.map((item, index) => {
              const formattedDate = new Date(item.cookedAt).toLocaleDateString([], {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <div key={item.id} className="relative group">
                  
                  {/* Circle locator bullet */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-orange-100 border-2 border-orange-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  </div>

                  {/* Meal visual log box */}
                  <div className="bg-white border border-stone-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4 border-b border-stone-100 pb-3">
                      <div className="space-y-1">
                        <span className="text-[10px] text-stone-400 font-mono font-bold block">
                          Prepared {formattedDate}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xl">{item.emoji || "🍳"}</span>
                          <h4 className="font-extrabold font-display text-stone-900 text-base leading-tight">
                            {item.recipeName}
                          </h4>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-stone-500 font-semibold">
                          <span className="text-orange-650 font-black flex items-center gap-0.5">
                            <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" /> {item.calories} kcal
                          </span>
                          <span className="text-stone-300">•</span>
                          <span className="text-rose-700">🍗 {item.protein} protein</span>
                        </div>
                      </div>

                      {/* Timeline top indicators */}
                      <div className="flex flex-col sm:items-end gap-1 shrink-0">
                        
                        {/* Rating Component */}
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => handleSetRating(item, star)}
                              className="text-amber-400 hover:scale-115 active:scale-95 transition-transform p-0.5 cursor-pointer"
                              title={`Rate ${star} Star`}
                            >
                              <Star 
                                className={`w-4 h-4 ${
                                  (item.rating || 0) >= star 
                                    ? "fill-amber-400 text-amber-400" 
                                    : "text-stone-300"
                                }`} 
                              />
                            </button>
                          ))}
                        </div>

                        {/* Remove item button */}
                        <button
                          onClick={() => onRemoveHistoryItem(item.id)}
                          className="text-[10px] text-stone-400 hover:text-red-600 transition-colors py-0.5 px-2 rounded-md hover:bg-red-50 flex items-center gap-1 leading-none mt-1 cursor-pointer font-bold"
                          title="Delete from log"
                        >
                          <Trash2 className="w-3 h-3" /> Remove Log
                        </button>

                      </div>
                    </div>

                    {/* Interactive notes area */}
                    <div className="mt-3.5 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">Chef's Tasting Notes</span>
                      
                      {editingNotesId === item.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={tempNotesText}
                            onChange={(e) => setTempNotesText(e.target.value)}
                            placeholder="Add tasting feedback, e.g. Added key lime, super tasty!"
                            className="w-full p-2.5 text-xs border border-stone-300 rounded-xl outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-200"
                            rows={2}
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveNotes(item)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-1 rounded-lg shadow-sm"
                            >
                              Save Notes
                            </button>
                            <button
                              onClick={() => setEditingNotesId(null)}
                              className="bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold text-[10px] px-3 py-1 rounded-lg"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-4 bg-stone-50/60 rounded-xl p-3 border border-stone-150">
                          <p className="text-xs text-stone-600 italic">
                            {item.notes ? `"${item.notes}"` : "Tap 'Add Tasting Notes' to save recipe customizations, ratings, or meal seasoning adjustments."}
                          </p>
                          <button
                            onClick={() => startEditingNotes(item)}
                            className="text-[10px] text-orange-650 hover:text-orange-700 underline font-semibold shrink-0 cursor-pointer"
                          >
                            {item.notes ? "Edit" : "Add Tasting Notes"}
                          </button>
                        </div>
                      )}

                    </div>

                    {/* Footer helper action */}
                    <div className="mt-4 pt-3.5 border-t border-stone-100 flex justify-end">
                      <button
                        onClick={() => onCookAgain(item.recipeName, [item.recipeName.toLowerCase()])}
                        className="text-xs font-black text-orange-600 hover:text-orange-700 font-display flex items-center gap-1 hover:translate-x-0.5 transition-all cursor-pointer"
                      >
                        Cook Again / View Recipes <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        </>
      )}
    </div>
  );
}

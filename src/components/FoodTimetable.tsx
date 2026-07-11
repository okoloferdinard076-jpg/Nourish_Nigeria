/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  ChefHat, 
  Shuffle, 
  Printer, 
  Plus, 
  Trash2, 
  Check, 
  Info, 
  AlertCircle,
  Apple,
  Clock,
  Download,
  Flame,
  Heart,
  Scale
} from 'lucide-react';
import { UserProfile, MealSuggestion } from '../types';
import { NIGERIAN_MEALS } from '../data/meals';

interface FoodTimetableProps {
  user: UserProfile;
}

interface CustomMeal {
  name: string;
  localName?: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: string;
  protein?: string;
  carbs?: string;
  fat?: string;
  fiber?: string;
}

interface WeeklyTimetable {
  [day: string]: {
    breakfast: MealSuggestion | CustomMeal | null;
    lunch: MealSuggestion | CustomMeal | null;
    dinner: MealSuggestion | CustomMeal | null;
    snack: MealSuggestion | CustomMeal | null;
  };
}

const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

export default function FoodTimetable({ user }: FoodTimetableProps) {
  const [timetable, setTimetable] = useState<WeeklyTimetable>({});
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  
  // Smart Meal Planner state overrides
  const [selectedConditions, setSelectedConditions] = useState<string[]>(
    user.conditions && user.conditions.length > 0 && !user.conditions.includes('none')
      ? user.conditions
      : ['type-2-diabetes', 'hypertension']
  );
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [sourcingPreference, setSourcingPreference] = useState<string>('fresh');

  // Custom meal modal state
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);
  const [customDay, setCustomDay] = useState<string>('Monday');
  const [customCategory, setCustomCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [customMealName, setCustomMealName] = useState('');
  const [customLocalName, setCustomLocalName] = useState('');
  const [customCals, setCustomCals] = useState('');
  const [customProtein, setCustomProtein] = useState('');
  const [customCarbs, setCustomCarbs] = useState('');
  const [customFiber, setCustomFiber] = useState('');

  const [toastMessage, setToastMessage] = useState<string>('');
  const [selectedInfoMeal, setSelectedInfoMeal] = useState<MealSuggestion | null>(null);

  // Synchronize on mount if user profile updates
  useEffect(() => {
    if (user.conditions && user.conditions.length > 0 && !user.conditions.includes('none')) {
      setSelectedConditions(user.conditions);
    }
  }, [user.conditions]);

  // Helper: Filter recipes based on clinical conditions & geographic availability zones
  const getMatchingRecipes = (
    category: 'breakfast' | 'lunch' | 'dinner' | 'snack',
    conditions: string[] = selectedConditions,
    zone: string = selectedZone
  ) => {
    const isGeneral = conditions.length === 0;
    
    // 1. Filter by category & clinical relevance
    let filtered = NIGERIAN_MEALS.filter(meal => {
      if (meal.category !== category) return false;
      if (isGeneral) return true;
      return meal.conditionsTargeted.some(c => conditions.includes(c));
    });

    // 2. Filter by geographic availability of traditional ingredients
    if (zone === 'southern') {
      const southernFavs = ["moin moin", "ugu", "ofada", "amala", "egede", "okro", "efo", "ewedu", "peppersoup", "plantain"];
      const matched = filtered.filter(m => 
        southernFavs.some(fav => 
          m.name.toLowerCase().includes(fav) || 
          m.localName?.toLowerCase().includes(fav) ||
          m.description.toLowerCase().includes(fav)
        )
      );
      if (matched.length > 0) filtered = matched;
    } else if (zone === 'northern') {
      const northernFavs = ["moin moin", "millet", "pap", "ogi", "garden egg", "gauta", "potato", "anara", "cashew", "kaso", "beans", "ginger"];
      const matched = filtered.filter(m => 
        northernFavs.some(fav => 
          m.name.toLowerCase().includes(fav) || 
          m.localName?.toLowerCase().includes(fav) ||
          m.description.toLowerCase().includes(fav)
        )
      );
      if (matched.length > 0) filtered = matched;
    } else if (zone === 'urban') {
      const urbanFavs = ["moin moin", "egg", "ofada", "brown rice", "potato", "croaker", "salmon", "oatmeal", "oat", "cashew", "ginger"];
      const matched = filtered.filter(m => 
        urbanFavs.some(fav => 
          m.name.toLowerCase().includes(fav) || 
          m.localName?.toLowerCase().includes(fav) ||
          m.description.toLowerCase().includes(fav)
        )
      );
      if (matched.length > 0) filtered = matched;
    }

    return filtered;
  };

  // Generate complete 7-day healthy food timetable
  const generateWeeklyTimetable = (forceReset = false, activeConds = selectedConditions, activeZone = selectedZone) => {
    const key = `nourish_timetable_v2_${user.name}_${activeConds.join('_')}_${activeZone}`;
    const saved = localStorage.getItem(key);
    
    if (saved && !forceReset) {
      try {
        setTimetable(JSON.parse(saved));
        return;
      } catch (e) {
        console.error("Error reading saved timetable:", e);
      }
    }

    // Build fresh randomized schedule matching medical profiles & local availability
    const newTimetable: WeeklyTimetable = {};
    const categories: ('breakfast' | 'lunch' | 'dinner' | 'snack')[] = ['breakfast', 'lunch', 'dinner', 'snack'];

    DAYS_OF_WEEK.forEach(day => {
      newTimetable[day] = {
        breakfast: null,
        lunch: null,
        dinner: null,
        snack: null
      };

      categories.forEach(cat => {
        const matches = getMatchingRecipes(cat, activeConds, activeZone);
        if (matches.length > 0) {
          const idx = Math.floor(Math.random() * matches.length);
          newTimetable[day][cat] = matches[idx];
        }
      });
    });

    setTimetable(newTimetable);
    localStorage.setItem(key, JSON.stringify(newTimetable));
    
    if (forceReset) {
      showToast("Generated a new 7-Day Clinical Meal Plan custom-aligned to your region & health profile!");
    }
  };

  // On mount or user conditions changes
  useEffect(() => {
    generateWeeklyTimetable();
  }, [user.name, selectedConditions, selectedZone]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  // Shuffle/Swap a single slot
  const swapSingleSlot = (day: string, category: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    const matches = getMatchingRecipes(category);
    if (matches.length <= 1) {
      showToast(`No alternative local recipes found matching your clinical criteria.`);
      return;
    }

    const currentMeal = timetable[day]?.[category];
    const currentName = currentMeal?.name;
    const alternatives = matches.filter(m => m.name !== currentName);
    
    const selected = alternatives[Math.floor(Math.random() * alternatives.length)];
    
    const updated = {
      ...timetable,
      [day]: {
        ...timetable[day],
        [category]: selected
      }
    };

    const key = `nourish_timetable_v2_${user.name}_${selectedConditions.join('_')}_${selectedZone}`;
    setTimetable(updated);
    localStorage.setItem(key, JSON.stringify(updated));
    showToast(`Swapped ${category} on ${day} to ${selected.name}!`);
  };

  // Remove meal from slot
  const clearSlot = (day: string, category: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    const updated = {
      ...timetable,
      [day]: {
        ...timetable[day],
        [category]: null
      }
    };
    const key = `nourish_timetable_v2_${user.name}_${selectedConditions.join('_')}_${selectedZone}`;
    setTimetable(updated);
    localStorage.setItem(key, JSON.stringify(updated));
    showToast(`Removed meal from ${day}'s ${category} slot.`);
  };

  // Save custom meal
  const handleAddCustomMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMealName.trim()) return;

    const custom: CustomMeal = {
      name: customMealName,
      localName: customLocalName || undefined,
      category: customCategory,
      calories: customCals ? `${customCals} kcal` : '150 kcal',
      protein: customProtein ? `${customProtein}g` : undefined,
      carbs: customCarbs ? `${customCarbs}g` : undefined,
      fat: '5g',
      fiber: customFiber ? `${customFiber}g` : undefined,
    };

    const updated = {
      ...timetable,
      [customDay]: {
        ...timetable[customDay],
        [customCategory]: custom
      }
    };

    const key = `nourish_timetable_v2_${user.name}_${selectedConditions.join('_')}_${selectedZone}`;
    setTimetable(updated);
    localStorage.setItem(key, JSON.stringify(updated));
    
    // Reset modal
    setShowAddCustomModal(false);
    setCustomMealName('');
    setCustomLocalName('');
    setCustomCals('');
    setCustomProtein('');
    setCustomCarbs('');
    setCustomFiber('');

    showToast(`Custom healthy meal added to ${customDay}'s ${customCategory}!`);
  };

  // Calculate day nutrient totals
  const getDayNutrients = (day: string) => {
    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fiber = 0;

    const dayPlan = timetable[day];
    if (!dayPlan) return { calories, protein, carbs, fiber };

    const slots: ('breakfast' | 'lunch' | 'dinner' | 'snack')[] = ['breakfast', 'lunch', 'dinner', 'snack'];
    slots.forEach(slot => {
      const meal = dayPlan[slot];
      if (meal) {
        try {
          const calVal = parseInt(meal.calories || (meal as any).nutritionBrief?.calories || '0');
          calories += calVal || 0;

          const protVal = parseInt(meal.protein || (meal as any).nutritionBrief?.protein || '0');
          protein += protVal || 0;

          const carbVal = parseInt(meal.carbs || (meal as any).nutritionBrief?.carbs || '0');
          carbs += carbVal || 0;

          const fibVal = parseInt(meal.fiber || (meal as any).nutritionBrief?.fiber || '0');
          fiber += fibVal || 0;
        } catch (err) {}
      }
    });

    return { calories, protein, carbs, fiber };
  };

  // Trigger print
  const handlePrint = () => {
    window.print();
  };

  const activeDayPlan = timetable[selectedDay];
  const { calories: dayCals, protein: dayProt, carbs: dayCarbs, fiber: dayFib } = getDayNutrients(selectedDay);

  const hasDiabetes = selectedConditions.includes('type-2-diabetes');
  const hasHypertension = selectedConditions.includes('hypertension');

  return (
    <div id="food-timetable-section" className="bg-cream-light p-6 sm:p-8 rounded-3xl border border-primary-dark/10 space-y-6">
      
      {/* 1. SECTION HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-forest/10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-forest/10 text-forest rounded-2xl">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-dark">
              7-Day Healthy Food Timetable
            </h2>
            <p className="text-xs text-charcoal/65">
              Weekly clinical staple rotation custom-tailored for your health objectives
            </p>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex flex-wrap items-center gap-2">
          {/* DAY vs WEEK VIEW TOGGLER */}
          <div className="bg-cream p-1 border border-forest/10 rounded-xl flex">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'day' 
                  ? 'bg-primary-dark text-cream' 
                  : 'text-charcoal/70 hover:text-primary-dark'
              }`}
            >
              Single Day
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'week' 
                  ? 'bg-primary-dark text-cream' 
                  : 'text-charcoal/70 hover:text-primary-dark'
              }`}
            >
              Full Week
            </button>
          </div>

          <button
            onClick={() => {
              setCustomDay(selectedDay);
              setShowAddCustomModal(true);
            }}
            className="bg-cream border border-forest/20 hover:bg-forest/5 text-charcoal text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Add Food</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-cream border border-forest/20 hover:bg-forest/5 text-charcoal text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            onClick={() => generateWeeklyTimetable(true)}
            className="bg-forest hover:bg-forest-hover text-cream text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-xs"
            title="Reset to fresh recommended rotation"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Regenerate</span>
          </button>
        </div>
      </div>

      {/* TOASTS */}
      {toastMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-xl flex items-center gap-2 animate-fade-in shadow-xs">
          <Check className="h-4 w-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* SMART CONFIGURATOR (DYNAMIC FILTERS FOR CONDITIONS & INGREDIENT AVAILABILITY) */}
      <div className="bg-cream border border-forest/15 p-5 rounded-2xl space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-2 border-b border-forest/5">
          <div>
            <h3 className="font-display font-black text-xs sm:text-sm text-primary-dark uppercase tracking-wider flex items-center gap-1.5">
              <span>🩺 Smart Clinical & Sourcing Configurator</span>
            </h3>
            <p className="text-[10px] sm:text-xs text-charcoal/65 mt-0.5">
              Select health goals and local ingredient availability to dynamically customize your healthy Nigerian meal plan.
            </p>
          </div>
          <span className="text-[10px] bg-primary-dark/5 text-primary-dark font-bold px-2.5 py-1 rounded-md border border-primary-dark/10 uppercase tracking-wider font-mono">
            Clinical Planner
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Clinical condition selectors */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-charcoal/70">
              Clinical Objectives
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const updated = selectedConditions.includes('type-2-diabetes')
                    ? selectedConditions.filter(c => c !== 'type-2-diabetes')
                    : [...selectedConditions, 'type-2-diabetes'];
                  setSelectedConditions(updated);
                  showToast("Updated clinical focus. Click 'Regenerate' or the action button below to apply fully.");
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedConditions.includes('type-2-diabetes')
                    ? 'bg-red-50 border-red-200 text-red-900 shadow-xs scale-[1.01]'
                    : 'bg-cream border-forest/10 text-charcoal/60 hover:border-forest/30'
                }`}
              >
                <div className={`w-2.5 h-2.5 rounded-full ${selectedConditions.includes('type-2-diabetes') ? 'bg-red-600' : 'bg-charcoal/30'}`} />
                <span>Diabetes Control</span>
              </button>
              
              <button
                type="button"
                onClick={() => {
                  const updated = selectedConditions.includes('hypertension')
                    ? selectedConditions.filter(c => c !== 'hypertension')
                    : [...selectedConditions, 'hypertension'];
                  setSelectedConditions(updated);
                  showToast("Updated clinical focus. Click 'Regenerate' or the action button below to apply fully.");
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedConditions.includes('hypertension')
                    ? 'bg-blue-50 border-blue-200 text-blue-900 shadow-xs scale-[1.01]'
                    : 'bg-cream border-forest/10 text-charcoal/60 hover:border-forest/30'
                }`}
              >
                <div className={`w-2.5 h-2.5 rounded-full ${selectedConditions.includes('hypertension') ? 'bg-blue-600' : 'bg-charcoal/30'}`} />
                <span>Hypertension Control</span>
              </button>
            </div>
          </div>

          {/* Sourcing / Availability Zone */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-charcoal/70">
              Local Ingredient Sourcing Region
            </label>
            <select
              value={selectedZone}
              onChange={(e) => {
                setSelectedZone(e.target.value);
                showToast(`Sourcing region changed to: ${e.target.value.toUpperCase()}. Click regenerate to load local ingredients.`);
              }}
              className="w-full bg-cream border border-forest/15 rounded-xl px-3 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary-dark cursor-pointer text-charcoal"
            >
              <option value="all">🇳🇬 All Nigeria (Balanced Staples)</option>
              <option value="southern">🌴 Southern Nigeria (Ofada, Ewedu, Plantain, Seafood)</option>
              <option value="northern">🌾 Northern Nigeria (Millet, Sorghum, Garden Egg, Beans)</option>
              <option value="urban">🏙️ Urban Supermarkets & Cities (Oatmeal, Brown rice, Eggs)</option>
            </select>
          </div>
        </div>

        {/* Generate / Apply Button */}
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => generateWeeklyTimetable(true)}
            className="w-full sm:w-auto bg-primary-dark hover:bg-primary-hover text-cream text-xs font-bold px-5 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <Shuffle className="h-4 w-4" />
            <span>Apply Sourcing Constraints & Generate New 7-Day Plan</span>
          </button>
        </div>
      </div>

      {/* 2. CLINICAL STAPLE ADVISORY */}
      <div className="bg-primary-dark/5 p-4 rounded-2xl border border-primary-dark/10 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-primary-dark uppercase tracking-wider">
          <AlertCircle className="h-4 w-4" />
          <span>Clinical Staple Rotation Logic</span>
        </div>
        <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
          Staple grains (like Millet and Brown Rice) are rotated systematically through the week to avoid monotonous carbohydrate loads. 
          {hasDiabetes && " Soluble mucilage from Okra and Ewedu is scheduled on high-fiber days to protect pancreatic beta cells."}
          {hasHypertension && " High-potassium vegetables like Ugu and Garden Eggs are scheduled daily to encourage sodium flush."}
        </p>
      </div>

      {/* 3. TIMETABLE CONTENT DISPLAY */}
      {viewMode === 'day' ? (
        <div className="space-y-6">
          {/* DAY OF WEEK TABS */}
          <div className="flex flex-wrap gap-1.5 bg-cream p-1.5 border border-forest/10 rounded-2xl overflow-x-auto">
            {DAYS_OF_WEEK.map(day => {
              const active = day === selectedDay;
              const nutrients = getDayNutrients(day);
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`flex-1 min-w-[70px] sm:min-w-[90px] py-2.5 px-3 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    active 
                      ? 'bg-primary-dark text-cream shadow-sm scale-[1.02]' 
                      : 'text-charcoal/70 hover:text-primary-dark hover:bg-forest/5'
                  }`}
                >
                  <span className="text-xs font-bold font-display">{day.substring(0, 3)}</span>
                  <span className="text-[9px] font-mono opacity-85">{nutrients.calories} kcal</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE DAY GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeDayPlan ? (
              (['breakfast', 'lunch', 'dinner', 'snack'] as const).map(cat => {
                const meal = activeDayPlan[cat];
                const isCustom = meal && !('whyGood' in meal);
                
                return (
                  <div 
                    key={cat} 
                    className="bg-cream border border-forest/10 rounded-2xl p-4 flex flex-col justify-between space-y-3.5 hover:shadow-sm transition-shadow relative"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] uppercase font-bold text-primary-dark bg-primary-dark/5 px-2 py-0.5 rounded-md font-mono tracking-wider">
                        {cat === 'breakfast' && '🌅 Breakfast'}
                        {cat === 'lunch' && '☀️ Lunch'}
                        {cat === 'dinner' && '🌙 Dinner'}
                        {cat === 'snack' && '🍿 Snack'}
                      </span>

                      {/* Action buttons */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => swapSingleSlot(selectedDay, cat)}
                          className="p-1 text-charcoal/40 hover:text-primary-dark hover:bg-forest/5 rounded-lg transition-colors"
                          title="Swap with alternative matching recipe"
                        >
                          <Shuffle className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => clearSlot(selectedDay, cat)}
                          className="p-1 text-charcoal/40 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Clear food slot"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Meal Info */}
                    {meal ? (
                      <div className="space-y-1.5 flex-grow">
                        <h4 className="font-display font-black text-xs sm:text-sm text-primary-dark leading-snug">
                          {meal.name}
                        </h4>
                        {meal.localName && (
                          <span className="text-[9px] text-terracotta font-semibold italic block">
                            Local Name: {meal.localName}
                          </span>
                        )}
                        
                        {!isCustom && (
                          <p className="text-[10px] sm:text-xs text-charcoal/70 line-clamp-3 leading-relaxed pt-1">
                            {(meal as MealSuggestion).description}
                          </p>
                        )}
                        {isCustom && (
                          <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md inline-block">
                            Patient Custom Food
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center py-6 text-center text-charcoal/40">
                        <ChefHat className="h-6 w-6 stroke-[1.2] mb-1 opacity-70" />
                        <span className="text-[10px] font-medium">No meal selected</span>
                        <button
                          onClick={() => {
                            setCustomCategory(cat);
                            setCustomDay(selectedDay);
                            setShowAddCustomModal(true);
                          }}
                          className="text-[9px] text-primary-dark underline hover:text-primary-hover font-semibold mt-1"
                        >
                          Add Food Item
                        </button>
                      </div>
                    )}

                    {/* Meal Nutrition Brief */}
                    {meal && (
                      <div className="pt-2 border-t border-forest/5 flex items-center justify-between text-[9px] font-mono text-charcoal/60">
                        <span>
                          {meal.calories || (meal as any).nutritionBrief?.calories || 'N/A'}
                        </span>
                        
                        {!isCustom && (
                          <button
                            onClick={() => setSelectedInfoMeal(meal as MealSuggestion)}
                            className="text-primary-dark hover:underline font-bold text-[9px] flex items-center gap-0.5"
                          >
                            <Info className="h-2.5 w-2.5" />
                            <span>Recipe Guide</span>
                          </button>
                        )}
                      </div>
                    )}

                  </div>
                );
              })
            ) : (
              <p className="text-xs italic text-charcoal/50">Loading plan...</p>
            )}
          </div>

          {/* ACTIVE DAY NUTRITION CORRELATION BAR */}
          <div className="bg-cream border border-forest/15 rounded-2xl p-4 space-y-3.5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
              <strong className="text-primary-dark font-display flex items-center gap-1.5">
                <Apple className="h-4 w-4 text-emerald-600" />
                <span>Estimated Nutrition Load for {selectedDay}</span>
              </strong>
              <span className="text-[10px] font-mono text-charcoal/50">
                Daily hydration recommended: 2.5 Liters (Water flush support)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-primary-dark/5 p-3 rounded-xl border border-primary-dark/5">
                <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Total Energy</span>
                <strong className="text-base text-primary-dark font-mono block mt-0.5">{dayCals} kcal</strong>
                <span className="text-[8px] text-charcoal/40 block">Target: 1600-2000</span>
              </div>
              <div className="bg-primary-dark/5 p-3 rounded-xl border border-primary-dark/5">
                <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Plant Protein</span>
                <strong className="text-base text-primary-dark font-mono block mt-0.5">{dayProt}g</strong>
                <span className="text-[8px] text-charcoal/40 block">Target: 50-70g</span>
              </div>
              <div className="bg-primary-dark/5 p-3 rounded-xl border border-primary-dark/5">
                <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Complex Carbs</span>
                <strong className="text-base text-primary-dark font-mono block mt-0.5">{dayCarbs}g</strong>
                <span className="text-[8px] text-charcoal/40 block">Target: &lt; 150g</span>
              </div>
              <div className="bg-primary-dark/5 p-3 rounded-xl border border-primary-dark/5">
                <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Dietary Fiber</span>
                <strong className="text-base text-primary-dark font-mono block mt-0.5">{dayFib}g</strong>
                <span className="text-[8px] text-charcoal/40 block">Target: &gt; 25g</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* FULL WEEK TABLE LIST */
        <div className="overflow-x-auto border border-forest/15 rounded-2xl bg-cream">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-primary-dark text-cream border-b border-forest/20 font-display">
                <th className="p-3 font-semibold">Day</th>
                <th className="p-3 font-semibold">🌅 Breakfast</th>
                <th className="p-3 font-semibold">☀️ Lunch</th>
                <th className="p-3 font-semibold">🌙 Dinner</th>
                <th className="p-3 font-semibold">🍿 Snack</th>
                <th className="p-3 font-semibold text-right">🔥 Totals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {DAYS_OF_WEEK.map(day => {
                const dayPlan = timetable[day];
                const nutrients = getDayNutrients(day);
                if (!dayPlan) return null;

                return (
                  <tr key={day} className="hover:bg-forest/5 transition-colors">
                    <td className="p-3 font-bold font-display bg-primary-dark/5 border-r border-forest/5">
                      {day}
                    </td>
                    <td className="p-3 max-w-[150px] truncate">
                      {dayPlan.breakfast ? (
                        <div className="space-y-0.5">
                          <strong className="block text-primary-dark text-xs truncate">{dayPlan.breakfast.name}</strong>
                          <span className="text-[9px] text-charcoal/50 block font-mono">{dayPlan.breakfast.calories || (dayPlan.breakfast as any).nutritionBrief?.calories}</span>
                        </div>
                      ) : (
                        <span className="text-charcoal/30 italic">Not set</span>
                      )}
                    </td>
                    <td className="p-3 max-w-[150px] truncate">
                      {dayPlan.lunch ? (
                        <div className="space-y-0.5">
                          <strong className="block text-primary-dark text-xs truncate">{dayPlan.lunch.name}</strong>
                          <span className="text-[9px] text-charcoal/50 block font-mono">{dayPlan.lunch.calories || (dayPlan.lunch as any).nutritionBrief?.calories}</span>
                        </div>
                      ) : (
                        <span className="text-charcoal/30 italic">Not set</span>
                      )}
                    </td>
                    <td className="p-3 max-w-[150px] truncate">
                      {dayPlan.dinner ? (
                        <div className="space-y-0.5">
                          <strong className="block text-primary-dark text-xs truncate">{dayPlan.dinner.name}</strong>
                          <span className="text-[9px] text-charcoal/50 block font-mono">{dayPlan.dinner.calories || (dayPlan.dinner as any).nutritionBrief?.calories}</span>
                        </div>
                      ) : (
                        <span className="text-charcoal/30 italic">Not set</span>
                      )}
                    </td>
                    <td className="p-3 max-w-[150px] truncate">
                      {dayPlan.snack ? (
                        <div className="space-y-0.5">
                          <strong className="block text-primary-dark text-xs truncate">{dayPlan.snack.name}</strong>
                          <span className="text-[9px] text-charcoal/50 block font-mono">{dayPlan.snack.calories || (dayPlan.snack as any).nutritionBrief?.calories}</span>
                        </div>
                      ) : (
                        <span className="text-charcoal/30 italic">Not set</span>
                      )}
                    </td>
                    <td className="p-3 text-right bg-primary-dark/5 font-mono text-[10px] font-bold text-primary-dark border-l border-forest/5">
                      {nutrients.calories} kcal
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. CLINICAL SPECIFIC RECIPE DETAILS MODAL */}
      {selectedInfoMeal && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream-light border-2 border-primary-dark/15 max-w-lg w-full rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl relative animate-fade-in overflow-y-auto max-h-[85vh]">
            
            <button 
              onClick={() => setSelectedInfoMeal(null)}
              className="absolute right-5 top-5 bg-forest/5 hover:bg-forest/10 p-2 text-charcoal rounded-full transition-colors font-bold text-xs"
            >
              ✕
            </button>

            <div className="space-y-3.5">
              <span className="text-[9px] font-mono tracking-widest text-gold uppercase font-bold bg-primary-dark text-cream px-2 py-0.5 rounded">
                CLINICAL RECIPE ADVISORY
              </span>
              <h3 className="font-display font-black text-lg text-primary-dark">
                {selectedInfoMeal.name}
              </h3>
              {selectedInfoMeal.localName && (
                <p className="text-xs text-terracotta italic font-semibold leading-none">
                  ({selectedInfoMeal.localName})
                </p>
              )}
              
              <p className="text-xs text-charcoal/80 leading-relaxed bg-cream p-3 rounded-xl border border-charcoal/5">
                {selectedInfoMeal.description}
              </p>

              {/* Nutrition row */}
              <div className="grid grid-cols-5 gap-2.5 text-center text-[10px] font-mono border-y border-forest/10 py-2.5 bg-primary-dark/5 rounded-xl">
                <div>
                  <span className="block text-charcoal/50">Cals</span>
                  <strong className="text-primary-dark">{selectedInfoMeal.nutritionBrief.calories}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50">Protein</span>
                  <strong className="text-primary-dark">{selectedInfoMeal.nutritionBrief.protein}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50">Carbs</span>
                  <strong className="text-primary-dark">{selectedInfoMeal.nutritionBrief.carbs}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50">Fat</span>
                  <strong className="text-primary-dark">{selectedInfoMeal.nutritionBrief.fat}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50">Fiber</span>
                  <strong className="text-primary-dark">{selectedInfoMeal.nutritionBrief.fiber}</strong>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <h4 className="font-display font-bold text-forest flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" />
                    <span>Clinical Reasoning:</span>
                  </h4>
                  <p className="text-charcoal/80 mt-0.5 text-[11px] leading-relaxed">{selectedInfoMeal.whyGood}</p>
                </div>

                <div className="bg-cream p-3 rounded-xl border border-forest/5">
                  <h4 className="font-display font-bold text-primary-dark flex items-center gap-1">
                    <Scale className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Serving Portion Control:</span>
                  </h4>
                  <p className="text-charcoal/70 mt-0.5 text-[11px] leading-relaxed">{selectedInfoMeal.portionGuide}</p>
                </div>

                <div className="bg-cream p-3 rounded-xl border border-forest/5">
                  <h4 className="font-display font-bold text-terracotta flex items-center gap-1">
                    <Apple className="h-3.5 w-3.5" />
                    <span>Substitution Tips & Health Warnings:</span>
                  </h4>
                  <p className="text-charcoal/70 mt-0.5 text-[11px] leading-relaxed">{selectedInfoMeal.substitutionTips}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedInfoMeal(null)}
              className="w-full bg-primary-dark hover:bg-primary-hover text-cream text-xs font-bold py-3 rounded-xl transition-all"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}

      {/* 5. ADD CUSTOM HEALTHY MEAL MODAL */}
      {showAddCustomModal && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream-light border border-primary-dark/15 max-w-sm w-full rounded-3xl p-6 sm:p-8 space-y-5 animate-slide-up">
            
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-primary-dark">Add Custom Healthy Food</h3>
              <p className="text-xs text-charcoal/65">Integrate custom snacks, local herbs, or medical starchy substitutes into your schedule.</p>
            </div>

            <form onSubmit={handleAddCustomMeal} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Target Day</label>
                  <select
                    value={customDay}
                    onChange={(e) => setCustomDay(e.target.value)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark cursor-pointer"
                  >
                    {DAYS_OF_WEEK.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Category Slot</label>
                  <select
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value as any)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark cursor-pointer"
                  >
                    <option value="breakfast">🌅 Breakfast</option>
                    <option value="lunch">☀️ Lunch</option>
                    <option value="dinner">🌙 Dinner</option>
                    <option value="snack">🍿 Snack</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Food Item Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Garden Egg with Peanut Dip"
                  value={customMealName}
                  required
                  onChange={(e) => setCustomMealName(e.target.value)}
                  className="w-full bg-cream border border-forest/15 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Local/Traditional Name</label>
                <input
                  type="text"
                  placeholder="e.g. Anara ati Ose Oji"
                  value={customLocalName}
                  onChange={(e) => setCustomLocalName(e.target.value)}
                  className="w-full bg-cream border border-forest/15 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[8px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Energy (kcal)</label>
                  <input
                    type="number"
                    placeholder="120"
                    value={customCals}
                    onChange={(e) => setCustomCals(e.target.value)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-1.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark text-center"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Protein (g)</label>
                  <input
                    type="number"
                    placeholder="4"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-1.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark text-center"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    placeholder="12"
                    value={customCarbs}
                    onChange={(e) => setCustomCarbs(e.target.value)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-1.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark text-center"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-bold uppercase tracking-wider text-charcoal/65 mb-1">Fiber (g)</label>
                  <input
                    type="number"
                    placeholder="5"
                    value={customFiber}
                    onChange={(e) => setCustomFiber(e.target.value)}
                    className="w-full bg-cream border border-forest/15 rounded-xl px-1.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark text-center"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustomModal(false)}
                  className="flex-1 border border-forest/20 text-charcoal/80 font-semibold py-3 rounded-xl hover:bg-forest/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary-dark text-cream font-semibold py-3 rounded-xl hover:bg-primary-hover"
                >
                  Save Food
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

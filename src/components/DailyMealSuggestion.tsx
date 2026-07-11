/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ChefHat,
  Shuffle,
  Check,
  CheckCircle2,
  Sparkles,
  X,
  ChevronDown,
  ChevronUp,
  Apple,
  Heart,
  Activity,
  Flame,
  Scale
} from 'lucide-react';
import { UserProfile, MealSuggestion, MetricLog, MorningWellness } from '../types';
import { NIGERIAN_MEALS } from '../data/meals';
import { adjustMealsForWellness, AdjustedMeal } from '../utils/wellnessAdjuster';

interface DailyMealSuggestionProps {
  user: UserProfile;
  onAddLogDirect: (weight?: number, sugar?: number, systolic?: number, diastolic?: number, water?: number) => void;
  wellnessCheck?: MorningWellness | null;
}

interface DailyPlan {
  breakfast: AdjustedMeal | null;
  lunch: AdjustedMeal | null;
  dinner: AdjustedMeal | null;
  snack: AdjustedMeal | null;
}

export default function DailyMealSuggestion({ user, onAddLogDirect, wellnessCheck }: DailyMealSuggestionProps) {
  const [dailyPlan, setDailyPlan] = useState<DailyPlan>({
    breakfast: null,
    lunch: null,
    dinner: null,
    snack: null
  });

  const [eatenMeals, setEatenMeals] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nourish_eaten_meals_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [expandedMeal, setExpandedMeal] = useState<AdjustedMeal | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Filter recipes based on user health condition tags and active Morning Wellness Check
  const getMatchingRecipes = (category: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    const isGeneral = user.conditions.includes('none') || user.conditions.length === 0;
    const base = NIGERIAN_MEALS.filter(meal => {
      if (meal.category !== category) return false;
      if (isGeneral) return true;
      return meal.conditionsTargeted.some(c => user.conditions.includes(c));
    });

    if (wellnessCheck) {
      return adjustMealsForWellness(base, wellnessCheck.mood, wellnessCheck.energy);
    }
    return base as AdjustedMeal[];
  };

  // Generate recommendations
  const generatePlan = () => {
    const categories: ('breakfast' | 'lunch' | 'dinner' | 'snack')[] = ['breakfast', 'lunch', 'dinner', 'snack'];
    const newPlan: DailyPlan = { breakfast: null, lunch: null, dinner: null, snack: null };

    categories.forEach(cat => {
      const matches = getMatchingRecipes(cat);
      if (matches.length > 0) {
        let chosen = matches[0];
        if (wellnessCheck) {
          const badged = matches.filter(m => !!m.wellnessBadge);
          if (badged.length > 0 && Math.random() < 0.75) {
            chosen = badged[Math.floor(Math.random() * badged.length)];
          } else {
            chosen = matches[Math.floor(Math.random() * matches.length)];
          }
        } else {
          chosen = matches[Math.floor(Math.random() * matches.length)];
        }
        newPlan[cat] = chosen;
      }
    });

    setDailyPlan(newPlan);
    try {
      const todayStr = new Date().toDateString();
      localStorage.setItem('nourish_plan_date_v1', todayStr);
      localStorage.setItem('nourish_daily_plan_v1', JSON.stringify(newPlan));
    } catch (e) {}
  };

  // On mount or when user conditions or wellnessCheck changes
  useEffect(() => {
    const todayStr = new Date().toDateString();
    const savedPlanDate = localStorage.getItem('nourish_plan_date_v1');
    const savedPlan = localStorage.getItem('nourish_daily_plan_v1');

    let currentPlan: DailyPlan = { breakfast: null, lunch: null, dinner: null, snack: null };
    let hasLoadedSaved = false;

    if (savedPlanDate === todayStr && savedPlan) {
      try {
        currentPlan = JSON.parse(savedPlan);
        hasLoadedSaved = true;
      } catch (e) {}
    }

    if (!hasLoadedSaved) {
      // Generate standard plan
      const categories: ('breakfast' | 'lunch' | 'dinner' | 'snack')[] = ['breakfast', 'lunch', 'dinner', 'snack'];
      categories.forEach(cat => {
        const matches = getMatchingRecipes(cat);
        if (matches.length > 0) {
          const chosen = matches[Math.floor(Math.random() * matches.length)];
          currentPlan[cat] = chosen;
        }
      });
    }

    // Now, if there is a wellnessCheck, let's recalibrate any un-eaten slots in currentPlan!
    if (wellnessCheck) {
      const categories: ('breakfast' | 'lunch' | 'dinner' | 'snack')[] = ['breakfast', 'lunch', 'dinner', 'snack'];
      let changed = false;

      categories.forEach(cat => {
        const meal = currentPlan[cat];
        if (meal && !eatenMeals.includes(meal.name)) {
          const matches = getMatchingRecipes(cat);
          const badged = matches.filter(m => !!m.wellnessBadge);
          
          const currentAdjusted = matches.find(m => m.name === meal.name);
          if (currentAdjusted) {
            currentPlan[cat] = currentAdjusted;
            changed = true;
          }

          if (badged.length > 0) {
            const hasActiveBadge = currentPlan[cat]?.wellnessBadge;
            if (!hasActiveBadge) {
              const bestMatch = badged[0];
              currentPlan[cat] = bestMatch;
              changed = true;
            }
          }
        }
      });

      if (changed || !hasLoadedSaved) {
        setDailyPlan({ ...currentPlan });
        try {
          localStorage.setItem('nourish_plan_date_v1', todayStr);
          localStorage.setItem('nourish_daily_plan_v1', JSON.stringify(currentPlan));
        } catch (e) {}
      } else {
        setDailyPlan(currentPlan);
      }
    } else {
      setDailyPlan(currentPlan);
    }
  }, [user.conditions, wellnessCheck]);

  // Audio synthesize trigger for eaten confirmation
  const playEatenSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.1, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      // Play joyful medical success chime
      playTone(523.25, ctx.currentTime, 0.15); // C5
      playTone(659.25, ctx.currentTime + 0.10, 0.15); // E5
      playTone(783.99, ctx.currentTime + 0.20, 0.35); // G5
    } catch (e) {}
  };

  // Mark meal as eaten
  const toggleEaten = (mealName: string, category: string) => {
    let updated: string[];
    const isEaten = eatenMeals.includes(mealName);
    
    if (isEaten) {
      updated = eatenMeals.filter(m => m !== mealName);
    } else {
      updated = [...eatenMeals, mealName];
      playEatenSound();
      
      // Show success toast
      setToastMessage(`Excellent choice! ${mealName} logged to your daily wellness trackers.`);
      setTimeout(() => setToastMessage(''), 4000);

      // Secure callback to re-trigger state update in App/Dashboard securely
      onAddLogDirect(undefined, undefined, undefined, undefined, 0);
    }

    setEatenMeals(updated);
    try {
      localStorage.setItem('nourish_eaten_meals_v1', JSON.stringify(updated));
    } catch (e) {}
  };

  // Shuffle a single meal slot
  const shuffleMealSlot = (category: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    const matches = getMatchingRecipes(category);
    if (matches.length <= 1) {
      setToastMessage(`No alternative recipes found for this specific profile.`);
      setTimeout(() => setToastMessage(''), 3000);
      return;
    }

    // Get another meal that isn't the current one if possible
    const currentMealName = dailyPlan[category]?.name;
    const candidates = matches.filter(m => m.name !== currentMealName);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    const updatedPlan = { ...dailyPlan, [category]: chosen };
    setDailyPlan(updatedPlan);

    try {
      localStorage.setItem('nourish_daily_plan_v1', JSON.stringify(updatedPlan));
    } catch (e) {}

    setToastMessage(`Swapped to ${chosen.name}!`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Calculate daily totals for eaten meals
  const getEatenNutrients = () => {
    let totalCals = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFiber = 0;

    const allPlanMeals = [dailyPlan.breakfast, dailyPlan.lunch, dailyPlan.dinner, dailyPlan.snack].filter(Boolean) as MealSuggestion[];

    allPlanMeals.forEach(meal => {
      if (eatenMeals.includes(meal.name)) {
        try {
          totalCals += parseInt(meal.nutritionBrief.calories) || 0;
          totalProtein += parseInt(meal.nutritionBrief.protein) || 0;
          totalCarbs += parseInt(meal.nutritionBrief.carbs) || 0;
          totalFiber += parseInt(meal.nutritionBrief.fiber) || 0;
        } catch (e) {}
      }
    });

    return { totalCals, totalProtein, totalCarbs, totalFiber };
  };

  const { totalCals, totalProtein, totalCarbs, totalFiber } = getEatenNutrients();

  // Condition based messages
  const hasDiabetes = user.conditions.includes('type-2-diabetes');
  const hasHypertension = user.conditions.includes('hypertension');

  return (
    <div className="bg-cream-light p-6 sm:p-8 rounded-3xl border border-primary-dark/10 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-forest/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-forest/10 text-forest rounded-xl">
            <ChefHat className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-primary-dark">Your Daily Meal Recommendations</h2>
            <p className="text-xs text-charcoal/60">Culturally tailored meals calibrated for your conditions</p>
          </div>
        </div>

        <button
          onClick={generatePlan}
          className="text-xs bg-primary-dark text-cream hover:bg-primary-hover px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 shadow-xs"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Shuffle All</span>
        </button>
      </div>

      {/* Clinical Care Guide Callout */}
      {(hasDiabetes || hasHypertension) && (
        <div className="bg-primary-dark/5 p-4 rounded-2xl border border-primary-dark/10 text-xs leading-relaxed space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-primary-dark">
            <Activity className="h-4 w-4" />
            <span>Clinical Focus Guidelines</span>
          </div>
          <div className="text-charcoal/80 space-y-1">
            {hasDiabetes && (
              <p>
                • <strong>Diabetes Strategy:</strong> Portions are locked to under 50g of complex carbs. Soluble fiber (Okra, Oats, Beans) is emphasized to slow down postprandial blood sugar spikes.
              </p>
            )}
            {hasHypertension && (
              <p>
                • <strong>Hypertension Strategy:</strong> Low-sodium preparation is prioritized. Magnesium & potassium-rich whole grains (Millet, Sweet Potato, Ugu) are selected to optimize endothelial health.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Live Toasts */}
      {toastMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Meal Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Breakfast */}
        {dailyPlan.breakfast && (
          <MealCard 
            meal={dailyPlan.breakfast} 
            categoryLabel="🌅 Breakfast" 
            isEaten={eatenMeals.includes(dailyPlan.breakfast.name)}
            onToggleEaten={() => toggleEaten(dailyPlan.breakfast!.name, 'breakfast')}
            onShuffle={() => shuffleMealSlot('breakfast')}
            onExpand={() => setExpandedMeal(dailyPlan.breakfast)}
          />
        )}

        {/* Lunch */}
        {dailyPlan.lunch && (
          <MealCard 
            meal={dailyPlan.lunch} 
            categoryLabel="☀️ Lunch" 
            isEaten={eatenMeals.includes(dailyPlan.lunch.name)}
            onToggleEaten={() => toggleEaten(dailyPlan.lunch!.name, 'lunch')}
            onShuffle={() => shuffleMealSlot('lunch')}
            onExpand={() => setExpandedMeal(dailyPlan.lunch)}
          />
        )}

        {/* Dinner */}
        {dailyPlan.dinner && (
          <MealCard 
            meal={dailyPlan.dinner} 
            categoryLabel="🌙 Dinner" 
            isEaten={eatenMeals.includes(dailyPlan.dinner.name)}
            onToggleEaten={() => toggleEaten(dailyPlan.dinner!.name, 'dinner')}
            onShuffle={() => shuffleMealSlot('dinner')}
            onExpand={() => setExpandedMeal(dailyPlan.dinner)}
          />
        )}

        {/* Snack */}
        {dailyPlan.snack && (
          <MealCard 
            meal={dailyPlan.snack} 
            categoryLabel="🍿 Snack" 
            isEaten={eatenMeals.includes(dailyPlan.snack.name)}
            onToggleEaten={() => toggleEaten(dailyPlan.snack!.name, 'snack')}
            onShuffle={() => shuffleMealSlot('snack')}
            onExpand={() => setExpandedMeal(dailyPlan.snack)}
          />
        )}

      </div>

      {/* Completion Dashboard Progress */}
      {eatenMeals.length > 0 && (
        <div className="bg-cream p-4 rounded-2xl border border-forest/10 space-y-3.5">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-primary-dark font-display flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Today's Logged Nutritional Intake</span>
            </span>
            <span className="text-[10px] font-mono text-charcoal/50">
              {eatenMeals.length} / 4 meals registered
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="bg-primary-dark/5 p-2 rounded-xl">
              <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Calories</span>
              <strong className="text-sm text-primary-dark font-mono block mt-0.5">{totalCals} kcal</strong>
            </div>
            <div className="bg-primary-dark/5 p-2 rounded-xl">
              <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Protein</span>
              <strong className="text-sm text-primary-dark font-mono block mt-0.5">{totalProtein}g</strong>
            </div>
            <div className="bg-primary-dark/5 p-2 rounded-xl">
              <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Carbs</span>
              <strong className="text-sm text-primary-dark font-mono block mt-0.5">{totalCarbs}g</strong>
            </div>
            <div className="bg-primary-dark/5 p-2 rounded-xl">
              <span className="block text-[9px] text-charcoal/50 uppercase font-mono">Fiber</span>
              <strong className="text-sm text-primary-dark font-mono block mt-0.5">{totalFiber}g</strong>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Recipe Guidance Popup Modal */}
      {expandedMeal && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream-light border-2 border-primary-dark/15 max-w-lg w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative animate-fade-in overflow-y-auto max-h-[90vh]">
            
            <button 
              onClick={() => setExpandedMeal(null)}
              className="absolute right-5 top-5 p-1.5 text-charcoal/40 hover:text-primary-dark hover:bg-forest/5 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold bg-primary-dark text-cream px-2.5 py-1 rounded-md">
                  {expandedMeal.category.toUpperCase()} RECOMMENDATION
                </span>
                <h3 className="font-display font-black text-xl text-primary-dark mt-2">
                  {expandedMeal.name}
                </h3>
                <p className="text-xs text-terracotta italic font-semibold">
                  Local Traditional Name: {expandedMeal.localName}
                </p>
              </div>

              <p className="text-xs text-charcoal/80 leading-relaxed bg-cream p-4 rounded-xl border border-charcoal/5">
                {expandedMeal.description}
              </p>

              {expandedMeal.wellnessBadge && (
                <div className="bg-emerald-500/10 text-emerald-800 text-xs p-3.5 rounded-xl border border-emerald-500/20 space-y-1">
                  <strong className="block font-bold text-emerald-900 flex items-center gap-1.5">
                    {expandedMeal.wellnessBadge.text}
                  </strong>
                  <p className="text-[10px] text-charcoal/70 leading-relaxed">
                    {expandedMeal.wellnessBadge.explanation}
                  </p>
                </div>
              )}

              {/* Nutrition details bar */}
              <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-mono border-y border-forest/10 py-3 bg-primary-dark/5 rounded-xl px-2">
                <div>
                  <span className="block text-charcoal/50 mb-0.5">Calories</span>
                  <strong className="text-primary-dark text-xs">{expandedMeal.nutritionBrief.calories}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50 mb-0.5">Protein</span>
                  <strong className="text-primary-dark text-xs">{expandedMeal.nutritionBrief.protein}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50 mb-0.5">Carbs</span>
                  <strong className="text-primary-dark text-xs">{expandedMeal.nutritionBrief.carbs}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50 mb-0.5">Fat</span>
                  <strong className="text-primary-dark text-xs">{expandedMeal.nutritionBrief.fat}</strong>
                </div>
                <div>
                  <span className="block text-charcoal/50 mb-0.5">Fiber</span>
                  <strong className="text-primary-dark text-xs">{expandedMeal.nutritionBrief.fiber}</strong>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <h4 className="font-display font-bold text-forest flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span>Why It Supports Your Health:</span>
                  </h4>
                  <p className="text-charcoal/80 leading-relaxed mt-0.5">{expandedMeal.whyGood}</p>
                </div>

                <div className="bg-cream p-3 rounded-xl border border-forest/5">
                  <h4 className="font-display font-bold text-primary-dark flex items-center gap-1">
                    <Scale className="h-4 w-4 text-emerald-600" />
                    <span>Clinical Portion Guide:</span>
                  </h4>
                  <p className="text-charcoal/70 leading-relaxed mt-0.5 text-[11px]">{expandedMeal.portionGuide}</p>
                </div>

                <div className="bg-cream p-3 rounded-xl border border-forest/5">
                  <h4 className="font-display font-bold text-terracotta flex items-center gap-1">
                    <Apple className="h-4 w-4" />
                    <span>Substitution Tips & Advice:</span>
                  </h4>
                  <p className="text-charcoal/70 leading-relaxed mt-0.5 text-[11px]">{expandedMeal.substitutionTips}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  toggleEaten(expandedMeal.name, expandedMeal.category);
                  setExpandedMeal(null);
                }}
                className="w-full bg-primary-dark hover:bg-primary-hover text-cream text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Check className="h-4 w-4" />
                <span>
                  {eatenMeals.includes(expandedMeal.name) 
                    ? 'Remove from Eaten Log' 
                    : 'Mark as Eaten & Log Nutrition'}
                </span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

interface MealCardProps {
  meal: AdjustedMeal;
  categoryLabel: string;
  isEaten: boolean;
  onToggleEaten: () => void;
  onShuffle: () => void;
  onExpand: () => void;
}

function MealCard({ meal, categoryLabel, isEaten, onToggleEaten, onShuffle, onExpand }: MealCardProps) {
  return (
    <div className={`bg-cream border rounded-2xl p-4.5 space-y-4 flex flex-col justify-between transition-all ${
      isEaten ? 'border-emerald-300 bg-emerald-50/10' : 'border-forest/5 hover:shadow-xs'
    }`}>
      <div className="space-y-2.5">
        
        {/* Card Header row */}
        <div className="flex justify-between items-start gap-1">
          <div className="flex flex-col gap-1 items-start">
            <span className="text-[10px] uppercase font-bold text-primary-dark bg-primary-dark/10 px-2.5 py-0.5 rounded-full font-display">
              {categoryLabel}
            </span>
            {meal.wellnessBadge && (
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[9px] font-bold mt-1 shadow-2xs border ${
                meal.wellnessBadge.type === 'success' ? 'bg-emerald-500/10 text-emerald-800 border-emerald-200' :
                meal.wellnessBadge.type === 'warning' ? 'bg-amber-500/10 text-amber-800 border-amber-200' :
                meal.wellnessBadge.type === 'energy' ? 'bg-amber-500/10 text-amber-900 border-amber-300 font-extrabold animate-pulse' :
                meal.wellnessBadge.type === 'primary' ? 'bg-primary-dark/10 text-primary-dark border-primary-dark/15' :
                'bg-blue-500/10 text-blue-800 border-blue-200'
              }`} title={meal.wellnessBadge.explanation}>
                {meal.wellnessBadge.text}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onShuffle();
            }}
            className="p-1.5 text-charcoal/40 hover:text-primary-dark hover:bg-primary-dark/5 rounded-lg transition-colors"
            title="Get different suggestion"
          >
            <Shuffle className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Meal Info */}
        <div className="space-y-0.5 cursor-pointer" onClick={onExpand}>
          <div className="flex items-baseline gap-1.5">
            <h4 className="font-display font-bold text-sm text-primary-dark hover:underline leading-snug">
              {meal.name}
            </h4>
          </div>
          <span className="text-[10px] text-terracotta italic font-semibold block leading-none">
            {meal.localName}
          </span>
          <p className="text-[11px] text-charcoal/65 leading-relaxed mt-1.5 line-clamp-2">
            {meal.description}
          </p>
        </div>

      </div>

      {/* Footer controls & small brief */}
      <div className="pt-3 border-t border-forest/5 flex justify-between items-center gap-2">
        <span className="text-[10px] font-mono text-primary-dark bg-primary-dark/5 px-2 py-0.5 rounded">
          {meal.nutritionBrief.calories}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onExpand}
            className="text-[10px] text-primary-dark/60 hover:text-primary-dark font-bold px-2 py-1.5 transition-colors"
          >
            Recipe Info
          </button>

          <button
            onClick={onToggleEaten}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all ${
              isEaten 
                ? 'bg-emerald-600 text-cream' 
                : 'bg-primary-dark/5 text-primary-dark hover:bg-primary-dark/10'
            }`}
          >
            {isEaten ? (
              <>
                <Check className="h-3 w-3" />
                <span>Eaten</span>
              </>
            ) : (
              <span>Log Eaten</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

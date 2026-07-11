/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealSuggestion, WellnessMood, WellnessEnergy } from '../types';

export interface AdjustedMeal extends MealSuggestion {
  wellnessBadge?: {
    text: string;
    type: 'success' | 'warning' | 'info' | 'primary' | 'energy';
    explanation: string;
  };
}

export function adjustMealsForWellness(
  meals: MealSuggestion[],
  mood?: WellnessMood,
  energy?: WellnessEnergy
): AdjustedMeal[] {
  if (!mood || !energy) {
    return meals as AdjustedMeal[];
  }

  return meals.map(meal => {
    const adjusted: AdjustedMeal = { ...meal };

    // 1. STRESSED MOOD (Wahala) -> Focus on calming, low-sodium, vascular health, hydration, herbs
    if (mood === 'stressed') {
      if (meal.name.includes("Scent Leaf") || meal.name.includes("Tea")) {
        adjusted.wellnessBadge = {
          text: "🍃 Stress Relief Hero",
          type: 'success',
          explanation: "Herbal scent leaves are rich in calm-inducing minerals to relieve cortisol tension."
        };
      } else if (meal.name.includes("Pepper Soup")) {
        adjusted.wellnessBadge = {
          text: "🍵 Vascular Calm",
          type: 'info',
          explanation: "Light anti-inflammatory warm broth loaded with spices to support vessel relaxation."
        };
      } else if (meal.conditionsTargeted.includes("hypertension")) {
        adjusted.wellnessBadge = {
          text: "❤️ Heart Shield",
          type: 'primary',
          explanation: "Low-sodium, potassium-rich local ingredients to naturally lower arterial pressure."
        };
      }
    }

    // 2. UNWELL MOOD (Mẹrun-mẹrun) -> Focus on easy-to-digest, vitamin-dense, warm, comforting
    else if (mood === 'unwell') {
      if (meal.name.includes("Pepper Soup")) {
        adjusted.wellnessBadge = {
          text: "🩺 Revitalizing Soup",
          type: 'warning',
          explanation: "Incredibly light, easy to digest, and packed with therapeutic native spices."
        };
      } else if (meal.name.includes("Porridge") || meal.name.includes("Pap") || meal.name.includes("Moin Moin")) {
        adjusted.wellnessBadge = {
          text: "🥣 Soft Comfort Food",
          type: 'info',
          explanation: "Soft, steam-cooked texture that is gentle on your system while restoring key vitamins."
        };
      } else if (meal.name.includes("Scent Leaf")) {
        adjusted.wellnessBadge = {
          text: "🌱 Restorative Sip",
          type: 'success',
          explanation: "Scent leaf and ginger tea aids gut motility and boosts natural immune response."
        };
      }
    }

    // 3. SLUGGISH MOOD (Aira-lọlọ) / LOW ENERGY -> Focus on high fiber, complex carbs for slow energy release
    else if (mood === 'sluggish' || energy === 'low') {
      if (meal.name.includes("Ofada") || meal.name.includes("Brown Rice")) {
        adjusted.wellnessBadge = {
          text: "⚡ Slow-Burn Energy",
          type: 'energy',
          explanation: "Unpolished brown Ofada rice releases clean glucose slowly, preventing crashes."
        };
      } else if (meal.name.includes("Beans") || meal.name.includes("Plantain")) {
        adjusted.wellnessBadge = {
          text: "🔋 Stamina Booster",
          type: 'energy',
          explanation: "Packed with fiber and green plantain resistant starch to rebuild energy levels."
        };
      } else if (meal.name.includes("Scent Leaf") || meal.name.includes("Ginger")) {
        adjusted.wellnessBadge = {
          text: "🔥 Alertness Brew",
          type: 'success',
          explanation: "Ginger infusion provides a natural thermodynamic alertness boost with zero blood sugar spikes."
        };
      } else if (meal.name.includes("Oatmeal")) {
        adjusted.wellnessBadge = {
          text: "🌾 Fatigue Fighter",
          type: 'info',
          explanation: "Whole-grain beta-glucans provide hours of clean, steady metabolic stamina."
        };
      }
    }

    // 4. HIGH ENERGY -> Focus on hearty, high-protein muscle and stamina maintenance
    else if (energy === 'high') {
      if (meal.name.includes("Croaker") || meal.name.includes("Fish") || meal.name.includes("Egg White")) {
        adjusted.wellnessBadge = {
          text: "💪 High Protein Fuel",
          type: 'primary',
          explanation: "Excellent whole protein profiles to support active vascular repair and muscle tone."
        };
      } else if (meal.name.includes("Ofada") || meal.name.includes("Amala") || meal.name.includes("Beans")) {
        adjusted.wellnessBadge = {
          text: "🏋️ Active Stamina",
          type: 'info',
          explanation: "Provides the rich, complex-carbohydrate baseline needed to fuel high physical exertion."
        };
      }
    }

    // 5. EXCELLENT / CALM -> Default nice positive affirmations
    else if (mood === 'excellent') {
      adjusted.wellnessBadge = {
        text: "✨ Perfect Match",
        type: 'success',
        explanation: "Maintains your peak energy levels with balanced low-GI local superfoods."
      };
    } else if (mood === 'calm') {
      adjusted.wellnessBadge = {
        text: "🧘 Balanced Harmony",
        type: 'info',
        explanation: "Gentle therapeutic ingredients aligned perfectly with your stable baseline."
      };
    }

    return adjusted;
  }).sort((a, b) => {
    const aHasBadge = !!a.wellnessBadge;
    const bHasBadge = !!b.wellnessBadge;
    if (aHasBadge && !bHasBadge) return -1;
    if (!aHasBadge && bHasBadge) return 1;

    if (a.wellnessBadge && b.wellnessBadge) {
      if (mood === 'stressed' && a.wellnessBadge.text.includes("Stress")) return -1;
      if (mood === 'stressed' && b.wellnessBadge.text.includes("Stress")) return 1;
      if (mood === 'unwell' && a.wellnessBadge.text.includes("Restorative")) return -1;
      if (mood === 'unwell' && b.wellnessBadge.text.includes("Restorative")) return 1;
      if ((mood === 'sluggish' || energy === 'low') && a.wellnessBadge.type === 'energy') return -1;
      if ((mood === 'sluggish' || energy === 'low') && b.wellnessBadge.type === 'energy') return 1;
    }

    return 0;
  });
}

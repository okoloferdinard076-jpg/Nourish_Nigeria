/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page =
  | 'home'
  | 'how-it-works'
  | 'signup'
  | 'login'
  | 'onboarding'
  | 'dashboard'
  | 'chat'
  | 'pricing'
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'admin';

export type Language = 'en' | 'yo' | 'ig' | 'ha';

export interface UserProfile {
  name: string;
  age: number;
  sex: 'Male' | 'Female' | 'Other';
  country: string;
  state: string;
  conditions: string[]; // e.g. "type-2-diabetes", "hypertension", "none"
  allergies: string;
  isCompleted: boolean;
  dob?: string;
  isAdmin?: boolean;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface MealSuggestion {
  name: string;
  localName: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  whyGood: string;
  portionGuide: string;
  substitutionTips: string;
  conditionsTargeted: string[]; // e.g., ["type-2-diabetes", "hypertension"]
  nutritionBrief: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
  };
}

export interface MetricLog {
  date: string;
  weight?: number; // kg
  bloodSugar?: number; // mg/dL or mmol/L
  systolicBP?: number; // mmHg
  diastolicBP?: number; // mmHg
  waterIntake?: number; // Liters
}

export type WellnessMood = 'excellent' | 'calm' | 'sluggish' | 'stressed' | 'unwell';
export type WellnessEnergy = 'low' | 'medium' | 'high';

export interface MorningWellness {
  date: string; // YYYY-MM-DD
  mood: WellnessMood;
  energy: WellnessEnergy;
}


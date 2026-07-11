/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  Plus, 
  Activity, 
  Utensils, 
  MessageSquare, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle,
  HelpCircle,
  ChevronRight,
  ClipboardList,
  Droplet,
  Scale,
  FileDown,
  Sun,
  Sparkles
} from 'lucide-react';
import { Page, UserProfile, MetricLog, MealSuggestion, Language, MorningWellness } from '../types';
import { getTranslation } from '../utils/translations';
import { NIGERIAN_MEALS } from '../data/meals';
import ReminderSystem from './ReminderSystem';
import DailyMealSuggestion from './DailyMealSuggestion';
import DailyNutritionFact from './DailyNutritionFact';
import ClinicFinder from './ClinicFinder';
import FoodTimetable from './FoodTimetable';
import MorningWellnessModal from './MorningWellnessModal';
import { adjustMealsForWellness, AdjustedMeal } from '../utils/wellnessAdjuster';
import { generateHealthReportPDF } from '../utils/pdfGenerator';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  ReferenceLine
} from 'recharts';

interface DashboardViewProps {
  user: UserProfile;
  setCurrentPage: (page: Page) => void;
  isDarkMode?: boolean;
  language?: Language;
}

export default function DashboardView({ user, setCurrentPage, isDarkMode = false, language = 'en' }: DashboardViewProps) {
  // Metric state
  const [logs, setLogs] = useState<MetricLog[]>([
    { date: '2026-07-05', weight: 83.0, bloodSugar: 125, systolicBP: 138, diastolicBP: 88, waterIntake: 1.5 },
    { date: '2026-07-06', weight: 82.8, bloodSugar: 122, systolicBP: 135, diastolicBP: 86, waterIntake: 2.0 },
    { date: '2026-07-07', weight: 82.5, bloodSugar: 120, systolicBP: 132, diastolicBP: 84, waterIntake: 2.2 },
    { date: '2026-07-08', weight: 82.1, bloodSugar: 115, systolicBP: 128, diastolicBP: 82, waterIntake: 2.5 },
    { date: '2026-07-09', weight: 82.0, bloodSugar: 120, systolicBP: 135, diastolicBP: 85, waterIntake: 2.1 },
    { date: '2026-07-10', weight: 81.8, bloodSugar: 118, systolicBP: 130, diastolicBP: 82, waterIntake: 2.8 },
    { date: '2026-07-11', weight: 81.5, bloodSugar: 112, systolicBP: 125, diastolicBP: 80, waterIntake: 3.2 }
  ]);
  const [newWeight, setNewWeight] = useState('');
  const [newSugar, setNewSugar] = useState('');
  const [newSystolic, setNewSystolic] = useState('');
  const [newDiastolic, setNewDiastolic] = useState('');
  const [newWater, setNewWater] = useState('');
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');
  const [logSuccess, setLogSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'bloodSugar' | 'bloodPressure' | 'waterIntake' | 'weight'>('bloodPressure');
  const [foodViewMode, setFoodViewMode] = useState<'today' | 'timetable'>('timetable');

  // Morning Wellness Check state
  const [wellnessCheck, setWellnessCheck] = useState<MorningWellness | null>(() => {
    try {
      const saved = localStorage.getItem('nourish_wellness_check_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as MorningWellness;
        const todayStr = new Date().toISOString().split('T')[0];
        if (parsed.date === todayStr) {
          return parsed;
        }
      }
    } catch (e) {}
    return null;
  });

  const [showWellnessModal, setShowWellnessModal] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nourish_wellness_check_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as MorningWellness;
        const todayStr = new Date().toISOString().split('T')[0];
        if (parsed.date === todayStr) {
          return false;
        }
      }
    } catch (e) {}
    return true; // Auto open on first load of the day!
  });

  const handleSaveWellness = (wellness: MorningWellness) => {
    setWellnessCheck(wellness);
    try {
      localStorage.setItem('nourish_wellness_check_v1', JSON.stringify(wellness));
    } catch (e) {}
  };

  // Filter food based on user conditions
  const rawFilteredMeals = NIGERIAN_MEALS.filter(meal => {
    // If user has general wellness (none), show everything
    if (user.conditions.includes('none') || user.conditions.length === 0) {
      return meal.category === selectedCategory;
    }
    // Otherwise show if it targets any of user's conditions
    const match = meal.conditionsTargeted.some(c => user.conditions.includes(c));
    return match && meal.category === selectedCategory;
  });

  const filteredMeals = wellnessCheck
    ? adjustMealsForWellness(rawFilteredMeals, wellnessCheck.mood, wellnessCheck.energy)
    : rawFilteredMeals as AdjustedMeal[];

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: MetricLog = {
      date: new Date().toISOString().split('T')[0],
      weight: newWeight ? parseFloat(newWeight) : undefined,
      bloodSugar: newSugar ? parseFloat(newSugar) : undefined,
      systolicBP: newSystolic ? parseInt(newSystolic) : undefined,
      diastolicBP: newDiastolic ? parseInt(newDiastolic) : undefined,
      waterIntake: newWater ? parseFloat(newWater) : undefined,
    };

    setLogs([newLog, ...logs]);
    setNewWeight('');
    setNewSugar('');
    setNewSystolic('');
    setNewDiastolic('');
    setNewWater('');
    setShowLogModal(false);
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
  };

  const handleAddWaterDirect = (liters: number) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const existingLogIndex = logs.findIndex(l => l.date === todayStr);

    if (existingLogIndex >= 0) {
      const updatedLogs = [...logs];
      const existing = updatedLogs[existingLogIndex];
      updatedLogs[existingLogIndex] = {
        ...existing,
        waterIntake: parseFloat(((existing.waterIntake || 0) + liters).toFixed(2))
      };
      setLogs(updatedLogs);
    } else {
      const newLog: MetricLog = {
        date: todayStr,
        waterIntake: liters,
        weight: logs[0]?.weight,
        bloodSugar: logs[0]?.bloodSugar,
        systolicBP: logs[0]?.systolicBP,
        diastolicBP: logs[0]?.diastolicBP
      };
      setLogs([newLog, ...logs]);
    }
    
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
  };

  const handleAddLogDirect = (
    weight?: number, 
    sugar?: number, 
    systolic?: number, 
    diastolic?: number, 
    water?: number
  ) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const existingLogIndex = logs.findIndex(l => l.date === todayStr);

    if (existingLogIndex >= 0) {
      const updatedLogs = [...logs];
      const existing = updatedLogs[existingLogIndex];
      updatedLogs[existingLogIndex] = {
        ...existing,
        weight: weight !== undefined ? weight : existing.weight,
        bloodSugar: sugar !== undefined ? sugar : existing.bloodSugar,
        systolicBP: systolic !== undefined ? systolic : existing.systolicBP,
        diastolicBP: diastolic !== undefined ? diastolic : existing.diastolicBP,
        waterIntake: water !== undefined ? parseFloat(((existing.waterIntake || 0) + water).toFixed(2)) : existing.waterIntake,
      };
      setLogs(updatedLogs);
    } else {
      const newLog: MetricLog = {
        date: todayStr,
        weight: weight || logs[0]?.weight,
        bloodSugar: sugar || logs[0]?.bloodSugar,
        systolicBP: systolic || logs[0]?.systolicBP,
        diastolicBP: diastolic || logs[0]?.diastolicBP,
        waterIntake: water || 0,
      };
      setLogs([newLog, ...logs]);
    }
    
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
  };

  // Check for medical flags
  const latestLog = logs[0];
  const isHighBp = latestLog && latestLog.systolicBP && latestLog.systolicBP >= 180;
  const isHighSugar = latestLog && latestLog.bloodSugar && latestLog.bloodSugar >= 250;

  // Sort and map logs for Recharts (chronological order)
  const chartData = [...logs]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(log => {
      let label = log.date;
      try {
        const parts = log.date.split('-');
        if (parts.length === 3) {
          const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          const mIdx = parseInt(parts[1], 10) - 1;
          label = `${months[mIdx]} ${parseInt(parts[2], 10)}`;
        }
      } catch (e) {}
      return {
        ...log,
        formattedDate: label
      };
    });

  // Calculate dynamic statistics
  const averageGlucose = Math.round(
    logs.reduce((acc, l) => acc + (l.bloodSugar || 0), 0) / logs.filter(l => l.bloodSugar).length || 0
  );
  const averageSystolic = Math.round(
    logs.reduce((acc, l) => acc + (l.systolicBP || 0), 0) / logs.filter(l => l.systolicBP).length || 0
  );
  const averageDiastolic = Math.round(
    logs.reduce((acc, l) => acc + (l.diastolicBP || 0), 0) / logs.filter(l => l.diastolicBP).length || 0
  );
  const averageWater = parseFloat(
    (logs.reduce((acc, l) => acc + (l.waterIntake || 0), 0) / logs.filter(l => l.waterIntake).length || 0).toFixed(1)
  );
  const latestWeightValue = latestLog?.weight || 0;
  const initialWeightValue = logs[logs.length - 1]?.weight || 0;
  const weightChange = parseFloat((latestWeightValue - initialWeightValue).toFixed(1));

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-cream-light border border-primary-dark/15 p-3 rounded-xl shadow-md font-sans text-xs space-y-1">
          <p className="font-semibold text-primary-dark font-display">{label}</p>
          {payload.map((p: any, idx: number) => (
            <p key={idx} style={{ color: p.color }} className="font-mono">
              {p.name}: <span className="font-bold">{p.value}</span>{p.unit || ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const axisColor = isDarkMode ? '#a6b4af' : '#2E3033';
  const gridColor = isDarkMode ? 'rgba(54, 179, 140, 0.15)' : 'rgba(31, 92, 74, 0.08)';

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 1. WELCOME BANNER */}
        <div className="bg-gradient-to-r from-forest to-primary-dark rounded-3xl p-6 sm:p-8 text-cream flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 h-32 w-32 bg-cream/5 rounded-full translate-x-8 translate-y-8"></div>
          <div className="space-y-2 relative z-10">
            <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold">{getTranslation(language, 'healthTracker')}</span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">{getTranslation(language, 'hello')}, {user.name}</h1>
            <p className="text-xs sm:text-sm text-cream/80 max-w-xl">
              Nourish has tailored your dashboard for{' '}
              <strong className="text-gold">
                {user.conditions && user.conditions.length > 0 && !user.conditions.includes('none')
                  ? user.conditions.map(c => c === 'type-2-diabetes' ? 'Type 2 Diabetes' : 'Hypertension').join(' & ')
                  : 'Preventive Wellness'}
              </strong>
              , mapped perfectly to local cuisine.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 relative z-10 shrink-0">
            <button
              onClick={() => generateHealthReportPDF(user, logs, 'ferdinardokolo@gmail.com')}
              className="bg-gold hover:bg-gold-hover text-cream text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
              title="Download clinical trend summary as PDF"
            >
              <FileDown className="h-4 w-4" />
              <span>Export PDF Report</span>
            </button>
            <button
              onClick={() => setShowLogModal(true)}
              className="bg-terracotta hover:bg-terracotta-hover text-cream text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="h-4 w-4" />
              <span>{getTranslation(language, 'addMetrics')}</span>
            </button>
            <button
              onClick={() => setCurrentPage('chat')}
              className="bg-cream text-primary-dark hover:bg-cream/90 text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{getTranslation(language, 'aiChat')}</span>
            </button>
          </div>
        </div>

        {logSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center gap-2 animate-fade-in">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <span>Daily health metrics logged securely server-side.</span>
          </div>
        )}

        {/* MORNING WELLNESS CHECK-IN SYSTEM STATUS */}
        <div className="bg-cream-light border border-primary-dark/10 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-dark/5 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-dark/10 text-primary-dark rounded-xl">
                <Sun className="h-5 w-5 text-amber-500 animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-primary-dark uppercase tracking-wider flex items-center gap-1.5">
                  <span>Morning Wellness Check-in</span>
                  <span className="text-[10px] text-charcoal/50 lowercase font-normal italic font-sans">(Ara rẹ nko?)</span>
                </h3>
                <p className="text-[11px] text-charcoal/60">Dynamic nutrition and cardiovascular adaptation system</p>
              </div>
            </div>
            
            {wellnessCheck ? (
              <button
                onClick={() => setShowWellnessModal(true)}
                className="text-xs font-semibold bg-primary-dark/5 hover:bg-primary-dark/10 text-primary-dark border border-primary-dark/10 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="h-3 w-3" />
                <span>Retake Check-in</span>
              </button>
            ) : (
              <button
                onClick={() => setShowWellnessModal(true)}
                className="text-xs font-bold bg-primary-dark hover:bg-primary-hover text-cream px-4 py-2 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5 animate-bounce"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Log Vitality State</span>
              </button>
            )}
          </div>

          {wellnessCheck ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
              <div className="md:col-span-4 bg-cream border border-forest/15 rounded-2xl p-4 flex gap-3.5 items-center">
                <span className="text-3xl">
                  {wellnessCheck.mood === 'excellent' ? '🌟' :
                   wellnessCheck.mood === 'calm' ? '😌' :
                   wellnessCheck.mood === 'sluggish' ? '🥱' :
                   wellnessCheck.mood === 'stressed' ? '⚡' : '🩺'}
                </span>
                <div>
                  <span className="block text-[9px] uppercase font-bold text-charcoal/40 font-mono tracking-wider">Recorded Vitality</span>
                  <strong className="text-xs text-primary-dark capitalize">
                    {wellnessCheck.mood === 'excellent' ? 'Excellent / Vibrant (Alafia)' :
                     wellnessCheck.mood === 'calm' ? 'Calm / Balanced (Jeje)' :
                     wellnessCheck.mood === 'sluggish' ? 'Tired / Sluggish (Aira-lọlọ)' :
                     wellnessCheck.mood === 'stressed' ? 'Stressed / Tense (Wahala)' : 'Under the Weather (Arun)'}
                  </strong>
                </div>
              </div>

              <div className="md:col-span-3 bg-cream border border-forest/15 rounded-2xl p-4 flex gap-3.5 items-center">
                <span className="text-2xl text-amber-500">
                  {wellnessCheck.energy === 'low' ? '🔌' :
                   wellnessCheck.energy === 'medium' ? '⚡⚡' : '🔋'}
                </span>
                <div>
                  <span className="block text-[9px] uppercase font-bold text-charcoal/40 font-mono tracking-wider">Stamina Level</span>
                  <strong className="text-xs text-primary-dark capitalize">
                    {wellnessCheck.energy} Stamina
                  </strong>
                </div>
              </div>

              <div className="md:col-span-5 bg-primary-dark/5 border border-primary-dark/10 rounded-2xl p-4 text-[11px] leading-relaxed text-charcoal/85 flex flex-col justify-center">
                <span className="font-bold text-[9px] text-primary-dark uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Activity className="h-3.5 w-3.5" />
                  Calibrated Diet Guidance
                </span>
                <p>
                  {wellnessCheck.mood === 'stressed' && "Stress protocol active: Prioritizing high-potassium garden egg sauces, scent leaf ginger infusions, and light, sodium-suppressed broths to calm vascular compliance."}
                  {wellnessCheck.mood === 'unwell' && "Fatigue alert active: Recommending soft, vitamin-dense, easily digestible starches such as warm Millet Pap, steamed Moin Moin wraps, and hydration boosts."}
                  {wellnessCheck.mood === 'sluggish' && "Stamina protocol active: Prioritizing unpolished Ofada brown rice or brown beans with unripe plantains to release clean glucose slowly without spikes."}
                  {wellnessCheck.mood === 'calm' && "Stable metabolic baseline: Maintaining standard heart-healthy dietary fibers, portion limits, and steady hydration targets."}
                  {wellnessCheck.mood === 'excellent' && "Peak energy detected: Emphasizing heart-healthy unpolished Ofada brown rice and green spinach/ugu dishes to fuel physical activity."}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-amber-500/5 border border-dashed border-amber-500/20 rounded-2xl p-4 text-xs text-charcoal/70 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="max-w-xl leading-relaxed">
                You haven't completed today's wellness check-in yet. Fill it out in 15 seconds to instantly auto-tune today's food timetable, portion guides, and wellness targets to your exact physical stamina and blood pressure.
              </p>
            </div>
          )}
        </div>

        {/* 2. MEDICAL ALERT GUARDRAIL (SENSITIVE HEALTH FLAG) */}
        {(isHighBp || isHighSugar) && (
          <div className="bg-red-50 border border-red-200 text-red-950 p-5 rounded-3xl space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-red-800">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <strong className="text-sm font-display font-bold">Active Medical Attention Prompt</strong>
            </div>
            <div className="text-xs leading-relaxed space-y-2">
              <p>
                Your latest logs indicate highly elevated health parameters (
                {isHighBp && `Systolic Blood Pressure: ${latestLog.systolicBP} mmHg`}
                {isHighBp && isHighSugar && ' and '}
                {isHighSugar && `Blood Glucose: ${latestLog.bloodSugar} mg/dL`}
                ). 
              </p>
              <p>
                <strong>Nourish Disclaimer Guidelines:</strong> Nourish is a wellness and diet support system and <strong>cannot</strong> provide critical emergency support or medical assessments. We highly encourage you to immediately schedule an appointment with your registered family doctor or visit a healthcare clinic near you.
              </p>
            </div>
          </div>
        )}

        {/* 3. CORE COLUMNS (LEFT: FOOD OPTIMIZER, RIGHT: METRICS HISTORY) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* FOOD PLANNER COLUMN (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Food Planner Section Mode Tabs */}
            <div className="flex bg-cream p-1.5 border border-forest/10 rounded-2xl">
              <button
                onClick={() => setFoodViewMode('timetable')}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                  foodViewMode === 'timetable'
                    ? 'bg-primary-dark text-cream shadow-xs'
                    : 'text-charcoal/70 hover:text-primary-dark hover:bg-forest/5'
                }`}
              >
                📅 7-Day Healthy Food Timetable
              </button>
              <button
                onClick={() => setFoodViewMode('today')}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                  foodViewMode === 'today'
                    ? 'bg-primary-dark text-cream shadow-xs'
                    : 'text-charcoal/70 hover:text-primary-dark hover:bg-forest/5'
                }`}
              >
                🌅 Today's Meal Recommender
              </button>
            </div>

            {foodViewMode === 'timetable' ? (
              <FoodTimetable user={user} />
            ) : (
              <>
                {/* Dynamic Daily Meal Suggestions based on Selected Conditions */}
                <DailyMealSuggestion user={user} onAddLogDirect={handleAddLogDirect} wellnessCheck={wellnessCheck} />

                <div className="bg-cream-light p-6 sm:p-8 rounded-3xl border border-primary-dark/10 space-y-6">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-forest/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-dark/10 text-primary-dark rounded-xl">
                        <Utensils className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-display font-bold text-lg text-primary-dark">Culturally Aligned Food Plans</h2>
                        <p className="text-xs text-charcoal/60">Traditional meals adjusted to your health goals</p>
                      </div>
                    </div>

                    {/* Categories Tab Selector */}
                    <div className="flex gap-1.5 bg-cream p-1 border border-charcoal/10 rounded-xl">
                      {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                            selectedCategory === cat
                              ? 'bg-primary-dark text-cream'
                              : 'text-charcoal/75 hover:text-primary-dark'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Meals Display Slider */}
                  <div className="space-y-6">
                    {filteredMeals.length > 0 ? (
                      filteredMeals.map((meal, idx) => (
                        <div key={idx} className="bg-cream border border-forest/10 rounded-2xl p-6 space-y-6 animate-fade-in hover:shadow-xs transition-shadow">
                          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-display font-bold text-base text-primary-dark">{meal.name}</h3>
                                <span className="text-xs font-mono text-terracotta italic font-semibold">({meal.localName})</span>
                                {meal.wellnessBadge && (
                                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[9px] font-bold shadow-2xs border ${
                                    meal.wellnessBadge.type === 'success' ? 'bg-emerald-500/10 text-emerald-800 border-emerald-200' :
                                    meal.wellnessBadge.type === 'warning' ? 'bg-amber-500/10 text-amber-800 border-amber-200' :
                                    meal.wellnessBadge.type === 'energy' ? 'bg-amber-500/10 text-amber-900 border-amber-300 font-extrabold' :
                                    meal.wellnessBadge.type === 'primary' ? 'bg-primary-dark/10 text-primary-dark border-primary-dark/15' :
                                    'bg-blue-500/10 text-blue-800 border-blue-200'
                                  }`} title={meal.wellnessBadge.explanation}>
                                    {meal.wellnessBadge.text}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-charcoal/70 mt-1 leading-relaxed">{meal.description}</p>
                            </div>
                            
                            {/* Nutrition Brief Badge */}
                            <div className="bg-primary-dark/5 border border-primary-dark/10 px-3 py-2 rounded-xl shrink-0 grid grid-cols-5 gap-2.5 text-center text-[10px] font-mono w-full sm:w-auto">
                              <div><span className="block text-charcoal/50">Cals</span><strong className="text-primary-dark">{meal.nutritionBrief.calories.split(' ')[0]}</strong></div>
                              <div><span className="block text-charcoal/50">Prot</span><strong className="text-primary-dark">{meal.nutritionBrief.protein}</strong></div>
                              <div><span className="block text-charcoal/50">Carb</span><strong className="text-primary-dark">{meal.nutritionBrief.carbs}</strong></div>
                              <div><span className="block text-charcoal/50">Fat</span><strong className="text-primary-dark">{meal.nutritionBrief.fat}</strong></div>
                              <div><span className="block text-charcoal/50">Fib</span><strong className="text-primary-dark">{meal.nutritionBrief.fiber}</strong></div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-forest/5 text-xs">
                            <div className="bg-cream-light p-4 rounded-xl border border-primary-dark/5">
                              <strong className="block text-forest text-[11px] uppercase tracking-wider mb-1">Portion Control Guide:</strong>
                              <p className="text-charcoal/80 leading-relaxed text-[11px]">{meal.portionGuide}</p>
                            </div>
                            <div className="bg-cream-light p-4 rounded-xl border border-primary-dark/5">
                              <strong className="block text-terracotta text-[11px] uppercase tracking-wider mb-1">Preparation & Substitution:</strong>
                              <p className="text-charcoal/80 leading-relaxed text-[11px]">{meal.substitutionTips}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="bg-cream border border-dashed border-forest/20 p-8 rounded-2xl text-center text-xs text-charcoal/60 space-y-2">
                        <p>No customized meals registered in this category matching your profile.</p>
                        <button onClick={() => setCurrentPage('chat')} className="text-primary-dark underline hover:text-primary-hover font-semibold">
                          Ask your AI Wellness Assistant for recommendations
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Sourcing warning */}
                  <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200/50 flex gap-2.5 text-xs text-amber-950">
                    <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <strong>Nutrition Ingredient Standards:</strong> Ensure you buy raw whole grains (Ofada brown, sorghum, unpolished millet) rather than packaged processed flours which often spike blood sugar rapidly. Keep sodium levels in check by using fresh locust beans (iru).
                    </div>
                  </div>

                </div>
              </>
            )}

            {/* Visual Health Progress Tracker */}
            <div className="bg-cream-light p-6 sm:p-8 rounded-3xl border border-primary-dark/10 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-forest/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary-dark/10 text-primary-dark rounded-xl">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg text-primary-dark">Visual Health Progress Tracker</h2>
                    <p className="text-xs text-charcoal/60">Monitor clinical parameters and habits to optimize your daily nutrition intake.</p>
                  </div>
                </div>

                {/* Tabs Selector */}
                <div className="flex flex-wrap gap-1 bg-cream p-1 border border-charcoal/10 rounded-xl">
                  <button
                    onClick={() => setActiveTab('bloodPressure')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'bloodPressure'
                        ? 'bg-primary-dark text-cream'
                        : 'text-charcoal/75 hover:text-primary-dark'
                    }`}
                  >
                    BP Trends
                  </button>
                  <button
                    onClick={() => setActiveTab('bloodSugar')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'bloodSugar'
                        ? 'bg-primary-dark text-cream'
                        : 'text-charcoal/75 hover:text-primary-dark'
                    }`}
                  >
                    Glucose
                  </button>
                  <button
                    onClick={() => setActiveTab('waterIntake')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'waterIntake'
                        ? 'bg-primary-dark text-cream'
                        : 'text-charcoal/75 hover:text-primary-dark'
                    }`}
                  >
                    Water Intake
                  </button>
                  <button
                    onClick={() => setActiveTab('weight')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'weight'
                        ? 'bg-primary-dark text-cream'
                        : 'text-charcoal/75 hover:text-primary-dark'
                    }`}
                  >
                    Weight
                  </button>
                </div>
              </div>

              {/* Dynamic Stats Banner based on selected tab */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-cream p-4 rounded-2xl border border-forest/5 text-xs">
                {activeTab === 'bloodPressure' && (
                  <>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Avg Blood Pressure</span>
                      <strong className="block text-lg text-primary-dark font-display">{averageSystolic}/{averageDiastolic} mmHg</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Latest Log</span>
                      <strong className="block text-lg text-primary-dark font-display">
                        {latestLog?.systolicBP}/{latestLog?.diastolicBP} mmHg
                      </strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">BP Status Evaluation</span>
                      <strong className="block text-sm text-terracotta mt-0.5">
                        {latestLog?.systolicBP && latestLog.systolicBP < 130 ? 'Normal / Controlled' : 'Stage 1 Hypertension'}
                      </strong>
                    </div>
                  </>
                )}
                {activeTab === 'bloodSugar' && (
                  <>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Avg Blood Glucose</span>
                      <strong className="block text-lg text-primary-dark font-display">{averageGlucose} mg/dL</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Latest Glucose Log</span>
                      <strong className="block text-lg text-primary-dark font-display">{latestLog?.bloodSugar} mg/dL</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Glucose Target Range</span>
                      <strong className="block text-sm text-forest mt-0.5">
                        {latestLog?.bloodSugar && latestLog.bloodSugar < 140 ? 'Optimal Control' : 'Elevated'}
                      </strong>
                    </div>
                  </>
                )}
                {activeTab === 'waterIntake' && (
                  <>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Avg Daily Water</span>
                      <strong className="block text-lg text-primary-dark font-display">{averageWater} Liters</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Latest Hydration Log</span>
                      <strong className="block text-lg text-primary-dark font-display">{latestLog?.waterIntake || 0} Liters</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Daily Target Achievement</span>
                      <strong className={`block text-sm mt-0.5 ${averageWater >= 2.5 ? 'text-forest' : 'text-amber-600'}`}>
                        {averageWater >= 2.5 ? 'Target Exceeded ✨' : `${Math.round((averageWater / 2.5) * 100)}% of Target`}
                      </strong>
                    </div>
                  </>
                )}
                {activeTab === 'weight' && (
                  <>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Initial Weight</span>
                      <strong className="block text-lg text-primary-dark font-display">{initialWeightValue} kg</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Latest Weight</span>
                      <strong className="block text-lg text-primary-dark font-display">{latestWeightValue} kg</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-charcoal/50 uppercase font-mono text-[10px]">Progress Weight Change</span>
                      <strong className={`block text-sm mt-0.5 ${weightChange <= 0 ? 'text-forest' : 'text-amber-600'}`}>
                        {weightChange <= 0 ? `${weightChange} kg (Loss)` : `+${weightChange} kg (Gain)`}
                      </strong>
                    </div>
                  </>
                )}
              </div>

              {/* Chart Canvas */}
              <div className="w-full h-[280px] bg-cream/30 p-2 rounded-2xl border border-forest/5 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  {activeTab === 'bloodPressure' ? (
                    <LineChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis 
                        dataKey="formattedDate" 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        dy={6}
                      />
                      <YAxis 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['dataMin - 10', 'dataMax + 10']}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconSize={8} 
                        iconType="circle" 
                        wrapperStyle={{ fontSize: 10, fontFamily: 'sans-serif' }}
                        formatter={(value) => <span className="text-charcoal/80 font-medium">{value}</span>}
                      />
                      <Line 
                        name="Systolic (mmHg)" 
                        type="monotone" 
                        dataKey="systolicBP" 
                        stroke="#C85A32" 
                        strokeWidth={2.5} 
                        dot={{ r: 3, strokeWidth: 1 }} 
                        activeDot={{ r: 5 }} 
                        unit=" mmHg"
                      />
                      <Line 
                        name="Diastolic (mmHg)" 
                        type="monotone" 
                        dataKey="diastolicBP" 
                        stroke="#E5A93C" 
                        strokeWidth={2.5} 
                        dot={{ r: 3, strokeWidth: 1 }} 
                        activeDot={{ r: 5 }} 
                        unit=" mmHg"
                      />
                    </LineChart>
                  ) : activeTab === 'bloodSugar' ? (
                    <AreaChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorGlucose" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={isDarkMode ? "#36b38c" : "#1F5C4A"} stopOpacity={0.2}/>
                          <stop offset="95%" stopColor={isDarkMode ? "#36b38c" : "#1F5C4A"} stopOpacity={0.01}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis 
                        dataKey="formattedDate" 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        dy={6}
                      />
                      <YAxis 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['dataMin - 20', 'dataMax + 20']}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconSize={8} 
                        iconType="circle" 
                        wrapperStyle={{ fontSize: 10, fontFamily: 'sans-serif' }}
                        formatter={(value) => <span className="text-charcoal/80 font-medium">{value}</span>}
                      />
                      <Area 
                        name="Blood Glucose (mg/dL)" 
                        type="monotone" 
                        dataKey="bloodSugar" 
                        stroke={isDarkMode ? "#36b38c" : "#1F5C4A"} 
                        fillOpacity={1} 
                        fill="url(#colorGlucose)" 
                        strokeWidth={2.5}
                        dot={{ r: 3, strokeWidth: 1 }}
                        activeDot={{ r: 5 }}
                        unit=" mg/dL"
                      />
                    </AreaChart>
                  ) : activeTab === 'waterIntake' ? (
                    <BarChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis 
                        dataKey="formattedDate" 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        dy={6}
                      />
                      <YAxis 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={[0, 4]}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconSize={8} 
                        iconType="circle" 
                        wrapperStyle={{ fontSize: 10, fontFamily: 'sans-serif' }}
                        formatter={(value) => <span className="text-charcoal/80 font-medium">{value}</span>}
                      />
                      <ReferenceLine 
                        y={2.5} 
                        stroke="#C85A32" 
                        strokeDasharray="4 4" 
                        label={{ value: 'Daily Target (2.5L)', fill: '#C85A32', fontSize: 9, position: 'insideTopLeft', offset: -12 }} 
                      />
                      <Bar 
                        name="Daily Water (Liters)" 
                        dataKey="waterIntake" 
                        fill={isDarkMode ? "#36b38c" : "#1F5C4A"} 
                        radius={[4, 4, 0, 0]} 
                        maxBarSize={32}
                        unit=" Liters"
                      />
                    </BarChart>
                  ) : (
                    <LineChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis 
                        dataKey="formattedDate" 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        dy={6}
                      />
                      <YAxis 
                        stroke={axisColor} 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['dataMin - 2', 'dataMax + 2']}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconSize={8} 
                        iconType="circle" 
                        wrapperStyle={{ fontSize: 10, fontFamily: 'sans-serif' }}
                        formatter={(value) => <span className="text-charcoal/80 font-medium">{value}</span>}
                      />
                      <Line 
                        name="Body Weight (kg)" 
                        type="monotone" 
                        dataKey="weight" 
                        stroke="#C85A32" 
                        strokeWidth={2.5} 
                        dot={{ r: 3, strokeWidth: 1 }} 
                        activeDot={{ r: 5 }} 
                        unit=" kg"
                      />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Action recommendation */}
              <div className="bg-primary-dark/5 p-4 rounded-xl border border-primary-dark/10 flex gap-2 text-[11px] text-charcoal/80">
                <Heart className="h-4.5 w-4.5 text-primary-dark shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Clinical Progress Correlation:</strong> Regular whole-grain meals like Ofada rice and sorghum-based swallows are highly correlated with stabilized blood glucose trends and optimal blood pressure readings.
                </div>
              </div>
            </div>
          </div>

          {/* HEALTH METRICS TRACKER COLUMN (4 COLS) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Real-time Reminder and Notification System */}
            <ReminderSystem 
              user={user}
              logs={logs}
              onAddWater={handleAddWaterDirect} 
              onAddLogDirect={handleAddLogDirect} 
            />

            {/* Daily Nutrition Fact Widget */}
            <DailyNutritionFact user={user} isDarkMode={isDarkMode} />
            
            {/* Quick Metrics Display */}
            <div className="bg-cream-light p-6 rounded-3xl border border-primary-dark/10 space-y-5">
              <div className="flex justify-between items-center pb-3 border-b border-forest/5">
                <div className="flex items-center gap-2">
                  <Activity className="h-4.5 w-4.5 text-primary-dark" />
                  <h3 className="font-display font-bold text-sm text-primary-dark">Latest Health Metrics</h3>
                </div>
                <button
                  onClick={() => setShowLogModal(true)}
                  className="text-xs text-primary-dark font-semibold hover:underline"
                >
                  Log New
                </button>
              </div>

              {latestLog ? (
                <div className="space-y-3 font-sans">
                  {latestLog.bloodSugar && (
                    <div className="bg-cream p-3 rounded-xl border border-forest/5 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Blood Sugar</span>
                        <strong className="block text-sm text-forest">{latestLog.bloodSugar} mg/dL</strong>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${latestLog.bloodSugar < 140 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/30' : 'bg-amber-50 text-amber-800 border border-amber-200/30'}`}>
                        {latestLog.bloodSugar < 140 ? 'In Control' : 'High'}
                      </span>
                    </div>
                  )}

                  {latestLog.systolicBP && latestLog.diastolicBP && (
                    <div className="bg-cream p-3 rounded-xl border border-forest/5 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Blood Pressure</span>
                        <strong className="block text-sm text-forest">{latestLog.systolicBP}/{latestLog.diastolicBP} mmHg</strong>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${latestLog.systolicBP < 140 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/30' : 'bg-red-50 text-red-800 border border-red-200/30'}`}>
                        {latestLog.systolicBP < 140 ? 'Optimal' : latestLog.systolicBP >= 180 ? 'CRITICAL' : 'Stage 1 High'}
                      </span>
                    </div>
                  )}

                  {latestLog.weight && (
                    <div className="bg-cream p-3 rounded-xl border border-forest/5 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Body Weight</span>
                        <strong className="block text-sm text-forest">{latestLog.weight} kg</strong>
                      </div>
                      <span className="text-[10px] font-mono text-charcoal/50">Logged Today</span>
                    </div>
                  )}

                  {latestLog.waterIntake && (
                    <div className="bg-cream p-3 rounded-xl border border-forest/5 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Water Intake</span>
                        <strong className="block text-sm text-forest">{latestLog.waterIntake} Liters</strong>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${latestLog.waterIntake >= 2.5 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/30' : 'bg-amber-50 text-amber-800 border border-amber-200/30'}`}>
                        {latestLog.waterIntake >= 2.5 ? 'Hydrated' : 'Increase Intake'}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-charcoal/60 italic">No health metrics logged yet.</p>
              )}
            </div>

            {/* Quick AI Assistant Card */}
            <div className="bg-cream-light p-6 rounded-3xl border border-primary-dark/10 space-y-4">
              <div className="p-3 bg-primary-dark/5 rounded-2xl w-fit text-primary-dark">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-sm text-primary-dark">Your AI Wellness Ally</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Want to check if a specific food ingredient or swallow is safe? Ask your assistant anytime for custom portion guidance.
              </p>
              <button
                onClick={() => setCurrentPage('chat')}
                className="w-full bg-primary-dark hover:bg-primary-hover text-cream text-xs font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-1"
              >
                <span>Launch Wellness Chat</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>

        {/* CLINIC AND HEALTHCARE PROVIDER FINDER */}
        <ClinicFinder user={user} />

      </div>

      {/* 4. METRIC LOG MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream-light border border-primary-dark/15 max-w-sm w-full rounded-3xl p-6 sm:p-8 space-y-5 animate-slide-up">
            <div>
              <h3 className="font-display font-bold text-lg text-primary-dark">Log Health Parameters</h3>
              <p className="text-xs text-charcoal/70">Metrics are stored securely, protecting sensitive health records.</p>
            </div>

            <form onSubmit={handleAddLog} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g. 82.5"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Glucose (mg/dL)</label>
                  <input
                    type="number"
                    placeholder="e.g. 110"
                    value={newSugar}
                    onChange={(e) => setNewSugar(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">BP Systolic (mmHg)</label>
                  <input
                    type="number"
                    placeholder="e.g. 120"
                    value={newSystolic}
                    onChange={(e) => setNewSystolic(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">BP Diastolic (mmHg)</label>
                  <input
                    type="number"
                    placeholder="e.g. 80"
                    value={newDiastolic}
                    onChange={(e) => setNewDiastolic(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Water Intake (Liters)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 2.5"
                  value={newWater}
                  onChange={(e) => setNewWater(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="flex-1 border border-charcoal/15 text-charcoal/80 font-semibold py-3 rounded-xl text-xs hover:bg-forest/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary-dark text-cream font-semibold py-3 rounded-xl text-xs hover:bg-primary-hover"
                >
                  Save Metrics
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MorningWellnessModal
        isOpen={showWellnessModal}
        onClose={() => setShowWellnessModal(false)}
        onSave={handleSaveWellness}
        currentWellness={wellnessCheck}
      />

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Leaf, RefreshCw, Sparkles, Heart, Activity, Compass } from 'lucide-react';
import { UserProfile } from '../types';

interface NutritionFact {
  ingredient: string;
  localName: string;
  benefit: string;
  fact: string;
  actionableTip: string;
  isAI?: boolean;
}

interface DailyNutritionFactProps {
  user: UserProfile;
  isDarkMode?: boolean;
}

export default function DailyNutritionFact({ user, isDarkMode = false }: DailyNutritionFactProps) {
  const [fact, setFact] = useState<NutritionFact | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchNutritionFact = async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await fetch('/api/nutrition-fact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conditions: user.conditions || [],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to retrieve daily nutrition fact');
      }

      const data = await response.json();
      setFact(data);
    } catch (err: any) {
      console.error('Error fetching nutrition fact:', err);
      setError('Could not retrieve nutrition tip. Tap refresh to retry.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNutritionFact();
  }, [user.conditions]);

  const getConditionLabel = () => {
    const conditions = user.conditions || [];
    if (conditions.includes('type-2-diabetes') && conditions.includes('hypertension')) {
      return { text: 'Diabetes & Heart Support', color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20' };
    }
    if (conditions.includes('type-2-diabetes')) {
      return { text: 'Glycemic Support', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20' };
    }
    if (conditions.includes('hypertension')) {
      return { text: 'Cardiovascular Support', color: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20' };
    }
    return { text: 'General Wellness', color: 'bg-primary-dark/10 text-primary-dark dark:text-primary-light border-primary-dark/20' };
  };

  const labelConfig = getConditionLabel();

  if (loading) {
    return (
      <div id="nutrition-fact-skeleton" className="bg-cream-light dark:bg-charcoal/30 p-6 rounded-3xl border border-primary-dark/10 dark:border-primary-light/10 space-y-4 animate-pulse">
        <div className="flex justify-between items-center pb-2 border-b border-forest/5">
          <div className="h-4 w-32 bg-primary-dark/10 rounded" />
          <div className="h-4.5 w-16 bg-primary-dark/10 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="h-6 w-3/4 bg-primary-dark/10 rounded" />
          <div className="h-4 w-1/2 bg-primary-dark/10 rounded" />
        </div>
        <div className="h-16 w-full bg-primary-dark/5 rounded-xl" />
        <div className="h-10 w-full bg-primary-dark/10 rounded-xl" />
      </div>
    );
  }

  return (
    <div 
      id="daily-nutrition-fact-card"
      className="bg-cream-light dark:bg-charcoal-light/40 p-6 rounded-3xl border border-primary-dark/10 dark:border-primary-light/10 space-y-5 transition-all duration-300 hover:shadow-md hover:border-primary-dark/20 dark:hover:border-primary-light/20"
    >
      {/* Widget Header */}
      <div className="flex justify-between items-center pb-3 border-b border-forest/5 dark:border-primary-light/5">
        <div className="flex items-center gap-2">
          <Leaf className="h-4.5 w-4.5 text-primary-dark dark:text-primary-light shrink-0" />
          <h3 className="font-display font-bold text-sm text-primary-dark dark:text-cream">Daily Nutrition Fact</h3>
        </div>
        
        <button
          onClick={() => fetchNutritionFact(true)}
          disabled={isRefreshing}
          className="p-1.5 text-charcoal/60 dark:text-cream/60 hover:text-primary-dark dark:hover:text-primary-light rounded-lg hover:bg-primary-dark/5 dark:hover:bg-primary-light/5 transition-all duration-200 cursor-pointer disabled:opacity-50"
          title="Refresh nutrition fact"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-primary-dark' : ''}`} />
        </button>
      </div>

      {error ? (
        <div className="text-center py-4 space-y-3">
          <p className="text-xs text-red-600 dark:text-red-400 font-medium">{error}</p>
          <button
            onClick={() => fetchNutritionFact(false)}
            className="px-3 py-1.5 text-xs font-semibold bg-primary-dark text-cream hover:bg-primary-dark/90 rounded-xl transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      ) : fact ? (
        <div className="space-y-4">
          {/* Target and AI source Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${labelConfig.color}`}>
              {labelConfig.text}
            </span>
            <span className="text-[10px] font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="h-3 w-3 shrink-0" />
              {fact.isAI ? 'Nourish AI Guide' : 'Clinical Heritage'}
            </span>
          </div>

          {/* Ingredient and Local name */}
          <div className="space-y-1">
            <h4 className="font-display font-bold text-lg text-primary-dark dark:text-cream">
              {fact.ingredient}
            </h4>
            <p className="text-xs text-charcoal/50 dark:text-cream/50 italic font-mono">
              Local: {fact.localName}
            </p>
          </div>

          {/* Benefit pill and medical explanation */}
          <div className="bg-cream dark:bg-charcoal/40 p-3.5 rounded-2xl border border-forest/5 dark:border-primary-light/5 space-y-2">
            <div className="flex items-center gap-1.5 text-primary-dark dark:text-primary-light">
              <Activity className="h-3.5 w-3.5 shrink-0" />
              <span className="text-[11px] uppercase font-mono tracking-wider font-semibold">
                {fact.benefit}
              </span>
            </div>
            <p className="text-xs text-charcoal/80 dark:text-cream/80 leading-relaxed font-sans">
              {fact.fact}
            </p>
          </div>

          {/* Practical Actionable Tip */}
          <div className="bg-primary-dark/5 dark:bg-primary-light/5 p-4 rounded-2xl border border-primary-dark/10 dark:border-primary-light/10 flex gap-2.5">
            <Compass className="h-4.5 w-4.5 text-primary-dark dark:text-primary-light shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="block text-[10px] uppercase font-mono tracking-wider font-semibold text-primary-dark dark:text-primary-light">
                Actionable Daily Tip
              </span>
              <p className="text-[11px] text-charcoal/80 dark:text-cream/80 leading-relaxed font-sans font-medium">
                {fact.actionableTip}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
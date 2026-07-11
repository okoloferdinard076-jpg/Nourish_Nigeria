/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Smile, 
  Battery, 
  BatteryLow, 
  BatteryMedium, 
  Sparkles, 
  X, 
  Heart, 
  ShieldAlert, 
  CheckCircle2,
  Brain,
  Coffee,
  Sun
} from 'lucide-react';
import { WellnessMood, WellnessEnergy, MorningWellness } from '../types';

interface MorningWellnessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (wellness: MorningWellness) => void;
  currentWellness?: MorningWellness | null;
}

export default function MorningWellnessModal({ 
  isOpen, 
  onClose, 
  onSave, 
  currentWellness 
}: MorningWellnessModalProps) {
  const [selectedMood, setSelectedMood] = useState<WellnessMood>(
    currentWellness?.mood || 'calm'
  );
  const [selectedEnergy, setSelectedEnergy] = useState<WellnessEnergy>(
    currentWellness?.energy || 'medium'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Synthesize a refreshing morning check-in sound
  const playSuccessSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const playTone = (freq: number, start: number, duration: number, type: OscillatorType = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      // Gentle therapeutic ascending chime
      playTone(392.00, ctx.currentTime, 0.2, 'triangle'); // G4
      playTone(523.25, ctx.currentTime + 0.12, 0.2, 'triangle'); // C5
      playTone(659.25, ctx.currentTime + 0.24, 0.3, 'sine'); // E5
      playTone(880.00, ctx.currentTime + 0.36, 0.5, 'sine'); // A5
    } catch (e) {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate smart clinical modeling
    setTimeout(() => {
      const todayStr = new Date().toISOString().split('T')[0];
      const wellnessData: MorningWellness = {
        date: todayStr,
        mood: selectedMood,
        energy: selectedEnergy
      };
      
      playSuccessSound();
      setIsSuccess(true);
      
      setTimeout(() => {
        onSave(wellnessData);
        setIsSubmitting(false);
        setIsSuccess(false);
        onClose();
      }, 1500);
    }, 800);
  };

  const moods: { id: WellnessMood; label: string; nigerianLabel: string; emoji: string; desc: string; color: string; border: string }[] = [
    {
      id: 'excellent',
      label: 'Excellent / Vibrant',
      nigerianLabel: 'Arayo / Alafia',
      emoji: '🌟',
      desc: 'Energized, balanced, and ready for your day.',
      color: 'bg-amber-500/10 text-amber-800 dark:text-amber-200',
      border: 'border-amber-300'
    },
    {
      id: 'calm',
      label: 'Calm / Balanced',
      nigerianLabel: 'Jeje / Kẹmẹ',
      emoji: '😌',
      desc: 'Feeling steady, content, and relaxed.',
      color: 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
      border: 'border-emerald-300'
    },
    {
      id: 'sluggish',
      label: 'Tired / Sluggish',
      nigerianLabel: 'Aira-lọlọ',
      emoji: '🥱',
      desc: 'Low stamina, needing slow energy release.',
      color: 'bg-indigo-500/10 text-indigo-800 dark:text-indigo-200',
      border: 'border-indigo-300'
    },
    {
      id: 'stressed',
      label: 'Stressed / Tense',
      nigerianLabel: 'Wahala',
      emoji: '⚡',
      desc: 'Tension, anxiety, or high blood pressure warning.',
      color: 'bg-rose-500/10 text-rose-800 dark:text-rose-200',
      border: 'border-rose-300'
    },
    {
      id: 'unwell',
      label: 'Under the Weather',
      nigerianLabel: 'Mẹrun-mẹrun',
      emoji: '🩺',
      desc: 'Slight fatigue, body aches, or temperature.',
      color: 'bg-amber-600/15 text-amber-900 dark:text-amber-100',
      border: 'border-amber-400'
    }
  ];

  const energies: { id: WellnessEnergy; label: string; icon: React.ReactNode; desc: string; color: string }[] = [
    {
      id: 'low',
      label: 'Low Energy',
      icon: <BatteryLow className="h-5 w-5 text-terracotta" />,
      desc: 'Needing quick-prep, warm, anti-fatigue nutrition.',
      color: 'border-terracotta/40 focus-within:ring-terracotta bg-rose-50/20'
    },
    {
      id: 'medium',
      label: 'Sustained Stable',
      icon: <BatteryMedium className="h-5 w-5 text-forest" />,
      desc: 'Default standard balanced therapy guidelines.',
      color: 'border-forest/40 focus-within:ring-forest bg-emerald-50/20'
    },
    {
      id: 'high',
      label: 'High Stamina',
      icon: <Battery className="h-5 w-5 text-emerald-600" />,
      desc: 'Ready for hearty fiber & robust whole-grain stews.',
      color: 'border-emerald-500 focus-within:ring-emerald bg-green-50/20'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        id="morning-wellness-modal"
        className="relative bg-cream w-full max-w-2xl rounded-3xl border border-forest/15 shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Absolute Background Highlights */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-dark/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-terracotta/5 rounded-full blur-3xl pointer-events-none -ml-16 -mb-16" />

        {/* Modal Header */}
        <div className="flex justify-between items-start relative z-10">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary-dark/10 text-primary-dark rounded-full text-[10px] font-bold uppercase tracking-wider">
              <Sun className="h-3 w-3 animate-pulse" />
              Daily Calibration
            </span>
            <h2 className="font-display font-bold text-2xl text-primary-dark">
              How is your body today? <span className="text-charcoal/50 text-sm font-normal block sm:inline sm:ml-1">(Bawo ni ara rẹ loni?)</span>
            </h2>
            <p className="text-xs text-charcoal/60 max-w-lg">
              Let's run a quick 30-second wellness check to auto-tune today's meal recommendations and therapeutic guidelines for your health.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-charcoal/5 rounded-xl text-charcoal/40 hover:text-charcoal transition-all cursor-pointer"
            title="Dismiss check-in"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-12 text-center space-y-4 animate-scale-up relative z-10">
            <div className="inline-flex p-4 bg-emerald-500/10 text-emerald-600 rounded-full">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-primary-dark">Calibration Complete!</h3>
              <p className="text-xs text-charcoal/70 max-w-sm mx-auto">
                Nourish has adjusted today's food timetable, hydration targets, and wellness nudges to match your exact mood and stamina level.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {/* 1. MOOD SELECTION */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal/60 flex items-center gap-1.5">
                <Brain className="h-4 w-4 text-primary-dark/80" />
                <span>1. Select Current Vitality / Mood</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {moods.map((m) => {
                  const isSelected = selectedMood === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMood(m.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start ${
                        isSelected 
                          ? `bg-cream border-primary-dark ring-2 ring-primary-dark shadow-sm` 
                          : 'bg-cream-light border-charcoal/10 hover:border-charcoal/30 hover:bg-cream'
                      }`}
                    >
                      <span className="text-2xl mt-0.5 shrink-0">{m.emoji}</span>
                      <div className="space-y-0.5">
                        <div className="font-bold text-xs text-primary-dark flex items-center gap-1.5 flex-wrap">
                          <span>{m.label}</span>
                          <span className="text-[10px] text-charcoal/50 italic font-normal">({m.nigerianLabel})</span>
                        </div>
                        <p className="text-[10px] text-charcoal/60 leading-tight">
                          {m.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. ENERGY LEVEL SELECTION */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal/60 flex items-center gap-1.5">
                <Coffee className="h-4 w-4 text-primary-dark/80" />
                <span>2. Current Stamina / Energy Level</span>
              </label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {energies.map((e) => {
                  const isSelected = selectedEnergy === e.id;
                  return (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setSelectedEnergy(e.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 ${e.color} ${
                        isSelected 
                          ? 'border-primary-dark ring-2 ring-primary-dark bg-cream' 
                          : 'border-charcoal/10 hover:border-charcoal/20 hover:bg-cream'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {e.icon}
                        <span className="font-bold text-xs text-primary-dark">{e.label}</span>
                      </div>
                      <p className="text-[10px] text-charcoal/60 leading-tight">
                        {e.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Smart Clinical Adaptation Advice Panel */}
            <div className="p-4 bg-primary-dark/5 rounded-2xl border border-primary-dark/10 space-y-1.5 text-xs text-charcoal/80">
              <span className="font-bold text-[10px] text-primary-dark uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Clinical Adaptation Algorithm
              </span>
              <p className="text-[11px] leading-relaxed">
                {selectedMood === 'stressed' && "Your mood profile suggests elevated cortical strain. We will prioritize high-potassium garden egg sauces, scent leaf ginger tea infusions, and light, sodium-suppressed broths to calm vascular compliance."}
                {selectedMood === 'unwell' && "Fatigue alert active. Recommend soft, vitamin-dense, digestible starches such as warm Millet Pap, steamed Moin Moin wraps, and hydration boosts."}
                {selectedMood === 'sluggish' && "Dopaminergic and metabolic booster active. Prioritize unpolished Ofada brown rice or beans with unripe plantains to release sustained clean glucose with zero spikes."}
                {selectedMood === 'calm' && "Stable metabolic baseline. Maintaining regular low-GI dietary recommendations and steady hydration targets."}
                {selectedMood === 'excellent' && "Peak energy detected! Standard portion guides remain active with focus on high-protein, heart-healthy grilled croaker fish and green stews."}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 border border-charcoal/10 hover:border-charcoal/30 text-charcoal/70 rounded-2xl font-bold text-xs text-center transition-all cursor-pointer"
              >
                Skip Check-in
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-2 py-3 px-6 bg-primary-dark hover:bg-primary-hover text-cream rounded-2xl font-bold text-xs text-center transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Analyzing & Recalibrating...' : 'Calibrate Today\'s Therapy Plan'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

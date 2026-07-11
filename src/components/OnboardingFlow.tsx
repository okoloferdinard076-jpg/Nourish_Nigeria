/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ClipboardList, Shield, Activity, ArrowRight, Loader, ArrowLeft } from 'lucide-react';
import { Page, UserProfile } from '../types';

interface OnboardingFlowProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  setCurrentPage: (page: Page) => void;
}

export default function OnboardingFlow({ user, setUser, setCurrentPage }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [dob, setDob] = useState<string>(user.dob || '1991-07-11');
  
  // Calculate age from DOB
  const calculateAge = (dobString: string): number => {
    if (!dobString) return 35;
    const today = new Date();
    const birthDate = new Date(dobString);
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    return calculatedAge;
  };

  const [age, setAge] = useState<number>(user.age || calculateAge(user.dob || '1991-07-11'));
  const [sex, setSex] = useState<'Male' | 'Female' | 'Other'>(user.sex || 'Female');
  const [conditions, setConditions] = useState<string[]>(user.conditions || []);
  const [allergies, setAllergies] = useState(user.allergies || '');
  const [loading, setLoading] = useState(false);

  const handleDobChange = (val: string) => {
    setDob(val);
    const calculated = calculateAge(val);
    setAge(calculated >= 0 ? calculated : 0);
  };

  const handleConditionToggle = (cond: string) => {
    if (cond === 'none') {
      setConditions(['none']);
      return;
    }

    let next = conditions.filter(c => c !== 'none');
    if (next.includes(cond)) {
      next = next.filter(c => c !== cond);
    } else {
      next.push(cond);
    }

    if (next.length === 0) {
      setConditions(['none']);
    } else {
      setConditions(next);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit Onboarding
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setUser({
          ...user,
          dob: dob,
          age: age,
          sex: sex,
          conditions: conditions.length > 0 ? conditions : ['none'],
          allergies: allergies || 'None',
          isCompleted: true,
          isAdmin: true
        });
        setCurrentPage('dashboard');
      }, 1000);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-md w-full bg-cream-light border border-primary-dark/10 p-8 rounded-3xl shadow-sm space-y-6">
        
        {/* Onboarding Header */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-terracotta uppercase tracking-wider">
              <ClipboardList className="h-4 w-4" />
              <span>Health Profile Intake</span>
            </div>
            <span className="text-xs font-mono text-charcoal/50">Step {step} of 3</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-forest/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-dark transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* STEP 1: Basic Demographics */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-primary-dark">Tell us about yourself</h3>
              <p className="text-xs text-charcoal/70">Your age and biological sex help us adjust key calorie limits and metabolic baselines.</p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">Date of Birth</label>
                <input
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={dob}
                  onChange={(e) => handleDobChange(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                />
                <div className="mt-2 flex items-center justify-between bg-primary-dark/5 px-3 py-2 rounded-xl border border-primary-dark/10">
                  <span className="text-[11px] text-charcoal/60">Calculated Age:</span>
                  <span className="text-xs font-bold text-primary-dark font-mono">{age} years old</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-2">Biological Sex</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Female', 'Male', 'Other'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSex(s)}
                      className={`py-3 rounded-xl border text-xs font-semibold transition-all ${
                        sex === s
                          ? 'border-primary-dark bg-primary-dark/10 text-primary-dark font-bold'
                          : 'border-charcoal/10 bg-cream text-charcoal/70 hover:bg-forest/5'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Medical Profile & Conditions */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-primary-dark">Your Health Profile</h3>
              <p className="text-xs text-charcoal/70">Do you currently manage any of these conditions, or are you focused on preventive wellness?</p>
            </div>

            <div className="space-y-2.5 pt-2">
              {[
                { id: 'type-2-diabetes', title: 'Type 2 Diabetes', desc: 'Personalizes glycemic loads, unpolished swallows, and sugar-control Okro guidelines.' },
                { id: 'hypertension', title: 'Hypertension (High BP)', desc: 'Focuses heavily on low-sodium seasoning alternatives, potassium tracking, and salt safety.' },
                { id: 'none', title: 'General Wellness / Prevention', desc: 'Promotes wholesome unrefined grains, heart-healthy oils, and portion discipline.' }
              ].map((cond) => {
                const isChecked = conditions.includes(cond.id);
                return (
                  <button
                    key={cond.id}
                    type="button"
                    onClick={() => handleConditionToggle(cond.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex gap-3 items-start ${
                      isChecked
                        ? 'border-primary-dark bg-primary-dark/10 text-primary-dark'
                        : 'border-charcoal/10 bg-cream text-charcoal hover:bg-forest/5'
                    }`}
                  >
                    <div className="mt-1 flex items-center justify-center shrink-0">
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${isChecked ? 'border-primary-dark bg-primary-dark' : 'border-charcoal/30'}`}>
                        {isChecked && <div className="h-1.5 w-1.5 rounded-full bg-cream"></div>}
                      </div>
                    </div>
                    <div>
                      <strong className="block text-xs font-semibold">{cond.title}</strong>
                      <span className="text-[10px] text-charcoal/70 block leading-normal mt-0.5">{cond.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Allergies & Finish */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-primary-dark">Food Sensitivities & Finish</h3>
              <p className="text-xs text-charcoal/70">Are there specific foods, seafoods, or nuts you must absolutely avoid?</p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">List Allergies / Sensitivities</label>
                <textarea
                  placeholder="e.g. Shellfish, groundnuts, none"
                  rows={3}
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark resize-none"
                />
              </div>

              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex gap-3 text-emerald-800 text-xs leading-relaxed">
                <Shield className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>All data is server-secured.</strong>
                  Our nutritional guidance is calibrated using whole, unrefined indigenous elements with no external commercial bias.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Onboarding Actions */}
        <div className="flex gap-3 pt-2 border-t border-forest/5">
          {step > 1 && (
            <button
              onClick={handleBack}
              className="px-4 py-3 border border-charcoal/10 hover:bg-forest/5 rounded-xl text-xs font-bold text-charcoal/80 flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          )}

          <button
            onClick={handleNext}
            disabled={loading}
            className="flex-1 bg-primary-dark hover:bg-primary-hover text-cream py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                <span>Finalizing your plan...</span>
              </>
            ) : (
              <>
                <span>{step === 3 ? 'Generate Wellness Plan' : 'Next Step'}</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

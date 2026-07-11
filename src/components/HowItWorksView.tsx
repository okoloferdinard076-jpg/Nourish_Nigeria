/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Heart, 
  UserCheck, 
  ClipboardList, 
  UtensilsCrossed, 
  MessageSquare, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Page, Language } from '../types';

interface HowItWorksViewProps {
  setCurrentPage: (page: Page) => void;
  language?: Language;
}

export default function HowItWorksView({ setCurrentPage, language = 'en' }: HowItWorksViewProps) {
  const steps = [
    {
      title: "1. Create Your Secure Account",
      icon: <UserCheck className="h-6 w-6 text-terracotta" />,
      subtitle: "Quick & anonymous",
      description: "Sign up with your email and basic details. We secure all sensitive data server-side and guarantee HIPAA-standard privacy."
    },
    {
      title: "2. The 1-Minute Health Questionnaire",
      icon: <ClipboardList className="h-6 w-6 text-terracotta" />,
      subtitle: "Tailored to your body",
      description: "Tell us about any diagnosed chronic conditions (like Type 2 Diabetes, Hypertension), allergies, age, and country/state."
    },
    {
      title: "3. Access Culturally Aligned Meal Blueprints",
      icon: <UtensilsCrossed className="h-6 w-6 text-terracotta" />,
      subtitle: "Nigerian food optimization",
      description: "Get real, actionable portion guidelines and substitution tips for dishes like Moin Moin, Ofada Rice, and Okro. No hard-to-find western substitutes."
    },
    {
      title: "4. Engage Your AI Wellness Ally & Track Progress",
      icon: <MessageSquare className="h-6 w-6 text-terracotta" />,
      subtitle: "Instant supportive advice",
      description: "Ask recipe questions, check ingredients, and log your weight or key metrics. Enjoy progress charts and automated risk checks."
    }
  ];

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Under the Hood</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest tracking-tight">
            How Nourish Fits Your Life
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Most fitness solutions demand that you change everything about what you eat. Here is how we make health fit your plate instead.
          </p>
        </div>

        {/* Detailed 4-Step Grid Walkthrough */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="bg-cream-light p-8 rounded-2xl border border-primary-dark/10 shadow-xs space-y-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary-dark/5 rounded-xl text-primary-dark">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-primary-dark">{step.title}</h3>
                  <span className="text-[11px] font-mono text-terracotta font-semibold uppercase tracking-wider">{step.subtitle}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic Interface Mockup Placeholders */}
        <div className="bg-gradient-to-tr from-forest/15 to-transparent rounded-3xl p-6 sm:p-10 border border-primary-dark/10 mb-20 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-forest">A Glimpse of the Companion Dashboard</h2>
            <p className="text-xs text-charcoal/70">Engineered mobile-first for smooth, lightweight loading even on slower internet networks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Widget 1 Mockup */}
            <div className="bg-cream border border-forest/10 rounded-2xl p-5 space-y-4 shadow-xs">
              <span className="text-[10px] font-mono text-terracotta font-bold uppercase tracking-wider">Feature 1: Interactive Meal Card</span>
              <div className="h-40 bg-primary-dark/5 rounded-xl flex flex-col justify-center items-center p-4 border border-dashed border-primary-dark/20 text-center space-y-2">
                <span className="text-xs font-display font-bold text-primary-dark block">Moin Moin Portion Guide</span>
                <span className="text-[10px] text-charcoal/70">Adjusted for Diabetes Management</span>
                <div className="w-full h-1 bg-primary-dark/10 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-terracotta"></div>
                </div>
                <span className="text-[10px] font-mono font-semibold text-charcoal/60">Fiber: 7g | GI: 42 (Low)</span>
              </div>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                See portions mapped precisely. Click to read substitution guides to swap out artificial salt or saturated oils.
              </p>
            </div>

            {/* Widget 2 Mockup */}
            <div className="bg-cream border border-forest/10 rounded-2xl p-5 space-y-4 shadow-xs">
              <span className="text-[10px] font-mono text-terracotta font-bold uppercase tracking-wider">Feature 2: Secure Tracker Widget</span>
              <div className="h-40 bg-primary-dark/5 rounded-xl flex flex-col justify-center p-4 border border-dashed border-primary-dark/20 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-primary-dark">Blood Sugar Daily Log</span>
                  <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Good Range</span>
                </div>
                <div className="flex items-end justify-between h-16 pt-2 font-mono text-[9px] text-charcoal/50">
                  <div className="flex flex-col items-center gap-1 w-full"><div className="w-4 bg-terracotta h-10 rounded-t"></div><span>Mon</span></div>
                  <div className="flex flex-col items-center gap-1 w-full"><div className="w-4 bg-terracotta h-12 rounded-t"></div><span>Tue</span></div>
                  <div className="flex flex-col items-center gap-1 w-full"><div className="w-4 bg-primary-dark h-8 rounded-t"></div><span>Wed</span></div>
                  <div className="flex flex-col items-center gap-1 w-full"><div className="w-4 bg-primary-dark h-6 rounded-t"></div><span>Thu</span></div>
                </div>
                <span className="text-[9px] text-charcoal/60 text-center font-mono">Log weight, sugar levels, or blood pressure easily</span>
              </div>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Log and monitor key wellness parameters without clinical jargon, ensuring you stay within healthy guidelines.
              </p>
            </div>

            {/* Widget 3 Mockup */}
            <div className="bg-cream border border-forest/10 rounded-2xl p-5 space-y-4 shadow-xs">
              <span className="text-[10px] font-mono text-terracotta font-bold uppercase tracking-wider">Feature 3: Secure AI Wellness Ally</span>
              <div className="h-40 bg-primary-dark/5 rounded-xl flex flex-col justify-between p-3 border border-dashed border-primary-dark/20 text-xs">
                <div className="bg-primary-dark/10 p-2.5 rounded-lg text-primary-dark font-mono text-[10px] leading-relaxed">
                  "Is white garri worse than yellow garri for my blood pressure?"
                </div>
                <div className="bg-cream border border-forest/5 p-2.5 rounded-lg text-charcoal/80 text-[9px] leading-relaxed">
                  <strong>Nourish Assistant:</strong> "Yellow garri contains palm oil which adds Vitamin A, but both are high in carbs. Keep swallow size..."
                </div>
              </div>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Interact with the AI Wellness Assistant server-side to resolve questions about local dishes instantly.
              </p>
            </div>

          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center space-y-4">
          <h3 className="font-display font-bold text-2xl text-forest">Ready to Optimize Your Plate?</h3>
          <p className="text-xs sm:text-sm text-charcoal/70 max-w-md mx-auto">No credit card or payments required. Free launch access is fully activated for all new users.</p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentPage('signup')}
              className="bg-primary-dark hover:bg-primary-hover text-cream text-sm font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all hover:shadow-lg flex items-center gap-2 mx-auto"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

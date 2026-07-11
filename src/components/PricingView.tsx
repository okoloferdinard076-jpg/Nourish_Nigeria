/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Check, 
  HelpCircle, 
  Sparkles, 
  CreditCard, 
  ShieldCheck, 
  Loader, 
  ChevronRight,
  MessageCircle,
  TrendingUp,
  Receipt
} from 'lucide-react';
import { Page } from '../types';

interface PricingViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function PricingView({ setCurrentPage }: PricingViewProps) {
  const [billingEmail, setBillingEmail] = useState('');
  const [billingName, setBillingName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('monthly');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handlePaystackMock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!billingEmail || !billingName) {
      setErrorMessage('Please provide your name and email to proceed.');
      return;
    }

    setProcessing(true);
    setErrorMessage('');

    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
    }, 1500);
  };

  const freeFeatures = [
    "Full access to the 1-minute Onboarding questionnaire",
    "Tailored local food optimizer (Diabetes, Hypertension guidelines)",
    "Portion control tips for traditional Nigerian cuisine",
    "Server-side secured AI Wellness Chat (unlimited queries during launch)",
    "Daily health metrics tracking (Weight, Sugar, Blood Pressure logs)",
    "Secure HIPAA-compliant data privacy protections"
  ];

  const premiumFeatures = [
    "Priority AI engine response speeds",
    "Direct continuous WhatsApp chat sync (chat with assistant on WhatsApp)",
    "Weekly meal plan PDF generation (download to print)",
    "Advanced long-term metrics telemetry charts",
    "Direct doctor report generation (one-click PDF summary to show your doctor)",
    "24/7 priority emergency escalation partner notifications"
  ];

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Launch Pricing</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest tracking-tight">
            Simple, Transparent Value
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 max-w-xl mx-auto leading-relaxed">
            Nourish is currently free for all launch members. Explore our structured future premium tiers and paystack setup mock below.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* FREE LAUNCH TIER */}
          <div className="bg-cream-light border-2 border-primary-dark p-8 rounded-3xl flex flex-col justify-between space-y-6 shadow-xs relative">
            <span className="absolute top-0 right-6 translate-y-[-50%] bg-primary-dark text-cream font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              ACTIVE NOW
            </span>
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-xl text-primary-dark">Launch Member</h3>
                <span className="text-xs text-charcoal/60 block mt-1">Free support for early adopters</span>
              </div>
              <div className="flex items-baseline text-charcoal">
                <span className="text-3xl font-display font-bold">₦0</span>
                <span className="text-xs ml-1 font-mono text-charcoal/60">/ forever during launch</span>
              </div>
              <p className="text-xs text-charcoal/80 leading-relaxed font-sans">
                Access all core diagnostic-adjacent food planners and the AI assistant proxy entirely for free.
              </p>
              
              <div className="h-px bg-forest/5 w-full"></div>

              <ul className="space-y-2.5 text-xs text-charcoal/85">
                {freeFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setCurrentPage('signup')}
              className="w-full bg-primary-dark hover:bg-primary-hover text-cream font-semibold py-3.5 rounded-xl text-xs transition-colors"
            >
              Sign Up Free Now
            </button>
          </div>

          {/* PREMIUM TIER (COMING SOON / PAYSTACK INTEGRATION DEMO) */}
          <div className="bg-cream-light border border-forest/10 p-8 rounded-3xl flex flex-col justify-between space-y-6 shadow-xs relative opacity-95">
            <span className="absolute top-0 right-6 translate-y-[-50%] bg-terracotta text-cream font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              COMING SOON
            </span>
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-xl text-forest">Nourish Pro</h3>
                <span className="text-xs text-charcoal/60 block mt-1">Advanced wellness synchronization</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline text-charcoal">
                  <span className="text-3xl font-display font-bold">₦3,500</span>
                  <span className="text-xs ml-1 font-mono text-charcoal/60">/ monthly</span>
                </div>
                <span className="text-[10px] font-mono block text-terracotta font-semibold">Or ₦35,000 billed annually (Save 16%)</span>
              </div>
              <p className="text-xs text-charcoal/80 leading-relaxed font-sans">
                Unlock automated weekly printable plans, long-term clinical report generation, and continuous WhatsApp synchronization.
              </p>
              
              <div className="h-px bg-forest/5 w-full"></div>

              <ul className="space-y-2.5 text-xs text-charcoal/70">
                {premiumFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
                    <span className="italic">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary-dark/5 p-4 rounded-xl text-center text-xs text-primary-dark font-mono font-semibold">
              Premium tier is disabled during launch. Try the Paystack checkout demo below!
            </div>
          </div>

        </div>

        {/* PAYSTACK CHECKOUT INTERACTIVE WIDGET */}
        <div className="max-w-xl mx-auto bg-cream-light border border-primary-dark/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-4 border-b border-forest/5">
            <div className="p-2 bg-primary-dark/5 rounded-xl text-primary-dark">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-primary-dark flex items-center gap-2">
                <span>Paystack Payment Mockup</span>
                <span className="text-[10px] bg-terracotta/10 text-terracotta font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">Future Integration</span>
              </h3>
              <p className="text-xs text-charcoal/60">Simulate subscription flows using Paystack's interface structure</p>
            </div>
          </div>

          {!success ? (
            <form onSubmit={handlePaystackMock} className="space-y-4 text-xs sm:text-sm">
              {errorMessage && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Billing Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chioma Ademola"
                    value={billingName}
                    onChange={(e) => setBillingName(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Billing Email</label>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.ng"
                    value={billingEmail}
                    onChange={(e) => setBillingEmail(e.target.value)}
                    className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1.5">Select Future Plan</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan('monthly')}
                    className={`py-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center transition-all ${
                      selectedPlan === 'monthly'
                        ? 'border-primary-dark bg-primary-dark/5 text-primary-dark font-bold'
                        : 'border-charcoal/10 bg-cream text-charcoal/60'
                    }`}
                  >
                    <span>Monthly Plan</span>
                    <span className="text-[10px] opacity-70">₦3,500 / month</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan('annual')}
                    className={`py-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center transition-all ${
                      selectedPlan === 'annual'
                        ? 'border-primary-dark bg-primary-dark/5 text-primary-dark font-bold'
                        : 'border-charcoal/10 bg-cream text-charcoal/60'
                    }`}
                  >
                    <span>Annual Plan</span>
                    <span className="text-[10px] opacity-70">₦35,000 / year</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-cream font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                {processing ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    <span>Launching Paystack Checkout...</span>
                  </>
                ) : (
                  <>
                    <span>Initialize Checkout (₦{selectedPlan === 'monthly' ? '3,500' : '35,000'})</span>
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 justify-center pt-2 text-[10px] font-mono text-charcoal/50">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Secured by Paystack Standard Encryption</span>
              </div>
            </form>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-4 animate-fade-in text-xs">
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-full w-fit mx-auto">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <strong className="block text-sm text-emerald-900 font-display">Paystack Simulation Succeeded!</strong>
                <p className="text-emerald-800 text-xs leading-relaxed max-w-sm mx-auto">
                  Excellent! This confirms that our simulated payment parameters are structured correctly. 
                  During the official launch phase, all accounts remain fully free. Your profile (<strong>{billingName}</strong>) has been tagged for future launch discount eligibility.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => { setSuccess(false); setBillingName(''); setBillingEmail(''); }}
                  className="text-xs text-primary-dark font-semibold hover:underline"
                >
                  ← Test Another Transaction
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { Page } from '../types';

interface TermsViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function TermsView({ setCurrentPage }: TermsViewProps) {
  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Service Guidelines</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 max-w-xl mx-auto">
            Agreement guidelines for using our supportive food-optimizer and companion tools.
          </p>
        </div>

        {/* Plain Language Summary */}
        <div className="bg-primary-dark/5 border border-primary-dark/15 p-6 sm:p-8 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-primary-dark font-display font-bold text-base">
            <AlertTriangle className="h-5.5 w-5.5 text-gold" />
            <span>Plain Language Summary (Our Terms in Brief)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-charcoal/80">
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">1. NOT a Doctor</strong>
              <p className="leading-relaxed">This app is a wellness companion. It does not replace medical diagnostics, emergency rooms, or drug prescription plans.</p>
            </div>
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">2. Honest Reporting</strong>
              <p className="leading-relaxed">Please report your metrics honestly to receive accurate customized portion guides for local foods.</p>
            </div>
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">3. Launch Phase</strong>
              <p className="leading-relaxed">We provide this service for free during launch. We do not charge fees, but premium features are modeled for preview.</p>
            </div>
          </div>
        </div>

        {/* Detailed legal text */}
        <div className="bg-cream-light p-6 sm:p-8 rounded-2xl border border-forest/10 space-y-6 text-xs text-charcoal/85 leading-relaxed font-sans">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">1. Acceptable Use of Nourish</h3>
            <p>
              By accessing the Nourish web application, you represent that you are at least 18 years of age and reside in Nigeria or the diaspora. You agree to use the application solely for personal, non-commercial health-tracking, portion-calculating, and wellness planning. You shall not input fraudulent clinical records or interfere with server-side proxy operations.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">2. Absolute Medical Disclaimer</h3>
            <p>
              All recommendations, portion sizing, recipe advice, ingredient substitutions, and AI Wellness Companion responses are for informational, educational, and lifestyle support purposes only. They do <strong>not</strong> constitute medical advice, clinical diagnoses, medical assessments, drug dosage recommendations, or healthcare therapy. Nourish does not replacement physical doctor visits, clinical check-ups, or medical practitioner consultations. Do not ignore professional advice due to content on this site.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">3. Platform Modifications</h3>
            <p>
              We reserve the right to alter, discontinue, suspend, or restrict access to any component, page, or service tier of Nourish during our launch phase without prior notification. Premium subscription elements structured on the Pricing page are informational mockup structures and are not actively billing users.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <button 
            onClick={() => setCurrentPage('home')}
            className="text-xs text-primary-dark hover:underline font-semibold"
          >
            ← Back to Homepage
          </button>
        </div>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, EyeOff, Lock, Server } from 'lucide-react';
import { Page } from '../types';

interface PrivacyPolicyViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function PrivacyPolicyView({ setCurrentPage }: PrivacyPolicyViewProps) {
  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Your Security first</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 max-w-xl mx-auto">
            We handle sensitive medical-adjacent wellness logs. Read our commitment to absolute discretion.
          </p>
        </div>

        {/* Plain Language Summary */}
        <div className="bg-primary-dark/5 border border-primary-dark/15 p-6 sm:p-8 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-primary-dark font-display font-bold text-base">
            <ShieldCheck className="h-5.5 w-5.5 text-gold" />
            <span>Plain Language Summary (Our Oath to You)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-charcoal/80">
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">1. Zero Ad Trackers</strong>
              <p className="leading-relaxed">We never sell, rent, or trade your medical history, blood sugar log, or name to third-party ad networks.</p>
            </div>
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">2. Fully Encrypted</strong>
              <p className="leading-relaxed">All metrics are stored behind secure servers, minimizing database footprint to preserve strict anonymity.</p>
            </div>
            <div className="space-y-1">
              <strong className="block text-primary-dark font-sans font-bold">3. Absolute Control</strong>
              <p className="leading-relaxed">You can delete your account, your logs, or your profile instantly with a single button. No hoops to jump through.</p>
            </div>
          </div>
        </div>

        {/* Detailed Legal Text */}
        <div className="bg-cream-light p-6 sm:p-8 rounded-2xl border border-forest/10 space-y-6 text-xs text-charcoal/85 leading-relaxed font-sans">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">1. Collection of Health Information</h3>
            <p>
              When you use Nourish, you voluntarily input biological parameters (age, sex) and self-reported health conditions (such as Type 2 Diabetes, Hypertension). We process this data strictly to customize your dietary food guidelines and train the server-side AI Wellness Companion on local ingredient constraints. This data is classified as Protected Health Information (PHI) under relevant global guidelines and is managed with high-level security controls.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">2. How Data is Processed</h3>
            <p>
              Your health profile is transmitted securely to our isolated Express backend. When you chat with the AI Wellness Ally, your self-reported conditions are bundled as temporary system prompts proxying the Gemini API to construct localized food suggestions. No permanent medical-profile data is stored by the AI model providers, and your API keys are managed entirely server-side.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">3. Security Auditing</h3>
            <p>
              We implement industry-standard secure socket layers (SSL), regular server auditing, and restrict raw database access to automated cloud processes. While Nourish is a wellness companion and not a licensed clinical provider, we handle wellness records with strict clinical confidentiality standards.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-forest">4. Contact Information</h3>
            <p>
              If you have questions regarding data processing, deletion requests, or cloud storage architecture, reach out directly to our privacy officer at <strong>privacy@nourish.com.ng</strong> or utilize our floating WhatsApp help desks.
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

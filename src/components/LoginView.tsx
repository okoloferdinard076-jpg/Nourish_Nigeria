/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Mail, Lock, Loader, Sparkles } from 'lucide-react';
import { Page, UserProfile } from '../types';

interface LoginViewProps {
  setCurrentPage: (page: Page) => void;
  setUser: (user: UserProfile) => void;
}

export default function LoginView({ setCurrentPage, setUser }: LoginViewProps) {
  const [email, setEmail] = useState('demo@nourish.com.ng');
  const [password, setPassword] = useState('nourish123');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      // Determine if logging in as demo or fresh
      if (email === 'demo@nourish.com.ng') {
        // Pre-completed demo user
        setUser({
          name: 'Babajide Alao',
          age: 42,
          sex: 'Male',
          country: 'Nigeria',
          state: 'Lagos',
          conditions: ['type-2-diabetes', 'hypertension'],
          allergies: 'None',
          isCompleted: true,
          isAdmin: true
        });
        setCurrentPage('dashboard');
      } else {
        // Fresh user that goes to onboarding
        setUser({
          name: email.split('@')[0],
          age: 0,
          sex: 'Male',
          country: 'Nigeria',
          state: 'Lagos',
          conditions: [],
          allergies: '',
          isCompleted: false,
          isAdmin: true
        });
        setCurrentPage('onboarding');
      }
    }, 800);
  };

  const handleQuickDemo = () => {
    setEmail('demo@nourish.com.ng');
    setPassword('nourish123');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: 'Babajide Alao',
        age: 42,
        sex: 'Male',
        country: 'Nigeria',
        state: 'Lagos',
        conditions: ['type-2-diabetes', 'hypertension'],
        allergies: 'None',
        isCompleted: true,
        isAdmin: true
      });
      setCurrentPage('dashboard');
    }, 600);
  };

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-cream-light border border-primary-dark/10 p-8 rounded-3xl shadow-sm space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-2 bg-primary-dark text-cream rounded-xl mb-2">
            <Heart className="h-6 w-6 fill-current" />
          </div>
          <h2 className="font-display font-bold text-2xl text-forest tracking-tight">Welcome Back</h2>
          <p className="text-xs text-charcoal/70">Securely sign in to view your dashboard & personalized food plan.</p>
        </div>

        {/* Quick Demo Assist */}
        <div className="bg-amber-50/60 border border-amber-200 p-4 rounded-xl space-y-2 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-amber-900">
            <Sparkles className="h-4 w-4 text-amber-700 shrink-0" />
            <span>Developer / Quick Preview Mode</span>
          </div>
          <p className="text-amber-800 leading-relaxed text-[11px]">
            To preview a pre-configured health profile with Type 2 Diabetes and Hypertension, use the quick login button below.
          </p>
          <button
            type="button"
            onClick={handleQuickDemo}
            className="w-full bg-amber-600 hover:bg-amber-700 text-cream text-[11px] font-semibold py-2 rounded-lg transition-colors mt-1"
          >
            Sign In with Demo Account
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-charcoal/40">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70">Password</label>
              <button type="button" className="text-xs text-primary-dark hover:underline font-medium">Forgot?</button>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-charcoal/40">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-dark text-cream hover:bg-primary-hover font-semibold py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                <span>Signing in securely...</span>
              </>
            ) : (
              <span>Sign In Securely</span>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-forest/5">
          <p className="text-xs text-charcoal/70">
            Don't have an account yet?{' '}
            <button
              onClick={() => setCurrentPage('signup')}
              className="text-primary-dark font-semibold hover:underline"
            >
              Sign Up free here
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

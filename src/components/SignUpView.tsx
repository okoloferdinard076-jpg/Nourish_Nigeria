/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, ShieldCheck, Mail, Lock, User, Map, Loader } from 'lucide-react';
import { Page, UserProfile } from '../types';

interface SignUpViewProps {
  setCurrentPage: (page: Page) => void;
  setUser: (user: UserProfile) => void;
}

export default function SignUpView({ setCurrentPage, setUser }: SignUpViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [state, setState] = useState('Lagos');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setError('Please accept our privacy consent to continue securely.');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      // Initialize an empty user profile that needs onboarding completion
      setUser({
        name: name,
        age: 0,
        sex: 'Male',
        country: country,
        state: state,
        conditions: [],
        allergies: '',
        isCompleted: false,
        isAdmin: true
      });
      // Route immediately to Onboarding
      setCurrentPage('onboarding');
    }, 900);
  };

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-cream-light border border-primary-dark/10 p-8 rounded-3xl shadow-sm space-y-6">
        
        {/* Top Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-2 bg-primary-dark text-cream rounded-xl mb-2">
            <Heart className="h-6 w-6 fill-current" />
          </div>
          <h2 className="font-display font-bold text-2xl text-forest tracking-tight">Create Secure Account</h2>
          <p className="text-xs text-charcoal/70">Your sensitive health data is safe, encrypted, and fully private.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3.5 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-charcoal/40">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                required
                placeholder="e.g. Babajide Alao"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark"
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">Password</label>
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

          {/* Location details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
              >
                <option value="Nigeria">Nigeria</option>
                <option value="United Kingdom">United Kingdom (Diaspora)</option>
                <option value="United States">United States (Diaspora)</option>
                <option value="Canada">Canada (Diaspora)</option>
                <option value="Other">Other Country</option>
              </select>
            </div>
            
            {country === 'Nigeria' ? (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                >
                  <option value="Lagos">Lagos State</option>
                  <option value="Abuja">Abuja (FCT)</option>
                  <option value="Oyo">Oyo (Ibadan)</option>
                  <option value="Rivers">Rivers (PH)</option>
                  <option value="Anambra">Anambra State</option>
                  <option value="Edo">Edo State</option>
                  <option value="Kano">Kano State</option>
                  <option value="Other">Other State</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1">City Abroad</label>
                <input
                  type="text"
                  placeholder="e.g. London, Houston"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                />
              </div>
            )}
          </div>

          {/* Clear Privacy / Consent checkbox in plain language */}
          <div className="bg-primary-dark/5 p-4 rounded-xl border border-primary-dark/10 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <input
                id="consent-checkbox"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 text-primary-dark border-charcoal/10 rounded focus:ring-primary-dark cursor-pointer"
              />
              <label htmlFor="consent-checkbox" className="text-[11px] text-charcoal/80 leading-relaxed cursor-pointer select-none">
                <strong>Privacy & Safety Consent:</strong> I agree to log my health metrics securely. I understand Nourish is a supportive wellness companion and <strong>does not</strong> provide medical diagnosis, drug treatment, or clinical prescriptions.
              </label>
            </div>
            <div className="text-[10px] text-charcoal/50 leading-relaxed pl-6">
              All records are protected, private, and encrypted. See our full <button type="button" onClick={() => setCurrentPage('privacy')} className="text-primary-dark underline hover:text-primary-hover">Privacy Policy</button>.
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
                <span>Creating secure account...</span>
              </>
            ) : (
              <span>Agree & Create Account</span>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-forest/5">
          <p className="text-xs text-charcoal/70">
            Already have an account?{' '}
            <button
              onClick={() => setCurrentPage('login')}
              className="text-primary-dark font-semibold hover:underline"
            >
              Log In here
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

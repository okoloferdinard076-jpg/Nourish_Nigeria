/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Search, 
  Building2, 
  Sparkles, 
  Star, 
  Filter, 
  Copy, 
  Check, 
  Activity,
  ArrowUpRight,
  Stethoscope,
  ChevronDown
} from 'lucide-react';
import { UserProfile } from '../types';

interface Clinic {
  name: string;
  type: string;
  specialties: string[];
  address: string;
  phone: string;
  description: string;
  recommendedFor: string;
  rating: number;
}

interface ClinicFinderProps {
  user: UserProfile;
}

const NIGERIAN_STATES = [
  { value: 'Lagos', label: 'Lagos State' },
  { value: 'Abuja', label: 'Abuja (FCT)' },
  { value: 'Oyo', label: 'Oyo (Ibadan)' },
  { value: 'Rivers', label: 'Rivers (Port Harcourt)' },
  { value: 'Anambra', label: 'Anambra State' },
  { value: 'Edo', label: 'Edo State' },
  { value: 'Kano', label: 'Kano State' },
  { value: 'Other', label: 'Other Regions' }
];

const CLINIC_TYPES = [
  { value: 'All', label: 'All Types' },
  { value: 'General Hospital', label: 'General / Teaching Hospital' },
  { value: 'Specialist Clinic', label: 'Specialist Clinic' },
  { value: 'Diagnostic Center', label: 'Diagnostic Lab / Center' }
];

export default function ClinicFinder({ user }: ClinicFinderProps) {
  const [selectedState, setSelectedState] = useState<string>(user.state || 'Lagos');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isAI, setIsAI] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Fetch clinics based on current state, user conditions and search query
  const fetchClinics = async (stateVal: string, queryVal: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/clinics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          state: stateVal,
          conditions: user.conditions || [],
          customQuery: queryVal
        })
      });

      if (!response.ok) {
        throw new Error('Failed to retrieve medical registry.');
      }

      const data = await response.json();
      setClinics(data.clinics || []);
      setIsAI(!!data.isAI);
    } catch (err: any) {
      console.error(err);
      setError('Unable to load nearby providers. Showing clinical offline fallbacks.');
    } finally {
      setLoading(false);
    }
  };

  // Run search on mount or state change
  useEffect(() => {
    fetchClinics(selectedState, activeQuery);
  }, [selectedState, activeQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActiveQuery('');
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Filter clinics locally by type
  const displayedClinics = clinics.filter(c => {
    if (selectedType === 'All') return true;
    return c.type.toLowerCase() === selectedType.toLowerCase();
  });

  return (
    <div id="clinic-finder-card" className="bg-cream-light dark:bg-charcoal-light p-6 rounded-3xl border border-primary-dark/10 dark:border-primary-light/5 shadow-xs space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-forest/5 dark:border-primary-light/5 pb-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 dark:bg-emerald-500/20 p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400">
              <Stethoscope className="h-5 w-5 animate-pulse" />
            </div>
            <h3 className="font-display font-black text-base text-primary-dark dark:text-cream tracking-tight">
              Nearby Clinical Support
            </h3>
          </div>
          <p className="text-xs text-charcoal/70 dark:text-cream/70 leading-normal">
            Recommend top-rated endocrinologists, heart care units, and diagnostics around you.
          </p>
        </div>

        {/* State Selection Dropdown */}
        <div className="relative w-full sm:w-auto">
          <label className="block text-[9px] uppercase font-mono font-bold tracking-wider text-charcoal/40 dark:text-cream/40 mb-1">
            Current Region
          </label>
          <div className="relative">
            <select
              id="clinic-state-selector"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="appearance-none bg-cream dark:bg-charcoal border border-charcoal/10 dark:border-primary-light/10 text-charcoal dark:text-cream font-sans text-xs font-bold rounded-xl pl-4 pr-10 py-2.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary-dark dark:focus:ring-primary-light w-full sm:w-52 shadow-xs transition-colors"
            >
              {NIGERIAN_STATES.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-charcoal/50 dark:text-cream/50 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Dynamic Search Box with AI Capabilities */}
      <form onSubmit={handleSearchSubmit} className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40 dark:text-cream/40" />
          <input
            id="clinic-search-input"
            type="text"
            placeholder="Search e.g., 'cardiologist', 'Ikeja lab', 'Wuse clinic'..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-cream dark:bg-charcoal text-charcoal dark:text-cream border border-charcoal/10 dark:border-primary-light/10 pl-10 pr-24 py-3 rounded-2xl text-xs sm:text-sm placeholder-charcoal/40 dark:placeholder-cream/40 focus:outline-none focus:ring-1 focus:ring-primary-dark dark:focus:ring-primary-light shadow-xs"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex gap-1.5">
            {activeQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-[10px] font-bold text-rose-500 hover:text-rose-600 px-2 py-1 bg-rose-50 dark:bg-rose-950/15 rounded-lg cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              id="clinic-search-button"
              type="submit"
              className="bg-primary-dark dark:bg-primary-light text-cream dark:text-charcoal px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-primary-hover dark:hover:bg-cream transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>Find</span>
            </button>
          </div>
        </div>

        {/* AI grounding notification */}
        <div className="flex items-center justify-between bg-primary-dark/5 dark:bg-primary-light/5 px-4 py-2 rounded-xl border border-primary-dark/10 dark:border-primary-light/10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
            <span className="text-[10px] font-sans text-charcoal/80 dark:text-cream/80">
              {isAI 
                ? 'Grounding active via Gemini AI Directory Services.' 
                : 'Showing clinically validated local directory referrals.'}
            </span>
          </div>
          {user.conditions && user.conditions.length > 0 && !user.conditions.includes('none') && (
            <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider shrink-0">
              Filtered for your profile
            </span>
          )}
        </div>
      </form>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] uppercase font-mono font-black text-charcoal/40 dark:text-cream/40 mr-1 flex items-center gap-1">
          <Filter className="h-3 w-3" /> Filter:
        </span>
        {CLINIC_TYPES.map((type) => (
          <button
            key={type.value}
            id={`filter-type-${type.value.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => setSelectedType(type.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              selectedType === type.value
                ? 'bg-primary-dark text-cream dark:bg-primary-light dark:text-charcoal font-bold'
                : 'bg-cream dark:bg-charcoal text-charcoal/70 dark:text-cream/70 border border-charcoal/5 dark:border-primary-light/5 hover:bg-forest/5 dark:hover:bg-primary-light/5'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Clinic Listings */}
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-3 border-primary-dark/25 dark:border-primary-light/25 border-t-primary-dark dark:border-t-primary-light rounded-full animate-spin"></div>
          <span className="text-xs font-mono font-bold text-charcoal/60 dark:text-cream/60">Searching Nigerian databases...</span>
        </div>
      ) : displayedClinics.length === 0 ? (
        <div className="py-12 text-center bg-cream/50 dark:bg-charcoal/50 rounded-2xl border border-dashed border-forest/10 dark:border-primary-light/10 space-y-2">
          <Building2 className="h-8 w-8 text-charcoal/30 dark:text-cream/30 mx-auto" />
          <p className="text-xs font-bold text-charcoal/60 dark:text-cream/60">No matched healthcare providers found in {selectedState}.</p>
          <p className="text-[10px] text-charcoal/40 dark:text-cream/40">Try resetting the search query or selecting another region above.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedClinics.map((clinic, index) => (
            <div 
              key={index} 
              id={`clinic-card-${index}`}
              className="bg-cream dark:bg-charcoal p-5 rounded-2xl border border-forest/5 dark:border-primary-light/5 hover:border-primary-dark/20 dark:hover:border-primary-light/20 transition-all duration-200 space-y-4 hover:shadow-xs group"
            >
              {/* Header inside Card */}
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 text-[9px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-md">
                      {clinic.type}
                    </span>
                    {clinic.specialties.slice(0, 3).map((spec, sIdx) => (
                      <span key={sIdx} className="bg-primary-dark/5 dark:bg-primary-light/5 text-primary-dark dark:text-primary-light text-[9px] font-semibold px-2 py-0.5 rounded-md">
                        {spec}
                      </span>
                    ))}
                  </div>
                  <h4 className="font-display font-black text-sm text-forest dark:text-cream group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors leading-tight">
                    {clinic.name}
                  </h4>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 bg-amber-500/10 text-amber-700 dark:text-amber-400 px-2 py-1 rounded-lg text-xs font-bold shrink-0">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>{clinic.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-charcoal/80 dark:text-cream/80 leading-relaxed font-sans">
                {clinic.description}
              </p>

              {/* Why Recommended clinically */}
              <div className="bg-emerald-500/5 dark:bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/10 flex gap-2.5 text-[11px] text-emerald-950 dark:text-emerald-300 leading-normal">
                <Activity className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Recommended Clinical Utility:</strong> {clinic.recommendedFor}
                </div>
              </div>

              {/* Action Rows (Address, Phone, Inquire) */}
              <div className="pt-2 border-t border-forest/5 dark:border-primary-light/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1 text-[11px] text-charcoal/60 dark:text-cream/60">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary-dark dark:text-primary-light shrink-0" />
                    <span>{clinic.address}</span>
                  </div>
                  {clinic.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-primary-dark dark:text-primary-light shrink-0" />
                      <span>{clinic.phone}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5 w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                  <button
                    id={`btn-copy-contact-${index}`}
                    onClick={() => copyToClipboard(`${clinic.name}\nAddress: ${clinic.address}\nPhone: ${clinic.phone}`, index)}
                    className="flex-1 sm:flex-initial border border-charcoal/10 dark:border-primary-light/15 hover:bg-forest/5 dark:hover:bg-primary-light/5 text-charcoal dark:text-cream px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    title="Copy info to clipboard"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-charcoal/50 dark:text-cream/50" />
                        <span>Copy Contact</span>
                      </>
                    )}
                  </button>
                  <a
                    id={`btn-tele-consult-${index}`}
                    href={`tel:${clinic.phone}`}
                    className="flex-1 sm:flex-initial bg-primary-dark text-cream dark:bg-primary-light dark:text-charcoal hover:bg-primary-hover dark:hover:bg-cream px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Call Provider</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Warning Disclaimer Card */}
      <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/10 text-[10px] text-charcoal/70 dark:text-cream/70 leading-relaxed font-sans">
        <strong>Referral Directory Disclaimer:</strong> These lists are generated for informational assistance and clinical heritage wellness awareness. Nourish does not have any commercial partnerships with these clinics. Always consult your personal primary medical doctor before undergoing serious clinical treatment or changing medication protocols.
      </div>

    </div>
  );
}

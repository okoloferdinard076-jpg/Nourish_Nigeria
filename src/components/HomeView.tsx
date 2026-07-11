/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  ArrowRight, 
  CheckCircle, 
  MessageSquareCode, 
  Utensils, 
  MapPin, 
  ShieldAlert, 
  ShieldCheck,
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Users,
  Activity,
  MessageCircle
} from 'lucide-react';
import { Page, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
  language?: Language;
}

export default function HomeView({ setCurrentPage, language = 'en' }: HomeViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const steps = [
    {
      step: '01',
      title: 'Create your secure account',
      desc: 'Sign up in seconds. We prioritize absolute data security and HIPAA compliance for sensitive health information.'
    },
    {
      step: '02',
      title: 'Tell us about your health',
      desc: 'Complete a quick, private 1-minute questionnaire covering known conditions, age, sex, and food preferences.'
    },
    {
      step: '03',
      title: 'Get local food guidance',
      desc: 'Receive culturally authentic meal recommendations that fit your medical profile, utilizing foods you love.'
    },
    {
      step: '04',
      title: 'Chat with your wellness ally',
      desc: 'Ask our secure AI Wellness Assistant questions about local portion sizes, recipes, and risk checks anytime.'
    }
  ];

  const features = [
    {
      icon: <Utensils className="h-6 w-6 text-terracotta" />,
      title: "Condition-Specific Food Plans",
      desc: "Instant guidance structured for Type 2 Diabetes, Hypertension, or general prevention, mapped perfectly to local ingredients."
    },
    {
      icon: <Activity className="h-6 w-6 text-terracotta" />,
      title: "Realism Over Substitution",
      desc: "No unrealistic western dietary demands. Learn how to adjust Jollof, Moin Moin, and Swallow portions rather than skipping them."
    },
    {
      icon: <MessageSquareCode className="h-6 w-6 text-terracotta" />,
      title: "AI Wellness Assistant",
      desc: "A warm, supportive, server-secured companion to chat about recipes, ingredients, and lifestyle changes anytime."
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-terracotta" />,
      title: "Risk-Flagging Checkins",
      desc: "Gentle prompts to monitor metrics and clear alerts advising clinical consultation if critical symptoms are shared."
    }
  ];

  const faqs = [
    {
      q: "Is Nourish a replacement for my doctor?",
      a: "Absolutely not. Nourish is a supportive wellness and lifestyle companion. We do not diagnose illnesses, prescribe medications, or adjust clinical dosages. Our platform is built to help you implement healthy dietary and lifestyle adjustments in partnership with your regular doctor."
    },
    {
      q: "Are my personal health details kept private?",
      a: "Yes. Your privacy is our highest priority. All data is processed server-side, stored securely, and encrypted. We will never sell or share your medical or personal details with any third parties."
    },
    {
      q: "Is it really free to use?",
      a: "Yes! Nourish is completely free to use during our official launch phase. We want to gather feedback and support as many Nigerians as possible. Premium subscription options will be added in the future as 'Coming Soon' features."
    },
    {
      q: "Does Nourish work if I live outside Nigeria?",
      a: "Yes. While the platform is 'Nigeria-first' (tailored specifically to local Nigerian dishes like eba, moin moin, and amala), it is highly useful for the Nigerian diaspora living in the UK, US, Canada, or anywhere else who still eat traditional meals and want to manage their health."
    },
    {
      q: "How do you select your meals and portions?",
      a: "Our meal plans are designed using unrefined, local whole ingredients (like millet, unripe plantains, and brown Ofada rice) known to have low glycemic indices and high potassium content, helping safely manage glycemic loads and sodium intake."
    }
  ];

  const testimonials = [
    {
      quote: "Before Nourish, every diet sheet my doctor gave me looked like it was written for someone in London. This is the first app that told me exactly how to eat my moin moin and portion my garri without spiking my sugar.",
      name: "Mrs. Chioma Ademola",
      role: "Managing Type 2 Diabetes",
      location: "Lagos State"
    },
    {
      quote: "My blood pressure has been much easier to manage since I learned to substitute salty seasoning cubes with fresh local herbs like scent leaf and locust beans. The advice is so realistic.",
      name: "Mr. Babajide O.",
      role: "Managing Hypertension",
      location: "Abuja (FCT)"
    }
  ];

  return (
    <div className="animate-fade-in bg-cream">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-primary-dark/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-1.5 bg-primary-dark/10 border border-primary-dark/20 text-primary-dark px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide font-sans">
                <Sparkles className="h-3.5 w-3.5 text-gold fill-current" />
                <span>Nigeria's First Culturally-Aware Wellness Platform</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-forest leading-[1.1]">
                {getTranslation(language, 'heroTitle')}
              </h1>
              
              <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-xl">
                {getTranslation(language, 'heroSub')}
              </p>
              
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="bg-primary-dark hover:bg-primary-hover text-cream text-base font-semibold px-8 py-4 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>{getTranslation(language, 'getStarted')}</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => setCurrentPage('how-it-works')}
                  className="border border-primary-dark/20 text-primary-dark bg-cream hover:bg-primary-dark/5 text-base font-semibold px-8 py-4 rounded-xl transition-colors flex items-center justify-center"
                >
                  {getTranslation(language, 'exploreFeatures')}
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-4 text-xs text-charcoal/60 font-mono pt-1">
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-primary-dark" /> No credit card needed
                </span>
                <span className="text-charcoal/30">|</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-primary-dark" /> HIPAA Compliant Privacy
                </span>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="bg-gradient-to-tr from-forest/20 to-terracotta/20 rounded-3xl p-4 md:p-6 shadow-xl">
                <div className="bg-cream border border-forest/10 rounded-2xl p-6 space-y-6">
                  {/* Visual UI Preview */}
                  <div className="flex items-center gap-3 pb-4 border-b border-forest/5">
                    <div className="h-10 w-10 rounded-full bg-primary-dark text-cream flex items-center justify-center font-bold">
                      N
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-primary-dark">Nourish Meal Optimizer</h4>
                      <p className="text-[10px] text-charcoal/60 font-mono">Personalized for Hypertension</p>
                    </div>
                  </div>
                  
                  {/* Traditional Food comparison card */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-charcoal/70 uppercase tracking-wider">How to adjust your lunch:</p>
                    <div className="bg-red-50/60 border border-red-100 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-xs text-red-900 font-bold block">Standard Jollof Rice</span>
                        <span className="text-[10px] text-red-700">Refined white rice, commercial salt seasoning, large portion</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-red-700 bg-red-100/50 px-2.5 py-1 rounded-md shrink-0">GI: 73 (High)</span>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-xs text-emerald-900 font-bold block">Nourish Ofada Jollof</span>
                        <span className="text-[10px] text-emerald-700">Unpolished brown Ofada, extra garden egg salad, natural scent leaf spice</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/50 px-2.5 py-1 rounded-md shrink-0">GI: 50 (Low)</span>
                    </div>
                  </div>

                  <div className="bg-cream-light p-3 rounded-xl border border-primary-dark/5 flex items-start gap-2 text-xs text-charcoal/80 leading-relaxed">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>No boring Western substitutions. We adapt the Nigerian dishes you love to support your body's recovery.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROBLEM / EMPATHY SECTION */}
      <section id="problem-empathy" className="py-16 md:py-24 bg-cream border-y border-forest/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">The Real Frustration</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-forest">
            Tired of health advice that assumes you live in a Western country?
          </h2>
          <div className="h-1 w-16 bg-gold mx-auto rounded-full"></div>
          <p className="font-sans text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-2xl mx-auto">
            Most fitness and medical diet apps tell you to swap to quinoa, eat avocado on whole-wheat bread, or cook kale salad. But that does not reflect what is realistically available, affordable, or culturally normal in Nigeria. Managing chronic conditions like diabetes or hypertension shouldn't mean divorcing your heritage.
          </p>
          <p className="font-sans text-sm sm:text-base text-primary-dark font-medium max-w-xl mx-auto italic">
            "We believe the path to wellness should fit your culture — using local ingredients that keep you connected to your home and your health."
          </p>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section id="how-it-works" className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Process Blueprint</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight">Your Journey in 4 Simple Steps</h2>
            <p className="text-sm sm:text-base text-charcoal/70 max-w-lg mx-auto">Our streamlined on-boarding is designed to respect your time and protect your data.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, idx) => (
              <div key={idx} className="bg-cream-light p-6 rounded-2xl border border-forest/5 text-left relative space-y-4 hover:border-primary-dark/20 transition-all group hover:shadow-xs">
                <span className="font-mono text-4xl font-bold text-primary-dark/15 group-hover:text-terracotta/20 transition-colors block">{item.step}</span>
                <h3 className="font-display font-bold text-base text-forest">{item.title}</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div>
            <button
              onClick={() => setCurrentPage('signup')}
              className="bg-primary-dark hover:bg-primary-hover text-cream text-sm font-semibold px-6 py-3.5 rounded-xl shadow-xs transition-colors"
            >
              Start Free Questionnaire Now
            </button>
          </div>
        </div>
      </section>

      {/* 4. CORE FEATURES SECTION */}
      <section id="core-features" className="py-20 md:py-28 bg-cream border-t border-forest/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Features Left Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Built with Purpose</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight leading-tight">
                Everything you need to thrive daily.
              </h2>
              <div className="h-1 w-16 bg-gold rounded-full"></div>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                Nourish provides clear, medical-adjacent food advice and metrics tracking designed specifically for the African context.
              </p>
              
              <ul className="space-y-3 pt-2 text-xs text-charcoal/80">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-primary-dark" /> Mapped to unpolished Ofada, plantains, okro & spinach
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-primary-dark" /> Server-side secure, anonymous health questionnaires
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-primary-dark" /> Friendly AI Wellness Chat Assistant to test meals
                </li>
              </ul>
            </div>

            {/* Features Right Column (Grid) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feat, idx) => (
                <div key={idx} className="bg-cream-light p-6 rounded-2xl border border-primary-dark/5 space-y-3 hover:border-primary-dark/15 transition-colors">
                  <div className="p-2.5 bg-primary-dark/5 w-fit rounded-xl">
                    {feat.icon}
                  </div>
                  <h3 className="font-display font-bold text-base text-forest">{feat.title}</h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. "BUILT FOR NIGERIA" */}
      <section id="built-for-nigeria" className="py-20 md:py-28 bg-gradient-to-br from-primary-dark/5 to-cream-light border-y border-forest/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider block">Locally Integrated</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight max-w-2xl mx-auto">
              We didn't adapt a foreign app. We built this for Nigeria first.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed max-w-3xl mx-auto">
              Nourish focuses directly on traditional meals. We take the foods you buy at local open markets or modern grocery stores in Lagos, Abuja, or Ibadan and teach you the exact science of cooking them to preserve health.
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 text-left bg-cream p-6 rounded-3xl border border-forest/15">
            <p className="text-xs font-bold uppercase text-charcoal/60 tracking-wider text-center">What our meal optimizer handles:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal/80">
              <div className="bg-cream-light p-4 rounded-2xl border border-forest/5 space-y-1">
                <strong className="text-forest text-sm block">Diabetes swallowing:</strong>
                <p className="text-charcoal/70">Adapting unripe plantain Amala, decreasing refined white starches, and guiding low-glycemic loads.</p>
              </div>
              <div className="bg-cream-light p-4 rounded-2xl border border-forest/5 space-y-1">
                <strong className="text-terracotta text-sm block">Hypertension stews:</strong>
                <p className="text-charcoal/70">Preparing low-sodium Efo Riro using local locust beans (iru) and natural heart-healthy potassium flushes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST & SAFETY SECTION */}
      <section id="trust-safety" className="py-16 md:py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-forest text-cream rounded-3xl p-8 sm:p-12 border border-cream/10 shadow-lg space-y-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 h-40 w-40 rounded-full bg-cream/5"></div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cream/15 rounded-xl">
              <ShieldCheck className="h-6 w-6 text-gold" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold block">Medical safety standards</span>
              <h3 className="font-display text-xl sm:text-2xl font-bold">A Credible Wellness Ally</h3>
            </div>
          </div>

          <div className="h-0.5 w-16 bg-gold rounded-full"></div>

          <div className="space-y-4 text-xs sm:text-sm text-cream/80 leading-relaxed">
            <p>
              This platform is strictly designed to support your daily wellness journey alongside your primary care medical doctor — not replace them. We do not provide clinical treatment, diagnoses, drug prescribing, or healthcare provider services.
            </p>
            <p>
              If our system flags potential severe risk factors (such as extreme systolic blood pressure above 180 mmHg or severe blood glucose conditions) during metrics logging, the platform will immediately show a clear, friendly alert advising you to seek direct clinical consultation with a real physician. Your safety is our highest compass.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 text-xs text-gold font-mono font-bold">
            <CheckCircle className="h-4 w-4" fill="currentColor" /> Fully encrypted server-side health processing
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="testimonials" className="py-16 md:py-24 bg-cream border-t border-forest/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Social Proof</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">Real Stories from Nigeria</h2>
            <p className="text-xs sm:text-sm text-charcoal/60">How our members are reclaiming their lives through culturally aligned nutrition</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-cream-light p-8 rounded-2xl border border-forest/10 text-left space-y-4 relative flex flex-col justify-between">
                <span className="text-6xl font-serif text-terracotta/15 absolute left-4 top-2 select-none">“</span>
                <p className="text-xs sm:text-sm italic text-charcoal/80 leading-relaxed relative z-10">{test.quote}</p>
                <div className="pt-4 border-t border-forest/5 flex justify-between items-center text-xs">
                  <div>
                    <strong className="block text-primary-dark">{test.name}</strong>
                    <span className="text-charcoal/50 text-[10px]">{test.role}</span>
                  </div>
                  <span className="text-terracotta font-semibold text-[10px] uppercase tracking-wider bg-terracotta/10 px-2.5 py-0.5 rounded-full">
                    {test.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="py-20 bg-cream-light border-t border-forest/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Have Questions?</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">Frequently Asked Questions</h2>
            <p className="text-xs text-charcoal/60">Straightforward answers about our launch, safety, and cultural methods</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-cream border border-forest/10 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-5 py-4 flex justify-between items-center gap-4 text-sm sm:text-base font-semibold text-forest font-display"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-terracotta shrink-0" /> : <ChevronDown className="h-4 w-4 text-charcoal/50 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans border-t border-forest/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section id="final-cta" className="py-16 md:py-24 bg-cream text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest tracking-tight leading-tight">
            Take control of your health with the food you love.
          </h2>
          <p className="text-sm sm:text-base text-charcoal/80 max-w-xl mx-auto leading-relaxed">
            Join thousands of Nigerians managing diabetes, hypertension, and general health safely with locally custom-made dietary blueprints.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentPage('signup')}
              className="bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold px-8 py-4 rounded-xl shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
            >
              Get Started Free Today
            </button>
          </div>
          <p className="text-[10px] font-mono text-charcoal/40">Free launch member slot — No payment credentials required</p>
        </div>
      </section>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, MessageCircle, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-forest text-cream/90 pt-16 pb-8 border-t border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core sections */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-cream/10">
          
          {/* Logo & Description */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-cream text-primary-dark p-1.5 rounded-lg">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-cream">Nourish</span>
            </div>
            <p className="text-sm text-cream/70 leading-relaxed font-sans">
              The first wellness platform that understands both your health and your plate. Built for Nigeria, rooted in local foods.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <a 
                href="https://wa.me/2348165686796" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-cream text-xs font-semibold px-4 py-2 rounded-full transition-all hover:scale-105"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-cream text-sm tracking-wide uppercase mb-4">Platform</h4>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <button onClick={() => setCurrentPage('home')} className="hover:text-terracotta text-cream/80 transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('how-it-works')} className="hover:text-terracotta text-cream/80 transition-colors">How It Works</button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('pricing')} className="hover:text-terracotta text-cream/80 transition-colors">Pricing & Launch</button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-terracotta text-cream/80 transition-colors">Help & Support</button>
              </li>
            </ul>
          </div>

          {/* Legal / Information */}
          <div>
            <h4 className="font-display font-semibold text-cream text-sm tracking-wide uppercase mb-4">Information</h4>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <button onClick={() => setCurrentPage('privacy')} className="hover:text-terracotta text-cream/80 transition-colors">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('terms')} className="hover:text-terracotta text-cream/80 transition-colors">Terms of Service</button>
              </li>
              <li>
                <span className="text-cream/50 cursor-default">For Doctors (Partnerships)</span>
              </li>
              <li>
                <span className="text-cream/50 cursor-default">Local Kitchen Networks</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 text-sm">
            <h4 className="font-display font-semibold text-cream text-sm tracking-wide uppercase mb-4">Contact Info</h4>
            <div className="flex items-start gap-2.5 text-cream/80">
              <MapPin className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
              <span>Ikoyi, Lagos State, Nigeria</span>
            </div>
            <div className="flex items-start gap-2.5 text-cream/80">
              <Mail className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
              <span>wellness@nourish.com.ng</span>
            </div>
            <div className="flex items-center gap-2 bg-cream/5 p-3 rounded-lg border border-cream/10 mt-4 text-xs text-cream/65">
              <ShieldCheck className="h-5 w-5 text-gold shrink-0" />
              <span>All communications are fully encrypted and HIPAA compliant.</span>
            </div>
          </div>

        </div>

        {/* Safety & Medical Disclaimers */}
        <div className="pt-8 pb-4 text-xs text-cream/60 leading-relaxed font-sans space-y-3">
          <p>
            <strong>Important Medical Disclaimer:</strong> Nourish is a health, diet, and lifestyle companion app. It is designed to assist you in making healthy lifestyle choices and adjusting traditional meals for chronic conditions. 
            Nourish does <strong>NOT</strong> provide medical diagnosis, prescription, or clinical dosage guidelines, and does <strong>NOT</strong> replace professional advice from a registered medical practitioner.
          </p>
          <p>
            Always consult your physician or a qualified healthcare provider before making any changes to your medication schedule, diet plan, or beginning a new wellness program, especially if you have chronic medical conditions like diabetes or hypertension. Never ignore professional medical advice because of information you read on this platform.
          </p>
        </div>

        {/* Sub-footer */}
        <div className="pt-8 mt-6 border-t border-cream/5 flex flex-col sm:flex-row justify-between items-center text-xs text-cream/50">
          <p>© {currentYear} Nourish Health Ltd. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <button onClick={() => setCurrentPage('privacy')} className="hover:underline">Privacy Policy</button>
            <button onClick={() => setCurrentPage('terms')} className="hover:underline">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
}

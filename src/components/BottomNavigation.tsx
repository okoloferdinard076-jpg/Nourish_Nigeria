/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, 
  LayoutDashboard, 
  Sparkles, 
  HelpCircle, 
  CreditCard, 
  LifeBuoy, 
  Settings 
} from 'lucide-react';
import { Page, UserProfile, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface BottomNavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  user: UserProfile;
  language: Language;
}

export default function BottomNavigation({ currentPage, setCurrentPage, user, language }: BottomNavigationProps) {
  // Determine nav items based on completion status
  const navItems = user.isCompleted
    ? [
        { label: getTranslation(language, 'home'), value: 'home' as Page, icon: Home },
        { label: getTranslation(language, 'dashboard'), value: 'dashboard' as Page, icon: LayoutDashboard },
        { label: getTranslation(language, 'aiChat'), value: 'chat' as Page, icon: Sparkles, badge: 'AI' },
        { label: getTranslation(language, 'pricing'), value: 'pricing' as Page, icon: CreditCard },
        { label: getTranslation(language, 'support'), value: 'contact' as Page, icon: LifeBuoy },
        ...(user.isAdmin ? [{ label: getTranslation(language, 'admin'), value: 'admin' as Page, icon: Settings }] : []),
      ]
    : [
        { label: getTranslation(language, 'home'), value: 'home' as Page, icon: Home },
        { label: getTranslation(language, 'howItWorks'), value: 'how-it-works' as Page, icon: HelpCircle },
        { label: getTranslation(language, 'pricing'), value: 'pricing' as Page, icon: CreditCard },
        { label: getTranslation(language, 'support'), value: 'contact' as Page, icon: LifeBuoy },
        ...(user.isAdmin ? [{ label: getTranslation(language, 'admin'), value: 'admin' as Page, icon: Settings }] : []),
      ];

  // If we are on a minimal page like signup/login/onboarding, don't show the bottom nav
  const isMinimalPage = ['signup', 'login', 'onboarding'].includes(currentPage);
  if (isMinimalPage) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4 sm:pb-6 pointer-events-none">
      <div className="max-w-xl md:max-w-2xl mx-auto pointer-events-auto">
        <nav 
          id="bottom-dock-nav"
          className="backdrop-blur-xl bg-cream/80 dark:bg-charcoal/80 border border-forest/10 dark:border-primary-light/10 shadow-[0_12px_40px_-12px_rgba(40,78,54,0.15)] dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.4)] rounded-2xl sm:rounded-full py-1.5 px-2 flex items-center justify-around relative overflow-hidden transition-all duration-200"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.value;
            
            return (
              <button
                key={item.value}
                onClick={() => setCurrentPage(item.value)}
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-1.5 px-3 sm:px-4 rounded-xl sm:rounded-full transition-all duration-200 cursor-pointer flex-1 sm:flex-initial group ${
                  isActive 
                    ? 'text-primary-dark dark:text-primary-light' 
                    : 'text-charcoal/60 dark:text-cream/60 hover:text-primary-dark dark:hover:text-primary-light'
                }`}
              >
                {/* Active Background Animation */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-primary-dark/5 dark:bg-primary-light/10 -z-10 rounded-xl sm:rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <div className="relative">
                  <Icon className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
                  
                  {item.badge && (
                    <span className="absolute -top-1 -right-2 text-[8px] font-mono font-black bg-amber-500 text-white px-1 rounded-sm leading-none animate-pulse scale-90">
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-[9px] sm:text-xs font-semibold tracking-tight truncate max-w-[60px] sm:max-w-none font-sans">
                  {item.label}
                </span>

                {/* Desktop/Hover micro dot */}
                {isActive && (
                  <span className="hidden sm:block absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-dark dark:bg-primary-light rounded-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

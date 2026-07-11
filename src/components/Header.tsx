/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Heart, 
  MessageCircle, 
  Sun, 
  Moon,
  ShieldCheck
} from 'lucide-react';
import { Page, UserProfile, Language } from '../types';
import { LANGUAGES, getTranslation } from '../utils/translations';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  user: UserProfile;
  logout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Header({ currentPage, setCurrentPage, user, logout, theme, toggleTheme, language, setLanguage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-cream/95 dark:bg-charcoal/95 backdrop-blur-md border-b border-forest/10 dark:border-primary-light/5 shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo */}
          <div 
            id="brand-logo" 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => { setCurrentPage('home'); setIsOpen(false); }}
          >
            <div className="bg-primary-dark dark:bg-primary-light p-2 rounded-xl text-cream dark:text-charcoal flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs">
              <Heart className="h-6 w-6" fill="currentColor" />
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-black text-primary-dark dark:text-cream tracking-tight">Nourish</span>
              <span className="text-[9px] block font-mono text-terracotta dark:text-terracotta-hover -mt-1 tracking-wider font-semibold uppercase">Nigeria Launch</span>
            </div>
          </div>



          {/* Call To Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative" id="language-switcher-desktop">
              <div className="flex items-center gap-1.5 bg-primary-dark/5 dark:bg-primary-light/5 border border-forest/15 dark:border-primary-light/10 hover:border-primary-dark/30 dark:hover:border-primary-light/30 px-3 py-1.5 rounded-xl transition-colors duration-150">
                <span className="text-sm shrink-0" role="img" aria-label="flag">
                  {LANGUAGES.find(l => l.code === language)?.flag || '🇳🇬'}
                </span>
                <select
                  id="header-language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-bold text-charcoal dark:text-cream focus:outline-none cursor-pointer appearance-none pr-3 font-sans"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-cream dark:bg-charcoal text-charcoal dark:text-cream">
                      {lang.nativeLabel} ({lang.code.toUpperCase()})
                    </option>
                  ))}
                </select>
                <div className="absolute right-2.5 pointer-events-none text-charcoal/50 dark:text-cream/50 text-[10px]">▾</div>
              </div>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 text-charcoal/70 dark:text-cream/70 hover:text-primary-dark dark:hover:text-primary-light hover:bg-primary-dark/5 dark:hover:bg-primary-light/5 rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer border border-transparent hover:border-primary-dark/10 dark:hover:border-primary-light/10"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-primary-dark" />}
            </button>

            <a 
              href="https://wa.me/2348165686796" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-primary-dark dark:text-primary-light border border-primary-dark/20 dark:border-primary-light/25 bg-primary-dark/5 dark:bg-primary-light/5 hover:bg-primary-dark/10 dark:hover:bg-primary-light/10 px-3 py-1.5 rounded-full transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600 fill-emerald-600 dark:text-emerald-500 dark:fill-emerald-500" />
              <span>{getTranslation(language, 'whatsappSupport')}</span>
            </a>

            {user.isCompleted ? (
              <div className="flex items-center gap-3 pl-2 border-l border-forest/10 dark:border-primary-light/10">
                <div className="flex flex-col text-right">
                  <span className="text-[10px] font-mono text-charcoal/50 dark:text-cream/50">{getTranslation(language, 'patient')}</span>
                  <span className="text-xs font-bold text-primary-dark dark:text-cream leading-none">{user.name.split(' ')[0]}</span>
                </div>
                {user.isAdmin && (
                  <button
                    onClick={() => setCurrentPage('admin')}
                    className="bg-amber-500/10 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 hover:bg-amber-500/20 dark:hover:bg-amber-500/30 border border-amber-300/35 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    title="Admin Console"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin</span>
                  </button>
                )}
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="bg-primary-dark dark:bg-primary-light text-cream dark:text-charcoal hover:bg-primary-hover dark:hover:bg-cream px-4 py-2 rounded-xl text-xs font-bold transition-all hover:shadow-xs cursor-pointer"
                >
                  {getTranslation(language, 'dashboard')}
                </button>
                <button 
                  onClick={logout}
                  className="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
                >
                  {getTranslation(language, 'exit')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentPage('login')}
                  className="text-charcoal/80 hover:text-primary-dark dark:text-cream/80 dark:hover:text-primary-light font-sans text-sm font-semibold px-3 py-2 transition-colors cursor-pointer"
                >
                  {getTranslation(language, 'login')}
                </button>
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="bg-primary-dark dark:bg-primary-light text-cream dark:text-charcoal hover:bg-primary-hover dark:hover:bg-cream px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  {getTranslation(language, 'joinFree')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Mobile Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-1.5 text-charcoal/70 dark:text-cream/70 hover:text-primary-dark dark:hover:text-primary-light hover:bg-primary-dark/5 dark:hover:bg-primary-light/5 rounded-lg transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-primary-dark" />}
            </button>

            <a 
              href="https://wa.me/2348165686796" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="p-1.5 text-emerald-600 dark:text-emerald-500"
              title="WhatsApp Contact"
            >
              <MessageCircle className="h-5 w-5 fill-emerald-600 dark:fill-emerald-500" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-forest/5 dark:hover:bg-primary-light/5 text-charcoal dark:text-cream cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-cream dark:bg-charcoal border-b border-forest/10 dark:border-primary-light/10 px-4 pt-2 pb-6 space-y-4 animate-fade-in transition-colors duration-200">
          
          {/* Mobile Language Switcher Row */}
          <div className="px-4 py-3 bg-primary-dark/5 dark:bg-primary-light/5 border border-forest/10 dark:border-primary-light/10 rounded-2xl flex items-center justify-between" id="language-switcher-mobile">
            <span className="text-xs font-mono font-bold text-charcoal/60 dark:text-cream/60 uppercase tracking-wider flex items-center gap-1.5">
              <span>🌐 {getTranslation(language, 'languageLabel')}</span>
            </span>
            <div className="relative">
              <div className="flex items-center gap-1.5 bg-cream dark:bg-charcoal border border-forest/10 dark:border-primary-light/15 px-2.5 py-1 rounded-xl">
                <span className="text-xs shrink-0">
                  {LANGUAGES.find(l => l.code === language)?.flag || '🇳🇬'}
                </span>
                <select
                  id="mobile-language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-bold text-charcoal dark:text-cream focus:outline-none cursor-pointer appearance-none pr-3 font-sans"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-cream dark:bg-charcoal text-charcoal dark:text-cream">
                      {lang.nativeLabel}
                    </option>
                  ))}
                </select>
                <div className="absolute right-2 pointer-events-none text-charcoal/50 dark:text-cream/50 text-[10px]">▾</div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            {user.isCompleted ? (
              <>
                <div className="px-4 py-1 text-sm text-charcoal/70 dark:text-cream/70 flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-charcoal/40 dark:text-cream/40">{getTranslation(language, 'patient')}</span>
                  <strong className="text-primary-dark dark:text-primary-light text-base">{user.name}</strong>
                </div>
                <div className="flex flex-col gap-2 px-2 w-full">
                  <div className="grid grid-cols-2 gap-3 w-full">
                    <button
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="border border-rose-200 dark:border-rose-500/20 text-rose-600 py-2.5 rounded-xl text-center text-sm font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/10 transition-colors cursor-pointer"
                    >
                      {getTranslation(language, 'exit')}
                    </button>
                    <button
                      onClick={() => { setCurrentPage('dashboard'); setIsOpen(false); }}
                      className="bg-primary-dark dark:bg-primary-light text-cream dark:text-charcoal py-2.5 rounded-xl text-center text-sm font-bold hover:bg-primary-hover dark:hover:bg-cream transition-colors cursor-pointer"
                    >
                      {getTranslation(language, 'dashboard')}
                    </button>
                  </div>
                  {user.isAdmin && (
                    <button
                      onClick={() => { setCurrentPage('admin'); setIsOpen(false); }}
                      className="w-full bg-amber-500/10 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-300/30 py-2.5 rounded-xl text-center text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Admin Control Panel</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-2">
                <button
                  onClick={() => { setCurrentPage('login'); setIsOpen(false); }}
                  className="border border-primary-dark/20 dark:border-primary-light/20 text-primary-dark dark:text-primary-light py-2.5 rounded-xl text-center text-sm font-bold hover:bg-primary-dark/5 dark:hover:bg-primary-light/5 transition-colors cursor-pointer"
                >
                  {getTranslation(language, 'login')}
                </button>
                <button
                  onClick={() => { setCurrentPage('signup'); setIsOpen(false); }}
                  className="bg-primary-dark dark:bg-primary-light text-cream dark:text-charcoal py-2.5 rounded-xl text-center text-sm font-bold hover:bg-primary-hover dark:hover:bg-cream transition-colors cursor-pointer"
                >
                  {getTranslation(language, 'joinFree')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

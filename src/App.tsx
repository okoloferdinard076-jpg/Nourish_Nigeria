/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { Page, UserProfile, Language } from './types';

// Component Imports
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNavigation from './components/BottomNavigation';
import HomeView from './components/HomeView';
import HowItWorksView from './components/HowItWorksView';
import SignUpView from './components/SignUpView';
import LoginView from './components/LoginView';
import OnboardingFlow from './components/OnboardingFlow';
import DashboardView from './components/DashboardView';
import ChatAssistantView from './components/ChatAssistantView';
import PricingView from './components/PricingView';
import PrivacyPolicyView from './components/PrivacyPolicyView';
import TermsView from './components/TermsView';
import SupportView from './components/SupportView';
import AdminView from './components/AdminView';

export default function App() {
  // Page Routing State
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Language State (English by default, persists in localStorage)
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('nourish_lang_v1');
      if (saved === 'en' || saved === 'yo' || saved === 'ig' || saved === 'ha') return saved;
    } catch (err) {}
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem('nourish_lang_v1', language);
    } catch (err) {}
  }, [language]);

  // Theme State (Light / Dark)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('nourish_theme_v1');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (err) {}
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('nourish_theme_v1', theme);
    } catch (err) {}
  }, [theme]);

  // User Profile State with local storage sync
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('nourish_user_v1');
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.warn("Storage warning: localStorage access is restricted in iframe environment.");
    }
    return {
      name: '',
      age: 0,
      sex: 'Female',
      country: 'Nigeria',
      state: 'Lagos',
      conditions: [],
      allergies: '',
      isCompleted: false
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('nourish_user_v1', JSON.stringify(user));
    } catch (err) {}
  }, [user]);

  // Logout utility
  const logout = () => {
    setUser({
      name: '',
      age: 0,
      sex: 'Female',
      country: 'Nigeria',
      state: 'Lagos',
      conditions: [],
      allergies: '',
      isCompleted: false
    });
    setCurrentPage('home');
  };

  // Scroll to top on page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  // Determine if we should show standard layout wrapper (header/footer)
  const isMinimalPage = ['signup', 'login', 'onboarding'].includes(currentPage);

  return (
    <div className="min-h-screen bg-cream bg-grid-pattern flex flex-col justify-between selection:bg-primary-dark/20 selection:text-primary-dark">
      
      {/* 1. HEADER (Only on standard pages) */}
      {!isMinimalPage && (
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          user={user} 
          logout={logout} 
          theme={theme}
          toggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
          language={language}
          setLanguage={setLanguage}
        />
      )}

      {/* 2. CORE ROUTING DISPATCHER */}
      <main className={`flex-grow ${!isMinimalPage ? 'pb-24 sm:pb-28' : ''}`}>
        {currentPage === 'home' && (
          <HomeView setCurrentPage={setCurrentPage} language={language} />
        )}
        
        {currentPage === 'how-it-works' && (
          <HowItWorksView setCurrentPage={setCurrentPage} language={language} />
        )}

        {currentPage === 'signup' && (
          <SignUpView setCurrentPage={setCurrentPage} setUser={setUser} />
        )}

        {currentPage === 'login' && (
          <LoginView setCurrentPage={setCurrentPage} setUser={setUser} />
        )}

        {currentPage === 'onboarding' && (
          <OnboardingFlow user={user} setUser={setUser} setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'dashboard' && (
          <DashboardView user={user} setCurrentPage={setCurrentPage} isDarkMode={theme === 'dark'} language={language} />
        )}

        {currentPage === 'chat' && (
          <ChatAssistantView user={user} setCurrentPage={setCurrentPage} language={language} />
        )}

        {currentPage === 'pricing' && (
          <PricingView setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPolicyView setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'terms' && (
          <TermsView setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'contact' && (
          <SupportView setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'admin' && (
          <AdminView setCurrentPage={setCurrentPage} currentUser={user} />
        )}
      </main>

      {/* 3. FOOTER (Only on standard pages) */}
      {!isMinimalPage && (
        <Footer setCurrentPage={setCurrentPage} />
      )}

      {/* 4. PERSISTENT FLOATING WHATSAPP BUTTON (FOR NIGERIAN MOBILE HABITS) */}
      <a
        href="https://wa.me/2348165686796"
        target="_blank"
        referrerPolicy="no-referrer"
        className="fixed bottom-24 sm:bottom-6 right-6 z-30 bg-emerald-600 hover:bg-emerald-700 text-cream p-4 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center group"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-out text-xs font-semibold pl-0 group-hover:pl-2">
          WhatsApp Help
        </span>
      </a>

      {/* 5. STICKY BOTTOM NAVIGATION BAR (DOCK) */}
      {!isMinimalPage && (
        <BottomNavigation 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          user={user}
          language={language}
        />
      )}

    </div>
  );
}

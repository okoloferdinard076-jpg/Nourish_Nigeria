/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';

export interface TranslationDictionary {
  // Navigation / Header
  home: string;
  howItWorks: string;
  pricing: string;
  support: string;
  admin: string;
  dashboard: string;
  aiChat: string;
  login: string;
  joinFree: string;
  exit: string;
  whatsappSupport: string;
  patient: string;
  hello: string;
  languageLabel: string;

  // General Dashboard & Interactive Text
  dietPlanner: string;
  dailyNutrition: string;
  healthTracker: string;
  clinicSupport: string;
  reminders: string;
  weeklyProgress: string;
  generateReport: string;
  addMetrics: string;
  disclaimerText: string;
  medicalAdviseDisclaimer: string;

  // Home / Hero View Highlights
  heroTitle: string;
  heroSub: string;
  getStarted: string;
  exploreFeatures: string;
}

export const LANGUAGES: { code: Language; label: string; nativeLabel: string; flag: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇳🇬' },
  { code: 'yo', label: 'Yoruba', nativeLabel: 'Yorùbá', flag: '🇳🇬' },
  { code: 'ig', label: 'Igbo', nativeLabel: 'Asụsụ Igbo', flag: '🇳🇬' },
  { code: 'ha', label: 'Hausa', nativeLabel: 'Harshen Hausa', flag: '🇳🇬' },
];

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    home: "Home",
    howItWorks: "How It Works",
    pricing: "Pricing",
    support: "Support",
    admin: "Admin",
    dashboard: "Dashboard",
    aiChat: "AI Chat Ally",
    login: "Log In",
    joinFree: "Join Free",
    exit: "Exit",
    whatsappSupport: "WhatsApp Support",
    patient: "PATIENT",
    hello: "Hello",
    languageLabel: "Language",

    dietPlanner: "Therapeutic Diet Planner",
    dailyNutrition: "Daily Nutrition & Herb Insights",
    healthTracker: "Metabolic Health Tracker",
    clinicSupport: "Nearby Clinical Support",
    reminders: "Medication & Water Reminders",
    weeklyProgress: "Weekly Health Trends",
    generateReport: "Generate Health Report (PDF)",
    addMetrics: "Log New Metrics",
    disclaimerText: "Nourish provides food therapy guidelines tailored for local Nigerian diets.",
    medicalAdviseDisclaimer: "Always consult a medical doctor before making changes to your drug regimen.",

    heroTitle: "Manage Diabetes & Hypertension with Local Nigerian Diets",
    heroSub: "Nourish pairs therapeutic nutrition science with local Nigerian staples to help you control blood sugar and blood pressure naturally.",
    getStarted: "Start Your Journey",
    exploreFeatures: "How it Works"
  },
  yo: {
    home: "Ile",
    howItWorks: "Bi o ṣe n ṣiṣẹ",
    pricing: "Iye owo",
    support: "Atilẹyin",
    admin: "Alakoso",
    dashboard: "Dashboard",
    aiChat: "AI Chat Alabaṣepọ",
    login: "Wọle",
    joinFree: "Forukọsilẹ Ọfẹ",
    exit: "Jade",
    whatsappSupport: "WhatsApp Atilẹyin",
    patient: "ALÁÌSÀN",
    hello: "Pẹlẹ o",
    languageLabel: "Èdè",

    dietPlanner: "Eto Onjẹ Iwosan",
    dailyNutrition: "Awọn oye Onjẹ ojoojumọ & Ewebe",
    healthTracker: "Olutọju Ilera Metabolic",
    clinicSupport: "Itọju Ile-iwosan to sunmọ",
    reminders: "Oluranti Oogun & Omi",
    weeklyProgress: "Awọn ilana Ilera Olofoojumọ",
    generateReport: "Ṣẹda Iroyin Ilera (PDF)",
    addMetrics: "Wọle Awọn Iwọn Titun",
    disclaimerText: "Nourish n pese awọn ilana itọju ounjẹ ti o baamu fun awọn ounjẹ agbegbe Naijiria.",
    medicalAdviseDisclaimer: "Kan si dokita rẹ nigbagbogbo ṣaaju ṣiṣe awọn ayipada si awọn oogun rẹ.",

    heroTitle: "Ṣakoso Àtọgbẹ & Ẹjẹ riru pẹlu Awọn ounjẹ Naijiria",
    heroSub: "Nourish n darapọ mọ imọ-jinlẹ ounjẹ iwosan pẹlu awọn ounjẹ abinibi Naijiria lati jẹ ki o ṣakoso suga ati ẹjẹ riru nipa ti ara.",
    getStarted: "Bẹrẹ Irin-ajo Rẹ",
    exploreFeatures: "Bi o ṣe n Ṣiṣẹ"
  },
  ig: {
    home: "Ebe Obibi",
    howItWorks: "Otú Ọ na-arụ",
    pricing: "Ụgwọ Ya",
    support: "Nkwado",
    admin: "Onye Nlekọta",
    dashboard: "Dashboard",
    aiChat: "AI Chat Onye Enyemaka",
    login: "Banye",
    joinFree: "Debanye aha n'efu",
    exit: "Pụọ",
    whatsappSupport: "WhatsApp Nkwado",
    patient: "ONYE ỌRỊA",
    hello: "Ndewo",
    languageLabel: "Asụsụ",

    dietPlanner: "Onye Nlekọta Nri Ọgwụ",
    dailyNutrition: "Ihe Omuma Nri Oge Obula & Ahịhịa",
    healthTracker: "Onye Na-atụ Ọganihu Ahụike",
    clinicSupport: "Ụlọ Ọgwụ Dị Nso",
    reminders: "Ihe Ncheta Ọgwụ & Mmiri",
    weeklyProgress: "Ihe Ndị Na-eme n'Ahụike Kwa Izu",
    generateReport: "Mepụta Akụkọ Ahụike (PDF)",
    addMetrics: "Tinye Ihe Ndị Emere",
    disclaimerText: "Nourish na-enye ntuziaka nri ọgwụ emebere maka nri obodo Nigeria.",
    medicalAdviseDisclaimer: "Gwa dọkịta gị okwu mgbe niile tupu ị gbanwee ọgwụ gị.",

    heroTitle: "Jikwaa Ọrịa Shuga & Ọbara Mgbasa site na Nri Nigeria",
    heroSub: "Nourish na-ejikọta sayensị nri na nri obodo Nigeria iji nyere gị aka ịchịkwa shuga ọbara na mgbasa ọbara gị.",
    getStarted: "Malite Njem Gị",
    exploreFeatures: "Otú Ọ na-arụ"
  },
  ha: {
    home: "Gida",
    howItWorks: "Yadda Yake Aiki",
    pricing: "Farashi",
    support: "Taimako",
    admin: "Gudanarwa",
    dashboard: "Dashboard",
    aiChat: "AI Abokin Tattaunawa",
    login: "Shiga",
    joinFree: "Yi Rajista Kyauta",
    exit: "Fita",
    whatsappSupport: "Taimako ta WhatsApp",
    patient: "MARA LAFIYA",
    hello: "Sannu",
    languageLabel: "Yare",

    dietPlanner: "Tsarin Abincin Lafiya",
    dailyNutrition: "Bayanai Kan Abinci Da Ganyaye",
    healthTracker: "Mai Kula Da Lafiyar Jiki",
    clinicSupport: "Asibitoci Na Kusa",
    reminders: "Tuna Shan Magani Da Ruwa",
    weeklyProgress: "Ci Gaban Lafiya Na Mako-Mako",
    generateReport: "Sami Rahoton Lafiya (PDF)",
    addMetrics: "Shigar Da Bayanan Lafiya",
    disclaimerText: "Nourish yana ba da jagororin abinci na musamman don abincin gida na Najeriya.",
    medicalAdviseDisclaimer: "Koyaushe tuntuɓi likita kafin yin canje-canje ga magungunan ku.",

    heroTitle: "Kula da Ciwon Suga da Hawan Jini tare da Abincin Najeriya",
    heroSub: "Nourish yana haɗa kimiyyar abinci mai gina jiki tare da abincin gida na Najeriya don taimaka muku sarrafa suga da hawan jini.",
    getStarted: "Fara Tafiyarku",
    exploreFeatures: "Yadda Yake Aiki"
  }
};

export function getTranslation(lang: Language, key: keyof TranslationDictionary): string {
  return translations[lang]?.[key] || translations['en'][key] || String(key);
}

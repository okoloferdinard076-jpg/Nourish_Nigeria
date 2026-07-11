/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is missing in the environment. Chat assistant will run in fallback simulation mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Curated list of authentic local Nigerian clinical nutrition facts
const FALLBACK_NUTRITION_FACTS = [
  {
    ingredient: "Locust Beans (Iru)",
    localName: "Iru / Dawadawa",
    benefit: "Sodium reduction & heart health",
    fact: "Iru is a fermented seed packed with natural glutamates, giving dishes a savory umami taste. Using it allows you to dramatically reduce or completely eliminate artificial high-sodium seasoning cubes.",
    actionableTip: "Add a tablespoon of fermented iru to your vegetable or egusi soup to boost depth of flavor naturally without adding salt.",
    conditionsTargeted: ["hypertension"]
  },
  {
    ingredient: "Okra",
    localName: "Ila",
    benefit: "Slowing glucose absorption",
    fact: "Okra contains a high amount of soluble fiber (mucilage), which forms a gel-like substance in the digestive tract. This slows down the rate of carbohydrate absorption, helping prevent post-meal blood sugar spikes.",
    actionableTip: "Enjoy freshly steamed, slightly crunchy okra soup alongside a smaller portion of high-fiber swallow like unripe plantain flour.",
    conditionsTargeted: ["type-2-diabetes"]
  },
  {
    ingredient: "Scent Leaf",
    localName: "Efirin / Nchanwu",
    benefit: "Blood pressure regulation",
    fact: "Scent leaf is a potassium-rich herb containing active phytochemicals that help promote arterial dilation and lower peripheral vascular resistance.",
    actionableTip: "Brew a small handful of thoroughly washed scent leaves in hot water for 5 minutes to make a soothing, aromatic scent leaf tea.",
    conditionsTargeted: ["hypertension"]
  },
  {
    ingredient: "Garden Egg",
    localName: "Anara / Igba",
    benefit: "Glycemic management & fiber",
    fact: "Garden eggs are extremely low in calories, have a negligible glycemic index, and are rich in dietary fiber and chlorogenic acid, which improves insulin sensitivity.",
    actionableTip: "Keep fresh garden eggs washed in your fridge and snack on them raw when you feel a mid-day hunger pang, instead of flour-based pastries.",
    conditionsTargeted: ["type-2-diabetes"]
  },
  {
    ingredient: "Moringa Leaves",
    localName: "Ewe Gbegere / Zogale",
    benefit: "Antioxidant-driven glucose reduction",
    fact: "Moringa leaves contain isothiocyanates, which have been shown in clinical trials to help regulate fasting and postprandial blood sugar levels.",
    actionableTip: "Sprinkle dried moringa leaf powder into your daily pap, oats, or vegetable soups just before serving to retain all active enzymes.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"]
  },
  {
    ingredient: "Hibiscus Flowers (Zobo)",
    localName: "Ishapa / Zobo",
    benefit: "Natural ACE inhibitor properties",
    fact: "Studies suggest that organic chemical compounds in red hibiscus calyces act as natural mild ACE inhibitors, aiding blood vessel relaxation.",
    actionableTip: "Boil zobo leaves with ginger and garlic, then cool. Drink zobo without any added sugar or honey. Squeeze in fresh lime for flavor.",
    conditionsTargeted: ["hypertension"]
  },
  {
    ingredient: "Unripe Plantain",
    localName: "Ogede Dudu",
    benefit: "Resistant starch for diabetes",
    fact: "Unripe plantains are rich in resistant starch, which behaves like dietary fiber. It does not break down into glucose rapidly, thus optimizing metabolic control.",
    actionableTip: "Instead of high-glycemic white garri or pounded yam, prepare unripe plantain flour (Elubo) as your swallow, limiting to a fist-sized portion.",
    conditionsTargeted: ["type-2-diabetes"]
  },
  {
    ingredient: "Fluted Pumpkin Leaves (Ugu)",
    localName: "Ugu",
    benefit: "Blood building & cell repair",
    fact: "Ugu leaves are packed with iron, potassium, folic acid, and antioxidant vitamins that strengthen cardiac muscle fibers and support red cell synthesis.",
    actionableTip: "Lightly steam Ugu leaves with onion and minimal palm oil. Do not overcook them, so they retain their vibrant green color and vital nutrients.",
    conditionsTargeted: [] // general wellness fallback
  }
];

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Dynamic daily nutrition fact generator with clinical precision
app.post('/api/nutrition-fact', async (req, res) => {
  try {
    const { conditions = [] } = req.body;
    const ai = getGeminiClient();

    // Reassuring, tailored fallback if API key is not yet set
    if (!ai) {
      // Find relevant facts from local store
      const relevantFacts = FALLBACK_NUTRITION_FACTS.filter(f => 
        f.conditionsTargeted.some(c => conditions.includes(c))
      );
      const chosenFact = relevantFacts.length > 0 
        ? relevantFacts[Math.floor(Math.random() * relevantFacts.length)]
        : FALLBACK_NUTRITION_FACTS[FALLBACK_NUTRITION_FACTS.length - 1]; // Ugu leaves general fallback
      
      res.json({ ...chosenFact, isAI: false });
      return;
    }

    const conditionsStr = conditions.length > 0 && !conditions.includes('none')
      ? conditions.join(', ')
      : 'General Preventive wellness';

    const systemInstruction = `You are "Nourish Clinical Nutritionist", an expert on Nigerian culinary heritage, local ingredients, and clinical health management.
Your task is to generate ONE short, highly specific, evidence-based, and actionable nutrition fact about a local Nigerian ingredient, herb, spice, seed, or vegetable that is highly relevant to these health conditions: ${conditionsStr}.
Respond strictly in JSON format matching the schema provided.
Ensure the ingredient, traditional local name, benefit, physiological fact, and practical actionable tip are all culturally authentic to Nigeria (using terms/names from Yoruba, Igbo, Hausa, or general Nigerian terminology where appropriate) and clinically accurate.
Keep the fact clear and descriptive (25-45 words) explaining why it helps, and keep the actionable tip highly practical (15-30 words).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `Generate a clinical-grade local nutrition fact relevant to managing: ${conditionsStr}.`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ingredient: { type: Type.STRING, description: "Common name of the local Nigerian ingredient, e.g. Scent Leaf, Locust Beans, Garden Egg, Okra, Zobo" },
            localName: { type: Type.STRING, description: "Traditional Nigerian names, e.g. Efirin / Nchanwu / Scent Leaf" },
            benefit: { type: Type.STRING, description: "Short summary of primary wellness benefit, e.g. Glucose control, Sodium reduction" },
            fact: { type: Type.STRING, description: "Physiological explanation of why this ingredient helps the user's targeted health conditions." },
            actionableTip: { type: Type.STRING, description: "A simple culinary instruction on how the user can prepare or integrate this into their daily meals." }
          },
          required: ["ingredient", "localName", "benefit", "fact", "actionableTip"]
        }
      }
    });

    const replyText = response.text;
    if (replyText) {
      const parsed = JSON.parse(replyText.trim());
      res.json({ ...parsed, isAI: true });
    } else {
      throw new Error("Empty response from Gemini");
    }
  } catch (error) {
    console.error("Error generating nutrition fact:", error);
    // Safe clinical fallback
    const { conditions = [] } = req.body;
    const relevantFacts = FALLBACK_NUTRITION_FACTS.filter(f => 
      f.conditionsTargeted.some(c => conditions.includes(c))
    );
    const chosenFact = relevantFacts.length > 0 
      ? relevantFacts[Math.floor(Math.random() * relevantFacts.length)]
      : FALLBACK_NUTRITION_FACTS[FALLBACK_NUTRITION_FACTS.length - 1];
    
    res.json({ ...chosenFact, isAI: false });
  }
});

// AI Wellness Chat Assistant Proxy Route
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, profile } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const ai = getGeminiClient();

    // Reassuring, detailed fallback if API key is not yet set
    if (!ai) {
      setTimeout(() => {
        let fallbackMsg = "Hello! I am your Nourish Assistant. [API Key Warning: GEMINI_API_KEY is not set in the Secrets manager.] ";
        if (profile && profile.name) {
          fallbackMsg += `Greetings, ${profile.name}! `;
        }
        
        fallbackMsg += "To help you manage your nutrition, here is some tailored guidance: ";
        
        const conditions = profile?.conditions || [];
        if (conditions.includes('type-2-diabetes')) {
          fallbackMsg += "Since you are managing Type 2 Diabetes, it is highly recommended to prioritize local fiber-rich foods like Moin Moin (steamed bean cake), unripe plantain flour (Amala), and green leaf vegetables like Efo Riro. Try to keep your starch/swallow portions to a fist-sized ball and double your vegetables. ";
        } else if (conditions.includes('hypertension')) {
          fallbackMsg += "Since you are managing Hypertension, focus on potassium-rich foods like garden eggs and significantly reduce sodium. Replace standard artificial bouillon seasoning cubes with fresh local ingredients like scent leaf, garlic, ginger, and locust beans (iru). ";
        } else {
          fallbackMsg += "Keep pursuing general wellness by cooking local dishes with minimal oil, using whole grains like Ofada brown rice, and keeping hydrated. ";
        }
        
        fallbackMsg += "\n\n*(Note: This is a placeholder response because the Gemini API key is currently missing in the server's environment. Add a GEMINI_API_KEY to active full AI chat capability.)*";
        
        res.json({ reply: fallbackMsg });
      }, 800);
      return;
    }

    // Design-informed system instruction with local, medical-adjacent guidelines
    let systemInstruction = `You are "Nourish Assistant", a premium, highly credible, and empathetic health & wellness companion built specifically for Nigerians. You help people manage chronic conditions (especially Type 2 Diabetes and Hypertension) as well as pursue general wellness.
    
    CRITICAL HEALTH & SAFETY GUARDRAILS:
    1. NEVER diagnose illnesses, prescribe medications, suggest dosages, or interpret lab results.
    2. Explicitly frame your advice as a supportive wellness/lifestyle companion. Encourage users to consult and work closely with their medical doctor.
    3. Maintain a warm, respectful, practical, and elder-sibling/caring-family-doctor tone. Never preach, judge, or shame the user for their food or lifestyle choices.
    
    CULTURAL CUSTOMIZATION GUIDELINES:
    1. Your primary focus is Nigerian culture and cuisine. Refer to local dishes such as Jollof Rice, Eba (Garri), Moin Moin, Amala (Unripe Plantain or Yam flour), Pounded Yam, Akara, Egusi, Efo Riro, Okro Soup, Scent Leaf, Garden Eggs, Millet Porridge (Ogi Baba), etc.
    2. Avoid generic western advice like "eat quinoa" or "swap to kale". Instead, advise on how to adapt local dishes:
       - For Diabetes: Emphasize glycemic load and portion control (e.g., limit carb/swallow portions to a fist-sized ball), swapping high-glycemic white flour with unripe plantain flour, increasing green vegetable stews (Efo Riro, Okro) to double the size of the swallow, and choosing Ofada brown rice.
       - For Hypertension: Emphasize cutting sodium (limiting commercial bouillon cubes, high-salt seasoning), substituting with local natural flavor enhancers (iru/locust beans, garlic, ginger, dry pepper, scent leaf, uziza, onion), and choosing potassium-rich garden eggs.
    3. Keep your advice highly realistic, supportive, and practical for someone living in Nigeria or the diaspora. Keep response clear, well-structured, and use formatting (bullet points) for scannability. Keep the length concise (under 250 words) unless a more detailed breakdown is necessary.
    `;

    if (profile && profile.isCompleted) {
      const conditionsStr = profile.conditions && profile.conditions.length > 0 && !profile.conditions.includes('none')
        ? profile.conditions.join(', ')
        : 'None / General Preventive wellness';

      systemInstruction += `\n\nUSER MEDICAL & CULTURAL PROFILE:
      - Name: ${profile.name}
      - Age: ${profile.age}
      - Sex: ${profile.sex}
      - Location: ${profile.state || 'Lagos'}, ${profile.country || 'Nigeria'}
      - Known Chronic Conditions: ${conditionsStr}
      - Allergies: ${profile.allergies || 'None declared'}
      
      Always tailor your advice specifically to this profile. Address the user by name occasionally, and focus heavily on their specific chronic conditions or preventive goals. Keep in mind their allergies.`;
    }

    // Build conversation contents
    const contents: any[] = [];
    
    if (history && history.length > 0) {
      history.slice(-10).forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }
    
    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "I apologize, I'm unable to process that request right now. Please try again.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({ error: "Sorry, I had trouble communicating with my knowledge base. Please check back shortly." });
  }
});

// Curated authentic Nigerian healthcare providers and specialist facilities
const CURATED_CLINICS = [
  {
    name: "Lagos State University Teaching Hospital (LASUTH)",
    type: "General Hospital",
    specialties: ["Endocrinology", "Cardiology", "General Medicine", "Emergency"],
    address: "1-5 Oba Akinjobi Way, GRA, Ikeja, Lagos",
    phone: "+234 805 770 0022",
    state: "Lagos",
    description: "One of Nigeria's top tertiary teaching hospitals offering dedicated diabetes clinics, cardiac assessment, and multi-specialty care.",
    recommendedFor: "Excellent for multi-specialty support, diabetic retinopathy screenings, and comprehensive cardiovascular evaluations.",
    rating: 4.5
  },
  {
    name: "Lagoon Hospital Ikoyi",
    type: "Specialist Clinic",
    specialties: ["Cardiology", "Internal Medicine", "Nephrology", "General Medicine"],
    address: "11A Boundary Road, Ikoyi, Lagos",
    phone: "+234 708 060 9000",
    state: "Lagos",
    description: "JCI-accredited private hospital with advanced heart care facilities, lifestyle medicine programs, and personalized patient management.",
    recommendedFor: "Premium cardiac care, private consulting, hypertension emergencies, and executive wellness packages.",
    rating: 4.6
  },
  {
    name: "Reddington Heart Centre",
    type: "Specialist Clinic",
    specialties: ["Cardiology", "Endocrinology", "Critical Care", "Diagnostics"],
    address: "39 Adeola Odeku Street, Victoria Island, Lagos",
    phone: "+234 1 271 5341",
    state: "Lagos",
    description: "An ultra-modern multi-specialty tertiary care hospital with a dedicated cardiology center of excellence.",
    recommendedFor: "Advanced cardiology care, heart screening, lipid panels, and acute hypertensive monitoring.",
    rating: 4.7
  },
  {
    name: "MeCure Healthcare Limited",
    type: "Diagnostic Center",
    specialties: ["Diagnostics", "Radiology", "Ophthalmology", "Oncology"],
    address: "Debo Industrial Compound, Apapa-Oshodi Expressway, Oshodi, Lagos",
    phone: "+234 700 632 873",
    state: "Lagos",
    description: "Nigeria's leading diagnostic network offering complete lipid profiles, HbA1c testing, diabetic foot checks, and cardiovascular scans.",
    recommendedFor: "Accurate blood assays, thyroid screens, carotid dopplers, and eye screening for diabetic retinopathy.",
    rating: 4.4
  },
  {
    name: "National Hospital Abuja",
    type: "General Hospital",
    specialties: ["Endocrinology", "Cardiology", "Oncology", "General Medicine"],
    address: "Plot 272, Samuel Ademulegun Street, Central Business District, Abuja",
    phone: "+234 9 623 7200",
    state: "Abuja",
    description: "The premier national referral hospital in Nigeria's capital city, specializing in complex clinical interventions and chronic care.",
    recommendedFor: "Advanced diabetic complications, multi-system chronic care, and tertiary cardiac consultations.",
    rating: 4.3
  },
  {
    name: "Garki Hospital Abuja",
    type: "General Hospital",
    specialties: ["Internal Medicine", "Cardiology", "Diabetes Care", "General Medicine"],
    address: "Block 11, Garki Area 11, Abuja",
    phone: "+234 809 393 3000",
    state: "Abuja",
    description: "A highly efficient hospital famous for excellent outpatient care, prompt emergency triage, and dedicated wellness clinics.",
    recommendedFor: "Hypertension management, routine checkups, blood sugar monitoring, and general patient care.",
    rating: 4.4
  },
  {
    name: "Nizamiye Hospital",
    type: "Specialist Clinic",
    specialties: ["Cardiology", "Gastroenterology", "Internal Medicine", "Diagnostics"],
    address: "Plot 1007, Cadastral Zone, Life Camp, Abuja",
    phone: "+234 818 277 7777",
    state: "Abuja",
    description: "An advanced multi-specialty hospital boasting high-tech cardiac catheterization labs, private clinical suites, and international standards.",
    recommendedFor: "State-of-the-art heart surgery, cardiac stress testing, premium inpatient diabetes management.",
    rating: 4.8
  },
  {
    name: "Limi Cardiocare Clinic",
    type: "Specialist Clinic",
    specialties: ["Cardiology", "Internal Medicine", "Geriatrics", "Diagnostics"],
    address: "Plot 1629, Algiers Street, Wuse Zone 5, Abuja",
    phone: "+234 803 526 2305",
    state: "Abuja",
    description: "Home to Cardiocare Clinic, a top cardiovascular center in FCT specializing in interventional cardiology and intensive metabolic control.",
    recommendedFor: "Fasting insulin checks, continuous blood pressure telemetry, and diabetic nerve assessment.",
    rating: 4.6
  },
  {
    name: "University College Hospital (UCH) Ibadan",
    type: "General Hospital",
    specialties: ["Endocrinology", "Cardiology", "Geriatrics", "Emergency"],
    address: "Queen Elizabeth Road, Ibadan, Oyo",
    phone: "+234 2 241 0088",
    state: "Oyo",
    description: "West Africa's legendary teaching hospital. Hosts a world-renowned Department of Medicine with exceptional metabolic disease clinics.",
    recommendedFor: "Clinical research-driven diabetic guidelines, complicated hypertension cases, and specialized metabolic evaluations.",
    rating: 4.4
  },
  {
    name: "St. Mary's Catholic Hospital (Eleta)",
    type: "General Hospital",
    specialties: ["General Medicine", "Maternity", "Pediatrics", "Chronic Care"],
    address: "Eleta, Ibadan, Oyo",
    phone: "+234 803 400 4880",
    state: "Oyo",
    description: "A mission-based community hospital known for compassionate care, low-cost chronic care treatment options, and solid primary care.",
    recommendedFor: "Cost-effective diabetic checkups, affordable hypertensive medications, and community health advice.",
    rating: 4.2
  },
  {
    name: "University of Port Harcourt Teaching Hospital (UPTH)",
    type: "General Hospital",
    specialties: ["Endocrinology", "Cardiology", "Diagnostics", "Internal Medicine"],
    address: "East-West Road, Choba, Port Harcourt, Rivers",
    phone: "+234 803 310 1445",
    state: "Rivers",
    description: "The premier federal teaching hospital in the South-South region. Highly professional specialist endocrinology and cardiac clinics.",
    recommendedFor: "Complex renal-diabetic disease care, heart failure management, and clinical nutritionist alignment.",
    rating: 4.3
  },
  {
    name: "Meridian Hospital",
    type: "Specialist Clinic",
    specialties: ["Cardiology", "Internal Medicine", "Surgery", "Diagnostics"],
    address: "21 Iloabuchi Street, Mile 1 Diobu, Port Harcourt, Rivers",
    phone: "+234 84 461 411",
    state: "Rivers",
    description: "A highly-rated private multi-specialty clinical group offering state-of-the-art diagnostic screening, coronary support, and lifestyle coaching.",
    recommendedFor: "Prompt outpatient clinical review, cardiovascular fitness testing, and weight-loss monitoring.",
    rating: 4.5
  },
  {
    name: "Aminu Kano Teaching Hospital (AKTH)",
    type: "General Hospital",
    specialties: ["Endocrinology", "Cardiology", "Renal Care", "General Medicine"],
    address: "Zaria Road, Kano, Kano",
    phone: "+234 64 669 881",
    state: "Kano",
    description: "The leading teaching hospital in Northern Nigeria, housing extensive clinical departments for chronic metabolic control and cardiovascular disease.",
    recommendedFor: "Specialized diabetic nephropathy management, Hausa-language clinical guidance, and comprehensive cardiac assessment.",
    rating: 4.4
  },
  {
    name: "Nnamdi Azikiwe University Teaching Hospital (NAUTH)",
    type: "General Hospital",
    specialties: ["Cardiology", "Endocrinology", "Geriatrics", "Diagnostics"],
    address: "Nnewi, Anambra",
    phone: "+234 46 463 663",
    state: "Anambra",
    description: "A highly respected Federal Teaching Hospital known for high clinical standards in internal medicine, cardiac monitoring, and diabetes care.",
    recommendedFor: "Multi-specialty outpatient consulting, chronic disease management, and specialized diagnostic assessments.",
    rating: 4.3
  },
  {
    name: "University of Benin Teaching Hospital (UBTH)",
    type: "General Hospital",
    specialties: ["Cardiology", "Endocrinology", "Internal Medicine", "Diagnostics"],
    address: "Ugbowo, Benin City, Edo",
    phone: "+234 52 600 418",
    state: "Edo",
    description: "A leading South-West tertiary center renowned for high-quality cardiac care, endocrine specialists, and active diabetes support clubs.",
    recommendedFor: "Complicated metabolic disorders, heart arrhythmia monitoring, and comprehensive geriatric checkups.",
    rating: 4.5
  },
  {
    name: "Federal Medical Centre, Ebute Metta",
    type: "General Hospital",
    specialties: ["Internal Medicine", "Cardiology", "Endocrinology", "Diagnostics"],
    address: "Railway Compound, Ebute Metta, Lagos",
    phone: "+234 1 271 5858",
    state: "Other",
    description: "Renowned for its electronic health records system, prompt consulting, and exceptional diabetes care protocols.",
    recommendedFor: "Superb ambulatory blood pressure monitoring, electronic diagnostic panels, and metabolic checkups.",
    rating: 4.6
  }
];

// Healthcare Provider & Clinic Recommendation Endpoint
app.post('/api/clinics', async (req, res) => {
  try {
    const { state = 'Lagos', conditions = [], customQuery = '' } = req.body;
    const ai = getGeminiClient();

    // Reassuring, tailored fallback if Gemini API Key is missing or isAI is false
    if (!ai) {
      // Filter curated clinics by state.
      // If no exact state is matched, we can provide "Lagos" or "Other" as general fallbacks
      let filtered = CURATED_CLINICS.filter(c => c.state.toLowerCase() === state.toLowerCase());
      
      if (filtered.length === 0) {
        // Find general recommendations
        filtered = CURATED_CLINICS.filter(c => c.state === 'Lagos' || c.state === 'Other');
      }

      // If user typed a search query, filter further
      if (customQuery) {
        const queryNormalized = customQuery.toLowerCase();
        filtered = filtered.filter(c => 
          c.name.toLowerCase().includes(queryNormalized) ||
          c.specialties.some(s => s.toLowerCase().includes(queryNormalized)) ||
          c.description.toLowerCase().includes(queryNormalized)
        );
      }

      res.json({ clinics: filtered, isAI: false });
      return;
    }

    const conditionsStr = conditions.length > 0 && !conditions.includes('none')
      ? conditions.join(', ')
      : 'General metabolic wellness';

    const systemInstruction = `You are "Nourish Medical Directory Finder", an expert clinical referral assistant specializing in healthcare systems across Nigeria.
Your job is to recommend 3-4 top-tier, actual, real-world clinics, hospitals, diagnostic laboratories, or pharmacies located in "${state}", Nigeria.
Always tailor recommendations to support users managing these health conditions: ${conditionsStr}.
If the user specifies a particular question/search query ("${customQuery}"), focus heavily on fulfilling it.

Rules for response:
1. Return ONLY authentic, real-world hospitals, healthcare centers, laboratories, or pharmacies that physically exist in Nigeria.
2. For Diabetes, suggest endocrine centers, labs for HbA1c/glucose assays, eye care clinics (for retinopathy screening), and general/teaching hospitals.
3. For Hypertension, suggest heart clinics, blood pressure diagnostic nodes, or cardiac clinics.
4. Conclude strictly in valid JSON format. Do not write text before or after the JSON.`;

    const userPrompt = `List 3 to 4 reputable and real healthcare clinics, hospitals, or diagnostic labs in ${state} State, Nigeria suitable for a patient managing ${conditionsStr}. ${customQuery ? `User search query is: "${customQuery}"` : ''}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.6,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            clinics: {
              type: Type.ARRAY,
              description: "List of recommended hospitals, clinics, or laboratories",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Authentic name of the clinical facility" },
                  type: { type: Type.STRING, description: "One of: General Hospital, Specialist Clinic, Diagnostic Center, Pharmacy / Health Hub" },
                  specialties: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING },
                    description: "Specific fields they cover, e.g. Cardiology, Endocrinology, Diagnostics, Ophthalmology" 
                  },
                  address: { type: Type.STRING, description: "Physical street address in Nigeria" },
                  phone: { type: Type.STRING, description: "Phone contact or customer line" },
                  description: { type: Type.STRING, description: "Brief overview of the facility and its clinical reputation (30-50 words)" },
                  recommendedFor: { type: Type.STRING, description: "Specific explanation of why this center is perfect for managing the user's targeted chronic conditions" },
                  rating: { type: Type.NUMBER, description: "Typical rating based on reputation, between 4.1 and 4.9" }
                },
                required: ["name", "type", "specialties", "address", "phone", "description", "recommendedFor", "rating"]
              }
            }
          },
          required: ["clinics"]
        }
      }
    });

    const replyText = response.text;
    if (replyText) {
      const parsed = JSON.parse(replyText.trim());
      res.json({ clinics: parsed.clinics, isAI: true });
    } else {
      throw new Error("Empty response from Gemini clinical director");
    }

  } catch (error) {
    console.error("Clinical Directory API error:", error);
    // Secure curated clinical fallback in case of errors
    const { state = 'Lagos' } = req.body;
    let filtered = CURATED_CLINICS.filter(c => c.state.toLowerCase() === state.toLowerCase());
    if (filtered.length === 0) {
      filtered = CURATED_CLINICS.filter(c => c.state === 'Lagos' || c.state === 'Other');
    }
    res.json({ clinics: filtered, isAI: false });
  }
});


// Configure Vite middleware or serve static build files
async function initServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});

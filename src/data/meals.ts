/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealSuggestion } from '../types';

export const NIGERIAN_MEALS: MealSuggestion[] = [
  {
    name: "Steamed Bean Cake",
    localName: "Moin Moin",
    category: "breakfast",
    description: "Savory steamed bean pudding made from peeled black-eyed peas, onions, pepper, and healthy proteins like boiled egg or mackerel fish.",
    whyGood: "Highly rich in dietary fiber and plant protein. It has a low glycemic index which prevents blood sugar spikes, making it excellent for Type 2 Diabetes.",
    portionGuide: "Enjoy 1-2 medium wraps. Pair with oatmeal or enjoy standalone as a filling, high-protein breakfast.",
    substitutionTips: "Use healthy canola or olive oil instead of excessive palm oil. Add boiled mackerel instead of processed corned beef to keep sodium levels low for hypertension.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "210 kcal",
      protein: "14g",
      carbs: "22g",
      fat: "6g",
      fiber: "7g"
    }
  },
  {
    name: "Millet Porridge with Garden Eggs",
    localName: "Millet Pap (Ogi Baba)",
    category: "breakfast",
    description: "Smooth porridge made from fermented whole millet, served with crunchy fresh local garden eggs (anara/ganyen gauta) on the side.",
    whyGood: "Millet is a whole grain rich in magnesium and complex carbs, which helps regulate blood pressure and slowly releases energy. Garden eggs are low-calorie and high in fiber.",
    portionGuide: "1 medium bowl of unsweetened pap. Do not add refined white sugar; use a splash of skimmed milk or a teaspoon of natural sweetener like stevia if needed.",
    substitutionTips: "Swap traditional high-GI white corn pap (Ogi) for whole grain millet or sorghum pap which has more fiber and a lower glycemic load.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "160 kcal",
      protein: "4g",
      carbs: "30g",
      fat: "2g",
      fiber: "5g"
    }
  },
  {
    name: "Ugu & Egg White Scramble",
    localName: "Egg-Ugu Stir Fry",
    category: "breakfast",
    description: "Fluffy egg whites scrambled with a generous handful of fresh shredded fluted pumpkin leaves (ugu), diced tomatoes, and onions.",
    whyGood: "Extremely low-carb and high-protein. Ugu leaves are packed with iron, potassium, and antioxidants, perfect for supporting cardiac health and keeping insulin levels steady.",
    portionGuide: "Enjoy with 1 slice of whole wheat toast or 1 small boiled unripe plantain finger.",
    substitutionTips: "Discard egg yolks to minimize saturated fats. Cook with cooking spray or less than half a teaspoon of cold-pressed oil.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "140 kcal",
      protein: "12g",
      carbs: "4g",
      fat: "5g",
      fiber: "3g"
    }
  },
  {
    name: "Ofada Brown Rice Jollof",
    localName: "Jollof Ofada with Vegetables",
    category: "lunch",
    description: "Classic Nigerian Jollof rice prepared with unpolished local Ofada brown rice, cooked in a fresh tomato, tatashe (bell pepper), and shombo sauce, with mixed vegetables stirred in.",
    whyGood: "Local Ofada brown rice retains its bran and germ, which means it is packed with fiber and magnesium. This prevents the rapid glucose absorption caused by white parboiled rice.",
    portionGuide: "Limit rice portion to 1 cup (size of a tight fist). Fill half your plate with steam-cooked green vegetables (ugu, spinach, or cabbage salad).",
    substitutionTips: "Replace parboiled foreign white rice with unpolished Ofada rice. Double the onions, carrots, and green beans. Avoid artificial seasoning cubes; use natural spices like garlic, ginger, and rosemary to cut down sodium.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "290 kcal",
      protein: "8g",
      carbs: "48g",
      fat: "5g",
      fiber: "6g"
    }
  },
  {
    name: "Unripe Plantain Amala with Okro Soup",
    localName: "Amala Elubo Koko & Okro Soup",
    category: "lunch",
    description: "A swallowing dish made from green (unripe) plantain flour, paired with a rich, fresh okra soup loaded with locust beans (iru) and flaked salmon or mackerel.",
    whyGood: "Green plantains are rich in resistant starch, which improves insulin sensitivity and has a very low glycemic impact. Okro is highly mucilaginous, helping slow glucose absorption in the gut.",
    portionGuide: "1 medium-sized ball of unripe plantain swallow (fist-sized). Generous portion of okro soup. Eat with plenty of green leaves.",
    substitutionTips: "Avoid traditional white starch (fufu) or high-GI yam flour. Okro soup should be cooked with minimal palm oil (just enough for color) and without artificial seasoning.",
    conditionsTargeted: ["type-2-diabetes"],
    nutritionBrief: {
      calories: "240 kcal",
      protein: "12g",
      carbs: "35g",
      fat: "7g",
      fiber: "9g"
    }
  },
  {
    name: "Boiled Sweet Potato with Garden Egg Stew",
    localName: "Boiled Potato & Anara Sauce",
    category: "lunch",
    description: "Locally grown white sweet potato boiled gently, paired with a chunky stew made from garden eggs, tomatoes, smoked fish, and scent leaves.",
    whyGood: "Sweet potatoes have a lower glycemic index than white yams and are rich in beta-carotene and potassium, helping naturally lower blood pressure and maintain vascular compliance.",
    portionGuide: "Limit to 2 small slices of sweet potato (120g). Spoon a generous serving of garden egg stew over it.",
    substitutionTips: "Use garden egg puree instead of tomato paste to reduce sodium and thickness. Avoid palm oil deep frying.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "220 kcal",
      protein: "6g",
      carbs: "38g",
      fat: "4g",
      fiber: "7g"
    }
  },
  {
    name: "Brown Beans with Unripe Plantain",
    localName: "Ewa ati Ogede Ado",
    category: "lunch",
    description: "Honey beans (Oloyin) or brown beans slow-cooked together with chunks of green unripe plantain, onions, and seasoned with local crayfish.",
    whyGood: "Beans are excellent sources of soluble fiber, which actively traps cholesterol and sugar, preventing rapid spike. Unripe plantains contain zero fast-acting sugars.",
    portionGuide: "1 flat plate. Avoid frying or adding extra vegetable oil at the end.",
    substitutionTips: "Do not fry. Boil everything together in one pot using onions, tomatoes, and scent leaves to create a thick, savory natural sauce.",
    conditionsTargeted: ["type-2-diabetes"],
    nutritionBrief: {
      calories: "280 kcal",
      protein: "15g",
      carbs: "45g",
      fat: "3g",
      fiber: "12g"
    }
  },
  {
    name: "Grilled Croaker with Vegetable Medley",
    localName: "Grilled Fish & Efo Riro",
    category: "dinner",
    description: "Fresh Atlantic Croaker fish seasoned with local peppers and grilled to perfection, paired with Efo Riro (steamed spinach/ugu cooked with minimal oil).",
    whyGood: "Rich in heart-healthy Omega-3 fatty acids which lower blood triglycerides, reducing cardiovascular risk in hypertensive and diabetic individuals. Green leafy vegetables provide potassium to lower blood pressure.",
    portionGuide: "1 whole medium grilled fish. 2 cups of rich spinach/ugu vegetable stew on the side. Standalone or with a small slice of boiled sweet potato.",
    substitutionTips: "Season the fish with dry pepper, garlic, ginger, lemon juice, and scent leaf instead of high-sodium spice mixes. Use olive oil or palm oil sparingly in the spinach.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "320 kcal",
      protein: "28g",
      carbs: "8g",
      fat: "14g",
      fiber: "4g"
    }
  },
  {
    name: "Spiced Catfish Pepper Soup",
    localName: "Catfish Pepper Soup (Light)",
    category: "dinner",
    description: "A light, aromatic broth containing fresh catfish, cooked with native herbs like scent leaf, uda, uziza seeds, ginger, and garlic.",
    whyGood: "Very low in carbohydrates and calories. Extremely rich in warming spices and scent leaves which contain natural antioxidant and anti-inflammatory properties.",
    portionGuide: "1 medium bowl. Ensure you consume more of the fish and broth, and keep sodium low.",
    substitutionTips: "Do not use commercial pepper soup cubes which are high in monosodium glutamate (MSG) and sodium. Grind fresh uziza, uda, and use fresh scent leaves for flavor.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "180 kcal",
      protein: "22g",
      carbs: "3g",
      fat: "8g",
      fiber: "1g"
    }
  },
  {
    name: "Oatmeal Swallow with Ewedu Soup",
    localName: "Oatmeal Swallow & Ewedu",
    category: "dinner",
    description: "Finely blended whole grain rolled oats cooked into a smooth dough, paired with mucilaginous jute leaves (Ewedu) soup, seasoned with iru (locust beans).",
    whyGood: "Oats are high in beta-glucan, a soluble fiber proven to lower blood cholesterol and stabilize glycemic response. Ewedu is highly cooling and packed with blood pressure reducing minerals.",
    portionGuide: "1 small ball of oat swallow (fist-sized). Generous portion of Ewedu soup, with boiled chicken breast or grilled fish as the protein.",
    substitutionTips: "Do not buy pre-packaged oat flour, which may contain starch fillers. Blend your own whole rolled oats at home.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "250 kcal",
      protein: "16g",
      carbs: "32g",
      fat: "5g",
      fiber: "8g"
    }
  },
  {
    name: "Roasted Cashew Nuts & Garden Eggs",
    localName: "Gauta & Kaso",
    category: "snack",
    description: "Crunchy green garden eggs paired with a small handful of unsalted dry-roasted cashew nuts.",
    whyGood: "Garden eggs are virtually carb-free and rich in potassium. Cashews provide magnesium and heart-healthy monounsaturated fats.",
    portionGuide: "3-4 medium garden eggs and 10-12 cashew nuts (1 small handful).",
    substitutionTips: "Ensure cashews are unsalted. Avoid fried groundnuts, which are often over-salted.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "120 kcal",
      protein: "4g",
      carbs: "6g",
      fat: "9g",
      fiber: "3g"
    }
  },
  {
    name: "Scent Leaf & Ginger Infusion",
    localName: "Scent Leaf Tea",
    category: "snack",
    description: "An invigorating hot herbal tea brewed from fresh wild basil leaves (scent leaf/nchanwu/effirin) and grated raw ginger root.",
    whyGood: "Contains zero sugars or calories. Packed with phytochemicals that natural clinical studies show help optimize blood pressure and calm gastrointestinal distress.",
    portionGuide: "1 warm mug (250ml). Consume unsweetened or with half a lime squeezed in.",
    substitutionTips: "Avoid milk, honey, or white sugar. If sweetness is desired, use natural dry stevia leaf extracts.",
    conditionsTargeted: ["type-2-diabetes", "hypertension"],
    nutritionBrief: {
      calories: "15 kcal",
      protein: "0.5g",
      carbs: "2g",
      fat: "0g",
      fiber: "1g"
    }
  }
];

import { Millet, MandiPrice, FPO } from './types';

export const MILLETS: Millet[] = [
  {
    id: 'navane',
    name: { en: 'Navane (Foxtail Millet)', kn: 'ನವಣೆ' },
    scientificName: 'Setaria italica',
    description: {
      en: 'Rich in dietary fiber and protein, excellent for managing diabetes.',
      kn: 'ನಾರು ಮತ್ತು ಪ್ರೋಟೀನ್‌ನಿಂದ ಸಮೃದ್ಧವಾಗಿದೆ, ಮಧುಮೇಹ ನಿರ್ವಹಣೆಗೆ ಅತ್ಯುತ್ತಮವಾಗಿದೆ.',
    },
    benefits: [
      { en: 'Supports healthy heart', kn: 'ಹೃದಯದ ಆರೋಗ್ಯವನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ' },
      { en: 'Lowers blood sugar', kn: 'ರಕ್ತದ ಸಕ್ಕರೆ ಮಟ್ಟವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ' },
    ],
    nutritionalInfo: { protein: '12.3g', fiber: '8g', giIndex: 54 },
    suitableFor: ['Diabetes', 'Weight Loss'],
  },
  {
    id: 'sajje',
    name: { en: 'Sajje (Pearl Millet)', kn: 'ಸಜ್ಜೆ' },
    scientificName: 'Pennisetum glaucum',
    description: {
      en: 'High iron content, provides sustained energy.',
      kn: 'ಹೆಚ್ಚಿನ ಕಬ್ಬಿಣದ ಅಂಶ, ಸುಸ್ಥಿರ ಶಕ್ತಿಯನ್ನು ನೀಡುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Prevents anemia', kn: 'ರಕ್ತಹೀನತೆಯನ್ನು ತಡೆಯುತ್ತದೆ' },
      { en: 'Bone health', kn: 'ಮೂಳೆಗಳ ಆರೋಗ್ಯ' },
    ],
    nutritionalInfo: { protein: '11.6g', fiber: '6.5g', giIndex: 55, iron: '8mg' },
    suitableFor: ['Anemia', 'Energy'],
  },
  {
    id: 'baragu',
    name: { en: 'Baragu (Proso Millet)', kn: 'ಬರಗು' },
    scientificName: 'Panicum miliaceum',
    description: {
      en: 'Nervous system health, high minerals.',
      kn: 'ನರಮಂಡಲದ ಆರೋಗ್ಯ, ಹೆಚ್ಚಿನ ಖನಿಜಾಂಶಗಳು.',
    },
    benefits: [
      { en: 'Nervous system support', kn: 'ನರಮಂಡಲದ ಬೆಂಬಲ' },
      { en: 'High antioxidants', kn: 'ಹೆಚ್ಚಿನ ಉತ್ಕರ್ಷಣ ನಿರೋಧಕಗಳು' },
    ],
    nutritionalInfo: { protein: '12.5g', fiber: '2.2g', giIndex: 52 },
    suitableFor: ['Nerve Health'],
  },
  {
    id: 'ragi',
    name: { en: 'Ragi (Finger Millet)', kn: 'ರಾಗಿ' },
    scientificName: 'Eleusine coracana',
    description: {
      en: 'Calcium superfood, perfect for growing children.',
      kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಸೂಪರ್‌ಫುಡ್, ಬೆಳೆಯುವ ಮಕ್ಕಳಿಗೆ ಸೂಕ್ತ.',
    },
    benefits: [
      { en: 'Bone density', kn: 'ಮೂಳೆ ಸಾಂದ್ರತೆ' },
      { en: 'Natural coolant', kn: 'ನೈಸರ್ಗಿಕ ತಂಪುಕಾರಿ' },
    ],
    nutritionalInfo: { protein: '7.3g', fiber: '3.6g', giIndex: 50 },
    suitableFor: ['Infants', 'Elderly'],
  }
];

export const MANDI_PRICES: MandiPrice[] = [
  { id: '1', milletId: 'navane', city: { en: 'Davangere', kn: 'ದಾವಣಗೆರೆ' }, price: 4200, previousPrice: 4100, lastUpdated: '2024-05-15', trend: 'up' },
  { id: '2', milletId: 'navane', city: { en: 'Bengaluru', kn: 'ಬೆಂಗಳೂರು' }, price: 4550, previousPrice: 4600, lastUpdated: '2024-05-15', trend: 'down' },
  { id: '3', milletId: 'sajje', city: { en: 'Hubli', kn: 'ಹುಬ್ಬಳ್ಳಿ' }, price: 2800, previousPrice: 2800, lastUpdated: '2024-05-15', trend: 'stable' },
  { id: '4', milletId: 'sajje', city: { en: 'Mysuru', kn: 'ಮೈಸೂರು' }, price: 3100, previousPrice: 3050, lastUpdated: '2024-05-15', trend: 'up' },
  { id: '5', milletId: 'baragu', city: { en: 'Gulbarga', kn: 'ಗುಲ್ಬರ್ಗ' }, price: 3800, previousPrice: 3750, lastUpdated: '2024-05-15', trend: 'up' },
];

export const FPOS: FPO[] = [
  {
    id: 'fpo1',
    name: 'Raitha Siri Millet FPO',
    location: { en: 'Chikkaballapur', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ' },
    contact: '+91 9876543210',
    stock: [{ milletId: 'navane', quantity: '500 Quintals' }, { milletId: 'ragi', quantity: '1200 Quintals' }]
  },
  {
    id: 'fpo2',
    name: 'Uttara Karnataka Millets Ltd',
    location: { en: 'Haveri', kn: 'ಹಾವೇರಿ' },
    contact: '+91 8877665544',
    stock: [{ milletId: 'sajje', quantity: '800 Quintals' }]
  }
];

export const TRANSLATIONS = {
  en: {
    welcome: 'Welcome to Siri-Dhanya Hub',
    tagline: 'Leading Karnataka into a Healthy Millet Future',
    farmerRole: 'I am a Farmer',
    consumerRole: 'I am a Consumer',
    mandiWatch: 'Mandi Watch',
    recipeLab: 'Recipe Lab',
    healthBenefits: 'Health Benefits',
    directBuy: 'Direct Buy (FPO)',
    selectMillet: 'Select Millet',
    priceTrend: '7-Day Price Trend',
    currentPrice: 'Current Price (₹/Quintal)',
    generateRecipe: 'Generate AI Recipe',
    searchPlaceholder: 'Search recipes...',
    ingredients: 'Ingredients',
    instructions: 'Step-by-step Instructions',
    requestToBuy: 'Request to Buy',
    milletType: 'Millet Type',
    city: 'City',
    back: 'Back',
  },
  kn: {
    welcome: 'ಸಿರಿ-ಧಾನ್ಯ ಹಬ್‌ಗೆ ಸ್ವಾಗತ',
    tagline: 'ಕರ್ನಾಟಕವನ್ನು ಆರೋಗ್ಯಕರ ಸಿರಿಧಾನ್ಯ ಭವಿಷ್ಯದತ್ತ ಮುನ್ನಡೆಸುವುದು',
    farmerRole: 'ನಾನು ರೈತ',
    consumerRole: 'ನಾನು ಗ್ರಾಹಕ',
    mandiWatch: 'ಮಾರುಕಟ್ಟೆ ವೀಕ್ಷಣೆ',
    recipeLab: 'ರೆಸಿಪಿ ಲ್ಯಾಬ್',
    healthBenefits: 'ಆರೋಗ್ಯ ಪ್ರಯೋಜನಗಳು',
    directBuy: 'ನೇರ ಖರೀದಿ (FPO)',
    selectMillet: 'ಧಾನ್ಯವನ್ನು ಆರಿಸಿ',
    priceTrend: '೭ ದಿನಗಳ ಬೆಲೆ ಪ್ರವೃತ್ತಿ',
    currentPrice: 'ಪ್ರಸ್ತುತ ಬೆಲೆ (₹/ಕ್ವಿಂಟಾಲ್)',
    generateRecipe: 'AI ರೆಸಿಪಿ ತಯಾರಿಸಿ',
    searchPlaceholder: 'ರೆಸಿಪಿ ಹುಡುಕಿ...',
    ingredients: 'ಬೇಕಾಗುವ ಸಾಮಗ್ರಿಗಳು',
    instructions: 'ಹಂತ-ಹಂತದ ಸೂಚನೆಗಳು',
    requestToBuy: 'ಖರೀದಿಸಲು ವಿನಂತಿಸಿ',
    milletType: 'ಸಿರಿಧಾನ್ಯದ ವಿಧ',
    city: 'ನಗರ',
    back: 'ಹಿಂದಕ್ಕೆ',
  }
};

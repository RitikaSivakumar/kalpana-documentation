export type ServiceCategoryId = 'real-estate' | 'documentation' | 'legal-works';

export interface BilingualText {
  en: string;
  ta: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  orderLabel: string;
  icon: 'Building2' | 'FileSignature' | 'Scale';
  title: BilingualText;
  shortTitle: BilingualText;
  highlighted?: boolean;
  description?: BilingualText;
  items?: BilingualText[];
  whatsappPrompt: BilingualText;
}

/**
 * Strictly the three service categories offered by Kalpana Documentation:
 * 1. Real Estate Services
 * 2. Documentation Works
 * 3. 100+ Legal Works (single highlighted category — no individual listings)
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'real-estate',
    orderLabel: '01',
    icon: 'Building2',
    title: {
      en: 'Real Estate Services',
      ta: 'ரியல் எஸ்டேட் சேவைகள்',
    },
    shortTitle: {
      en: 'Real Estate',
      ta: 'ரியல் எஸ்டேட்',
    },
    items: [
      { en: 'Property documentation', ta: 'சொத்து ஆவணப் பணிகள்' },
      { en: 'Land and property registration', ta: 'நிலம் மற்றும் சொத்துப் பதிவு' },
      { en: 'Sale deeds and agreements', ta: 'விற்பனைப் பத்திரங்கள் மற்றும் ஒப்பந்தங்கள்' },
      { en: 'Patta and land-related services', ta: 'பட்டா மற்றும் நிலம் சார்ந்த சேவைகள்' },
      { en: 'Property legal assistance', ta: 'சொத்து சார்ந்த சட்ட உதவி' },
    ],
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Real Estate Services.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், ரியல் எஸ்டேட் சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
  {
    id: 'documentation',
    orderLabel: '02',
    icon: 'FileSignature',
    title: {
      en: 'Documentation Works',
      ta: 'ஆவணப் பணிகள்',
    },
    shortTitle: {
      en: 'Documentation',
      ta: 'ஆவணப் பணிகள்',
    },
    items: [
      { en: 'Document preparation', ta: 'ஆவணத் தயாரிப்பு' },
      { en: 'Stamp paper services', ta: 'முத்திரைத்தாள் சேவைகள்' },
      { en: 'Affidavits and agreements', ta: 'உறுதிமொழிப் பத்திரங்கள் மற்றும் ஒப்பந்தங்கள்' },
      { en: 'Registration documentation', ta: 'பத்திரப்பதிவு ஆவணங்கள்' },
      { en: 'Other documentation assistance', ta: 'பிற ஆவண உதவிகள்' },
    ],
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Documentation Works.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், ஆவணப் பணிகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
  {
    id: 'legal-works',
    orderLabel: '03',
    icon: 'Scale',
    highlighted: true,
    title: {
      en: '100+ Legal Works',
      ta: '100+ சட்டப் பணிகள்',
    },
    shortTitle: {
      en: '100+ Legal Works',
      ta: '100+ சட்டப் பணிகள்',
    },
    description: {
      en: '100+ Legal Works and Professional Assistance Under One Roof.',
      ta: '100-க்கும் மேற்பட்ட சட்டப் பணிகள் மற்றும் தொழில்முறை உதவிகள் ஒரே இடத்தில்.',
    },
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about your 100+ Legal Works.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், தங்களது 100+ சட்டப் பணிகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
];

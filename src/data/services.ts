export type ServiceCategoryId = 'documentation' | 'real-estate' | 'legal-works';

export interface BilingualText {
  en: string;
  ta: string;
  preserveTamil?: boolean;
}

export interface DocumentationSubcategory {
  id: string;
  icon: 'ScrollText' | 'FileCheck2' | 'Briefcase' | 'Stamp';
  featured?: boolean;
  title: BilingualText;
  items: BilingualText[];
}

export interface RealEstateDivision {
  id: 'domestic' | 'commercial';
  code: 'A' | 'B';
  icon: 'Home' | 'Factory';
  title: BilingualText;
  subtitle: BilingualText;
  items: BilingualText[];
  whatsappPrompt: BilingualText;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  orderLabel: string;
  icon: 'FileSignature' | 'Building2' | 'Scale';
  title: BilingualText;
  shortTitle: BilingualText;
  highlighted?: boolean;
  description?: BilingualText;
  whatsappPrompt: BilingualText;
}

/**
 * Approved service order across the entire Kalpana Documentation website:
 * 01. Documentation Works (First & most prominent — Registration Services FIRST, then remaining services + additional Tamil services + bank loan statement)
 * 02. Real Estate Services (Second — divided into A. Domestic Real Estate & B. Commercial Real Estate)
 * 03. 100+ Legal Works (Preserved existing highlighted category)
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'documentation',
    orderLabel: '01',
    icon: 'FileSignature',
    title: {
      en: 'Documentation Works',
      ta: 'ஆவணப் பணிகள்',
    },
    shortTitle: {
      en: 'Documentation',
      ta: 'ஆவணப் பணிகள்',
    },
    description: {
      en: 'Led by comprehensive Registration Services, alongside stamp paper, land records, certificates, statutory filings, notary support, and specialized assistance.',
      ta: 'விரிவான பதிவுச் சேவைகளை முதன்மையாகக் கொண்டு, முத்திரைத்தாள், நில ஆவணங்கள், சான்றிதழ்கள், வரிப் பதிவுகள், நோட்டரி மற்றும் சிறப்புச் சேவைகள்.',
    },
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Documentation Works.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், ஆவணப் பணிகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
  {
    id: 'real-estate',
    orderLabel: '02',
    icon: 'Building2',
    title: {
      en: 'Real Estate Services',
      ta: 'ரியல் எஸ்டேட் சேவைகள்',
    },
    shortTitle: {
      en: 'Real Estate',
      ta: 'ரியல் எஸ்டேட்',
    },
    description: {
      en: 'Dedicated support for Domestic and Commercial properties — including property documentation, land and property registration, sale deeds and agreements, patta services, and property legal assistance.',
      ta: 'குடியிருப்பு மற்றும் வணிகச் சொத்துக்களுக்கான முழுமையான சேவைகள் — சொத்து ஆவணப் பணிகள், நிலம் மற்றும் சொத்துப் பதிவு, விற்பனைப் பத்திரங்கள் மற்றும் ஒப்பந்தங்கள், பட்டா சேவைகள் மற்றும் சொத்து சார்ந்த சட்ட உதவி.',
    },
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Real Estate Services.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், ரியல் எஸ்டேட் சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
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

/**
 * Documentation Works subcategories:
 * 1. REGISTRATION SERVICES (FIRST & MOST PROMINENT — all 8 registration services together)
 * 2. Stamp Paper, Land Records & Certificates
 * 3. Tax, Approvals & Notary Support
 */
export const DOCUMENTATION_SUBCATEGORIES: DocumentationSubcategory[] = [
  {
    id: 'registration-services',
    icon: 'ScrollText',
    featured: true,
    title: {
      en: 'REGISTRATION SERVICES',
      ta: 'பதிவுச் சேவைகள்',
    },
    items: [
      {
        en: 'Document Registration',
        ta: 'பத்திரப்பதிவு',
      },
      {
        en: 'Partnership Registration',
        ta: 'கூட்டாண்மை நிறுவனப் பதிவு',
      },
      {
        en: 'Company Registration',
        ta: 'நிறுவனப் பதிவு',
      },
      {
        en: 'Trademark Registration',
        ta: 'வணிகக் குறியீடு (Trademark) பதிவு',
      },
      {
        en: 'Marriage Registration',
        ta: 'திருமணப் பதிவு',
      },
      {
        en: 'Birth and Death Registration',
        ta: 'பிறப்பு மற்றும் இறப்புப் பதிவு',
      },
      {
        en: 'Trust Registration',
        ta: 'அறக்கட்டளை (Trust) பதிவு',
      },
      {
        en: 'MOD Registration',
        ta: 'MOD பதிவு (அடமான ஒப்பந்தப் பதிவு)',
      },
    ],
  },
  {
    id: 'records-certificates',
    icon: 'FileCheck2',
    title: {
      en: 'Stamp Paper, Land Records & Certificates',
      ta: 'முத்திரைத்தாள், நில ஆவணங்கள் மற்றும் சான்றிதழ்கள்',
    },
    items: [
      {
        en: 'Stamp Paper',
        ta: 'முத்திரைத்தாள்',
      },
      {
        en: 'Certified Copies and Encumbrance Certificates',
        ta: 'சான்றளிக்கப்பட்ட நகல்கள் மற்றும் வில்லங்கச் சான்றிதழ்கள்',
      },
      {
        en: 'Immediate Patta / Chitta Copies',
        ta: 'உடனடி பட்டா / சிட்டா நகல்கள்',
      },
      {
        en: 'Document Mortgage and Patta Transfer',
        ta: 'பத்திர அடமானம் மற்றும் பட்டா மாற்றம்',
      },
      {
        en: 'Birth / Death Certificates',
        ta: 'பிறப்பு / இறப்புச் சான்றிதழ்கள்',
      },
      {
        en: 'Legal Heir Certificates',
        ta: 'வாரிசு சான்றிதழ்கள்',
      },
    ],
  },
  {
    id: 'tax-approvals-notary',
    icon: 'Stamp',
    title: {
      en: 'Tax, Approvals & Notary Support',
      ta: 'வரி, ஒப்புதல்கள் மற்றும் நோட்டரி சேவைகள்',
    },
    items: [
      {
        en: 'GST / IT / MSME / UDYAM Registration',
        ta: 'GST / IT / MSME / UDYAM பதிவு',
      },
      {
        en: 'DTCP and TNRERA',
        ta: 'DTCP மற்றும் TNRERA',
      },
      {
        en: 'Notary Services',
        ta: 'நோட்டரி சேவைகள்',
      },
      {
        en: 'Document preparation',
        ta: 'ஆவணத் தயாரிப்பு',
      },
      {
        en: 'Affidavits and agreements',
        ta: 'உறுதிமொழிப் பத்திரங்கள் மற்றும் ஒப்பந்தங்கள்',
      },
      {
        en: 'Registration documentation',
        ta: 'பத்திரப்பதிவு ஆவணங்கள்',
      },
      {
        en: 'Other documentation assistance',
        ta: 'பிற ஆவண உதவிகள்',
      },
    ],
  },
];

/**
 * Additional services displayed as separate entries retaining exact Tamil spellings.
 */
export const ADDITIONAL_TAMIL_SERVICES: {
  id: string;
  label: BilingualText;
  whatsappPrompt: BilingualText;
}[] = [
  {
    id: 'seer-sevaigal',
    label: {
      en: 'சீர் சேவைகள்',
      ta: 'சீர் சேவைகள்',
      preserveTamil: true,
    },
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about சீர் சேவைகள்.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், சீர் சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
  {
    id: 'eema-sadangu',
    label: {
      en: 'ஈம சடங்கு',
      ta: 'ஈம சடங்கு',
      preserveTamil: true,
    },
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about ஈம சடங்கு.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், ஈம சடங்கு குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
];

export const BANK_LOAN_STATEMENT = {
  title: {
    en: 'All Types of Bank Loan Facilities Arranged',
    ta: 'அனைத்து விதமான வங்கிக் கடன் வசதிகளும் ஏற்பாடு செய்து தரப்படும்',
  },
  whatsappPrompt: {
    en: 'Hello Kalpana Documentation, I would like to enquire about Bank Loan Facilities.',
    ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், வங்கிக் கடன் வசதிகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
  },
};

/**
 * Real Estate Services divided into two distinct divisions:
 * A. Domestic Real Estate (8 subdivisions)
 * B. Commercial Real Estate (7 subdivisions)
 */
export const REAL_ESTATE_DIVISIONS: RealEstateDivision[] = [
  {
    id: 'domestic',
    code: 'A',
    icon: 'Home',
    title: {
      en: 'Domestic Real Estate',
      ta: 'குடியிருப்பு ரியல் எஸ்டேட்',
    },
    subtitle: {
      en: 'Residential land, homes, transactions, leasing, and legal documentation.',
      ta: 'குடியிருப்பு நிலம், வீடுகள், விற்பனை, வாடகை மற்றும் சட்ட ஆவண உதவிகள்.',
    },
    items: [
      {
        en: 'Residential Plots and Land',
        ta: 'குடியிருப்பு மனைகள் மற்றும் நிலங்கள்',
      },
      {
        en: 'Independent Houses and Villas',
        ta: 'தனி வீடுகள் மற்றும் வில்லாக்கள்',
      },
      {
        en: 'Apartments and Flats',
        ta: 'அடுக்குமாடி குடியிருப்புகள் மற்றும் பிளாட்கள்',
      },
      {
        en: 'Residential Property Purchase and Sale',
        ta: 'குடியிருப்புச் சொத்து வாங்குதல் மற்றும் விற்பனை',
      },
      {
        en: 'Rental and Lease Services',
        ta: 'வாடகை மற்றும் குத்தகை சேவைகள்',
      },
      {
        en: 'Residential Property Documentation',
        ta: 'குடியிருப்புச் சொத்து ஆவணப் பணிகள்',
      },
      {
        en: 'Patta / Chitta and Encumbrance Verification',
        ta: 'பட்டா / சிட்டா மற்றும் வில்லங்கச் சான்றிதழ் சரிபார்ப்பு',
      },
      {
        en: 'Property Legal Verification and Guidance',
        ta: 'சொத்துச் சட்டச் சரிபார்ப்பு மற்றும் வழிகாட்டுதல்',
      },
    ],
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Domestic Real Estate Services.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், குடியிருப்பு ரியல் எஸ்டேட் சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
  {
    id: 'commercial',
    code: 'B',
    icon: 'Factory',
    title: {
      en: 'Commercial Real Estate',
      ta: 'வணிக ரியல் எஸ்டேட்',
    },
    subtitle: {
      en: 'Commercial buildings, factory sites, industrial lands, solar properties, and leasing.',
      ta: 'வணிகச் சொத்துக்கள், தொழிற்சாலைகள், தொழில்துறை நிலங்கள், சோலார் நிலம் மற்றும் குத்தகை.',
    },
    items: [
      {
        en: 'Commercial Properties',
        ta: 'வணிகச் சொத்துக்கள்',
      },
      {
        en: 'Factory Properties',
        ta: 'தொழிற்சாலைச் சொத்துக்கள்',
      },
      {
        en: 'Industrial Lands and Buildings',
        ta: 'தொழில்துறை நிலங்கள் மற்றும் கட்டிடங்கள்',
      },
      {
        en: 'Industrial Property Purchase and Sale',
        ta: 'தொழில்துறை சொத்து வாங்குதல் மற்றும் விற்பனை',
      },
      {
        en: 'Industrial Property Documentation',
        ta: 'தொழில்துறை சொத்து ஆவணப் பணிகள்',
      },
      {
        en: 'Solar Panel Land and Property',
        ta: 'சோலார் பேனல் நிலம் மற்றும் சொத்துக்கள்',
      },
      {
        en: 'Commercial and Industrial Property Leasing',
        ta: 'வணிக மற்றும் தொழில்துறை சொத்து குத்தகை',
      },
    ],
    whatsappPrompt: {
      en: 'Hello Kalpana Documentation, I would like to enquire about Commercial Real Estate Services.',
      ta: 'வணக்கம் கல்பனா டாக்குமெண்டேஷன், வணிக ரியல் எஸ்டேட் சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
    },
  },
];

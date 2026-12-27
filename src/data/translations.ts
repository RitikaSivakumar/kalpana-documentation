import type { Language } from '../hooks/useLanguage';

export const BUSINESS_CONTACT = {
  brandNameUpper: 'KALPANA DOCUMENTATION',
  establishedYear: '2010',
  qualifications: 'M.Sc., M.Phil., B.Ed., Ph.D., LLB',
  primaryMobileDisplay: '93442 47126',
  primaryMobileE164: '+919344247126',
  primaryWhatsapp: '919344247126',
  additionalMobiles: [
    { display: '96552 91143', tel: '+919655291143' },
  ],
  officePhones: [
    { label: 'Pollachi', display: '04259 – 296326', tel: '04259296326' },
    { label: 'Anamalai', display: '04253 – 283126', tel: '04253283126' },
  ],
  email: 'kalpanadocpoy@gmail.com',
  websiteDisplay: 'www.documentwriterpollachi.com',
  websiteUrl: 'http://www.documentwriterpollachi.com',
  images: {
    logo: '/images/kalpana-logo.png?v=2',
    bniLogo: '/images/bni-logo.png?v=2',
    profile: '/images/kalpana-profile.jpg',
  },
};

export interface Translations {
  intro: {
    tagline: string;
    skip: string;
    brandName: string;
    ariaLabel: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    realEstate: string;
    documentation: string;
    legalWorks: string;
    trust: string;
    contact: string;
    brandSubtitle: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    exploreBtn: string;
    contactBtn: string;
    servingBadge: string;
    roleBadge: string;
    founderName: string;
    portraitAlt: string;
    achievements: {
      id: 'completed' | 'rank' | 'coverage';
      title: string;
      subtitle: string;
      numeric?: number;
    }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    founderLabel: string;
    founderName: string;
    establishedLabel: string;
    establishedValue: string;
    designationsLabel: string;
    designations: string[];
  };
    services: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      primaryFocusBadge: string;
      highlightedBadge: string;
      countLabel: string;
      enquireBtn: string;
      enquireDocumentationBtn: string;
      enquireRealEstateBtn: string;
      enquireDivisionBtn: string;
      enquireLoanBtn: string;
      bankLoanLabel: string;
      expandAll: string;
      collapseAll: string;
      servicesCountSuffix: string;
      divisionPrefix: string;
    };
  whyUs: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    features: { title: string; desc: string }[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    intro: string;
    initiatives: {
      id: 'elderly' | 'medical' | 'education' | 'community' | 'seer-sevaigal' | 'eema-sadangu';
      title: string;
      desc?: string;
    }[];
    galleryHeading: string;
    galleryPlaceholderTitle: string;
    galleryPlaceholderText: string;
    separationNote: string;
  };
  bniGallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    zoomHint: string;
    thumbnailsLabel: string;
    emptyTitle: string;
    emptyText: string;
  };
  locations: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directionsBtn: string;
    callBtn: string;
    phoneLabel: string;
    offices: {
      id: string;
      badge: string;
      name: string;
      addressLines: string[];
      phoneDisplay: string;
      phoneTel: string;
      mapUrl: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directInfoTitle: string;
    primaryPhoneLabel: string;
    additionalPhonesLabel: string;
    emailLabel: string;
    websiteLabel: string;
    formTitle: string;
    formSubtitle: string;
    formHonestNote: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      mobile: string;
      mobilePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      preferredLanguage: string;
      message: string;
      messagePlaceholder: string;
    };
    langOptions: {
      english: string;
      tamil: string;
    };
    submitBtn: string;
    errors: {
      nameRequired: string;
      mobileRequired: string;
      mobileInvalid: string;
      emailInvalid: string;
    };
    handoffNotice: string;
    whatsappGreeting: string;
    whatsappTooltip: string;
  };
  footer: {
    tagline: string;
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    whatsappLabel: string;
    officeSummary: string;
    copyright: string;
    backToTop: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    intro: {
      brandName: 'KALPANA DOCUMENTATION',
      tagline: 'Documentation You Can Trust',
      skip: 'Skip Intro',
      ariaLabel: 'Kalpana Documentation opening screen',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      realEstate: 'Real Estate',
      documentation: 'Documentation',
      legalWorks: '100+ Legal Works',
      trust: 'Trust',
      contact: 'Contact',
      brandSubtitle: 'Est. 2010 • Pollachi & Anamalai',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'SERVICES ALL OVER TAMIL NADU • EST. 2010',
      heading: 'Trusted Documentation, Real Estate & Legal Works',
      description:
        'Orderly documentation works, stamp paper preparation, registrations, real estate services, and dependable legal assistance tailored for individuals, families, and landowners.',
      exploreBtn: 'Explore Services',
      contactBtn: 'Contact Us',
      servingBadge: 'Serving Since 2010',
      roleBadge: 'Founder & Lead Consultant',
      founderName: 'Prof. Kalpana C',
      portraitAlt: 'Prof. Kalpana C — Founder, Kalpana Documentation',
      achievements: [
        {
          id: 'completed',
          numeric: 1200,
          title: '1200+',
          subtitle: 'Registrations Completed',
        },
        {
          id: 'rank',
          title: 'No. 1',
          subtitle: 'Document Writer in Pollachi',
        },
        {
          id: 'coverage',
          title: 'Tamil Nadu',
          subtitle: 'Services All Over Tamil Nadu',
        },
      ],
    },
    about: {
      eyebrow: 'Our Story',
      heading: 'Guided by Experience & Integrity',
      paragraphs: [
        'Founded in 2010 by Prof. Kalpana C',
        'Our practice brings together academic rigor, legal understanding, and practical experience to provide dependable documentation, registration and legal support. With familiarity in government procedures and government-related works, we help clients navigate documentation requirements with clarity and confidence.',
        'Every file is prepared carefully so clients understand required records, regulatory steps, and realistic timelines without unnecessary confusion or repeat visits.',
      ],
      founderLabel: 'Founder & Lead Consultant',
      founderName: 'Prof. Kalpana C',
      establishedLabel: 'Practice Established',
      establishedValue: '2010',
      designationsLabel: 'Official Designations',
      designations: [
        'Stamp Vendor',
        'Document Writer',
        'Document Registration Consultant',
        'Legal Documentation Consultant',
      ],
    },
    services: {
      eyebrow: 'What We Offer',
      heading: 'Our Services',
      subtitle:
        'Documentation Works, Domestic & Commercial Real Estate Services, and 100+ Legal Works under one roof.',
      primaryFocusBadge: 'Primary Focus',
      highlightedBadge: 'All-in-One Highlight',
      countLabel: 'Legal Works',
      enquireBtn: 'Enquire on WhatsApp',
      enquireDocumentationBtn: 'Enquire Documentation Works',
      enquireRealEstateBtn: 'Enquire Real Estate Services',
      enquireDivisionBtn: 'Enquire This Division',
      enquireLoanBtn: 'Enquire Loan Facilities',
      bankLoanLabel: 'Loan Assistance',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      servicesCountSuffix: 'Services',
      divisionPrefix: 'Division',
    },
    whyUs: {
      eyebrow: 'Service Standards',
      heading: 'How We Work',
      subtitle:
        'Consistent processes designed to keep sensitive legal, property, and personal paperwork accurate and stress-free.',
      features: [
        {
          title: 'Clear Document Checklists',
          desc: 'Confirm every required proof and copy upfront before filing to avoid delays and unnecessary office trips.',
        },
        {
          title: 'Confidential Record Handling',
          desc: 'Personal certificates, identity proofs, and title deeds are reviewed and stored strictly on a need-to-know basis.',
        },
        {
          title: 'Bilingual Drafting Fluency',
          desc: 'Clear communication and structured paperwork support across both English and Tamil requirements.',
        },
        {
          title: 'End-to-End File Coordination',
          desc: 'Deed preparation, stamp valuation, annexures, and appointment readiness aligned into one orderly sequence.',
        },
        {
          title: 'Straightforward Guidance',
          desc: 'Honest explanations of eligibility, verification rules, and institutional procedures with no misleading promises.',
        },
        {
          title: 'Dedicated In-Person Consultation',
          desc: 'Sit down directly with experienced staff to review complex family deeds, land history, or business filings.',
        },
      ],
    },
    trust: {
      eyebrow: 'Social Welfare & Community Development',
      heading: 'Helping Bell Trust',
      intro:
        'A dedicated charitable initiative committed to dignity, compassionate care, and lasting community upliftment—operated separately from our commercial documentation and real estate services.',
      initiatives: [
        {
          id: 'elderly',
          title: 'Elderly Care & Residential Support',
          desc: 'Operating and supporting old-age homes to provide shelter, care, dignity, and assistance to senior citizens.',
        },
        {
          id: 'medical',
          title: 'Medical Financial Assistance',
          desc: 'Providing financial support for medical treatment, healthcare expenses, and assistance to individuals from economically disadvantaged backgrounds.',
        },
        {
          id: 'education',
          title: 'Educational Sponsorship & Student Welfare',
          desc: 'Supporting students through trust-funded educational assistance, scholarships, and academic sponsorship to help them continue their studies.',
        },
        {
          id: 'community',
          title: 'Community Welfare Initiatives',
          desc: 'Supporting underprivileged individuals and families through charitable and social development activities.',
        },
        {
          id: 'seer-sevaigal',
          title: 'Wedding Seer (Seer Varisai) Services',
        },
        {
          id: 'eema-sadangu',
          title: 'Funeral Rites Services',
        },
      ],
      galleryHeading: 'Initiative Photographs',
      galleryPlaceholderTitle: 'Dedicated Photo Archive',
      galleryPlaceholderText:
        'Genuine photographs documenting Helping Bell Trust’s elderly care, medical aid, educational sponsorship, and community outreach activities will be showcased here.',
      separationNote:
        'Helping Bell Trust functions purely as a social welfare and charitable initiative, distinct from the commercial services of Kalpana Documentation.',
    },
    bniGallery: {
      eyebrow: 'Business Networking & Recognition',
      heading: 'BNI Gallery',
      subtitle:
        'Highlights from BNI Capital meetings, member collaborations, and recognition awards.',
      prevLabel: 'Previous BNI photograph',
      nextLabel: 'Next BNI photograph',
      zoomHint: 'View full photograph',
      thumbnailsLabel: 'BNI gallery thumbnails',
      emptyTitle: 'BNI Photographs Coming Soon',
      emptyText:
        'Add BNI photographs to /public/images/bni/ and list them in src/data/bniGallery.ts to display them here.',
    },
    locations: {
      eyebrow: 'Visit Us',
      heading: 'Office Branches',
      subtitle:
        'Walk into either branch for document review, drafting consultations, or filing guidance.',
      directionsBtn: 'Get Directions',
      callBtn: 'Call Branch',
      phoneLabel: 'Branch Landline',
      offices: [
        {
          id: 'pollachi-ho',
          badge: 'Head Office',
          name: 'Pollachi Branch',
          addressLines: [
            '3/10, Andavar Complex,',
            'Opposite Taluk Office, Marappan Lane,',
            'Pollachi – 642 001, Tamil Nadu.',
          ],
          phoneDisplay: '04259 – 296326',
          phoneTel: '04259296326',
          mapUrl:
            'https://www.google.com/maps/search/?api=1&query=Kalpana+Documentation+3%2F10+Andavar+Complex+Marappan+Lane+Opposite+Taluk+Office+Pollachi+642001+Tamil+Nadu',
        },
        {
          id: 'anamalai-bo',
          badge: 'Branch Office',
          name: 'Anamalai Branch',
          addressLines: [
            '3, Sub-Registrar Office Road,',
            'Anamalai – 642 104,',
            'Tamil Nadu.',
          ],
          phoneDisplay: '04253 – 283126',
          phoneTel: '04253283126',
          mapUrl:
            'https://www.google.com/maps/search/?api=1&query=3+Sub+Registrar+Office+Road+Anamalai+642104+Tamil+Nadu',
        },
      ],
    },
    contact: {
      eyebrow: 'Get in Touch',
      heading: 'Contact Us',
      subtitle:
        'Reach our mobile desk directly by phone or email for any documentation or legal assistance.',
      directInfoTitle: 'Direct Contact',
      primaryPhoneLabel: 'Primary Mobile & WhatsApp',
      additionalPhonesLabel: 'Alternate Mobile Number',
      emailLabel: 'Email Address',
      websiteLabel: 'Website',
      formTitle: 'Send an Enquiry',
      formSubtitle:
        'Share a few details about your requirement to launch a pre-filled message on WhatsApp.',
      formHonestNote:
        'No external database is connected to this site; submitting opens WhatsApp directly with your validated message.',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        mobile: 'Mobile Number',
        mobilePlaceholder: '10-digit mobile number',
        email: 'Email Address (Optional)',
        emailPlaceholder: 'you@example.com',
        service: 'Service Category',
        servicePlaceholder: 'Choose a category',
        preferredLanguage: 'Preferred Language',
        message: 'Requirement Details',
        messagePlaceholder: 'Briefly note the document or assistance you need...',
      },
      langOptions: {
        english: 'English',
        tamil: 'Tamil',
      },
      submitBtn: 'Send via WhatsApp',
      errors: {
        nameRequired: 'Please enter your full name.',
        mobileRequired: 'Please enter your mobile number.',
        mobileInvalid: 'Please enter a valid 10-digit Indian mobile number.',
        emailInvalid: 'Please enter a valid email address.',
      },
      handoffNotice:
        'WhatsApp is open with your enquiry details. Press Send inside WhatsApp to deliver your message.',
      whatsappGreeting:
        'Hello Kalpana Documentation, I would like to enquire about your services.',
      whatsappTooltip: 'WhatsApp Us',
    },
    footer: {
      tagline: 'Est. 2010 • Pollachi & Anamalai',
      description:
        'Reliable documentation works, stamp paper preparation, real estate services, and 100+ legal works—offering services all over Tamil Nadu since 2010.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Service Sections',
      contactTitle: 'Quick Contact',
      whatsappLabel: 'WhatsApp Desk',
      officeSummary: 'Opp. Taluk Office, Pollachi – 642 001',
      copyright: '© 2026 Kalpana Documentation. All Rights Reserved.',
      backToTop: 'Top',
    },
  },

  ta: {
    intro: {
      brandName: 'கல்பனா டாக்குமெண்டேஷன்',
      tagline: 'நம்பகமான ஆவண சேவைகள்',
      skip: 'தவிர்க்க',
      ariaLabel: 'கல்பனா டாக்குமெண்டேஷன் தொடக்கத் திரை',
    },
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      realEstate: 'ரியல் எஸ்டேட்',
      documentation: 'ஆவணப் பணிகள்',
      legalWorks: '100+ சட்டப் பணிகள்',
      trust: 'அறக்கட்டளை',
      contact: 'தொடர்புக்கு',
      brandSubtitle: '2010 முதல் • பொள்ளாச்சி & ஆனைமலை',
      openMenu: 'வழிசெலுத்தல் மெனுவைத் திறக்க',
      closeMenu: 'வழிசெலுத்தல் மெனுவை மூட',
    },
    hero: {
      eyebrow: 'தமிழ்நாடு முழுவதும் சேவைகள் • 2010 முதல்',
      heading: 'நம்பகமான ஆவணப் பணிகள், ரியல் எஸ்டேட் & சட்டப் பணிகள்.',
      description:
        'தனிநபர்கள், குடும்பங்கள் மற்றும் நில உரிமையாளர்களுக்கான ஒழுங்கமைக்கப்பட்ட ஆவணப் பணிகள், முத்திரைத்தாள் தயாரிப்பு, பதிவு, ரியல் எஸ்டேட் சேவைகள் மற்றும் சட்ட உதவி.',
      exploreBtn: 'சேவைகளைக் காண்க',
      contactBtn: 'தொடர்புக்கு',
      servingBadge: '2010 முதல் சேவையில்',
      roleBadge: 'நிறுவனர் & தலைமை ஆலோசகர்',
      founderName: 'Prof. Kalpana C',
      portraitAlt: 'Prof. Kalpana C — நிறுவனர், கல்பனா டாக்குமெண்டேஷன்',
      achievements: [
        {
          id: 'completed',
          numeric: 1200,
          title: '1200+',
          subtitle: 'நிறைவேற்றிய பதிவுகள்',
        },
        {
          id: 'rank',
          title: 'நம்பர் 1',
          subtitle: 'பொள்ளாச்சியின் சிறந்த பத்திர எழுத்தர்',
        },
        {
          id: 'coverage',
          title: 'தமிழ்நாடு',
          subtitle: 'தமிழ்நாடு முழுவதும் சேவைகள்',
        },
      ],
    },
    about: {
      eyebrow: 'நமது வரலாறு',
      heading: 'அனுபவம் மற்றும் நேர்மையின் வழிகாட்டுதல்',
      paragraphs: [
        '2010 ஆம் ஆண்டு Prof. Kalpana C அவர்களால் தொடங்கப்பட்டது',
        'நமது மையம் கல்வி சார்ந்த ஆழமான அறிவு, சட்டப் புரிதல் மற்றும் நடைமுறை அனுபவங்களை ஒருங்கிணைத்து நம்பகமான ஆவணப் பணிகள், பதிவு மற்றும் சட்ட உதவிகளை வழங்குகிறது. அரசு நடைமுறைகள் மற்றும் அரசு சார்ந்த பணிகளில் உள்ள பரிச்சயத்துடன், வாடிக்கையாளர்கள் ஆவணத் தேவைகளைத் தெளிவுடனும் நம்பிக்கையுடனும் அணுக உதவுகிறோம்.',
        'தேவையற்ற குழப்பமோ மீண்டும் மீண்டும் அலையும் நிலையோ இன்றி, தேவையான ஆவணங்கள் மற்றும் பதிவுப் படிகளைத் தெளிவாகப் புரிந்துகொள்ளும் வகையில் ஒவ்வொரு கோப்பும் கவனமாகத் தயாரிக்கப்படுகிறது.',
      ],
      founderLabel: 'நிறுவனர் & தலைமை ஆலோசகர்',
      founderName: 'Prof. Kalpana C',
      establishedLabel: 'தொடங்கப்பட்ட ஆண்டு',
      establishedValue: '2010',
      designationsLabel: 'தொழில்முறைப் பொறுப்புகள்',
      designations: [
        'முத்திரைத்தாள் விற்பனையாளர்',
        'பத்திர எழுத்தர்',
        'பத்திரப்பதிவு ஆலோசகர்',
        'சட்ட ஆவண ஆலோசகர்',
      ],
    },
    services: {
      eyebrow: 'எங்கள் பிரிவுகள்',
      heading: 'எங்கள் சேவைகள்',
      subtitle:
        'ஆவணப் பணிகள், குடியிருப்பு மற்றும் வணிக ரியல் எஸ்டேட் சேவைகள் மற்றும் 100+ சட்டப் பணிகள் ஒரே இடத்தில்.',
      primaryFocusBadge: 'முதன்மைப் பிரிவு',
      highlightedBadge: 'சிறப்புப் பிரிவு',
      countLabel: 'சட்டப் பணிகள்',
      enquireBtn: 'வாட்ஸ்அப்பில் கேட்க',
      enquireDocumentationBtn: 'ஆவணப் பணிகள் குறித்து கேட்க',
      enquireRealEstateBtn: 'ரியல் எஸ்டேட் குறித்து கேட்க',
      enquireDivisionBtn: 'இப்பிரிவு குறித்து கேட்க',
      enquireLoanBtn: 'வங்கிக் கடன் குறித்து கேட்க',
      bankLoanLabel: 'வங்கிக் கடன் உதவி',
      expandAll: 'அனைத்தையும் விரிவாக்கு',
      collapseAll: 'அனைத்தையும் சுருக்கு',
      servicesCountSuffix: 'சேவைகள்',
      divisionPrefix: 'பிரிவு',
    },
    whyUs: {
      eyebrow: 'சேவைத் தரநிலைகள்',
      heading: 'எங்கள் பணிமுறை',
      subtitle:
        'முக்கியமான சட்ட, சொத்து மற்றும் தனிநபர் ஆவணங்களைத் துல்லியமாகவும் மன அமைதியுடனும் கையாளும் தெளிவான நடைமுறை.',
      features: [
        {
          title: 'தெளிவான ஆவணப் பட்டியல்',
          desc: 'தாமதங்களைத் தவிர்க்க விண்ணப்பிக்கும் முன்பே தேவையான அனைத்து ஆவணங்களையும் நகல்களையும் உறுதிசெய்கிறோம்.',
        },
        {
          title: 'ரகசியமான ஆவணப் பாதுகாப்பு',
          desc: 'தனிநபர் சான்றிதழ்கள், அடையாள ஆவணங்கள் மற்றும் உரிமைப் பத்திரங்கள் மிகுந்த பாதுகாப்போடு கையாளப்படுகின்றன.',
        },
        {
          title: 'இருமொழி வரைவுத் திறன்',
          desc: 'தமிழ் மற்றும் ஆங்கிலம் ஆகிய இரு மொழிகளிலும் தெளிவான தகவல்தொடர்பும் ஆவணத் தயாரிப்பும் வழங்கப்படுகிறது.',
        },
        {
          title: 'முழுமையான கோப்பு ஒருங்கிணைப்பு',
          desc: 'பத்திர வரைவு, முத்திரைத்தாள் மதிப்பீடு மற்றும் இணைப்பு ஆவணங்கள் அனைத்தும் ஒரே வரிசையில் தொகுக்கப்படுகின்றன.',
        },
        {
          title: 'நேர்மையான வழிகாட்டுதல்',
          desc: 'தகுதி விதிகள், சரிபார்ப்பு நடைமுறைகள் மற்றும் நிறுவன நெறிமுறைகள் பற்றி வெளிப்படையான விளக்கம் அளிக்கப்படுகிறது.',
        },
        {
          title: 'நேரடி ஆலோசனை வசதி',
          desc: 'குடும்பப் பத்திரங்கள், நில வரலாறு அல்லது வணிகப் பதிவுகள் குறித்து அனுபவம் வாய்ந்த குழுவுடன் நேரில் கலந்தாலோசிக்கலாம்.',
        },
      ],
    },
    trust: {
      eyebrow: 'சமூக நலம் & சமுதாய மேம்பாடு',
      heading: 'ஹெல்பிங் பெல் அறக்கட்டளை',
      intro:
        'கௌரவம், கருணை மற்றும் நிலைத்த சமுதாய முன்னேற்றத்திற்காக அர்ப்பணிக்கப்பட்ட தனித்த அறக்கட்டளை முயற்சி—எமது வணிக ஆவணப் பணிகள் மற்றும் ரியல் எஸ்டேட் சேவைகளிலிருந்து முற்றிலும் வேறுபட்டது.',
      initiatives: [
        {
          id: 'elderly',
          title: 'முதியோர் பராமரிப்பு & இல்ல ஆதரவு',
          desc: 'மூத்த குடிமக்களுக்கு உறைவிடம், பராமரிப்பு, கௌரவம் மற்றும் தேவையான உதவிகளை வழங்க முதியோர் இல்லங்களை நடத்துதல் மற்றும் ஆதரித்தல்.',
        },
        {
          id: 'medical',
          title: 'மருத்துவ நிதி உதவி',
          desc: 'பொருளாதாரத்தில் பின்தங்கிய நபர்களின் மருத்துவச் சிகிச்சை மற்றும் சுகாதாரச் செலவுகளுக்கு நிதியுதவியும் ஆதரவும் வழங்குதல்.',
        },
        {
          id: 'education',
          title: 'கல்வி உதவித்தொகை & மாணவர் நலன்',
          desc: 'மாணவர்கள் தங்கள் கல்வியைத் தடையின்றித் தொடர அறக்கட்டளை மூலம் கல்வி உதவி, உதவித்தொகை மற்றும் கல்விப் பொறுப்பேற்பு வழங்குதல்.',
        },
        {
          id: 'community',
          title: 'சமுதாய நலத் திட்டங்கள்',
          desc: 'நலிவடைந்த தனிநபர்கள் மற்றும் குடும்பங்களுக்கு அறப்பணி மற்றும் சமூக மேம்பாட்டு நடவடிக்கைகளின் மூலம் ஆதரவளித்தல்.',
        },
        {
          id: 'seer-sevaigal',
          title: 'சீர் சேவைகள்',
        },
        {
          id: 'eema-sadangu',
          title: 'ஈம சடங்கு',
        },
      ],
      galleryHeading: 'நலத்திட்டப் புகைப்படத் தொகுப்பு',
      galleryPlaceholderTitle: 'அறக்கட்டளைப் புகைப்படப் பகுதி',
      galleryPlaceholderText:
        'ஹெல்பிங் பெல் அறக்கட்டளையின் முதியோர் பராமரிப்பு, மருத்துவ உதவி, கல்வி ஆதரவு மற்றும் சமூக நலப் பணிகளின் உண்மையான புகைப்படங்கள் இங்கே இடம்பெறும்.',
      separationNote:
        'ஹெல்பிங் பெல் அறக்கட்டளை முழுக்க முழுக்க சமூக நல மற்றும் அறப்பணி முயற்சியாக, கல்பனா டாக்குமெண்டேஷனின் வணிகச் சேவைகளிலிருந்து தனித்துச் செயல்படுகிறது.',
    },
    bniGallery: {
      eyebrow: 'வணிகத் தொடர்பு & அங்கீகாரம்',
      heading: 'BNI Gallery',
      subtitle:
        'BNI Capital சந்திப்புகள், உறுப்பினர் ஒருங்கிணைப்புகள் மற்றும் விருது தருணங்கள்.',
      prevLabel: 'முந்தைய BNI புகைப்படம்',
      nextLabel: 'அடுத்த BNI புகைப்படம்',
      zoomHint: 'முழுப் புகைப்படத்தைக் காண்க',
      thumbnailsLabel: 'BNI புகைப்படச் சிறுபடங்கள்',
      emptyTitle: 'BNI புகைப்படங்கள் விரைவில் இணைக்கப்படும்',
      emptyText:
        '/public/images/bni/ கோப்புறையில் புகைப்படங்களைச் சேர்த்து src/data/bniGallery.ts கோப்பில் பட்டியலிடவும்.',
    },
    locations: {
      eyebrow: 'நேரில் வருகை தாருங்கள்',
      heading: 'அலுவலகக் கிளைகள்',
      subtitle:
        'ஆவணச் சரிபார்ப்பு, பத்திர வரைவு மற்றும் பதிவு வழிகாட்டுதலுக்கு எந்தக் கிளைக்கும் நேரில் வரலாம்.',
      directionsBtn: 'வழித்தடம் காண்க',
      callBtn: 'கிளையை அழைக்க',
      phoneLabel: 'கிளைத் தொலைபேசி',
      offices: [
        {
          id: 'pollachi-ho',
          badge: 'தலைமை அலுவலகம்',
          name: 'பொள்ளாச்சி கிளை',
          addressLines: [
            '3/10, ஆண்டவர் காம்ப்ளக்ஸ்,',
            'தாலுக்கா அலுவலகம் எதிரில், மாரப்பன் சந்து,',
            'பொள்ளாச்சி – 642 001, தமிழ்நாடு.',
          ],
          phoneDisplay: '04259 – 296326',
          phoneTel: '04259296326',
          mapUrl:
            'https://www.google.com/maps/search/?api=1&query=Kalpana+Documentation+3%2F10+Andavar+Complex+Marappan+Lane+Opposite+Taluk+Office+Pollachi+642001+Tamil+Nadu',
        },
        {
          id: 'anamalai-bo',
          badge: 'கிளை அலுவலகம்',
          name: 'ஆனைமலை கிளை',
          addressLines: [
            '3, சார்பதிவாளர் அலுவலக சாலை,',
            'ஆனைமலை – 642 104,',
            'தமிழ்நாடு.',
          ],
          phoneDisplay: '04253 – 283126',
          phoneTel: '04253283126',
          mapUrl:
            'https://www.google.com/maps/search/?api=1&query=3+Sub+Registrar+Office+Road+Anamalai+642104+Tamil+Nadu',
        },
      ],
    },
    contact: {
      eyebrow: 'தொடர்பு கொள்ள',
      heading: 'தொடர்புக்கு',
      subtitle:
        'ஆவணங்கள் அல்லது சட்ட உதவிகளுக்கு எங்கள் மொபைல் எண் அல்லது மின்னஞ்சல் மூலம் நேரடியாகத் தொடர்பு கொள்ளவும்.',
      directInfoTitle: 'நேரடித் தொடர்பு',
      primaryPhoneLabel: 'முதன்மை மொபைல் & வாட்ஸ்அப்',
      additionalPhonesLabel: 'மாற்று மொபைல் எண்',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      websiteLabel: 'இணையதளம்',
      formTitle: 'விசாரணை அனுப்பவும்',
      formSubtitle:
        'உங்கள் தேவைக்கான விவரங்களைப் பூர்த்தி செய்து வாட்ஸ்அப்பில் நேரடியாகச் செய்தியை அனுப்புங்கள்.',
      formHonestNote:
        'இந்த இணையதளத்தில் தனித் தரவுத்தளம் இணைக்கப்படாததால், படிவம் சமர்ப்பிக்கப்படும்போது உங்கள் விவரங்களுடன் வாட்ஸ்அப் நேரடியாகத் திறக்கும்.',
      fields: {
        fullName: 'முழுப் பெயர்',
        fullNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
        mobile: 'மொபைல் எண்',
        mobilePlaceholder: '10 இலக்க மொபைல் எண்',
        email: 'மின்னஞ்சல் முகவரி (விருப்பத்திற்குரியது)',
        emailPlaceholder: 'you@example.com',
        service: 'சேவைப் பிரிவு',
        servicePlaceholder: 'பிரிவைத் தேர்ந்தெடுக்கவும்',
        preferredLanguage: 'விருப்பமான மொழி',
        message: 'தேவை விவரங்கள்',
        messagePlaceholder: 'உங்களுக்குத் தேவையான ஆவணம் அல்லது உதவியைச் சுருக்கமாகக் குறிப்பிடவும்...',
      },
      langOptions: {
        english: 'ஆங்கிலம்',
        tamil: 'தமிழ்',
      },
      submitBtn: 'வாட்ஸ்அப்பில் அனுப்புக',
      errors: {
        nameRequired: 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.',
        mobileRequired: 'தயவுசெய்து உங்கள் மொபைல் எண்ணை உள்ளிடவும்.',
        mobileInvalid: 'சரியான 10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.',
        emailInvalid: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      },
      handoffNotice:
        'உங்கள் விசாரணை விவரங்களுடன் வாட்ஸ்அப் திறக்கப்பட்டுள்ளது. செய்தியை அனுப்ப வாட்ஸ்அப்பில் அனுப்பு பொத்தானை அழுத்தவும்.',
      whatsappGreeting:
        'வணக்கம் கல்பனா டாக்குமெண்டேஷன், தங்களது சேவைகள் குறித்து தெரிந்துகொள்ள விரும்புகிறேன்.',
      whatsappTooltip: 'வாட்ஸ்அப் செய்தி',
    },
    footer: {
      tagline: '2010 முதல் • பொள்ளாச்சி & ஆனைமலை',
      description:
        'தமிழ்நாடு முழுவதும் நம்பகமான ஆவணப் பணிகள், முத்திரைத்தாள் தயாரிப்பு, ரியல் எஸ்டேட் சேவைகள் மற்றும் 100+ சட்டப் பணிகள் மையம்.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      servicesTitle: 'சேவைப் பிரிவுகள்',
      contactTitle: 'சுருக்கத் தொடர்பு',
      whatsappLabel: 'வாட்ஸ்அப் உதவி',
      officeSummary: 'தாலுக்கா அலுவலகம் எதிரில், பொள்ளாச்சி – 642 001',
      copyright: '© 2026 கல்பனா டாக்குமெண்டேஷன். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      backToTop: 'மேலே',
    },
  },
};

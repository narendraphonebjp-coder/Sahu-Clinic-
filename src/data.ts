import { Doctor, Review, Service, MediaArticle } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-saurabh',
    name: 'Dr. Saurabh Sahu',
    nameHi: 'डॉ. सौरभ साहू',
    title: 'Senior Joint Replacement & Orthopedic Surgeon',
    titleHi: 'वरिष्ठ जोड़ प्रत्यारोपण एवं आर्थोपेडिक सर्जन',
    education: [
      'MBBS, MS (Orthopaedics)',
      'Fellowship in Joint Replacement & Arthroscopy',
      'Advanced Shoulder Instructional Course - Evolutis EVO LAB (Rouen, France)'
    ],
    educationHi: [
      'एम.बी.बी.एस., एम.एस. (ऑर्थोपेडिक्स)',
      'जोड़ प्रत्यारोपण और आर्थ्रोस्कोपी में फेलोशिप',
      'उन्नत कंधे अनुदेशात्मक पाठ्यक्रम - एवोल्यूटिस एवो लैब (रूएन, फ्रांस)'
    ],
    specialties: [
      'Total Knee Replacement (TKR)',
      'Total Hip Replacement (THR)',
      'Arthroscopic ACL Reconstruction (Binocular Surgery)',
      'Complex Fracture & Pelvis-Femur Trauma Surgery',
      'Sports Medicine & Rheumatology'
    ],
    specialtiesHi: [
      'कुल घुटना प्रत्यारोपण (TKR)',
      'कुल कूल्हा प्रत्यारोपण (THR)',
      'आर्थ्रोस्कोपिक एसीएल पुनर्निर्माण (दूरबीन से ऑपरेशन)',
      'जटिल फ्रैक्चर और पेल्विस-फीमर ट्रॉमा सर्जरी',
      'खेलकूद चोटें और गठिया रोग'
    ],
    experience: '8+ Years',
    experienceHi: '8+ वर्ष',
    about: 'Dr. Saurabh Sahu is an internationally trained Orthopedic Surgeon, highly active in Lalitpur as an Assistant Professor in the Medical College. He completed special shoulder reconstructive training from Rouen, France in 2024, and is famous in the Bundelkhand region for implementing complication-free knee and hip replacements and saving patients from traveling to big metros.',
    aboutHi: 'डॉ. सौरभ साहू एक अंतरराष्ट्रीय स्तर पर प्रशिक्षित ऑर्थोपेडिक सर्जन हैं, जो मेडिकल कॉलेज में असिस्टेंट प्रोफेसर के रूप में ललितपुर में अत्यधिक सक्रिय हैं। उन्होंने 2024 में रूएन, फ्रांस से विशेष कंधे के पुनर्निर्माण का प्रशिक्षण पूरा किया। वह बुंदेलखंड क्षेत्र में बिना किसी जटिलता के घुटने और कूल्हे के प्रत्यारोपण करने और मरीजों को बड़े महानगरों में जाने से बचाने के लिए प्रसिद्ध हैं।',
    avatarColor: 'bg-teal-500',
    schedule: 'Mon - Sat (9:00 AM - 2:00 PM, 5:00 PM - 8:00 PM)',
    scheduleHi: 'सोम - शनि (सुबह 9:00 बजे - दोपहर 2:00 बजे, शाम 5:00 बजे - रात 8:00 बजे)'
  },
  {
    id: 'dr-gaurav',
    name: 'Dr. Gaurav Sahu',
    nameHi: 'डॉ. गौरव साहू',
    title: 'Pulmonary Medicine & Chest Specialist',
    titleHi: 'फेफड़ा एवं श्वास रोग (चेस्ट) विशेषज्ञ',
    education: [
      'MBBS (Delhi)',
      'DTCD (Diploma in Tuberculosis & Chest Diseases)',
      'DNB in Respiratory Medicine (New Delhi)'
    ],
    educationHi: [
      'एम.बी.बी.एस. (दिल्ली)',
      'डी.टी.सी.डी. (टीबी एवं छाती रोग डिप्लोमा)',
      'डी.एन.बी. श्वसन चिकित्सा (नई दिल्ली)'
    ],
    specialties: [
      'Asthma, Allergy & COPD Management',
      'Tuberculosis (TB) Treatment',
      'Chronic & Severe Cough Diagnostics',
      'Sleep Apnea & Respiratory Disorders',
      'Bronchoscopy & Sleep Lab Diagnostics'
    ],
    specialtiesHi: [
      'दमा, एलर्जी और सीओपीडी प्रबंधन',
      'तपेदिक (टीबी) का इलाज',
      'पुरानी और गंभीर खांसी का निदान',
      'स्लीप एपनिया और श्वसन विकार',
      'ब्रोंकोस्कोपी और स्लीप लैब डायग्नोस्टिक्स'
    ],
    experience: '10+ Years',
    experienceHi: '10+ वर्ष',
    about: 'Dr. Gaurav Sahu is an expert Chest and Pulmonary Specialist with deep credentials from New Delhi (DNB, DTCD). He visits Sahu Clinic on the first Sunday of every month to offer his high-end chest, respiratory, and asthma clinical procedures to patients in Lalitpur, with regular general and online consults during the rest of the month.',
    aboutHi: 'डॉ. गौरव साहू एक विशेषज्ञ चेस्ट और पल्मोनरी मेडिसिन डॉक्टर हैं, जिनके पास नई दिल्ली से उच्च शैक्षणिक डिग्रियां (DNB, DTCD) हैं। वे हर महीने के पहले रविवार को सुबह 10 बजे से शाम 4 बजे तक ललितपुर के साहू क्लीनिक में विशेष रूप से परामर्श प्रदान करते हैं, और महीने भर आपातकालीन टेली-परामर्श उपलब्ध रहते हैं।',
    avatarColor: 'bg-indigo-600',
    schedule: 'First Sunday of Every Month (10:00 AM - 4:00 PM)',
    scheduleHi: 'प्रत्येक माह के प्रथम रविवार (सुबह 10:00 बजे - दोपहर 4:00 बजे)'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'joint-replacement',
    title: 'Joint Replacement & Reconstruction',
    titleHi: 'जोड़ प्रत्यारोपण (घुटना और कूल्हा)',
    description: 'Advanced total knee and hip replacement operations using high-tech implants to restore completely pain-free mobility.',
    descriptionHi: 'दर्द रहित जीवन में वापसी के लिए अत्याधुनिक प्रत्यारोपण का उपयोग करके संपूर्ण घुटने और कूल्हे के प्रत्यारोपण ऑपरेशन।',
    iconName: 'Bone',
    details: [
      'Total Knee Replacement (TKR) with custom fits',
      'Total Hip Replacement (THR) for severe arthritis or trauma',
      'Minimal blood loss and tissue-sparing surgical approaches',
      'Comprehensive post-operative physical mobilization',
      'Treatment for revision knee or hip replacements'
    ],
    detailsHi: [
      'कस्टम फिट के साथ टोटल नी रिप्लेसमेंट (टोटल घुटना बदलना)',
      'गंभीर गठिया या ट्रॉमा के लिए टोटल हिप रिप्लेसमेंट (कूल्हा बदलना)',
      'न्यूनतम रक्तस्राव और मांसपेशियों को सुरक्षित रखने वाली उन्नत विधि',
      'ऑपरेशन के बाद तत्काल व्यायाम और फिजियोथेरेपी समर्थन',
      'दोबारा जोड़ बदलने (रिवीजन सर्जरी) का सफल इलाज'
    ]
  },
  {
    id: 'chest-allergy',
    title: 'Chest, Lung & Allergy Medicine',
    titleHi: 'छाती, फेफड़ा एवं एलर्जी उपचार',
    description: 'Expert diagnostics for asthma, severe lung infection, tuberculosis (TB), sleep apnea, and chronic coughing.',
    descriptionHi: 'अस्थमा, फेफड़ों के गंभीर संक्रमण, तपेदिक (टीबी), स्लीप एपनिया और पुरानी खांसी के लिए उत्कृष्ट परीक्षण एवं इलाज।',
    iconName: 'Activity',
    details: [
      'Asthma, Bronchisis and COPD therapeutic management',
      'Tuberculosis (TB) comprehensive care regimens',
      'Treatment for respiratory allergies and sinus conditions',
      'Sleep study and breathing support (CPAP/BiPAP)',
      'Advanced nebulization and pulmonary function guidance'
    ],
    detailsHi: [
      'अस्थमा, ब्रोंकाइटिस और सीओपीडी के मरीजों का विशेष इलाज',
      'तपेदिक (टीबी) का पूरी तरह से प्रमाणित उपचार कोर्स',
      'श्वसन संबंधी एलर्जी और साइनिसिस की गंभीर स्थितियों की दवाएं',
      'नींद की जांच (स्लीप स्टडी) और वेंटिलेशन सपोर्ट परामर्श',
      'अत्याधुनिक नेबुलाइजेशन और फेफड़े की कार्य क्षमता जांच (Spirometry)'
    ]
  },
  {
    id: 'trauma-fracture',
    title: 'Complex Trauma & Fracture Care',
    titleHi: 'जटिल फ्रैक्चर एवं एक्सीडेंट ट्रॉमा केयर',
    description: 'Urgent treatment for complex bone breakages, pelvis fractures, and femur surgeries with modern locking plate fixations.',
    descriptionHi: 'हड्डियों के गंभीर टूटने, पेल्विस-फीमर फ्रैक्चर और एक्सीडेंट व ट्रॉमा के मामलों में आधुनिक लॉकिंग प्लेट से ऑपरेशन।',
    iconName: 'ShieldAlert',
    details: [
      'Pelvic & Acetabular reconstruction surgery',
      'Femur and tibia nail/plate locking fixations',
      'Non-union (unhealed) and mal-union fracture repairs',
      'Urgent accidental trauma medical support',
      'Pediatric orthopedic injury management'
    ],
    detailsHi: [
      'पेल्विस (कूल्हे के पीछे की हड्डी) और एसिटाबुलम की जटिल सर्जरी',
      'फीमर (जांघ) और टिबिया में लॉकिंग प्लेट/नेल फिक्सेशन',
      'न जुड़ने वाली (नन-यूनियन) और टेढ़ी जुड़ी हड्डियों का पुनः सुधार',
      'आपातकालीन एक्सीडेंट हड्डी चोटों का त्वरित समाधान',
      'बच्चों की हड्डियों में होने वाली फ्रैक्चर और विकृतियों का इलाज'
    ]
  },
  {
    id: 'sports-medicine',
    title: 'Arthroscopy & Sports Injury',
    titleHi: 'दूरबीन द्वारा लिगामेंट एवं खेलकूद चोटों का इलाज',
    description: 'Keyhole surgeries for ligament tears, shoulder dislocations, and meniscus repairs to get athletes back in action.',
    descriptionHi: 'लिगामेंट फटने, कंधे के उतरने और मेनिस्कस के फटने पर छोटे चीरे से दूरबीन द्वारा अत्याधुनिक सफल ऑपरेशन।',
    iconName: 'Target',
    details: [
      'ACL, PCL and MCL ligament reconstruction',
      'Meniscus repair and partial meniscectomy',
      'Shoulder arthroscopy for rotator cuff tear or instability',
      'Frozen shoulder treatment and joint stiffness therapy',
      'Platelet-Rich Plasma (PRP) joint injections for early arthritis'
    ],
    detailsHi: [
      'एसीएल (ACL), पीसीएल (PCL) और एमसीएल लिगामेंट पुनर्निर्माण',
      'मेनिस्कस (घुटने की गद्दी) की सिलाई और मरम्मत',
      'कंधे की दूरबीन द्वारा सर्जरी (रोटेटर कफ और बार-बार उतरना)',
      'फ्रोजन शोल्डर (कंधा जाम) का इलाज और आर्थ्रोस्कॉपी छुड़वाना',
      'घुटने के शुरुआती दर्द के लिए पीआरपी (PRP) थेरेपी इंजेक्शन'
    ]
  },
  {
    id: 'visiting-specialties',
    title: 'Associated Panel Specializations',
    titleHi: 'संबद्ध विशेषज्ञ सेवाएं',
    description: 'On-panel expert consultations in Gynecology, Maternal Care, and ENT Surgeries under one roof.',
    descriptionHi: 'प्रसूति एवं स्त्री रोग, मातृत्व स्वास्थ्य देखभाल और कान-नाक-गला (ENT) सर्जन की विज़िटिंग सेवाएं।',
    iconName: 'HeartPulse',
    details: [
      'Maternal check-ups and gynecological consultations',
      'High-risk pregnancy guidance and counseling',
      'ENT diagnosis for ear discharge, nasal polyps, and throat infection',
      'Hearing screenings and throat pain care',
      'Comprehensive monthly diagnostic camps'
    ],
    detailsHi: [
      'गर्भवती महिलाओं की स्वास्थ्य जांच एवं स्त्री रोग परामर्श',
      'हाई-रिस्क (जोखिम वाली) प्रेगनेंसी की विशेष देखरेख',
      'कान बहना, नाक बढ़ना, और गले के दर्द का ENT विशेषज्ञ द्वारा निदान',
      'सुनने की क्षमता का परीक्षण और बुनियादी टॉन्सिल दर्द का निपटारा',
      'विभिन्न रोगों के लिए हर महीने विशेष स्वास्थ्य शिविर'
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Imran Ali',
    rating: 5,
    text: 'Dr. Saurabh Sahu is a brilliant Orthopedic surgeon. He is very friendly and answers all questions calmly. Best doctor in Lalitpur. He treated my relative’s knee and the result has been magical. Highly recommended!',
    textHi: 'डॉ. सौरभ साहू एक शानदार ऑर्थोपेडिक सर्जन हैं। वे बहुत मिलनसार हैं और धैर्यपूर्वक सभी सवालों के जवाब देते हैं। ललितपुर के सबसे बेहतरीन चिकित्सक। उन्होंने मेरे रिश्तेदार के घुटने का इलाज किया और परिणाम जादुई रहा। अत्यधिक अनुशंसित!',
    relativeTime: '5 months ago',
    authorInitial: 'I',
    badge: 'Local Guide'
  },
  {
    id: 'rev-2',
    author: 'Ankit Jain',
    rating: 5,
    text: 'Best orthopedic surgeon in the town. Very cooperative and supportive. The facility is well-equipped, and the staff is extremely professional and polite. Our knee replacement was done beautifully.',
    textHi: 'शहर के सर्वश्रेष्ठ ऑर्थोपेडिक सर्जन। बेहद सहयोगी और सहायक स्वभाव। क्लीनिक में उन्नत सुविधाएं हैं, और स्टाफ भी बहुत ही पेशेवर व विनम्र व्यवहार रखता है। हमारे परिवार में घुटना प्रत्यारोपण बहुत अच्छे से किया गया।',
    relativeTime: '4 months ago',
    authorInitial: 'A',
    badge: 'Verified Patient'
  },
  {
    id: 'rev-3',
    author: 'Mahesh Gupta',
    rating: 5,
    text: 'Dr. Saurabh Sahu is a highly skilled orthopedic surgeon whose technical expertise resulted in a successful outcome. He possesses great empathy, explaining each surgical detail step by step.',
    textHi: 'डॉ. सौरभ साहू एक अत्यधिक कुशल ऑर्थोपेडिक सर्जन हैं जिनकी तकनीकी दक्षता के कारण शत-प्रतिशत सफल परिणाम मिला। उनके मन में मरीजों के प्रति गहरी संवेदना है, वे हर बात सरलता से समझाते हैं।',
    relativeTime: '3 months ago',
    authorInitial: 'M',
    badge: 'Verified Patient'
  },
  {
    id: 'rev-4',
    author: 'Rajesh Kushwaha',
    rating: 5,
    text: 'Best treatment for accident trauma. My brother was brought in with a complex femur fracture. Dr. Saurabh operated wonderfully, and today he is walking without any support. Great facility in Lalitpur.',
    textHi: 'एक्सीडेंट ट्रॉमा के इलाज के लिए सर्वश्रेष्ठ क्लीनिक। मेरे भाई को जांघ की हड्डी (फीमर) टूटने की गंभीर स्थिति में लाया गया था। डॉ. सौरभ ने अद्भुत ऑपरेशन किया, आज वे बिना किसी सहारे के चल रहे हैं।',
    relativeTime: '6 months ago',
    authorInitial: 'R',
    badge: 'Local Guide'
  },
  {
    id: 'rev-5',
    author: 'Kamlesh Yadav',
    rating: 5,
    text: 'Visiting Dr. Gaurav Sahu for my chronic asthma. Within months, my puff strength improved and chest tightness disappeared. Excellent pulmonary medical expert in Sahu Clinic.',
    textHi: 'अपनी पुरानी दमे की बीमारी के लिए डॉ. गौरव साहू से सलाह ली। कुछ ही महीनों में मेरे फेफड़ों की क्षमता बहुत बेहतर हो गई और छाती में जकड़न पूरी तरह समाप्त हो गई। उत्कृष्ट फेफड़ा विशेषज्ञ।',
    relativeTime: '2 months ago',
    authorInitial: 'K',
    badge: 'Verified Patient'
  }
];

export const MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: 'art-1',
    title: 'Successful Knee-Replacement of a 75-Year-Old Female Patient',
    titleHi: 'मेडिकल कॉलेज में 75 वर्षीय महिला के घुटने का सफल प्रत्यारोपण',
    source: 'Dainik Janpriya / Hindustan',
    sourceHi: 'दैनिक जनप्रिय / हिन्दुस्तान',
    date: 'Jan 13, 2024',
    summary: 'A 75-year-old elderly woman, Ramshri, who had serious knee arthritis and was unable to move, was operated on successfully under the Ayushman Bharat scheme by a surgical team consisting of Assistant Professor Dr. Saurabh Sahu. The complicated joint replacement was completed successfully without placing the patient in ventilator support.',
    summaryHi: 'गंभीर घुटने के गठिया से ग्रसित और चलने-फिरने से पूरी तरह लाचार 75 वर्षीय रामश्री का आयुष्मान भारत योजना के तहत मेडिकल कॉलेज के विंग में डॉ. सौरभ साहू (असिस्टेंट प्रोफेसर) की टीम द्वारा सफल घुटना प्रत्यारोपण किया गया। यह जटिल सर्जरी बिना वेंटिलेटर या आईसीयू सपोर्ट के पूरी तरह सफल रही।',
    originalHindiSnippet: 'गंभीर रूप से पीड़ित 75 वर्षीय वृद्धा रामश्री का सफल घुटना प्रत्यारोपण किया गया। मरीज के घुटने पूरी तरह से खराब थे। ऑपरेशन की टीम में डॉ. सौरभ साहू, वरिष्ठ सहायक आचार्य आदि शामिल थे। जटिल ऑपरेशन बुंदेलखंड क्षेत्र के गरीबों के लिए बड़ी राहत है।',
    tags: ['Joint Replacement', 'Total Knee', 'Ayushman Success']
  },
  {
    id: 'art-2',
    title: 'Complex Pelvis & Femur Fracture Surgery Performed Successfully',
    titleHi: 'मेडिकल कॉलेज में हुआ जटिल पेल्विस और फीमर फ्रैक्चर का सफल ऑपरेशन',
    source: 'Hindustan Dainik',
    sourceHi: 'हिन्दुस्तान दैनिक',
    date: 'March 05, 2024',
    summary: 'Sahu Clinic and Medical College teams recorded a historic achievement by performing a highly technical pelvic reconstructive surgery on a high-velocity trauma patient. The surgery involved complex alignment of the hip seat with advanced locking mechanics, helping the patient regain joint alignment.',
    summaryHi: 'हाई-वेलोसिटी रोड एक्सीडेंट एक्सीडेंट के मरीज की टूट चुकी कूल्हे की हड्डी (पेल्विस) और जांघ की हड्डी (फीमर) को दुरुस्त करने के लिए डॉ. सौरभ साहू की ऑर्थोपेडिक टीम ने जटिल पेल्विक रिकंस्ट्रक्शन किया। आधुनिक एलायनमेंट से मरीज की चाल पुनः सामान्य हुई।',
    originalHindiSnippet: 'ललितपुर में चिकित्सा क्षेत्र की बड़ी उपलब्धि: मेडिकल कॉलेज में हुआ जटिल पेल्विस और फीमर फ्रैक्चर का सफल ऑपरेशन। फैट एम्बोलिज्म की गंभीर स्थिति से घिरे मरीज की सांसें चल उतरीं और बिना बड़े शहर भेजे सफलता मिली।',
    tags: ['Pelvis Surgery', 'Trauma Care', 'Complex Fracture']
  },
  {
    id: 'art-3',
    title: 'Advanced Diagnostic Knee Arthroscopy (ACL) Completed',
    titleHi: 'मेडिकल कॉलेज (SMC) में पहली बार सफल हुई एसीएल सर्जरी',
    source: 'Dainik Jagran',
    sourceHi: 'दैनिक जागरण',
    date: 'April 18, 2024',
    summary: 'First-ever high-resolution binocular keyhole surgery for an ACL (Anterior Cruciate Ligament) tear in Lalitpur district was executed. Dr. Saurabh Sahu led the arthroscopic repair of the knee joint, restoring the joint without major incisions, permitting early discharge.',
    summaryHi: 'ललितपुर जिले में पहली बार घुटने के लिगामेंट (एसीएल) का दूरबीन विधि से सफल ऑपरेशन किया गया। डॉ. सौरभ साहू ने घुटने के जोड़ की आर्थ्रोस्कोपिक मरम्मत की, जिससे मरीज को बिना बड़े घाव के तीसरे ही दिन अस्पताल से छुट्टी दे दी गई।',
    originalHindiSnippet: 'टूट चुके घुटने के लिगामेंट (एसीएल) को जोड़ने के लिए अत्याधुनिक दूरबीन तकनीक का प्रयोग किया गया। डॉ. सौरभ साहू की अगुवाई में सफल ऑपरेशन ने खिलाड़ियों के समय और पैसे की बचत की।',
    tags: ['Arthroscopy', 'ACL Knee Link', 'Sports Injury']
  },
  {
    id: 'art-4',
    title: 'Dr. Saurabh Sahu Certified in Rouen, France for Shoulder Reconstruction',
    titleHi: 'डॉ. सौरभ साहू ने रूएन, फ्रांस में कंधे का उन्नत प्रशिक्षण पूरा किया',
    source: 'Evolutis Germany & France',
    sourceHi: 'एवोल्यूटिस जर्मनी एवं फ्रांस',
    date: 'Jan 12, 2024',
    summary: 'President Jean-Michel PEGUET of Evolutis EVO LAB officially certified Dr. Saurabh Sahu, MD, for successfully completing the intensive instructional shoulder surgery training program held at the MTC School of Surgery in Rouen, France. This brings international biomechanics standards directly to patients in Lalitpur.',
    summaryHi: 'एवोल्यूटिस एवो लैब, ट्रेनिंग इंस्टीट्यूट के अध्यक्ष जीन-मिशेल पेगुएट ने डॉ. सौरभ साहू, एमडी को रूएन, फ्रांस में एमटीसी स्कूल ऑफ सर्जरी में आयोजित गहन कंधे की सर्जरी प्रशिक्षण पूरा करने के लिए प्रमाणित किया। इससे अंतरराष्ट्रीय स्तर का इलाज अब ललितपुर में उपलब्ध है।',
    originalHindiSnippet: 'On behalf of Evolutis EVO LAB, Certification of Dr. Saurabh Sahu, MD. Successfully completed the VOLUTIS shoulder instructional course delivered at the MTC School of Surgery in Rouen, France.',
    tags: ['International Training', 'Rouen France', 'Shoulder Course']
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'gal-1',
    title: 'Dr. Saurabh Sahu in Surgery',
    titleHi: 'सर्जरी के दौरान डॉ. सौरभ साहू',
    description: 'Operating with advanced C-arm high-resolution imaging support.',
    descriptionHi: 'उन्नत सी-आर्म इमेजिंग सपोर्ट के साथ ऑपरेशन थियेटर में।',
    category: 'clinical',
    imageType: 'surgeon'
  },
  {
    id: 'gal-2',
    title: 'Sahu Clinic Front Entrance',
    titleHi: 'साहू क्लीनिक मुख्य प्रवेश द्वार',
    description: 'Located at District Hospital Road, Civil Lines, Lalitpur.',
    descriptionHi: 'जिला अस्पताल रोड, सिविल लाइंस, ललितपुर में स्थित क्लीनिक।',
    category: 'clinic',
    imageType: 'entrance'
  },
  {
    id: 'gal-3',
    title: 'Evolutis France Certification',
    titleHi: 'एवोल्यूटिस फ्रांस प्रमाण पत्र',
    description: 'International training certificate from Rouen, France, Jan 2024.',
    descriptionHi: 'रूएन, फ्रांस से उन्नत कंधे की सर्जरी का प्रशिक्षण प्रमाण पत्र (जनवरी 2024)।',
    category: 'certificate',
    imageType: 'certificate'
  },
  {
    id: 'gal-4',
    title: 'Medical College Surgery Team',
    titleHi: 'मेडिकल कॉलेज सर्जरी टीम',
    description: 'Group of surgeons celebrate complex pelvis trauma surgery success.',
    descriptionHi: 'जटिल पेल्विस ट्रॉमा सर्जरी की सफलता के बाद डॉक्टरों की टीम।',
    category: 'clinical',
    imageType: 'team'
  },
  {
    id: 'gal-5',
    title: 'Dr. Saurabh Sahu Receiving Honorship',
    titleHi: 'डॉ. सौरभ साहू सम्मान ग्रहण करते हुए',
    description: 'Awarded with flower bouquet by senior medical officers in auditorium.',
    descriptionHi: 'सभागार में वरिष्ठ चिकित्सा अधिकारियों द्वारा प्रशंसा पत्र व पुष्पगुच्छ ग्रहण करते हुए।',
    category: 'achievements',
    imageType: 'honor'
  },
  {
    id: 'gal-6',
    title: 'Post-Operative X-Ray Recovery',
    titleHi: 'सफल ऑपरेशन उपरांत एक्स-रे रिकवरी',
    description: 'Shows precise femur reconstruction locking plate fixation outcome.',
    descriptionHi: 'जांघ की हड्डी में लॉकिंग प्लेट फिक्सेशन का सटीक परिणाम दर्शाते हुए।',
    category: 'clinical',
    imageType: 'xray'
  }
];

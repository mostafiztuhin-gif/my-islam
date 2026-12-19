const VOCAB_CATEGORIES = [
  { id:"cat9", label:"আরবি উচ্চারণ নিয়মাবলী", type:"tajweed" },
  { id:"cat1", label:"প্রাথমিক শব্দাবলি (১৫০টি)" },
  { id:"cat2", label:"ক্রিয়াপদ ১–২০০" },
  { id:"cat3", label:"আরবি ব্যাকরণ - ১", type:"grammar1" },
  { id:"cat4", label:"আরবি ব্যাকরণ - ২", type:"grammar" },
  { id:"cat7", label:"আরবি ক্রিয়া পদের ক্যাটাগরি", type:"grammar2" },
  { id:"cat5", label:"অ-ক্রিয়াপদ ১–৪০০" },
  { id:"cat6", label:"ক্রিয়াপদ ২০১–৫০০" },
  { id:"cat8", label:"অ-ক্রিয়াপদ ৪০১–১০০০" },
];

// ---- এখানে ধীরে ধীরে শব্দ যোগ হবে ----
// ============================================================
// vocab.js এর VOCAB_WORDS অ্যারে — পুরোটা রিপ্লেস করুন
// বই ১: কুরআনের ১৫০টি প্রাথমিক শব্দাবলি (cat1)
// বই ১: কুরআনের ২০০টি ক্রিয়াপদ (cat2)
// ============================================================

const VOCAB_WORDS = [

// ১. এক অক্ষর
{ id:1,  arabic:"أَ",       pro:"আ",           bangla:"কি?",          english:"what",    sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:2,  arabic:"بِ",       pro:"বি",          bangla:"সাথে, দ্বারা",english:"with",    sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:3,  arabic:"لِ / لَ", pro:"লি/লা",       bangla:"জন্যে",        english:"for",     sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:4,  arabic:"فَ",       pro:"ফা",          bangla:"এরপর",         english:"then",    sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:5,  arabic:"كَ",       pro:"কা (শব্দের প্রথমে)", bangla:"মতো", english:"like", sub:"এক অক্ষর", count:"", cat:"cat1" },
{ id:6,  arabic:"وَ",       pro:"ওয়া",        bangla:"এবং",          english:"and",     sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:7,  arabic:"سَ",       pro:"ছা",          bangla:"শীঘ্রই",       english:"soon",    sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:8,  arabic:"كَ",       pro:"কা (শব্দের শেষে)", bangla:"তোমার, তোমাকে", english:"your", sub:"এক অক্ষর", count:"", cat:"cat1" },
{ id:9,  arabic:"هُ / هِ", pro:"হু / হি",     bangla:"তার, তাকে",    english:"his",     sub:"এক অক্ষর", count:"",     cat:"cat1" },
{ id:10, arabic:"ى",        pro:"ই",           bangla:"আমার, আমাকে", english:"my",      sub:"এক অক্ষর", count:"",     cat:"cat1" },


// ২. মুক্ত সর্বনাম
{ id:11, arabic:"هُوَ",     pro:"হুয়া (পুং)",  bangla:"সে",           english:"he",      sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:12, arabic:"هُمْ",     pro:"হুম (পুং)",    bangla:"তারা",         english:"they",    sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:13, arabic:"أَنْتَ",   pro:"আনতা (পুং)", bangla:"তুমি",         english:"you",     sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:14, arabic:"أَنْتُمْ", pro:"আনতুম (পুং)",bangla:"তোমরা",        english:"you all", sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:15, arabic:"أَنَا",    pro:"আনা (পুং+স্ত্রী)", bangla:"আমি",    english:"i",       sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:16, arabic:"نَحْنُ",   pro:"নাহনু (পুং+স্ত্রী)",bangla:"আমরা",english:"we",      sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:17, arabic:"هِيَ",     pro:"হিয়া (স্ত্রী)",bangla:"সে",          english:"she",     sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:18, arabic:"هُنَّ",    pro:"হুননা (স্ত্রী)",bangla:"তারা",       english:"they",    sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:19, arabic:"أَنْتِ",   pro:"আনতি (স্ত্রী)",bangla:"তুমি",       english:"you",     sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:20, arabic:"أَنْتُنَّ",pro:"আনতুন্না (স্ত্রী)",bangla:"তোমরা",  english:"you all", sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:21, arabic:"هُمَا",    pro:"হুমা (পুং+স্ত্রী)",bangla:"তারা দুইজন",english:"they two", sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:22, arabic:"أَنْتُمَا",pro:"আনতুমা (পুং+স্ত্রী)",bangla:"তোমরা দুইজন",english:"you two", sub:"মুক্ত সর্বনাম", count:"", cat:"cat1" },


// ৩. যুক্ত সর্বনাম
{ id:23, arabic:"ـهُ، ـهِ",   pro:"হু, হি (শব্দের শেষে)",    bangla:"তার, তাকে",       english:"his (m)",   sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:24, arabic:"ـهُمْ، ـهِمْ",pro:"হুম, হিম (শব্দের শেষে)",  bangla:"তাদের, তাদেরকে", english:"their (m)", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:25, arabic:"ـكَ",         pro:"কা (শব্দের শেষে)",        bangla:"তোমার, তোমাকে",   english:"your (m)",  sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:26, arabic:"ـكُمْ",       pro:"কুম (শব্দের শেষে)",       bangla:"তোমাদের, তোমাদেরকে",english:"yours (m)",sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:27, arabic:"ـنِي، ـيَ، ـي",pro:"নি, য়ি, ইয়া (শব্দের শেষে)",bangla:"আমার, আমাকে", english:"my", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:28, arabic:"ـنَا",        pro:"না (শব্দের শেষে)",        bangla:"আমাদের, আমাদেরকে",english:"us", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:29, arabic:"ـهَا",        pro:"হা (শব্দের শেষে)",        bangla:"তার, তাকে",       english:"her (f)", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:30, arabic:"ـهُنَّ، ـهِنَّ",pro:"হুননা, হিননা (শব্দের শেষে)",bangla:"তাদের, তাদেরকে",english:"their (f)",sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:31, arabic:"ـكِ",         pro:"কি (শব্দের শেষে)",        bangla:"তোমার, তোমাকে",   english:"your (f)", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:32, arabic:"ـكُنَّ",      pro:"কুননা (শব্দের শেষে)",    bangla:"তোমাদের, তোমাদেরকে",english:"yours (f)",sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:33, arabic:"ـهُمَا، ـهِمَا",pro:"হুমা, হিমা (শব্দের শেষে)",bangla:"তাদের দুইজনের",english:"their", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },
{ id:34, arabic:"ـكُمَا",      pro:"কুমা (শব্দের শেষে)",      bangla:"তোমাদের দুইজনের",english:"your", sub:"যুক্ত সর্বনাম", count:"", cat:"cat1" },


// ৪. যের দাতা শব্দ
{ id:35, arabic:"بِ",    pro:"বি",      bangla:"সাথে, হতে, দ্বারা", english:"with, in, from", sub:"যের দাতা", count:"",    cat:"cat1" },
{ id:36, arabic:"عَنْ",  pro:"আন্",     bangla:"সম্পর্কে, হতে",      english:"about",          sub:"যের দাতা", count:"465",  cat:"cat1" },
{ id:37, arabic:"فِي",   pro:"ফি",      bangla:"মধ্যে",               english:"in",             sub:"যের দাতা", count:"1701", cat:"cat1" },
{ id:38, arabic:"كَ",    pro:"কা",      bangla:"যেমন, মতো",          english:"as, like",       sub:"যের দাতা", count:"",    cat:"cat1" },
{ id:39, arabic:"مِنْ",  pro:"মিন্",    bangla:"হতে, থেকে, র/এর",    english:"from",           sub:"যের দাতা", count:"3226", cat:"cat1" },
{ id:40, arabic:"لِ / لَ",pro:"লি/লা", bangla:"জন্যে",               english:"for",            sub:"যের দাতা", count:"",    cat:"cat1" },
{ id:41, arabic:"إِلَى", pro:"ইলা",     bangla:"দিকে",                english:"towards",        sub:"যের দাতা", count:"742",  cat:"cat1" },
{ id:42, arabic:"تَ",    pro:"তা",      bangla:"কসম",                 english:"oath",           sub:"যের দাতা", count:"",    cat:"cat1" },
{ id:43, arabic:"حَتَّى",pro:"হাততা",  bangla:"যতক্ষণ",              english:"until",          sub:"যের দাতা", count:"142",  cat:"cat1" },
{ id:44, arabic:"عَلَى", pro:"আলা",     bangla:"উপরে",                english:"on",             sub:"যের দাতা", count:"1445", cat:"cat1" },
{ id:45, arabic:"مَعَ",  pro:"মা'আ",    bangla:"সাথে",                english:"with",           sub:"যের দাতা", count:"159",  cat:"cat1" },
{ id:46, arabic:"وَ",    pro:"ওয়া",    bangla:"এবং, কসম",           english:"and, oath",      sub:"যের দাতা", count:"",    cat:"cat1" },


// ৫. মা-যুক্ত শব্দ
{ id:47, arabic:"بِمَا",      pro:"বিমা",      bangla:"যেহেতু",              english:"because",       sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:48, arabic:"عَمَّا",     pro:"আম্মা",     bangla:"যে ব্যাপারে",         english:"What about",    sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:49, arabic:"فِيمَا",     pro:"ফিমা",      bangla:"যে বিষয়ে",           english:"about",         sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:50, arabic:"كَمَا",      pro:"কামা",      bangla:"যেরূপ, যেমন",        english:"as, such as",   sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:51, arabic:"مِمَّا",     pro:"মিম্মা",    bangla:"যা হতে",              english:"that which",    sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:52, arabic:"لِمَا",      pro:"লিমা",      bangla:"কীসের জন্যে, কেন",   english:"what for",      sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:53, arabic:"أَمَّا",     pro:"আম্মা",     bangla:"আর, অতঃপর, সুতরাং", english:"then, therefore",sub:"মা-যুক্ত", count:"55", cat:"cat1" },
{ id:54, arabic:"إِمَّا",     pro:"ইম্মা",     bangla:"যদি, হয়/ না হয়",     english:"if, either/or", sub:"মা-যুক্ত", count:"23", cat:"cat1" },
{ id:55, arabic:"أَنَّمَا",   pro:"আন্নামা",   bangla:"যে",                  english:"that",          sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:56, arabic:"إِنَّمَا",   pro:"ইন্নামা",   bangla:"নিশ্চই, মূলত:",      english:"verily",        sub:"মা-যুক্ত", count:"", cat:"cat1" },
{ id:57, arabic:"كَأَنَّمَا", pro:"কাআন্নামা", bangla:"যেন",                 english:"as if",         sub:"মা-যুক্ত", count:"3", cat:"cat1" },
{ id:58, arabic:"كُلَّمَا",   pro:"কুল্লামা",  bangla:"যখনই",                english:"whenever",      sub:"মা-যুক্ত", count:"15", cat:"cat1" },

// ৬. হ্যাঁ, না-বাচক শব্দ
{ id:59, arabic:"لَا",    pro:"লা",      bangla:"না, নাই",             english:"no",            sub:"হ্যাঁ/না-বাচক", count:"1691", cat:"cat1" },
{ id:60, arabic:"مَا",    pro:"মা",      bangla:"না, যা, কি",          english:"not, that, what",sub:"হ্যাঁ/না-বাচক", count:"",     cat:"cat1" },
{ id:61, arabic:"لَنْ",   pro:"লান্",    bangla:"না (ভবিষ্যৎ)",        english:"not (future)",  sub:"হ্যাঁ/না-বাচক", count:"104",  cat:"cat1" },
{ id:62, arabic:"لَمْ",   pro:"লাম",     bangla:"না (অতীত)",           english:"not (past)",    sub:"হ্যাঁ/না-বাচক", count:"353",  cat:"cat1" },
{ id:63, arabic:"كَلَّا", pro:"কাল্লা",  bangla:"কখনোই না, সাবধান",   english:"never",         sub:"হ্যাঁ/না-বাচক", count:"33",   cat:"cat1" },
{ id:64, arabic:"لَيْسَ", pro:"লাইছা",   bangla:"নয়",                  english:"not",           sub:"হ্যাঁ/না-বাচক", count:"",     cat:"cat1" },
{ id:65, arabic:"إِلَّا", pro:"ইল্লা",   bangla:"ব্যতীত",              english:"except",        sub:"হ্যাঁ/না-বাচক", count:"663",  cat:"cat1" },
{ id:66, arabic:"غَيْرَ", pro:"গই্ র",    bangla:"ব্যতীত",              english:"other than",    sub:"হ্যাঁ/না-বাচক", count:"147",  cat:"cat1" },
{ id:67, arabic:"دُوْنَ", pro:"দূনা",    bangla:"ব্যতীত",              english:"except",        sub:"হ্যাঁ/না-বাচক", count:"144",  cat:"cat1" },
{ id:68, arabic:"بَلَى",  pro:"বালা",    bangla:"হ্যাঁ, প্রকৃতপক্ষে", english:"yes, indeed",   sub:"হ্যাঁ/না-বাচক", count:"22",   cat:"cat1" },
{ id:69, arabic:"نَعَمْ", pro:"না'আম",   bangla:"হ্যাঁ",               english:"yes",           sub:"হ্যাঁ/না-বাচক", count:"4",    cat:"cat1" },

// ৭. শর্তবাচক শব্দ
{ id:70, arabic:"إِنَّ",    pro:"ইন্না",   bangla:"নিশ্চয়, প্রকৃতপক্ষে",english:"verily",      sub:"শর্তবাচক", count:"1682", cat:"cat1" },
{ id:71, arabic:"أَنَّ",    pro:"আন্না",   bangla:"যে",                  english:"that",        sub:"শর্তবাচক", count:"362",  cat:"cat1" },
{ id:72, arabic:"أَنْ",     pro:"আন্",     bangla:"যে, তে, এ",          english:"that",        sub:"শর্তবাচক", count:"625",  cat:"cat1" },
{ id:73, arabic:"إِنْ",     pro:"ইন্",     bangla:"যদি",                 english:"if",          sub:"শর্তবাচক", count:"578",  cat:"cat1" },
{ id:74, arabic:"لَوْ",     pro:"লাও",     bangla:"যদি",                 english:"if",          sub:"শর্তবাচক", count:"200",  cat:"cat1" },
{ id:75, arabic:"كَأَنَّ",  pro:"কাআন্না", bangla:"যেন",                 english:"as if",       sub:"শর্তবাচক", count:"29",   cat:"cat1" },
{ id:76, arabic:"لَكِن",    pro:"লাকিন্",  bangla:"কিন্তু, যা হোক",    english:"but",         sub:"শর্তবাচক", count:"65",   cat:"cat1" },
{ id:77, arabic:"لَعَلَّ",  pro:"লা'আল্লা",bangla:"সম্ভবত, হয়তো",     english:"perhaps",     sub:"শর্তবাচক", count:"123",  cat:"cat1" },
{ id:78, arabic:"عَسَى",    pro:"আছা",     bangla:"হয়তো",               english:"possibly",    sub:"শর্তবাচক", count:"",     cat:"cat1" },
{ id:79, arabic:"لَمَّا",   pro:"লাম্মা",  bangla:"যখন, এখনও নয়",      english:"when",        sub:"শর্তবাচক", count:"156",  cat:"cat1" },
{ id:80, arabic:"إِيَّا",   pro:"ইয়যা",  bangla:"কেবল",                english:"only",        sub:"শর্তবাচক", count:"",     cat:"cat1" },
{ id:81, arabic:"يَا / يَاأَيُّهَا",pro:"ইয়া/ইয়া আইয়ুহা",bangla:"ওহে, হে",english:"O!", sub:"শর্তবাচক", count:"", cat:"cat1" },

// ৮. নির্দেশবাচক শব্দ
{ id:82, arabic:"هَذَا",     pro:"হা-যা",    bangla:"এই, এটি",          english:"this (m)",  sub:"নির্দেশবাচক", count:"318", cat:"cat1" },
{ id:83, arabic:"هَذِه",     pro:"হা-যিহি",  bangla:"এই, এটি (স্ত্রী)", english:"this (f)",  sub:"নির্দেশবাচক", count:"",  cat:"cat1" },
{ id:84, arabic:"ذَلِكَ",    pro:"যালিকা",   bangla:"ঐ, ঐটি",           english:"that (m)",  sub:"নির্দেশবাচক", count:"520", cat:"cat1" },
{ id:85, arabic:"تِلْكَ",    pro:"তিল্ কা",   bangla:"ঐ, ঐটি (স্ত্রী)", english:"that (f)",  sub:"নির্দেশবাচক", count:"",  cat:"cat1" },
{ id:86, arabic:"هَؤُلَاءِ", pro:"হা'উলা-ই", bangla:"এগুলো, এরা",       english:"these",     sub:"নির্দেশবাচক", count:"",  cat:"cat1" },
{ id:87, arabic:"أُولَئِكَ", pro:"উলা'ইকা",  bangla:"ঐগুলো, ওরা",       english:"those",     sub:"নির্দেশবাচক", count:"204",cat:"cat1" },
{ id:88, arabic:"الَّذِيْ",  pro:"আল্লাযী",  bangla:"যিনি",             english:"who (m)",   sub:"নির্দেশবাচক", count:"1442",cat:"cat1" },
{ id:89, arabic:"الَّتِيْ",  pro:"আল্লাতী",  bangla:"যিনি (স্ত্রী)",    english:"who (f)",   sub:"নির্দেশবাচক", count:"",  cat:"cat1" },
{ id:90, arabic:"الَّذِيْنَ",pro:"আল্লাযীনা",bangla:"যারা",             english:"who (pl)",  sub:"নির্দেশবাচক", count:"",  cat:"cat1" },
{ id:91, arabic:"مَنْ",      pro:"মান্",      bangla:"যে, যারা",         english:"who",       sub:"নির্দেশবাচক", count:"824", cat:"cat1" },
{ id:92, arabic:"هَاهُنَا",  pro:"হা-হুনা",  bangla:"এখানে",            english:"here",      sub:"নির্দেশবাচক", count:"",  cat:"cat1" },

// ৯. দিক-নির্দেশক শব্দ
{ id:93,  arabic:"فَوْقَ",       pro:"ফাও ক",         bangla:"ওপরে",         english:"above, up",   sub:"দিক-নির্দেশক", count:"",   cat:"cat1" },
{ id:94,  arabic:"تَحْتَ",       pro:"তাহ্তা",        bangla:"নিচে",         english:"under",       sub:"দিক-নির্দেশক", count:"",   cat:"cat1" },
{ id:95,  arabic:"بَيْنَ يَدَيْ",pro:"বাইনা ইয়াদাই", bangla:"সামনে",        english:"in front of", sub:"দিক-নির্দেশক", count:"",   cat:"cat1" },
{ id:96,  arabic:"خَلْفَ",       pro:"খলফা",         bangla:"পেছনে, পরে",   english:"back, after", sub:"দিক-নির্দেশক", count:"22", cat:"cat1" },
{ id:97,  arabic:"أَمَامَ",      pro:"আমামা",         bangla:"সামনে",        english:"in front of", sub:"দিক-নির্দেশক", count:"",   cat:"cat1" },
{ id:98,  arabic:"وَرَاءَ",      pro:"ওয়া রআ",       bangla:"পেছনে",        english:"behind",      sub:"দিক-নির্দেশক", count:"12", cat:"cat1" },
{ id:99,  arabic:" يَمِينُ<br>(أَيْمان)",      pro:"ইয়ামীন (আইমান)",       bangla:"ডান, শপথ",    english:"right, oath", sub:"দিক-নির্দেশক", count:"65", cat:"cat1" },
{ id:100, arabic:"شِمَالِ <br>(شَمَايٕل)",      pro:"শিমাল (শামা'ইল)",         bangla:"বাম দিক",      english:"left",        sub:"দিক-নির্দেশক", count:"", cat:"cat1" },
{ id:101, arabic:"بَيْنَ",       pro:"বাইনা",         bangla:"মধ্যে",        english:"between",     sub:"দিক-নির্দেশক", count:"243", cat:"cat1" },
{ id:102, arabic:"حَوْلَ",       pro:"হাওলা",         bangla:"চতুর্দিকে",    english:"around",      sub:"দিক-নির্দেশক", count:"", cat:"cat1" },
{ id:103, arabic:"حَيْثُ",       pro:"হাইছু",         bangla:"যেখানেই",      english:"wherever",    sub:"দিক-নির্দেশক", count:"", cat:"cat1" },
{ id:104, arabic:"أَيْنَمَا",    pro:"আইনামা",        bangla:"যেখানেই",      english:"wherever",    sub:"দিক-নির্দেশক", count:"", cat:"cat1" },

// ১০. প্রশ্নবাচক শব্দ
{ id:105, arabic:"مَا",           pro:"মা",        bangla:"কী? যা, না",        english:"what",          sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:106, arabic:"مَنْ",          pro:"মান্",      bangla:"কে?",               english:"who",           sub:"প্রশ্নবাচক", count:"34", cat:"cat1" },
{ id:107, arabic:"مَتَى",         pro:"মাতা",      bangla:"কখন?",              english:"when",          sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:108, arabic:"أَيْنَ",        pro:"আইনা",      bangla:"কোথায়?",           english:"where",         sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:109, arabic:"كَيْفَ",        pro:"কাইফা",     bangla:"কেমন?",             english:"how",           sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:110, arabic:"كَمْ",          pro:"কাম্",      bangla:"কত?",               english:"how many",      sub:"প্রশ্নবাচক", count:"20", cat:"cat1" },
{ id:111, arabic:"أَيُّ",         pro:"আইয়ু",     bangla:"কোনটি?",            english:"which",         sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:112, arabic:"أَنَّى",        pro:"আন্না",     bangla:"কোথা থেকে? কেন?",  english:"where from, why",sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:113, arabic:"أَ، هَلْ",     pro:"আ, হাল্",   bangla:"কি?",               english:"What?",         sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:114, arabic:"مَاذَا",        pro:"মাযা",      bangla:"কী?",               english:"What",          sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:115, arabic:"لِمَ، لِمَاذَا",pro:"লিমা, লিমা-যা",bangla:"কেন?",         english:"why",           sub:"প্রশ্নবাচক", count:"", cat:"cat1" },
{ id:116, arabic:"لَوْلَا",       pro:"লাওলা",     bangla:"যদি না, কেন নয়",  english:"if not",        sub:"প্রশ্নবাচক", count:"40", cat:"cat1" },

// ১১. মালিকানা-সম্পর্কিত শব্দ
{ id:117, arabic:"ذَا ، ذُو ، ذِيْ",pro:"যা, যু, যী",bangla:"ওয়ালা, বিশিষ্ট, অধিকারী",english:"owner of",  sub:"মালিকানা", count:"93",  cat:"cat1" },
{ id:118, arabic:"ذَاتِ",          pro:"যাত",       bangla:"অধিকারী (স্ত্রী)",  english:"owner of",  sub:"মালিকানা", count:"",    cat:"cat1" },
{ id:119, arabic:"أُوْلُوْا، أُوْلِي",pro:"উলু, উলী",bangla:"ওয়ালা, অধিকারীগণ",english:"owners of", sub:"মালিকানা", count:"", cat:"cat1" },
{ id:120, arabic:"أَهْلُ",         pro:"আহল",      bangla:"বংশধর",              english:"people of", sub:"মালিকানা", count:"127", cat:"cat1" },
{ id:121, arabic:"آل",             pro:"আল",        bangla:"পরিবার, স্বজন",     english:"family",    sub:"মালিকানা", count:"",    cat:"cat1" },
{ id:122, arabic:"أَلَا",          pro:"আলা",       bangla:"তাই নয় কি?",        english:"isn't it?", sub:"মালিকানা", count:"39",  cat:"cat1" },
{ id:123, arabic:"نِعْمَ",         pro:"নি'মা",     bangla:"কী চমৎকার!",         english:"excellent", sub:"মালিকানা", count:"",    cat:"cat1" },
{ id:124, arabic:"بِئْسَ",         pro:"বি'ছা",     bangla:"খুবই খারাপ",         english:"evil",      sub:"মালিকানা", count:"40",  cat:"cat1" },
{ id:125, arabic:"بِئْسَمَا",      pro:"বি'ছামা",   bangla:"কত খারাপ!",          english:"evil",      sub:"মালিকানা", count:"2",   cat:"cat1" },
{ id:126, arabic:"مِثْلُ",         pro:"মিছ্লু",    bangla:"একই রকম",            english:"similar",   sub:"মালিকানা", count:"",    cat:"cat1" },
{ id:127, arabic:"مَثَلُ (أَمْثَال)",pro:"মাছালু",  bangla:"উপমা, দৃষ্টান্ত",   english:"similitude",sub:"মালিকানা", count:"88",  cat:"cat1" },
{ id:128, arabic:"مِمَّنْ <br>(مٍنْ+مَنْ)",pro:"মিম্মান",bangla:"যার থেকে",english:"from those who",sub:"মালিকানা", count:"", cat:"cat1" },

// ১২. গুরুত্বপূর্ণ শব্দ
{ id:129, arabic:"قَبْلَ",  pro:"কবলা",  bangla:"পূর্বে",              english:"before",      sub:"গুরুত্বপূর্ণ", count:"242", cat:"cat1" },
{ id:130, arabic:"بَعْدَ",  pro:"বা'দা",  bangla:"পরে",                 english:"after",       sub:"গুরুত্বপূর্ণ", count:"199", cat:"cat1" },
{ id:131, arabic:"حِيْنَ",  pro:"হীনা",   bangla:"সময়, কাল",           english:"time, period",sub:"গুরুত্বপূর্ণ", count:"",    cat:"cat1" },
{ id:132, arabic:"إِذْ",    pro:"ইয্",    bangla:"যখন (অতীত)",          english:"when",        sub:"গুরুত্বপূর্ণ", count:"239", cat:"cat1" },
{ id:133, arabic:"إِذَا",   pro:"ইযা",    bangla:"যখন (ভবিষ্যৎ)",       english:"when",        sub:"গুরুত্বপূর্ণ", count:"409", cat:"cat1" },
{ id:134, arabic:"ثُمَّ",   pro:"ছুম্মা", bangla:"অতঃপর",               english:"then",        sub:"গুরুত্বপূর্ণ", count:"338", cat:"cat1" },
{ id:135, arabic:"فَ",      pro:"ফা",     bangla:"সুতরাং, অতঃপর",      english:"therefore",   sub:"গুরুত্বপূর্ণ", count:"",    cat:"cat1" },
{ id:136, arabic:"بَلْ",    pro:"বাল্",   bangla:"বরং, কিন্তু",         english:"rather",      sub:"গুরুত্বপূর্ণ", count:"127", cat:"cat1" },
{ id:137, arabic:"عِنْدَ، لَدَيَّ، لَدُنْ",pro:"ইন্দা, লাদাইয়া, লাদুন্",bangla:"নিকটে, সাথে",english:"near, with",sub:"গুরুত্বপূর্ণ", count:"", cat:"cat1" },
{ id:138, arabic:"أَلَّا (أَنْ+لَا)",pro:"আল্লা",bangla:"যে... না",     english:"so as not",   sub:"গুরুত্বপূর্ণ", count:"", cat:"cat1" },
{ id:139, arabic:"قَدْ",    pro:"কদ্",    bangla:"অবশ্যই, হয়েছে",     english:"surely, has", sub:"গুরুত্বপূর্ণ", count:"406", cat:"cat1" },
{ id:140, arabic:"لَقَدْ",  pro:"লা কদ্", bangla:"অবশ্যই",              english:"indeed",      sub:"গুরুত্বপূর্ণ", count:"",   cat:"cat1" },
{ id:141, arabic:"سَ",      pro:"ছা",     bangla:"শীঘ্রই (নিকট ভবিষ্যৎ)",english:"soon",      sub:"গুরুত্বপূর্ণ", count:"",   cat:"cat1" },
{ id:142, arabic:"سَوْفَ",  pro:"ছাও্ফা", bangla:"শীঘ্রই (দূরবর্তী ভবিষ্যৎ)",english:"soon",  sub:"গুরুত্বপূর্ণ", count:"42",  cat:"cat1" },
{ id:143, arabic:"لَ",      pro:"লা",     bangla:"নিশ্চয়ই",            english:"indeed",      sub:"গুরুত্বপূর্ণ", count:"",   cat:"cat1" },
{ id:144, arabic:"لَ (مضارع) نَّ",pro:"লা (ক্রিয়াপদ) আন্না",bangla:"অবশ্যই",english:"will surely", sub:"গুরুত্বপূর্ণ", count:"", cat:"cat1" },
{ id:145, arabic:"لِ (أمر)", pro:"লি (শব্দের শুরুতে)",bangla:"আদেশ অর্থে",english:"let do",sub:"গুরুত্বপূর্ণ", count:"", cat:"cat1" },
{ id:146, arabic:"الْ",     pro:"আল",     bangla:"টি",                  english:"the",         sub:"গুরুত্বপূর্ণ", count:"",   cat:"cat1" },
{ id:147, arabic:"أَمْ",    pro:"আম",     bangla:"অথবা, না কি?",       english:"or?",         sub:"গুরুত্বপূর্ণ", count:"91",  cat:"cat1" },
{ id:148, arabic:"أَوْ",    pro:"আও",     bangla:"অথবা",                english:"or",          sub:"গুরুত্বপূর্ণ", count:"280", cat:"cat1" },
{ id:149, arabic:"بَعْضُ",  pro:"বা'দু",  bangla:"কিছু",                english:"some of",     sub:"গুরুত্বপূর্ণ", count:"157", cat:"cat1" },
{ id:150, arabic:"كُلُّ",   pro:"কুল্লু", bangla:"প্রত্যেক, সমস্ত",    english:"everyone",    sub:"গুরুত্বপূর্ণ", count:"359", cat:"cat1" },

  // ==========================================
  // CAT2 — কুরআনের ২০০টি ক্রিয়াপদ
  // ==========================================
 { id:151, arabic:"قَالَ", pro:"ক-লা", bangla:"বলা", english:"said", count:1618, cat:"cat2",
  root:"ق و ل",form:"ফর্ম - I",
  forms: {
    past:[
  { arabic:"قُلْتُ",      pro:"কুল-তু",       bangla:"আমি বলেছি" },
  { arabic:"قُلْنَا",     pro:"কুল-না",       bangla:"আমরা বলেছি" },
  { arabic:"قُلْتَ",      pro:"কুল-তা",       bangla:"তুমি বলেছো" },
  { arabic:"قُلْتُمْ",    pro:"কুল-তুম",      bangla:"তোমরা বলেছো" },
  { arabic:"قَالَ",       pro:"ক-লা",         bangla:"সে বলেছে" },
  { arabic:"قَالُوا",     pro:"কা-লু",        bangla:"তারা বলেছে" },
],
present:[
  { arabic:"أَقُولُ",     pro:"আ-কু-লু",      bangla:"আমি বলি/বলবো" },
  { arabic:"نَقُولُ",     pro:"না-কু-লু",     bangla:"আমরা বলি/বলবো" },
  { arabic:"تَقُولُ",     pro:"তা-কু-লু",     bangla:"তুমি বল/বলবে" },
  { arabic:"تَقُولُونَ",  pro:"তা-কু-লু-না",  bangla:"তোমরা বল/বলবে" },
  { arabic:"يَقُولُ",     pro:"ইয়া-কু-লু",   bangla:"সে বলে/বলবে" },
  { arabic:"يَقُولُونَ",  pro:"ইয়া-কু-লু-না", bangla:"তারা বলে/বলবে" },
],
    command:[
      { arabic:"قُلْ",        pro:"কুল",          bangla:"বলো (তুমি)" },
      { arabic:"قُولُوا",     pro:"কু-লু",        bangla:"বলো (তোমরা)" },
    ],
    active:[
      { arabic:"قَائِل",          pro:"কায়িল", bangla:"যিনি বলেন / বক্তা" },
    ],
     passive:[
      { arabic:"مَقُول",      pro:"মাকুল",       bangla:"যাকে বলেন / শ্রোতা" },
    ]
  }
},
  {
  id: 152,  arabic: "كَانَ",  pro: "কা-না",  bangla: "হওয়া",  english: "to be, was/were",  count: 1358,  cat: "cat2",
  root: "ك و ن",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic: "كُنْتُ", pro: "কুন-তু", bangla: "আমি ছিলাম / হয়েছিলাম" },
  { arabic: "كُنَّا", pro: "কুন-না", bangla: "আমরা ছিলাম / হয়েছিলাম" },
  { arabic: "كُنْتَ", pro: "কুন-তা", bangla: "তুমি ছিলে / হয়েছিলে" },
  { arabic: "كُنْتُمْ", pro: "কুন-তুম", bangla: "তোমরা ছিলে / হয়েছিলে" },
  { arabic: "كَانَ", pro: "কা-না", bangla: "সে ছিল / হয়েছিল" },
  { arabic: "كَانُوا", pro: "কা-নু", bangla: "তারা ছিল / হয়েছিল" }
],
present: [
  { arabic: "أَكُونُ", pro: "আ-কু-নু", bangla: "আমি হই / হব" },
  { arabic: "نَكُونُ", pro: "না-কু-নু", bangla: "আমরা হই / হব" },
  { arabic: "تَكُونُ", pro: "তা-কু-নু", bangla: "তুমি হও / হবে" },
  { arabic: "تَكُونُونَ", pro: "তা-কু-নু-না", bangla: "তোমরা হও / হবে" },
  { arabic: "يَكُونُ", pro: "ইয়া-কু-নু", bangla: "সে হয় / হবে" },
  { arabic: "يَكُونُونَ", pro: "ইয়া-কু-নু-না", bangla: "তারা হয় / হবে" }
],
    command: [
      { arabic: "كُنْ", pro: "কুন", bangla: "হও (তুমি)" },
      { arabic: "كُونُوا", pro: "কু-নু", bangla: "হও (তোমরা)" }
    ],
    active: [
      { arabic: "كَائِن", pro: "কা-ইন", bangla: "যা হয় / হচ্ছে" }
    ],
    passive: [
      { arabic: "مَكُون", pro: "মা-কুন", bangla: "যা হয়েছে / স্থাপিত" }
    ]
  }
},
  {
    id: 153,    arabic: "ءَامَنَ",    pro: "আ-মানা",    bangla: "বিশ্বাস করা",    english: "to believe",    count: 537,    cat: "cat2",
    root: "ا م ن",form:"ফর্ম - IV",
    forms: {
      past: [
  { arabic: "آمَنْتُ", pro: "আ-মান-তু", bangla: "আমি বিশ্বাস করেছি" },
  { arabic: "آمَنَّا", pro: "আ-মান-না", bangla: "আমরা বিশ্বাস করেছি" },
  { arabic: "آمَنْتَ", pro: "আ-মান-তা", bangla: "তুমি বিশ্বাস করেছো" },
  { arabic: "آمَنْتُمْ", pro: "আ-মান-তুম", bangla: "তোমরা বিশ্বাস করেছো" },
  { arabic: "آمَنَ", pro: "আ-মানা", bangla: "সে বিশ্বাস করেছে" },
  { arabic: "آمَنُوا", pro: "আ-মা-নু", bangla: "তারা বিশ্বাস করেছে" }
],
present: [
  { arabic: "أُؤْمِنُ", pro: "উ-মিনু", bangla: "আমি বিশ্বাস করি/করবো" },
  { arabic: "نُؤْمِنُ", pro: "নু-মিনু", bangla: "আমরা বিশ্বাস করি/করবো" },
  { arabic: "تُؤْمِنُ", pro: "তু-মিনু", bangla: "তুমি বিশ্বাস কর/করবে" },
  { arabic: "تُؤْمِنُونَ", pro: "তু-মিনু-না", bangla: "তোমরা বিশ্বাস কর/করবে" },
  { arabic: "يُؤْمِنُ", pro: "ইয়ু-মিনু", bangla: "সে বিশ্বাস করে/করবে" },
  { arabic: "يُؤْمِنُونَ", pro: "ইয়ু-মিনু-না", bangla: "তারা বিশ্বাস করে/করবে" }
],
      command: [
        { arabic: "آمِنْ", pro: "আ-মিন", bangla: "বিশ্বাস করো (তুমি)" },
        { arabic: "آمِنُوا", pro: "আ-মিনু", bangla: "বিশ্বাস করো (তোমরা)" }
      ],
      active: [
        { arabic: "مُؤْمِنٌ", pro: "মু-মিন", bangla: "বিশ্বাসী" }
      ],
      passive: [
        { arabic: "مُؤْمَنٌ", pro: "মু-মান", bangla: "বিশ্বাসযোগ্য" }
      ]
    }
  },
  {
    id: 154,    arabic: "عَلِمَ",    pro: "আলিমা",    bangla: "জানা",    english: "to know",    count: 382,    cat: "cat2",
    root: "ع ل م",form:"ফর্ম - I",
    forms: {
      past: [
  { arabic: "عَلِمْتُ", pro: "আলিম-তু", bangla: "আমি জেনেছি" },
  { arabic: "عَلِمْنَا", pro: "আলিম-না", bangla: "আমরা জেনেছি" },
  { arabic: "عَلِمْتَ", pro: "আলিম-তা", bangla: "তুমি জেনেছো" },
  { arabic: "عَلِمْتُمْ", pro: "আলিম-তুম", bangla: "তোমরা জেনেছো" },
  { arabic: "عَلِمَ", pro: "আলিমা", bangla: "সে জেনেছে" },
  { arabic: "عَلِمُوا", pro: "আলিমু", bangla: "তারা জেনেছে" }
],
present: [
  { arabic: "أَعْلَمُ", pro: "আ'লামু", bangla: "আমি জানি/জানবো" },
  { arabic: "نَعْلَمُ", pro: "না'লামু", bangla: "আমরা জানি/জানবো" },
  { arabic: "تَعْلَمُ", pro: "তা'লামু", bangla: "তুমি জানো/জানবে" },
  { arabic: "تَعْلَمُونَ", pro: "তা'লামুনা", bangla: "তোমরা জানো/জানবে" },
  { arabic: "يَعْلَمُ", pro: "ইয়া'লামু", bangla: "সে জানে/জানবে" },
  { arabic: "يَعْلَمُونَ", pro: "ইয়া'লামুনা", bangla: "তারা জানে/জানবে" }
],
      command: [
        { arabic: "اِعْلَمْ", pro: "ই'লাম", bangla: "জানো (তুমি)" },
        { arabic: "اِعْلَمُوا", pro: "ই'লামু", bangla: "জানো (তোমরা)" }
      ],
      active: [
        { arabic: "عَالِمٌ", pro: "আলিম", bangla: "জ্ঞানী" }
      ],
      passive: [
        { arabic: "مَعْلُومٌ", pro: "মা'লুম", bangla: "জ্ঞাত" }
      ]
    }
  },  
  {
    id: 155,    arabic: "جَعَلَ",    pro: "জা'আলা",    bangla: "করা, বানানো, তৈরি করা",    english: "to make, to set",    count: 340,    cat: "cat2",
    root: "ج ع ل",form:"ফর্ম - I",
    forms: {
      past: [
  { arabic: "جَعَلْتُ", pro: "জা'আল-তু", bangla: "আমি করেছি/বানিয়েছি" },
  { arabic: "جَعَلْنَا", pro: "জা'আল-না", bangla: "আমরা করেছি/বানিয়েছি" },
  { arabic: "جَعَلْتَ", pro: "জা'আল-তা", bangla: "তুমি করেছো/বানিয়েছো" },
  { arabic: "جَعَلْتُمْ", pro: "জা'আলতুম", bangla: "তোমরা করেছো/বানিয়েছো" },
  { arabic: "جَعَلَ", pro: "জা'আলা", bangla: "সে করেছে/বানিয়েছে" },
  { arabic: "جَعَلُوا", pro: "জা'আলু", bangla: "তারা করেছে/বানিয়েছে" }
],
present: [
  { arabic: "أَجْعَلُ", pro: "আজ'আলু", bangla: "আমি করি / করবো" },
  { arabic: "نَجْعَلُ", pro: "নাজ'আলু", bangla: "আমরা করি / করবো" },
  { arabic: "تَجْعَلُ", pro: "তাজ'আলু", bangla: "তুমি কর / করবে" },
  { arabic: "تَجْعَلُونَ", pro: "তাজ'আলুনা", bangla: "তোমরা কর / করবে" },
  { arabic: "يَجْعَلُ", pro: "ইয়াজ'আলু", bangla: "সে করে / করবে" },
  { arabic: "يَجْعَلُونَ", pro: "ইয়াজ'আলুনা", bangla: "তারা করে / করবে" }
],
      command: [
        { arabic: "اِجْعَلْ", pro: "ইজ'আল", bangla: "করো / বানাও (তুমি)" },
        { arabic: "اِجْعَلُوا", pro: "ইজ'আলু", bangla: "করো / বানাও (তোমরা)" }
      ],
      active: [
        { arabic: "جَاعِلٌ", pro: "জা'ইল", bangla: "যিনি করেন / সৃষ্টিকর্তা" }
      ],
      passive: [
        { arabic: "مَجْعُولٌ", pro: "মাজ'উল", bangla: "যা করা হয়েছে" }
      ]
    }
  },
   {
    id: 156,    arabic: "كَفَرَ",    pro: "কাফারা",    bangla: "অস্বীকার করা",    english: "to disbelieve, to reject",    count: 289,    cat: "cat2",
    root: "ك ف ر",form:"ফর্ম - I",
    forms: {
      past: [
  { arabic: "كَفَرْتُ", pro: "কাফার-তু", bangla: "আমি অস্বীকার করেছি" },
  { arabic: "كَفَرْنَا", pro: "কাফার-না", bangla: "আমরা অস্বীকার করেছি" },
  { arabic: "كَفَرْتَ", pro: "কাফার-তা", bangla: "তুমি অস্বীকার করেছো" },
  { arabic: "كَفَرْتُمْ", pro: "কাফার-তুম", bangla: "তোমরা অস্বীকার করেছো" },
  { arabic: "كَفَرَ", pro: "কাফারা", bangla: "সে অস্বীকার করেছে" },
  { arabic: "كَفَرُوا", pro: "কাফারু", bangla: "তারা অস্বীকার করেছে" }
],
present: [
  { arabic: "أَكْفُرُ", pro: "আকফুরু", bangla: "আমি অস্বীকার করি" },
  { arabic: "نَكْفُرُ", pro: "নাকফুরু", bangla: "আমরা অস্বীকার করি" },
  { arabic: "تَكْفُرُ", pro: "তাকফুরু", bangla: "তুমি অস্বীকার করো" },
  { arabic: "تَكْفُرُونَ", pro: "তাকফুরুনা", bangla: "তোমরা অস্বীকার করো" },
  { arabic: "يَكْفُرُ", pro: "ইয়াকফুরু", bangla: "সে অস্বীকার করে" },
  { arabic: "يَكْفُرُونَ", pro: "ইয়াকফুরুনা", bangla: "তারা অস্বীকার করে" }
],
      command: [
        { arabic: "اُكْفُرْ", pro: "উকফুর", bangla: "অস্বীকার করো (তুমি)" },
        { arabic: "اُكْفُرُوا", pro: "উকফুরু", bangla: "অস্বীকার করো (তোমরা)" }
      ],
      active: [
        { arabic: "كَافِرٌ", pro: "কাফির", bangla: "অবিশ্বাসী" }
      ],
      passive: [
        { arabic: "مَكْفُورٌ", pro: "মাকফুর", bangla: "যার অস্বীকার করা হয়েছে" }
      ]
    }
  },

  {
    id: 157,    arabic: "جَاءَ",    pro: "জা-আ",    bangla: "আসা",    english: "to come",    count: 278,    cat: "cat2",
    root: "ج ي ا",form:"ফর্ম - I",
    forms: {
      past: [
  { arabic: "جِئْتُ", pro: "জি'তু", bangla: "আমি এসেছি" },
  { arabic: "جِئْنَا", pro: "জি'না", bangla: "আমরা এসেছি" },
  { arabic: "جِئْتَ", pro: "জি'তা", bangla: "তুমি এসেছো" },
  { arabic: "جِئْتُمْ", pro: "জি'তুম", bangla: "তোমরা এসেছো" },
  { arabic: "جَاءَ", pro: "জা-আ", bangla: "সে এসেছে" },
  { arabic: "جَاءُوا", pro: "জা-উ", bangla: "তারা এসেছে" }
],
present: [
  { arabic: "أَجِيْءُ", pro: "আজী-উ", bangla: "আমি আসি/আসবো" },
  { arabic: "نَجِيْءُ", pro: "নাজী-উ", bangla: "আমরা আসি/আসবো" },
  { arabic: "تَجِيْءُ", pro: "তাজী-উ", bangla: "তুমি আসো/আসবে" },
  { arabic: "تَجِيْءُونَ", pro: "তাজী-উনা", bangla: "তোমরা আসো/আসবে" },
  { arabic: "يَجِيْءُ", pro: "ইয়াজী-উ", bangla: "সে আসে/আসবে" },
  { arabic: "يَجِيْءُونَ", pro: "ইয়াজী-উনা", bangla: "তারা আসে/আসবে" }
],
      command: [
        { arabic: "تَعَالَ", pro: "তা'আলা", bangla: "এসো (তুমি)" },
        { arabic: "تَعَالَوْا", pro: "তা'আলাও", bangla: "এসো (তোমরা)" }
      ],
      active: [
        { arabic: "جَائٍ", pro: "জা-ইন", bangla: "আগন্তুক" }
      ],
      passive: [
        { arabic: "مَجِيْءٌ", pro: "মাজী-উন", bangla: "আগমন" }
      ]
    }
  },
  {
    id: 158,    arabic: "عَمِلَ",    pro: "আমিলা",    bangla: "কাজ করা",    english: "to do, to work",    count: 276,    cat: "cat2",
    root: "ع م ل",form:"ফর্ম - I",
    forms: {
      past: [
  { arabic: "عَمِلْتُ", pro: "আমিল-তু", bangla: "আমি কাজ করেছি" },
  { arabic: "عَمِلْنَا", pro: "আমিল-না", bangla: "আমরা কাজ করেছি" },
  { arabic: "عَمِلْتَ", pro: "আমিল-তা", bangla: "তুমি কাজ করেছো" },
  { arabic: "عَمِلْتُمْ", pro: "আমিল-তুম", bangla: "তোমরা কাজ করেছো" },
  { arabic: "عَمِلَ", pro: "আমিলা", bangla: "সে কাজ করেছে" },
  { arabic: "عَمِلُوا", pro: "আমিলু", bangla: "তারা কাজ করেছে" }
],
present: [
  { arabic: "أَعْمَلُ", pro: "আ'মালু", bangla: "আমি কাজ করি" },
  { arabic: "نَعْمَلُ", pro: "না'মালু", bangla: "আমরা কাজ করি" },
  { arabic: "تَعْمَلُ", pro: "তা'মালু", bangla: "তুমি কাজ করো" },
  { arabic: "تَعْمَلُونَ", pro: "তা'মালুনা", bangla: "তোমরা কাজ করো" },
  { arabic: "يَعْمَلُ", pro: "ইয়া'মালু", bangla: "সে কাজ করে" },
  { arabic: "يَعْمَلُونَ", pro: "ইয়া'মালুনা", bangla: "তারা কাজ করে" }
],
      command: [
        { arabic: "اِعْمَلْ", pro: "ই'মাল", bangla: "কাজ করো (তুমি)" },
        { arabic: "اِعْمَلُوا", pro: "ই'মালু", bangla: "কাজ করো (তোমরা)" }
      ],
      active: [
        { arabic: "عَامِلٌ", pro: "আমিল", bangla: "কর্মী" }
      ],
      passive: [
        { arabic: "مَعْمُولٌ", pro: "মা'মুল", bangla: "কৃতকর্ম" }
      ]
    }
  },  
  {
    id: 159,arabic: "آتَى",    pro: "আ-তা",    bangla: "দেওয়া",    english: "to give, to bring",    count: 271,    cat: "cat2",
    root: "ا ت ي",form:"ফর্ম - IV",
    forms: {
      past: [
  { arabic: "آتَيْتُ", pro: "আ-তাই-তু", bangla: "আমি দিয়েছি" },
  { arabic: "آتَيْنَا", pro: "আ-তাই-না", bangla: "আমরা দিয়েছি" },
  { arabic: "آتَيْتَ", pro: "আ-তাই-তা", bangla: "তুমি দিয়েছো" },
  { arabic: "آتَيْتُمْ", pro: "আ-তাই-তুম", bangla: "তোমরা দিয়েছো" },
  { arabic: "آتَى", pro: "আ-তা", bangla: "সে দিয়েছে" },
  { arabic: "آتَوْا", pro: "আ-তাউ", bangla: "তারা দিয়েছে" }
],
present: [
  { arabic: "أُؤْتِي", pro: "উ-তি", bangla: "আমি দেই/দেব" },
  { arabic: "نُؤْتِي", pro: "নু-তি", bangla: "আমরা দেই/দেব" },
  { arabic: "تُؤْتِي", pro: "তু-তি", bangla: "তুমি দাও/দেবে" },
  { arabic: "تُؤْتُونَ", pro: "তু-তু-না", bangla: "তোমরা দাও/দেবে" },
  { arabic: "يُؤْتِي", pro: "ইয়ু-তি", bangla: "সে দেয়/দেবে" },
  { arabic: "يُؤْتُونَ", pro: "ইয়ু-তু-না", bangla: "তারা দেয়/দেবে" }
],
      command: [
        { arabic: "آتِ", pro: "আ-তি", bangla: "দাও (তুমি)" },
        { arabic: "آتُوا", pro: "আ-তু", bangla: "দাও (তোমরা)" }
      ],
      active: [
        { arabic: "مُؤْتٍ", pro: "মু-তিন", bangla: "দাতা" }
      ],
      passive: [
        { arabic: "مُؤْتًى", pro: "মু-তান", bangla: "যা দেওয়া হয়েছে" }
      ]
    }
  },
  { id:160, arabic:"رَأَى", pro:"রআ", bangla:"দেখা", english:"saw", count:271, cat:"cat2",
  root:"ر ا ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"رَأَيْتُ",    pro:"রআ-ই-তু",    bangla:"আমি দেখেছি" },
  { arabic:"رَأَيْنَا",   pro:"রআ-ই-না",    bangla:"আমরা দেখেছি" },
  { arabic:"رَأَيْتَ",    pro:"রআ-ই-তা",    bangla:"তুমি দেখেছো" },
  { arabic:"رَأَيْتُمْ",  pro:"রআ-ই-তুম",   bangla:"তোমরা দেখেছো" },
  { arabic:"رَأَى",       pro:"রআ",         bangla:"সে দেখেছে" },
  { arabic:"رَأَوْا",     pro:"রআ-ও",       bangla:"তারা দেখেছে" },
],
present: [
  { arabic:"أَرَى",       pro:"আ-রা",       bangla:"আমি দেখি/দেখবো" },
  { arabic:"نَرَى",       pro:"না-রা",      bangla:"আমরা দেখি/দেখবো" },
  { arabic:"تَرَى",       pro:"তা-রা",      bangla:"তুমি দেখ/দেখবে" },
  { arabic:"تَرَوْنَ",    pro:"তা-রও-না",   bangla:"তোমরা দেখ/দেখবে" },
  { arabic:"يَرَى",       pro:"ইয়া-রা",    bangla:"সে দেখে/দেখবে" },
  { arabic:"يَرَوْنَ",    pro:"ইয়া-রও-না", bangla:"তারা দেখে/দেখবে" },
],
    command:[
      { arabic:"رَا",         pro:"রা",         bangla:"দেখো (তুমি)" },
      { arabic:"رَأَوْا",     pro:"রআ-ও",       bangla:"দেখো (তোমরা)" },
    ],
    active:[
      { arabic:"رَائِي",      pro:"রা-ই",       bangla:"যিনি দেখেন / দ্রষ্টা" },
    ],
      passive:[
      { arabic:"مَرْئِي",     pro:"মার-ই",      bangla:"যা দেখা হয় / দৃশ্য" },
    ]
  }
},

{ id:161, arabic:"أَتَى", pro:"আ-তা", bangla:"আসা, নিয়ে আসা", english:"came", count:264, cat:"cat2",
  root:"ا ت ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"أَتَيْتُ",    pro:"আ-তাই-তু",   bangla:"আমি এসেছি" },
  { arabic:"أَتَيْنَا",   pro:"আ-তাই-না",   bangla:"আমরা এসেছি" },
  { arabic:"أَتَيْتَ",    pro:"আ-তাই-তা",   bangla:"তুমি এসেছো" },
  { arabic:"أَتَيْتُمْ",  pro:"আ-তাই-তুম",  bangla:"তোমরা এসেছো" },
  { arabic:"أَتَى",       pro:"আ-তা",       bangla:"সে এসেছে" },
  { arabic:"أَتَوْا",     pro:"আ-তও",       bangla:"তারা এসেছে" },
],
present: [
  { arabic:"آتِي",        pro:"আ-তি",       bangla:"আমি আসি/আসবো" },
  { arabic:"نَأْتِي",     pro:"না-আ-তি",    bangla:"আমরা আসি/আসবো" },
  { arabic:"تَأْتِي",     pro:"তা-আ-তি",    bangla:"তুমি আসো/আসবে" },
  { arabic:"تَأْتُونَ",   pro:"তা-আ-তু-না", bangla:"তোমরা আসো/আসবে" },
  { arabic:"يَأْتِي",     pro:"ইয়া-আ-তি",  bangla:"সে আসে/আসবে" },
  { arabic:"يَأْتُونَ",   pro:"ইয়া-আ-তু-না", bangla:"তারা আসে/আসবে" },
],
    command:[
      { arabic:"آتِ",         pro:"আ-তি",       bangla:"আসো (তুমি)" },
      { arabic:"أَتَوْا",     pro:"আ-তও",       bangla:"আসো (তোমরা)" },
    ],
    active:[
      { arabic:"آتٍ",         pro:"আ-তিন",      bangla:"যিনি আসেন / আগমনকারী" },
      ],
     passive:[
      { arabic:"مَأْتِي",     pro:"মা-আ-তি",    bangla:"যার কাছে আসা হয়" },
    ]
  }
},

{ id:162, arabic:"شَاءَ", pro:"শা-আ", bangla:"ইচ্ছা করা", english:"willed", count:236, cat:"cat2",
  root:"ش ي ا",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"شِئْتُ",      pro:"শি-তু",      bangla:"আমি ইচ্ছা করেছি" },
  { arabic:"شِئْنَا",     pro:"শি-না",      bangla:"আমরা ইচ্ছা করেছি" },
  { arabic:"شِئْتَ",      pro:"শি-তা",      bangla:"তুমি ইচ্ছা করেছো" },
  { arabic:"شِئْتُمْ",    pro:"শি-তুম",     bangla:"তোমরা ইচ্ছা করেছো" },
  { arabic:"شَاءَ",       pro:"শা-আ",       bangla:"সে ইচ্ছা করেছে" },
  { arabic:"شَاءُوا",     pro:"শা-উ",       bangla:"তারা ইচ্ছা করেছে" },
],
present: [
  { arabic:"أَشَاءُ",     pro:"আ-শা-উ",     bangla:"আমি ইচ্ছা করি/করবো" },
  { arabic:"نَشَاءُ",     pro:"না-শা-উ",    bangla:"আমরা ইচ্ছা করি/করবো" },
  { arabic:"تَشَاءُ",     pro:"তা-শা-উ",    bangla:"তুমি ইচ্ছা করো/করবে" },
  { arabic:"تَشَاءُونَ",  pro:"তা-শা-উ-না", bangla:"তোমরা ইচ্ছা করো/করবে" },
  { arabic:"يَشَاءُ",     pro:"ইয়া-শা-উ",  bangla:"সে ইচ্ছা করে/করবে" },
  { arabic:"يَشَاءُونَ",  pro:"ইয়া-শা-উ-না", bangla:"তারা ইচ্ছা করে/করবে" },
],
    command:[
      { arabic:"أَشَأْ",      pro:"আ-শা",       bangla:"ইচ্ছা করো (তুমি)" },
      { arabic:"شَاءُوا",     pro:"শা-উ",       bangla:"ইচ্ছা করো (তোমরা)" },
    ],
    active:[
      { arabic:"شَاءٍ",       pro:"শা-ইন",      bangla:"যিনি ইচ্ছা করেন" },
    ],
     passive:[
      { arabic:"مَشِيء",      pro:"মা-শি",      bangla:"যা ইচ্ছা করা হয়" },
    ]
  }
},
{ id:163, arabic:"خَلَقَ", pro:"খলা-ক", bangla:"সৃষ্টি করা", english:"created", count:184, cat:"cat2",
  root:"خ ل ق",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"خَلَقْتُ",     pro:"খলাক-তু",     bangla:"আমি সৃষ্টি করেছি" },
  { arabic:"خَلَقْنَا",    pro:"খলাক-না",     bangla:"আমরা সৃষ্টি করেছি" },
  { arabic:"خَلَقْتَ",     pro:"খলাক-তা",     bangla:"তুমি সৃষ্টি করেছো" },
  { arabic:"خَلَقْتُمْ",   pro:"খলাক-তুম",    bangla:"তোমরা সৃষ্টি করেছো" },
  { arabic:"خَلَقَ",       pro:"খলা-ক",       bangla:"সে সৃষ্টি করেছে" },
  { arabic:"خَلَقُوا",     pro:"খলা-কু",      bangla:"তারা সৃষ্টি করেছে" },
],
present: [
  { arabic:"أَخْلُقُ",     pro:"আখ-লু-কু",    bangla:"আমি সৃষ্টি করি/করবো" },
  { arabic:"نَخْلُقُ",     pro:"নাখ-লু-কু",   bangla:"আমরা সৃষ্টি করি/করবো" },
  { arabic:"تَخْلُقُ",     pro:"তাখ-লু-কু",   bangla:"তুমি সৃষ্টি করো/করবে" },
  { arabic:"تَخْلُقُونَ",  pro:"তাখ-লু-কু-না",bangla:"তোমরা সৃষ্টি করো/করবে" },
  { arabic:"يَخْلُقُ",     pro:"ইয়াখ-লু-কু", bangla:"সে সৃষ্টি করে/করবে" },
  { arabic:"يَخْلُقُونَ",  pro:"ইয়াখ-লু-কু-না",bangla:"তারা সৃষ্টি করে/করবে" },
],
    command:[
      { arabic:"اُخْلُقْ",     pro:"উখ-লুক",      bangla:"সৃষ্টি করো (তুমি)" },
      { arabic:"اُخْلُقُوا",   pro:"উখ-লু-কু",    bangla:"সৃষ্টি করো (তোমরা)" },
    ],
    active:[
      { arabic:"خَالِق",       pro:"খা-লিক",      bangla:"যিনি সৃষ্টি করেন / স্রষ্টা" },
    ],
    passive:[
      { arabic:"مَخْلُوق",     pro:"মাখ-লুক",     bangla:"যা সৃষ্টি করা হয় / সৃষ্টি" },
    ]
  }
},

{ id:164, arabic:"أَنْزَلَ", pro:"আন-যা-লা", bangla:"নাজিল করা", english:"revealed", count:183, cat:"cat2",
  root:"ن ز ل",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَنْزَلْتُ",   pro:"আন-যাল-তু",   bangla:"আমি নাজিল করেছি" },
  { arabic:"أَنْزَلْنَا",  pro:"আন-যাল-না",   bangla:"আমরা নাজিল করেছি" },
  { arabic:"أَنْزَلْتَ",   pro:"আন-যাল-তা",   bangla:"তুমি নাজিল করেছো" },
  { arabic:"أَنْزَلْتُمْ", pro:"আন-যাল-তুম",  bangla:"তোমরা নাজিল করেছো" },
  { arabic:"أَنْزَلَ",     pro:"আন-যা-লা",    bangla:"সে নাজিল করেছে" },
  { arabic:"أَنْزَلُوا",   pro:"আন-যা-লু",    bangla:"তারা নাজিল করেছে" },
],
present: [
  { arabic:"أُنْزِلُ",     pro:"উন-যি-লু",    bangla:"আমি নাজিল করি/করবো" },
  { arabic:"نُنْزِلُ",     pro:"নুন-যি-লু",   bangla:"আমরা নাজিল করি/করবো" },
  { arabic:"تُنْزِلُ",     pro:"তুন-যি-লু",   bangla:"তুমি নাজিল করো/করবে" },
  { arabic:"تُنْزِلُونَ",  pro:"তুন-যি-লু-না",bangla:"তোমরা নাজিল করো/করবে" },
  { arabic:"يُنْزِلُ",     pro:"ইউন-যি-লু",   bangla:"সে নাজিল করে/করবে" },
  { arabic:"يُنْزِلُونَ",  pro:"ইউন-যি-লু-না",bangla:"তারা নাজিল করে/করবে" },
],
    command:[
      { arabic:"أَنْزِلْ",     pro:"আন-যিল",      bangla:"নাজিল করো (তুমি)" },
      { arabic:"أَنْزِلُوا",   pro:"আন-যি-লু",    bangla:"নাজিল করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْزِل",      pro:"মুন-যিল",     bangla:"যিনি নাজিল করেন" },
    ],
    passive:[
      { arabic:"مُنْزَل",      pro:"মুন-যাল",     bangla:"যা নাজিল করা হয়" },
    ]
  }
},

{ id:165, arabic:"كَذَّبَ", pro:"কায-যা-বা", bangla:"অস্বীকার করা", english:"denied", count:176, cat:"cat2",
  root:"ك ذ ب",form:"ফর্ম - II",
  forms: {
    past: [
  { arabic:"كَذَّبْتُ",    pro:"কায-যাব-তু",  bangla:"আমি অস্বীকার করেছি" },
  { arabic:"كَذَّبْنَا",   pro:"কায-যাব-না",  bangla:"আমরা অস্বীকার করেছি" },
  { arabic:"كَذَّبْتَ",    pro:"কায-যাব-তা",  bangla:"তুমি অস্বীকার করেছো" },
  { arabic:"كَذَّبْتُمْ",  pro:"কায-যাব-তুম", bangla:"তোমরা অস্বীকার করেছো" },
  { arabic:"كَذَّبَ",      pro:"কায-যা-বা",   bangla:"সে অস্বীকার করেছে" },
  { arabic:"كَذَّبُوا",    pro:"কায-যা-বু",   bangla:"তারা অস্বীকার করেছে" },
],
present: [
  { arabic:"أُكَذِّبُ",    pro:"উ-কায-যি-বু",    bangla:"আমি অস্বীকার করি/করবো" },
  { arabic:"نُكَذِّبُ",    pro:"নু-কায-যি-বু",   bangla:"আমরা অস্বীকার করি/করবো" },
  { arabic:"تُكَذِّبُ",    pro:"তু-কায-যি-বু",   bangla:"তুমি অস্বীকার করো/করবে" },
  { arabic:"تُكَذِّبُونَ", pro:"তু-কায-যি-বু-না",bangla:"তোমরা অস্বীকার করো/করবে" },
  { arabic:"يُكَذِّبُ",    pro:"ইউ-কায-যি-বু",   bangla:"সে অস্বীকার করে/করবে" },
  { arabic:"يُكَذِّبُونَ", pro:"ইউ-কায-যি-বু-না",bangla:"তারা অস্বীকার করে/করবে" },
],
    command:[
      { arabic:"كَذِّبْ",      pro:"কায-যিব",     bangla:"অস্বীকার করো (তুমি)" },
      { arabic:"كَذِّبُوا",    pro:"কায-যি-বু",   bangla:"অস্বীকার করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُكَذِّب",     pro:"মু-কায-যিব",  bangla:"যিনি অস্বীকার করেন" },
    ],
    passive:[
      { arabic:"مُكَذَّب",     pro:"মু-কায-যাব",  bangla:"যাকে অস্বীকার করা হয়" },
    ]
  }
},

{ id:166, arabic:"دَعَا", pro:"দা-আ", bangla:"আহ্বান করা", english:"called", count:170, cat:"cat2",
  root:"د ع و",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"دَعَوْتُ",     pro:"দা-আও-তু",    bangla:"আমি আহ্বান করেছি" },
  { arabic:"دَعَوْنَا",    pro:"দা-আও-না",    bangla:"আমরা আহ্বান করেছি" },
  { arabic:"دَعَوْتَ",     pro:"দা-আও-তা",    bangla:"তুমি আহ্বান করেছো" },
  { arabic:"دَعَوْتُمْ",   pro:"দা-আও-তুম",   bangla:"তোমরা আহ্বান করেছো" },
  { arabic:"دَعَا",        pro:"দা-আ",        bangla:"সে আহ্বান করেছে" },
  { arabic:"دَعَوْا",      pro:"দা-আও",       bangla:"তারা আহ্বান করেছে" },
],
present: [
  { arabic:"أَدْعُو",      pro:"আদ-উ",        bangla:"আমি আহ্বান করি/করবো" },
  { arabic:"نَدْعُو",      pro:"নাদ-উ",       bangla:"আমরা আহ্বান করি/করবো" },
  { arabic:"تَدْعُو",      pro:"তাদ-উ",       bangla:"তুমি আহ্বান করো/করবে" },
  { arabic:"تَدْعُونَ",    pro:"তাদ-উ-না",    bangla:"তোমরা আহ্বান করো/করবে" },
  { arabic:"يَدْعُو",      pro:"ইয়াদ-উ",     bangla:"সে আহ্বান করে/করবে" },
  { arabic:"يَدْعُونَ",    pro:"ইয়াদ-উ-না",  bangla:"তারা আহ্বান করে/করবে" },
],
    command:[
      { arabic:"اُدْعُ",       pro:"উদ-উ",        bangla:"আহ্বান করো (তুমি)" },
      { arabic:"اُدْعُوا",     pro:"উদ-উ",        bangla:"আহ্বান করো (তোমরা)" },
    ],
    active:[
      { arabic:"دَاعٍ",        pro:"দা-ইন",       bangla:"যিনি আহ্বান করেন / আহ্বানকারী" },
    ],
    passive:[
      { arabic:"مَدْعُو",      pro:"মাদ-উ",       bangla:"যাকে আহ্বান করা হয়" },
    ]
  }
},

{ id:167, arabic:"اِتَّقَى", pro:"ইত-তা-কা", bangla:"ভয় করা, বেঁচে চলা", english:"feared", count:166, cat:"cat2",
  root:"و ق ي",form:"ফর্ম - VIII",
  forms: {
    past: [
  { arabic:"اِتَّقَيْتُ",  pro:"ইত-তা-কাই-তু", bangla:"আমি ভয় করেছি" },
  { arabic:"اِتَّقَيْنَا", pro:"ইত-তা-কাই-না", bangla:"আমরা ভয় করেছি" },
  { arabic:"اِتَّقَيْتَ",  pro:"ইত-তা-কাই-তা", bangla:"তুমি ভয় করেছো" },
  { arabic:"اِتَّقَيْتُمْ",pro:"ইত-তা-কাই-তুম",bangla:"তোমরা ভয় করেছো" },
  { arabic:"اِتَّقَى",     pro:"ইত-তা-কা",     bangla:"সে ভয় করেছে" },
  { arabic:"اِتَّقَوْا",   pro:"ইত-তা-কও",     bangla:"তারা ভয় করেছে" },
],
present: [
  { arabic:"أَتَّقِي",     pro:"আত-তা-কি",     bangla:"আমি ভয় করি/করবো" },
  { arabic:"نَتَّقِي",     pro:"নাত-তা-কি",    bangla:"আমরা ভয় করি/করবো" },
  { arabic:"تَتَّقِي",     pro:"তাত-তা-কি",    bangla:"তুমি ভয় করো/করবে" },
  { arabic:"تَتَّقُونَ",   pro:"তাত-তা-কু-না", bangla:"তোমরা ভয় করো/করবে" },
  { arabic:"يَتَّقِي",     pro:"ইয়াত-তা-কি",  bangla:"সে ভয় করে/করবে" },
  { arabic:"يَتَّقُونَ",   pro:"ইয়াত-তা-কু-না",bangla:"তারা ভয় করে/করবে" },
],
    command:[
      { arabic:"اِتَّقِ",      pro:"ইত-তাকি",      bangla:"ভয় করো (তুমি)" },
      { arabic:"اِتَّقُوا",    pro:"ইত-তা-কু",     bangla:"ভয় করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَّقٍ",      pro:"মুত-তা-কিন",   bangla:"যিনি ভয় করেন / মুত্তাকি" },
    ],
    passive:[
      { arabic:"مُتَّقًى",     pro:"মুত-তা-কা",    bangla:"যাকে ভয় করা হয়" },
    ]
  }
},
  { id:168, arabic:"هَدَى", pro:"হা-দা", bangla:"সৎপথে পরিচালনা করা", english:"guided", count:144, cat:"cat2",
  root:"ه د ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"هَدَيْتُ",     pro:"হা-দাই-তু",    bangla:"আমি পরিচালনা করেছি" },
  { arabic:"هَدَيْنَا",    pro:"হা-দাই-না",    bangla:"আমরা পরিচালনা করেছি" },
  { arabic:"هَدَيْتَ",     pro:"হা-দাই-তা",    bangla:"তুমি পরিচালনা করেছো" },
  { arabic:"هَدَيْتُمْ",   pro:"হা-দাই-তুম",   bangla:"তোমরা পরিচালনা করেছো" },
  { arabic:"هَدَى",        pro:"হা-দা",        bangla:"সে পরিচালনা করেছে" },
  { arabic:"هَدَوْا",      pro:"হা-দও",        bangla:"তারা পরিচালনা করেছে" },
],
present: [
  { arabic:"أَهْدِي",      pro:"আহ-দি",        bangla:"আমি পরিচালনা করি/করবো" },
  { arabic:"نَهْدِي",      pro:"নাহ-দি",       bangla:"আমরা পরিচালনা করি/করবো" },
  { arabic:"تَهْدِي",      pro:"তাহ-দি",       bangla:"তুমি পরিচালনা করো/করবে" },
  { arabic:"تَهْدُونَ",    pro:"তাহ-দু-না",    bangla:"তোমরা পরিচালনা করো/করবে" },
  { arabic:"يَهْدِي",      pro:"ইয়াহ-দি",     bangla:"সে পরিচালনা করে/করবে" },
  { arabic:"يَهْدُونَ",    pro:"ইয়াহ-দু-না",  bangla:"তারা পরিচালনা করে/করবে" },
],
    command:[
      { arabic:"اِهْدِ",       pro:"ইহ-দি",        bangla:"পরিচালনা করো (তুমি)" },
      { arabic:"اِهْدُوا",     pro:"ইহ-দু",        bangla:"পরিচালনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"هَادٍ",        pro:"হা-দিন",       bangla:"যিনি পরিচালনা করেন / পথপ্রদর্শক" },
    ],
    passive:[
      { arabic:"مَهْدِي",      pro:"মাহ-দি",       bangla:"যাকে পরিচালনা করা হয়" },
    ]
  }
},

{ id:169, arabic:"أَرَادَ", pro:"আ-রা-দা", bangla:"ইচ্ছা করা", english:"intended", count:139, cat:"cat2",
  root:"ر و د",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَرَدْتُ",     pro:"আ-রাদ-তু",     bangla:"আমি ইচ্ছা করেছি" },
  { arabic:"أَرَدْنَا",    pro:"আ-রাদ-না",     bangla:"আমরা ইচ্ছা করেছি" },
  { arabic:"أَرَدْتَ",     pro:"আ-রাদ-তা",     bangla:"তুমি ইচ্ছা করেছো" },
  { arabic:"أَرَدْتُمْ",   pro:"আ-রাদ-তুম",    bangla:"তোমরা ইচ্ছা করেছো" },
  { arabic:"أَرَادَ",      pro:"আ-রা-দা",      bangla:"সে ইচ্ছা করেছে" },
  { arabic:"أَرَادُوا",    pro:"আ-রা-দু",      bangla:"তারা ইচ্ছা করেছে" },
],
present: [
  { arabic:"أُرِيدُ",      pro:"উ-রি-দু",      bangla:"আমি ইচ্ছা করি/করবো" },
  { arabic:"نُرِيدُ",      pro:"নু-রি-দু",     bangla:"আমরা ইচ্ছা করি/করবো" },
  { arabic:"تُرِيدُ",      pro:"তু-রি-দু",     bangla:"তুমি ইচ্ছা করো/করবে" },
  { arabic:"تُرِيدُونَ",   pro:"তু-রি-দু-না",  bangla:"তোমরা ইচ্ছা করো/করবে" },
  { arabic:"يُرِيدُ",      pro:"ইউ-রি-দু",     bangla:"সে ইচ্ছা করে/করবে" },
  { arabic:"يُرِيدُونَ",   pro:"ইউ-রি-দু-না",  bangla:"তারা ইচ্ছা করে/করবে" },
],
    command:[
      { arabic:"أَرِدْ",       pro:"আ-রিদ",        bangla:"ইচ্ছা করো (তুমি)" },
      { arabic:"أَرِيدُوا",    pro:"আ-রি-দু",      bangla:"ইচ্ছা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُرِيد",       pro:"মু-রিদ",       bangla:"যিনি ইচ্ছা করেন" },
    ],
    passive:[
      { arabic:"مُرَاد",       pro:"মু-রাদ",       bangla:"যা ইচ্ছা করা হয়" },
    ]
  }
},

{ id:170, arabic:"اِتَّبَعَ", pro:"ইত-তা-বা-আ", bangla:"অনুসরণ করা", english:"followed", count:136, cat:"cat2",
  root:"ت ب ع",form:"ফর্ম - VIII",
  forms: {
    past: [
  { arabic:"اِتَّبَعْتُ",  pro:"ইত-তা-বাআ-তু",  bangla:"আমি অনুসরণ করেছি" },
  { arabic:"اِتَّبَعْنَا", pro:"ইত-তা-বাআ-না",  bangla:"আমরা অনুসরণ করেছি" },
  { arabic:"اِتَّبَعْتَ",  pro:"ইত-তা-বাআ-তা",  bangla:"তুমি অনুসরণ করেছো" },
  { arabic:"اِتَّبَعْتُمْ",pro:"ইত-তা-বাআ-তুম", bangla:"তোমরা অনুসরণ করেছো" },
  { arabic:"اِتَّبَعَ",    pro:"ইত-তা-বা-আ",    bangla:"সে অনুসরণ করেছে" },
  { arabic:"اِتَّبَعُوا",  pro:"ইত-তা-বা-উ",    bangla:"তারা অনুসরণ করেছে" },
],
present: [
  { arabic:"أَتَّبِعُ",    pro:"আত-তা-বি-উ",      bangla:"আমি অনুসরণ করি/করবো" },
  { arabic:"نَتَّبِعُ",    pro:"নাত-তা-বি-উ",     bangla:"আমরা অনুসরণ করি/করবো" },
  { arabic:"تَتَّبِعُ",    pro:"তাত-তা-বি-উ",     bangla:"তুমি অনুসরণ করো/করবে" },
  { arabic:"تَتَّبِعُونَ", pro:"তাত-তা-বি-উ-না",  bangla:"তোমরা অনুসরণ করো/করবে" },
  { arabic:"يَتَّبِعُ",    pro:"ইয়াত-তা-বি-উ",   bangla:"সে অনুসরণ করে/করবে" },
  { arabic:"يَتَّبِعُونَ", pro:"ইয়াত-তা-বি-উ-না",bangla:"তারা অনুসরণ করে/করবে" },
],
    command:[
      { arabic:"اِتَّبِعْ",    pro:"ইত-তা-বিআ",     bangla:"অনুসরণ করো (তুমি)" },
      { arabic:"اِتَّبِعُوا",  pro:"ইত-তা-বি-উ",    bangla:"অনুসরণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَّبِع",     pro:"মুত-তা-বিআ",    bangla:"যিনি অনুসরণ করেন" },
    ],
    passive:[
      { arabic:"مُتَّبَع",     pro:"মুত-তা-বাআ",    bangla:"যাকে অনুসরণ করা হয়" },
    ]
  }
},

{ id:171, arabic:"أَرْسَلَ", pro:"আর-ছা-লা", bangla:"প্রেরণ করা", english:"sent", count:130, cat:"cat2",
  root:"ر س ل",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَرْسَلْتُ",   pro:"আর-ছাল-তু",    bangla:"আমি প্রেরণ করেছি" },
  { arabic:"أَرْسَلْنَا",  pro:"আর-ছাল-না",    bangla:"আমরা প্রেরণ করেছি" },
  { arabic:"أَرْسَلْتَ",   pro:"আর-ছাল-তা",    bangla:"তুমি প্রেরণ করেছো" },
  { arabic:"أَرْسَلْتُمْ", pro:"আর-ছাল-তুম",   bangla:"তোমরা প্রেরণ করেছো" },
  { arabic:"أَرْسَلَ",     pro:"আর-ছা-লা",     bangla:"সে প্রেরণ করেছে" },
  { arabic:"أَرْسَلُوا",   pro:"আর-ছা-লু",     bangla:"তারা প্রেরণ করেছে" },
],
present: [
  { arabic:"أُرْسِلُ",     pro:"উর-ছি-লু",     bangla:"আমি প্রেরণ করি/করবো" },
  { arabic:"نُرْسِلُ",     pro:"নুর-ছি-লু",    bangla:"আমরা প্রেরণ করি/করবো" },
  { arabic:"تُرْسِلُ",     pro:"তুর-ছি-লু",    bangla:"তুমি প্রেরণ করো/করবে" },
  { arabic:"تُرْسِلُونَ",  pro:"তুর-ছি-লু-না", bangla:"তোমরা প্রেরণ করো/করবে" },
  { arabic:"يُرْسِلُ",     pro:"ইউর-ছি-লু",    bangla:"সে প্রেরণ করে/করবে" },
  { arabic:"يُرْسِلُونَ",  pro:"ইউর-ছি-লু-না", bangla:"তারা প্রেরণ করে/করবে" },
],
    command:[
      { arabic:"أَرْسِلْ",     pro:"আর-ছিল",       bangla:"প্রেরণ করো (তুমি)" },
      { arabic:"أَرْسِلُوا",   pro:"আর-ছি-লু",     bangla:"প্রেরণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُرْسِل",      pro:"মুর-ছিল",      bangla:"যিনি প্রেরণ করেন / প্রেরণকারী" },
    ],
    passive:[
      { arabic:"مُرْسَل",      pro:"মুর-ছাল",      bangla:"যাকে প্রেরণ করা হয় / রাসুল" },
    ]
  }
},

{ id:172, arabic:"أَخَذَ", pro:"আ-খযা", bangla:"গ্রহণ করা", english:"took", count:127, cat:"cat2",
  root:"ا خ ذ",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"أَخَذْتُ",     pro:"আ-খযাদ-তু",    bangla:"আমি গ্রহণ করেছি" },
  { arabic:"أَخَذْنَا",    pro:"আ-খযাদ-না",    bangla:"আমরা গ্রহণ করেছি" },
  { arabic:"أَخَذْتَ",     pro:"আ-খযাদ-তা",    bangla:"তুমি গ্রহণ করেছো" },
  { arabic:"أَخَذْتُمْ",   pro:"আ-খযাদ-তুম",   bangla:"তোমরা গ্রহণ করেছো" },
  { arabic:"أَخَذَ",       pro:"আ-খযা",        bangla:"সে গ্রহণ করেছে" },
  { arabic:"أَخَذُوا",     pro:"আ-খযা-উ",      bangla:"তারা গ্রহণ করেছে" },
],
present: [
  { arabic:"آخُذُ",        pro:"আ-খু-যু",       bangla:"আমি গ্রহণ করি/করবো" },
  { arabic:"نَأْخُذُ",     pro:"নাআ-খু-যু",     bangla:"আমরা গ্রহণ করি/করবো" },
  { arabic:"تَأْخُذُ",     pro:"তাআ-খু-যু",     bangla:"তুমি গ্রহণ করো/করবে" },
  { arabic:"تَأْخُذُونَ",  pro:"তাআ-খু-যু-না",  bangla:"তোমরা গ্রহণ করো/করবে" },
  { arabic:"يَأْخُذُ",     pro:"ইয়াআ-খু-যু",   bangla:"সে গ্রহণ করে/করবে" },
  { arabic:"يَأْخُذُونَ",  pro:"ইয়াআ-খু-যু-না",bangla:"তারা গ্রহণ করে/করবে" },
],
    command:[
      { arabic:"خُذْ",         pro:"খুয",          bangla:"গ্রহণ করো (তুমি)" },
      { arabic:"خُذُوا",       pro:"খু-যু",        bangla:"গ্রহণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"آخِذ",         pro:"আ-খিয",        bangla:"যিনি গ্রহণ করেন" },
    ],
    passive:[
      { arabic:"مَأْخُوذ",     pro:"মাআ-খুয",      bangla:"যা গ্রহণ করা হয়" },
    ]
  }
},
  { id:173, arabic:"اِتَّخَذَ", pro:"ইত-তা-খযা", bangla:"গ্রহণ করা", english:"took", count:124, cat:"cat2",
  root:"ا خ ذ",form:"ফর্ম - VIII",
  forms: {
    past: [
  { arabic:"اِتَّخَذْتُ",  pro:"ইত-তা-খযাদ-তু",  bangla:"আমি গ্রহণ করেছি" },
  { arabic:"اِتَّخَذْنَا", pro:"ইত-তা-খযাদ-না",  bangla:"আমরা গ্রহণ করেছি" },
  { arabic:"اِتَّخَذْتَ",  pro:"ইত-তা-খযাদ-তা",  bangla:"তুমি গ্রহণ করেছো" },
  { arabic:"اِتَّخَذْتُمْ",pro:"ইত-তা-খযাদ-তুম", bangla:"তোমরা গ্রহণ করেছো" },
  { arabic:"اِتَّخَذَ",    pro:"ইত-তা-খযা",      bangla:"সে গ্রহণ করেছে" },
  { arabic:"اِتَّخَذُوا",  pro:"ইত-তা-খযা-উ",    bangla:"তারা গ্রহণ করেছে" },
],
present: [
  { arabic:"أَتَّخِذُ",    pro:"আত-তা-খি-যু",      bangla:"আমি গ্রহণ করি/করবো" },
  { arabic:"نَتَّخِذُ",    pro:"নাত-তা-খি-যু",     bangla:"আমরা গ্রহণ করি/করবো" },
  { arabic:"تَتَّخِذُ",    pro:"তাত-তা-খি-যু",     bangla:"তুমি গ্রহণ করো/করবে" },
  { arabic:"تَتَّخِذُونَ", pro:"তাত-তা-খি-যু-না",  bangla:"তোমরা গ্রহণ করো/করবে" },
  { arabic:"يَتَّخِذُ",    pro:"ইয়াত-তা-খি-যু",   bangla:"সে গ্রহণ করে/করবে" },
  { arabic:"يَتَّخِذُونَ", pro:"ইয়াত-তা-খি-যু-না",bangla:"তারা গ্রহণ করে/করবে" },
],
    command:[
      { arabic:"اِتَّخِذْ",    pro:"ইত-তা-খিয",      bangla:"গ্রহণ করো (তুমি)" },
      { arabic:"اِتَّخِذُوا",  pro:"ইত-তা-খি-যু",    bangla:"গ্রহণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَّخِذ",     pro:"মুত-তা-খিয",     bangla:"যিনি গ্রহণ করেন" },
    ],
    passive:[
      { arabic:"مُتَّخَذ",     pro:"মুত-তা-খযা",     bangla:"যা গ্রহণ করা হয়" },
    ]
  }
},

{ id:174, arabic:"عَبَدَ", pro:"আ-বা-দা", bangla:"ইবাদত করা", english:"worshipped", count:122, cat:"cat2",
  root:"ع ب د",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"عَبَدْتُ",     pro:"আ-বাদ-তু",     bangla:"আমি ইবাদত করেছি" },
  { arabic:"عَبَدْنَا",    pro:"আ-বাদ-না",     bangla:"আমরা ইবাদত করেছি" },
  { arabic:"عَبَدْتَ",     pro:"আ-বাদ-তা",     bangla:"তুমি ইবাদত করেছো" },
  { arabic:"عَبَدْتُمْ",   pro:"আ-বাদ-তুম",    bangla:"তোমরা ইবাদত করেছো" },
  { arabic:"عَبَدَ",       pro:"আ-বা-দা",      bangla:"সে ইবাদত করেছে" },
  { arabic:"عَبَدُوا",     pro:"আ-বা-দু",      bangla:"তারা ইবাদত করেছে" },
],
present: [
  { arabic:"أَعْبُدُ",     pro:"আআব-দু",       bangla:"আমি ইবাদত করি/করবো" },
  { arabic:"نَعْبُدُ",     pro:"নাআব-দু",      bangla:"আমরা ইবাদত করি/করবো" },
  { arabic:"تَعْبُدُ",     pro:"তাআব-দু",      bangla:"তুমি ইবাদত করো/করবে" },
  { arabic:"تَعْبُدُونَ",  pro:"তাআব-দু-না",   bangla:"তোমরা ইবাদত করো/করবে" },
  { arabic:"يَعْبُدُ",     pro:"ইয়াআব-দু",    bangla:"সে ইবাদত করে/করবে" },
  { arabic:"يَعْبُدُونَ",  pro:"ইয়াআব-দু-না", bangla:"তারা ইবাদত করে/করবে" },
],
    command:[
      { arabic:"اُعْبُدْ",     pro:"উআব-দু",       bangla:"ইবাদত করো (তুমি)" },
      { arabic:"اُعْبُدُوا",   pro:"উআব-দু",       bangla:"ইবাদত করো (তোমরা)" },
    ],
    active:[
      { arabic:"عَابِد",       pro:"আ-বিদ",        bangla:"যিনি ইবাদত করেন / ইবাদতকারী" },
    ],
    passive:[
      { arabic:"مَعْبُود",     pro:"মাআব-দু",      bangla:"যার ইবাদত করা হয় / মাবুদ" },
    ]
  }
},

{ id:175, arabic:"ظَلَمَ", pro:"যলা-মা", bangla:"অত্যাচার করা", english:"oppressed", count:110, cat:"cat2",
  root:"ظ ل م",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"ظَلَمْتُ",     pro:"যলাম-তু",      bangla:"আমি অত্যাচার করেছি" },
  { arabic:"ظَلَمْنَا",    pro:"যলাম-না",      bangla:"আমরা অত্যাচার করেছি" },
  { arabic:"ظَلَمْتَ",     pro:"যলাম-তা",      bangla:"তুমি অত্যাচার করেছো" },
  { arabic:"ظَلَمْتُمْ",   pro:"যলাম-তুম",     bangla:"তোমরা অত্যাচার করেছো" },
  { arabic:"ظَلَمَ",       pro:"যলা-মা",       bangla:"সে অত্যাচার করেছে" },
  { arabic:"ظَلَمُوا",     pro:"যলা-মু",       bangla:"তারা অত্যাচার করেছে" },
],
present: [
  { arabic:"أَظْلِمُ",     pro:"আযলি-মু",      bangla:"আমি অত্যাচার করি/করবো" },
  { arabic:"نَظْلِمُ",     pro:"নাযলি-মু",     bangla:"আমরা অত্যাচার করি/করবো" },
  { arabic:"تَظْلِمُ",     pro:"তাযলি-মু",     bangla:"তুমি অত্যাচার করো/করবে" },
  { arabic:"تَظْلِمُونَ",  pro:"তাযলি-মু-না",  bangla:"তোমরা অত্যাচার করো/করবে" },
  { arabic:"يَظْلِمُ",     pro:"ইয়াযলি-মু",   bangla:"সে অত্যাচার করে/করবে" },
  { arabic:"يَظْلِمُونَ",  pro:"ইয়াযলি-মু-না",bangla:"তারা অত্যাচার করে/করবে" },
],
    command:[
      { arabic:"اِظْلِمْ",     pro:"ইযলিম",        bangla:"অত্যাচার করো (তুমি)" },
      { arabic:"اِظْلِمُوا",   pro:"ইযলি-মু",      bangla:"অত্যাচার করো (তোমরা)" },
    ],
    active:[
      { arabic:"ظَالِم",       pro:"যা-লিম",       bangla:"যিনি অত্যাচার করেন / জালিম" },
    ],
    passive:[
      { arabic:"مَظْلُوم",     pro:"মাযলুম",       bangla:"যার উপর অত্যাচার করা হয়" },
    ]
  }
},

{ id:176, arabic:"سَأَلَ", pro:"ছা-আ-লা", bangla:"প্রশ্ন করা", english:"asked", count:106, cat:"cat2",
  root:"س ا ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"سَأَلْتُ",     pro:"ছা-আল-তু",     bangla:"আমি প্রশ্ন করেছি" },
  { arabic:"سَأَلْنَا",    pro:"ছা-আল-না",     bangla:"আমরা প্রশ্ন করেছি" },
  { arabic:"سَأَلْتَ",     pro:"ছা-আল-তা",     bangla:"তুমি প্রশ্ন করেছো" },
  { arabic:"سَأَلْتُمْ",   pro:"ছা-আল-তুম",    bangla:"তোমরা প্রশ্ন করেছো" },
  { arabic:"سَأَلَ",       pro:"ছা-আ-লা",      bangla:"সে প্রশ্ন করেছে" },
  { arabic:"سَأَلُوا",     pro:"ছা-আ-লু",      bangla:"তারা প্রশ্ন করেছে" },
],
present: [
  { arabic:"أَسْأَلُ",     pro:"আছ-আ-লু",      bangla:"আমি প্রশ্ন করি/করবো" },
  { arabic:"نَسْأَلُ",     pro:"নাছ-আ-লু",     bangla:"আমরা প্রশ্ন করি/করবো" },
  { arabic:"تَسْأَلُ",     pro:"তাছ-আ-লু",     bangla:"তুমি প্রশ্ন করো/করবে" },
  { arabic:"تَسْأَلُونَ",  pro:"তাছ-আ-লু-না",  bangla:"তোমরা প্রশ্ন করো/করবে" },
  { arabic:"يَسْأَلُ",     pro:"ইয়াছ-আ-লু",   bangla:"সে প্রশ্ন করে/করবে" },
  { arabic:"يَسْأَلُونَ",  pro:"ইয়াছ-আ-লু-না",bangla:"তারা প্রশ্ন করে/করবে" },
],
    command:[
      { arabic:"اِسْأَلْ",     pro:"ইছ-আল",        bangla:"প্রশ্ন করো (তুমি)" },
      { arabic:"اِسْأَلُوا",   pro:"ইছ-আ-লু",      bangla:"প্রশ্ন করো (তোমরা)" },
    ],
    active:[
      { arabic:"سَائِل",       pro:"ছা-ইল",        bangla:"যিনি প্রশ্ন করেন / প্রশ্নকারী" },
    ],
    passive:[
      { arabic:"مَسْؤُول",     pro:"মাছ-উল",       bangla:"যাকে প্রশ্ন করা হয় / দায়িত্বশীল" },
    ]
  }
},

{ id:177, arabic:"وَجَدَ", pro:"ওয়া-জা-দা", bangla:"পাওয়া", english:"found", count:106, cat:"cat2",
  root:"و ج د",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"وَجَدْتُ",     pro:"ওয়া-জাদ-তু",   bangla:"আমি পেয়েছি" },
  { arabic:"وَجَدْنَا",    pro:"ওয়া-জাদ-না",   bangla:"আমরা পেয়েছি" },
  { arabic:"وَجَدْتَ",     pro:"ওয়া-জাদ-তা",   bangla:"তুমি পেয়েছো" },
  { arabic:"وَجَدْتُمْ",   pro:"ওয়া-জাদ-তুম",  bangla:"তোমরা পেয়েছো" },
  { arabic:"وَجَدَ",       pro:"ওয়া-জা-দা",    bangla:"সে পেয়েছে" },
  { arabic:"وَجَدُوا",     pro:"ওয়া-জা-দু",    bangla:"তারা পেয়েছে" },
],
present: [
  { arabic:"أَجِدُ",       pro:"আ-জি-দু",       bangla:"আমি পাই/পাবো" },
  { arabic:"نَجِدُ",       pro:"না-জি-দু",      bangla:"আমরা পাই/পাবো" },
  { arabic:"تَجِدُ",       pro:"তা-জি-দু",      bangla:"তুমি পাও/পাবে" },
  { arabic:"تَجِدُونَ",    pro:"তা-জি-দু-না",   bangla:"তোমরা পাও/পাবে" },
  { arabic:"يَجِدُ",       pro:"ইয়া-জি-দু",    bangla:"সে পায়/পাবে" },
  { arabic:"يَجِدُونَ",    pro:"ইয়া-জি-দু-না", bangla:"তারা পায়/পাবে" },
],
    command:[
      { arabic:"جِدْ",         pro:"জিদ",           bangla:"খোঁজো (তুমি)" },
      { arabic:"جِدُوا",       pro:"জি-দু",         bangla:"খোঁজো (তোমরা)" },
    ],
    active:[
      { arabic:"وَاجِد",       pro:"ওয়া-জিদ",      bangla:"যিনি পান / প্রাপক" },
    ],
    passive:[
      { arabic:"مَوْجُود",     pro:"মাও-জুদ",       bangla:"যা পাওয়া যায় / বিদ্যমান" },
    ]
  }
},
  { id:178, arabic:"أَخْرَجَ", pro:"আখ-রা-জা", bangla:"বের করা", english:"brought out", count:99, cat:"cat2",
  root:"خ ر ج",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَخْرَجْتُ",   pro:"আখ-রাজ-তু",    bangla:"আমি বের করেছি" },
  { arabic:"أَخْرَجْنَا",  pro:"আখ-রাজ-না",    bangla:"আমরা বের করেছি" },
  { arabic:"أَخْرَجْتَ",   pro:"আখ-রাজ-তা",    bangla:"তুমি বের করেছো" },
  { arabic:"أَخْرَجْتُمْ", pro:"আখ-রাজ-তুম",   bangla:"তোমরা বের করেছো" },
  { arabic:"أَخْرَجَ",     pro:"আখ-রা-জা",     bangla:"সে বের করেছে" },
  { arabic:"أَخْرَجُوا",   pro:"আখ-রা-জু",     bangla:"তারা বের করেছে" },
],
present: [
  { arabic:"أُخْرِجُ",     pro:"উখ-রি-জু",     bangla:"আমি বের করি/করবো" },
  { arabic:"نُخْرِجُ",     pro:"নুখ-রি-জু",    bangla:"আমরা বের করি/করবো" },
  { arabic:"تُخْرِجُ",     pro:"তুখ-রি-জু",    bangla:"তুমি বের করো/করবে" },
  { arabic:"تُخْرِجُونَ",  pro:"তুখ-রি-জু-না", bangla:"তোমরা বের করো/করবে" },
  { arabic:"يُخْرِجُ",     pro:"ইউখ-রি-জু",    bangla:"সে বের করে/করবে" },
  { arabic:"يُخْرِجُونَ",  pro:"ইউখ-রি-জু-না", bangla:"তারা বের করে/করবে" },
],
    command:[
      { arabic:"أَخْرِجْ",     pro:"আখ-রিজ",       bangla:"বের করো (তুমি)" },
      { arabic:"أَخْرِجُوا",   pro:"আখ-রি-জু",     bangla:"বের করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُخْرِج",      pro:"মুখ-রিজ",      bangla:"যিনি বের করেন" },
    ],
    passive:[
      { arabic:"مُخْرَج",      pro:"মুখ-রাজ",      bangla:"যাকে বের করা হয়" },
    ]
  }
},

{ id:179, arabic:"أَكَلَ", pro:"আ-কা-লা", bangla:"খাওয়া", english:"ate", count:93, cat:"cat2",
  root:"ا ك ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"أَكَلْتُ",     pro:"আ-কাল-তু",     bangla:"আমি খেয়েছি" },
  { arabic:"أَكَلْنَا",    pro:"আ-কাল-না",     bangla:"আমরা খেয়েছি" },
  { arabic:"أَكَلْتَ",     pro:"আ-কাল-তা",     bangla:"তুমি খেয়েছো" },
  { arabic:"أَكَلْتُمْ",   pro:"আ-কাল-তুম",    bangla:"তোমরা খেয়েছো" },
  { arabic:"أَكَلَ",       pro:"আ-কা-লা",      bangla:"সে খেয়েছে" },
  { arabic:"أَكَلُوا",     pro:"আ-কা-লু",      bangla:"তারা খেয়েছে" },
],
present: [
  { arabic:"آكُلُ",        pro:"আ-কু-লু",       bangla:"আমি খাই/খাবো" },
  { arabic:"نَأْكُلُ",     pro:"নাআ-কু-লু",     bangla:"আমরা খাই/খাবো" },
  { arabic:"تَأْكُلُ",     pro:"তাআ-কু-লু",     bangla:"তুমি খাও/খাবে" },
  { arabic:"تَأْكُلُونَ",  pro:"তাআ-কু-লু-না",  bangla:"তোমরা খাও/খাবে" },
  { arabic:"يَأْكُلُ",     pro:"ইয়াআ-কু-লু",   bangla:"সে খায়/খাবে" },
  { arabic:"يَأْكُلُونَ",  pro:"ইয়াআ-কু-লু-না",bangla:"তারা খায়/খাবে" },
],
    command:[
      { arabic:"كُلْ",         pro:"কুল",          bangla:"খাও (তুমি)" },
      { arabic:"كُلُوا",       pro:"কু-লু",        bangla:"খাও (তোমরা)" },
    ],
    active:[
      { arabic:"آكِل",         pro:"আ-কিল",        bangla:"যিনি খান / ভক্ষণকারী" },
    ],
    passive:[
      { arabic:"مَأْكُول",     pro:"মাআ-কুল",      bangla:"যা খাওয়া হয়" },
    ]
  }
},

{ id:180, arabic:"لَيْسَ", pro:"লাই-ছা", bangla:"না হওয়া", english:"is not", count:89, cat:"cat2",
  root:"ل ي س",form:"এই ক্রিয়াপদের ফর্ম হয় না",
  forms: {
    past: [
      { arabic:"لَسْتُ",       pro:"লাছ-তু",       bangla:"আমি ছিলাম না" },
      { arabic:"لَسْنَا",      pro:"লাছ-না",       bangla:"আমরা ছিলাম না" },
      { arabic:"لَسْتَ",       pro:"লাছ-তা",       bangla:"তুমি ছিলে না" },
      { arabic:"لَسْتُمْ",     pro:"লাছ-তুম",      bangla:"তোমরা ছিলে না" },
      { arabic:"لَيْسَ",       pro:"লাই-ছা",       bangla:"সে ছিল না" },
      { arabic:"لَيْسُوا",     pro:"লাই-ছু",       bangla:"তারা ছিল না" },
    ],
    present: [
      { arabic:"—", pro:"—", bangla:"এই ক্রিয়াপদের বর্তমান, ভবিষ্যৎ ও আদেশ হয় না" },
    ],
    command: [
      { arabic:"—", pro:"—", bangla:"এই ক্রিয়াপদের আদেশ হয় না" },
    ],
    active: [
      { arabic:"لَيْسَ", pro:"লাই-ছা", bangla:"যিনি নন" },
    ],
    passive: [
      { arabic:"—", pro:"—", bangla:"এই ক্রিয়াপদের কর্মবাচ্য হয় না" },
    ]
  }
},

{ id:181, arabic:"فَعَلَ", pro:"ফা-আ-লা", bangla:"করা", english:"did", count:88, cat:"cat2",
  root:"ف ع ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"فَعَلْتُ",     pro:"ফা-আল-তু",     bangla:"আমি করেছি" },
  { arabic:"فَعَلْنَا",    pro:"ফা-আল-না",     bangla:"আমরা করেছি" },
  { arabic:"فَعَلْتَ",     pro:"ফা-আল-তা",     bangla:"তুমি করেছো" },
  { arabic:"فَعَلْتُمْ",   pro:"ফা-আল-তুম",    bangla:"তোমরা করেছো" },
  { arabic:"فَعَلَ",       pro:"ফা-আ-লা",      bangla:"সে করেছে" },
  { arabic:"فَعَلُوا",     pro:"ফা-আ-লু",      bangla:"তারা করেছে" },
],
present: [
  { arabic:"أَفْعَلُ",     pro:"আফ-আ-লু",      bangla:"আমি করি/করবো" },
  { arabic:"نَفْعَلُ",     pro:"নাফ-আ-লু",     bangla:"আমরা করি/করবো" },
  { arabic:"تَفْعَلُ",     pro:"তাফ-আ-লু",     bangla:"তুমি করো/করবে" },
  { arabic:"تَفْعَلُونَ",  pro:"তাফ-আ-লু-না",  bangla:"তোমরা করো/করবে" },
  { arabic:"يَفْعَلُ",     pro:"ইয়াফ-আ-লু",   bangla:"সে করে/করবে" },
  { arabic:"يَفْعَلُونَ",  pro:"ইয়াফ-আ-লু-না",bangla:"তারা করে/করবে" },
],
    command:[
      { arabic:"اِفْعَلْ",     pro:"ইফ-আল",        bangla:"করো (তুমি)" },
      { arabic:"اِفْعَلُوا",   pro:"ইফ-আ-লু",      bangla:"করো (তোমরা)" },
    ],
    active:[
      { arabic:"فَاعِل",       pro:"ফা-ইল",        bangla:"যিনি করেন / কর্তা" },
    ],
    passive:[
      { arabic:"مَفْعُول",     pro:"মাফ-উল",       bangla:"যা করা হয় / কর্ম" },
    ]
  }
},

{ id:182, arabic:"نَظَرَ", pro:"না-যা-রা", bangla:"দেখা", english:"looked", count:87, cat:"cat2",
  root:"ن ظ ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"نَظَرْتُ",     pro:"না-যার-তু",     bangla:"আমি দেখেছি" },
  { arabic:"نَظَرْنَا",    pro:"না-যার-না",     bangla:"আমরা দেখেছি" },
  { arabic:"نَظَرْتَ",     pro:"না-যার-তা",     bangla:"তুমি দেখেছো" },
  { arabic:"نَظَرْتُمْ",   pro:"না-যার-তুম",    bangla:"তোমরা দেখেছো" },
  { arabic:"نَظَرَ",       pro:"না-যা-রা",      bangla:"সে দেখেছে" },
  { arabic:"نَظَرُوا",     pro:"না-যা-রু",      bangla:"তারা দেখেছে" },
],
present: [
  { arabic:"أَنْظُرُ",     pro:"আন-যু-রু",      bangla:"আমি দেখি/দেখবো" },
  { arabic:"نَنْظُرُ",     pro:"নান-যু-রু",     bangla:"আমরা দেখি/দেখবো" },
  { arabic:"تَنْظُرُ",     pro:"তান-যু-রু",     bangla:"তুমি দেখো/দেখবে" },
  { arabic:"تَنْظُرُونَ",  pro:"তান-যু-রু-না",  bangla:"তোমরা দেখো/দেখবে" },
  { arabic:"يَنْظُرُ",     pro:"ইয়ান-যু-রু",   bangla:"সে দেখে/দেখবে" },
  { arabic:"يَنْظُرُونَ",  pro:"ইয়ান-যু-রু-না",bangla:"তারা দেখে/দেখবে" },
],
    command:[
      { arabic:"اُنْظُرْ",     pro:"উন-যুর",        bangla:"দেখো (তুমি)" },
      { arabic:"اُنْظُرُوا",   pro:"উন-যু-রু",      bangla:"দেখো (তোমরা)" },
    ],
    active:[
      { arabic:"نَاظِر",       pro:"না-যির",        bangla:"যিনি দেখেন / দ্রষ্টা" },
    ],
    passive:[
      { arabic:"مَنْظُور",     pro:"মান-যুর",       bangla:"যা দেখা হয়" },
    ]
  }
},
 { id:183, arabic:"ذَكَرَ", pro:"যা-কা-রা", bangla:"স্মরণ করা", english:"remembered", count:84, cat:"cat2",
  root:"ذ ك ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"ذَكَرْتُ",     pro:"যা-কার-তু",     bangla:"আমি স্মরণ করেছি" },
  { arabic:"ذَكَرْنَا",    pro:"যা-কার-না",     bangla:"আমরা স্মরণ করেছি" },
  { arabic:"ذَكَرْتَ",     pro:"যা-কার-তা",     bangla:"তুমি স্মরণ করেছো" },
  { arabic:"ذَكَرْتُمْ",   pro:"যা-কার-তুম",    bangla:"তোমরা স্মরণ করেছো" },
  { arabic:"ذَكَرَ",       pro:"যা-কা-রা",      bangla:"সে স্মরণ করেছে" },
  { arabic:"ذَكَرُوا",     pro:"যা-কা-রু",      bangla:"তারা স্মরণ করেছে" },
],
present: [
  { arabic:"أَذْكُرُ",     pro:"আয-কু-রু",      bangla:"আমি স্মরণ করি/করবো" },
  { arabic:"نَذْكُرُ",     pro:"নায-কু-রু",     bangla:"আমরা স্মরণ করি/করবো" },
  { arabic:"تَذْكُرُ",     pro:"তায-কু-রু",     bangla:"তুমি স্মরণ করো/করবে" },
  { arabic:"تَذْكُرُونَ",  pro:"তায-কু-রু-না",  bangla:"তোমরা স্মরণ করো/করবে" },
  { arabic:"يَذْكُرُ",     pro:"ইয়ায-কু-রু",   bangla:"সে স্মরণ করে/করবে" },
  { arabic:"يَذْكُرُونَ",  pro:"ইয়ায-কু-রু-না",bangla:"তারা স্মরণ করে/করবে" },
],
    command:[
      { arabic:"اُذْكُرْ",     pro:"উয-কুর",        bangla:"স্মরণ করো (তুমি)" },
      { arabic:"اُذْكُرُوا",   pro:"উয-কু-রু",      bangla:"স্মরণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"ذَاكِر",       pro:"যা-কির",        bangla:"যিনি স্মরণ করেন / স্মরণকারী" },
    ],
    passive:[
      { arabic:"مَذْكُور",     pro:"মায-কুর",       bangla:"যাকে স্মরণ করা হয়" },
    ]
  }
},

{ id:184, arabic:"خَافَ", pro:"খা-ফা", bangla:"ভয় করা", english:"feared", count:83, cat:"cat2",
  root:"خ و ف",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"خِفْتُ",       pro:"খিফ-তু",       bangla:"আমি ভয় করেছি" },
  { arabic:"خِفْنَا",      pro:"খিফ-না",       bangla:"আমরা ভয় করেছি" },
  { arabic:"خِفْتَ",       pro:"খিফ-তা",       bangla:"তুমি ভয় করেছো" },
  { arabic:"خِفْتُمْ",     pro:"খিফ-তুম",      bangla:"তোমরা ভয় করেছো" },
  { arabic:"خَافَ",        pro:"খা-ফা",        bangla:"সে ভয় করেছে" },
  { arabic:"خَافُوا",      pro:"খা-ফু",        bangla:"তারা ভয় করেছে" },
],
present: [
  { arabic:"أَخَافُ",      pro:"আ-খা-ফু",      bangla:"আমি ভয় করি/করবো" },
  { arabic:"نَخَافُ",      pro:"না-খা-ফু",     bangla:"আমরা ভয় করি/করবো" },
  { arabic:"تَخَافُ",      pro:"তা-খা-ফু",     bangla:"তুমি ভয় করো/করবে" },
  { arabic:"تَخَافُونَ",   pro:"তা-খা-ফু-না",  bangla:"তোমরা ভয় করো/করবে" },
  { arabic:"يَخَافُ",      pro:"ইয়া-খা-ফু",   bangla:"সে ভয় করে/করবে" },
  { arabic:"يَخَافُونَ",   pro:"ইয়া-খা-ফু-না",bangla:"তারা ভয় করে/করবে" },
],
    command:[
      { arabic:"خَفْ",         pro:"খাফ",          bangla:"ভয় করো (তুমি)" },
      { arabic:"خَافُوا",      pro:"খা-ফু",        bangla:"ভয় করো (তোমরা)" },
    ],
    active:[
      { arabic:"خَائِف",       pro:"খা-ইফ",        bangla:"যিনি ভয় করেন / ভীত" },
    ],
    passive:[
      { arabic:"مَخُوف",       pro:"মা-খুফ",       bangla:"যাকে ভয় করা হয় / ভয়ঙ্কর" },
    ]
  }
},

{ id:185, arabic:"قَتَلَ", pro:"কা-তা-লা", bangla:"হত্যা করা", english:"killed", count:83, cat:"cat2",
  root:"ق ت ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"قَتَلْتُ",     pro:"কা-তাল-তু",    bangla:"আমি হত্যা করেছি" },
  { arabic:"قَتَلْنَا",    pro:"কা-তাল-না",    bangla:"আমরা হত্যা করেছি" },
  { arabic:"قَتَلْتَ",     pro:"কা-তাল-তা",    bangla:"তুমি হত্যা করেছো" },
  { arabic:"قَتَلْتُمْ",   pro:"কা-তাল-তুম",   bangla:"তোমরা হত্যা করেছো" },
  { arabic:"قَتَلَ",       pro:"কা-তা-লা",     bangla:"সে হত্যা করেছে" },
  { arabic:"قَتَلُوا",     pro:"কা-তা-লু",     bangla:"তারা হত্যা করেছে" },
],
present: [
  { arabic:"أَقْتُلُ",     pro:"আক-তু-লু",     bangla:"আমি হত্যা করি/করবো" },
  { arabic:"نَقْتُلُ",     pro:"নাক-তু-লু",    bangla:"আমরা হত্যা করি/করবো" },
  { arabic:"تَقْتُلُ",     pro:"তাক-তু-লু",    bangla:"তুমি হত্যা করো/করবে" },
  { arabic:"تَقْتُلُونَ",  pro:"তাক-তু-লু-না", bangla:"তোমরা হত্যা করো/করবে" },
  { arabic:"يَقْتُلُ",     pro:"ইয়াক-তু-লু",  bangla:"সে হত্যা করে/করবে" },
  { arabic:"يَقْتُلُونَ",  pro:"ইয়াক-তু-লু-না",bangla:"তারা হত্যা করে/করবে" },
],
    command:[
      { arabic:"اُقْتُلْ",     pro:"উক-তুল",       bangla:"হত্যা করো (তুমি)" },
      { arabic:"اُقْتُلُوا",   pro:"উক-তু-লু",     bangla:"হত্যা করো (তোমরা)" },
    ],
    active:[
      { arabic:"قَاتِل",       pro:"কা-তিল",       bangla:"যিনি হত্যা করেন / হত্যাকারী" },
    ],
    passive:[
      { arabic:"مَقْتُول",     pro:"মাক-তুল",      bangla:"যাকে হত্যা করা হয়" },
    ]
  }
},

{ id:186, arabic:"رَجَعَ", pro:"রজা-আ", bangla:"ফিরে আসা", english:"returned", count:79, cat:"cat2",
  root:"ر ج ع",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"رَجَعْتُ",     pro:"রজাআ-তু",      bangla:"আমি ফিরে এসেছি" },
  { arabic:"رَجَعْنَا",    pro:"রজাআ-না",      bangla:"আমরা ফিরে এসেছি" },
  { arabic:"رَجَعْتَ",     pro:"রজাআ-তা",      bangla:"তুমি ফিরে এসেছো" },
  { arabic:"رَجَعْتُمْ",   pro:"রজাআ-তুম",     bangla:"তোমরা ফিরে এসেছো" },
  { arabic:"رَجَعَ",       pro:"রজা-আ",        bangla:"সে ফিরে এসেছে" },
  { arabic:"رَجَعُوا",     pro:"রজা-উ",        bangla:"তারা ফিরে এসেছে" },
],
present: [
  { arabic:"أَرْجِعُ",     pro:"আর-জি-উ",      bangla:"আমি ফিরি/ফিরবো" },
  { arabic:"نَرْجِعُ",     pro:"নার-জি-উ",     bangla:"আমরা ফিরি/ফিরবো" },
  { arabic:"تَرْجِعُ",     pro:"তার-জি-উ",     bangla:"তুমি ফিরো/ফিরবে" },
  { arabic:"تَرْجِعُونَ",  pro:"তার-জি-উ-না",  bangla:"তোমরা ফিরো/ফিরবে" },
  { arabic:"يَرْجِعُ",     pro:"ইয়ার-জি-উ",   bangla:"সে ফিরে/ফিরবে" },
  { arabic:"يَرْجِعُونَ",  pro:"ইয়ার-জি-উ-না",bangla:"তারা ফিরে/ফিরবে" },
],
    command:[
      { arabic:"اِرْجِعْ",     pro:"ইর-জিআ",       bangla:"ফিরে আসো (তুমি)" },
      { arabic:"اِرْجِعُوا",   pro:"ইর-জি-উ",      bangla:"ফিরে আসো (তোমরা)" },
    ],
    active:[
      { arabic:"رَاجِع",       pro:"রা-জিআ",       bangla:"যিনি ফিরে আসেন / প্রত্যাবর্তনকারী" },
    ],
    passive:[
      { arabic:"مَرْجِع",      pro:"মার-জিআ",      bangla:"যেখানে ফিরে যাওয়া হয় / প্রত্যাবর্তনস্থল" },
    ]
  }
},

{ id:187, arabic:"سَمِعَ", pro:"ছা-মি-আ", bangla:"শোনা", english:"heard", count:78, cat:"cat2",
  root:"س م ع",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"سَمِعْتُ",     pro:"ছা-মিআ-তু",    bangla:"আমি শুনেছি" },
  { arabic:"سَمِعْنَا",    pro:"ছা-মিআ-না",    bangla:"আমরা শুনেছি" },
  { arabic:"سَمِعْتَ",     pro:"ছা-মিআ-তা",    bangla:"তুমি শুনেছো" },
  { arabic:"سَمِعْتُمْ",   pro:"ছা-মিআ-তুম",   bangla:"তোমরা শুনেছো" },
  { arabic:"سَمِعَ",       pro:"ছা-মি-আ",      bangla:"সে শুনেছে" },
  { arabic:"سَمِعُوا",     pro:"ছা-মি-উ",      bangla:"তারা শুনেছে" },
],
present: [
  { arabic:"أَسْمَعُ",     pro:"আছ-মা-উ",      bangla:"আমি শুনি/শুনবো" },
  { arabic:"نَسْمَعُ",     pro:"নাছ-মা-উ",     bangla:"আমরা শুনি/শুনবো" },
  { arabic:"تَسْمَعُ",     pro:"তাছ-মা-উ",     bangla:"তুমি শোনো/শুনবে" },
  { arabic:"تَسْمَعُونَ",  pro:"তাছ-মা-উ-না",  bangla:"তোমরা শোনো/শুনবে" },
  { arabic:"يَسْمَعُ",     pro:"ইয়াছ-মা-উ",   bangla:"সে শোনে/শুনবে" },
  { arabic:"يَسْمَعُونَ",  pro:"ইয়াছ-মা-উ-না",bangla:"তারা শোনে/শুনবে" },
],
    command:[
      { arabic:"اِسْمَعْ",     pro:"ইছ-মাআ",       bangla:"শোনো (তুমি)" },
      { arabic:"اِسْمَعُوا",   pro:"ইছ-মা-উ",      bangla:"শোনো (তোমরা)" },
    ],
    active:[
      { arabic:"سَامِع",       pro:"ছা-মিআ",       bangla:"যিনি শোনেন / শ্রোতা" },
    ],
    passive:[
      { arabic:"مَسْمُوع",     pro:"মাছ-মুআ",      bangla:"যা শোনা হয়" },
    ]
  }
},
  { id:188, arabic:"تَوَلَّى", pro:"তাওয়াল-লা", bangla:"ফিরে যাওয়া", english:"turned away", count:78, cat:"cat2",
  root:"و ل ي",form:"ফর্ম - V",
  forms: {
    past: [
  { arabic:"تَوَلَّيْتُ",  pro:"তাওয়াল-লাই-তু", bangla:"আমি ফিরে গেছি" },
  { arabic:"تَوَلَّيْنَا", pro:"তাওয়াল-লাই-না", bangla:"আমরা ফিরে গেছি" },
  { arabic:"تَوَلَّيْتَ",  pro:"তাওয়াল-লাই-তা", bangla:"তুমি ফিরে গেছো" },
  { arabic:"تَوَلَّيْتُمْ",pro:"তাওয়াল-লাই-তুম",bangla:"তোমরা ফিরে গেছো" },
  { arabic:"تَوَلَّى",     pro:"তাওয়াল-লা",     bangla:"সে ফিরে গেছে" },
  { arabic:"تَوَلَّوْا",   pro:"তাওয়াল-লও",     bangla:"তারা ফিরে গেছে" },
],
present: [
  { arabic:"أَتَوَلَّى",   pro:"আ-তাওয়াল-লা",   bangla:"আমি ফিরি/ফিরবো" },
  { arabic:"نَتَوَلَّى",   pro:"না-তাওয়াল-লা",  bangla:"আমরা ফিরি/ফিরবো" },
  { arabic:"تَتَوَلَّى",   pro:"তা-তাওয়াল-লা",  bangla:"তুমি ফিরো/ফিরবে" },
  { arabic:"تَتَوَلَّوْنَ",pro:"তা-তাওয়াল-লও-না",bangla:"তোমরা ফিরো/ফিরবে" },
  { arabic:"يَتَوَلَّى",   pro:"ইয়া-তাওয়াল-লা",bangla:"সে ফিরে/ফিরবে" },
  { arabic:"يَتَوَلَّوْنَ",pro:"ইয়া-তাওয়াল-লও-না",bangla:"তারা ফিরে/ফিরবে" },
],
    command:[
      { arabic:"تَوَلَّ",      pro:"তাওয়াল-লা",     bangla:"ফিরে যাও (তুমি)" },
      { arabic:"تَوَلَّوْا",   pro:"তাওয়াল-লও",     bangla:"ফিরে যাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَوَلٍّ",    pro:"মু-তাওয়াল-লিন", bangla:"যিনি ফিরে যান" },
    ],
    passive:[
      { arabic:"مُتَوَلَّى",   pro:"মু-তাওয়াল-লা",  bangla:"যার থেকে মুখ ফেরানো হয়" },
    ]
  }
},

{ id:189, arabic:"أَمَرَ", pro:"আ-মা-রা", bangla:"আদেশ করা", english:"commanded", count:77, cat:"cat2",
  root:"ا م ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"أَمَرْتُ",     pro:"আ-মার-তু",     bangla:"আমি আদেশ করেছি" },
  { arabic:"أَمَرْنَا",    pro:"আ-মার-না",     bangla:"আমরা আদেশ করেছি" },
  { arabic:"أَمَرْتَ",     pro:"আ-মার-তা",     bangla:"তুমি আদেশ করেছো" },
  { arabic:"أَمَرْتُمْ",   pro:"আ-মার-তুম",    bangla:"তোমরা আদেশ করেছো" },
  { arabic:"أَمَرَ",       pro:"আ-মা-রা",      bangla:"সে আদেশ করেছে" },
  { arabic:"أَمَرُوا",     pro:"আ-মা-রু",      bangla:"তারা আদেশ করেছে" },
],
present: [
  { arabic:"آمُرُ",        pro:"আ-মু-রু",      bangla:"আমি আদেশ করি/করবো" },
  { arabic:"نَأْمُرُ",     pro:"নাআ-মু-রু",    bangla:"আমরা আদেশ করি/করবো" },
  { arabic:"تَأْمُرُ",     pro:"তাআ-মু-রু",    bangla:"তুমি আদেশ করো/করবে" },
  { arabic:"تَأْمُرُونَ",  pro:"তাআ-মু-রু-না", bangla:"তোমরা আদেশ করো/করবে" },
  { arabic:"يَأْمُرُ",     pro:"ইয়াআ-মু-রু",  bangla:"সে আদেশ করে/করবে" },
  { arabic:"يَأْمُرُونَ",  pro:"ইয়াআ-মু-রু-না",bangla:"তারা আদেশ করে/করবে" },
],
    command:[
      { arabic:"مُرْ",         pro:"মুর",          bangla:"আদেশ করো (তুমি)" },
      { arabic:"مُرُوا",       pro:"মু-রু",        bangla:"আদেশ করো (তোমরা)" },
    ],
    active:[
      { arabic:"آمِر",         pro:"আ-মির",        bangla:"যিনি আদেশ করেন / আদেশকারী" },
    ],
    passive:[
      { arabic:"مَأْمُور",     pro:"মাআ-মুর",      bangla:"যাকে আদেশ করা হয়" },
    ]
  }
},

{ id:190, arabic:"دَخَلَ", pro:"দা-খলা", bangla:"প্রবেশ করা", english:"entered", count:76, cat:"cat2",
  root:"د خ ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"دَخَلْتُ",     pro:"দা-খাল-তু",    bangla:"আমি প্রবেশ করেছি" },
  { arabic:"دَخَلْنَا",    pro:"দা-খাল-না",    bangla:"আমরা প্রবেশ করেছি" },
  { arabic:"دَخَلْتَ",     pro:"দা-খাল-তা",    bangla:"তুমি প্রবেশ করেছো" },
  { arabic:"دَخَلْتُمْ",   pro:"দা-খাল-তুম",   bangla:"তোমরা প্রবেশ করেছো" },
  { arabic:"دَخَلَ",       pro:"দা-খা-লা",     bangla:"সে প্রবেশ করেছে" },
  { arabic:"دَخَلُوا",     pro:"দা-খা-লু",     bangla:"তারা প্রবেশ করেছে" },
],
present: [
  { arabic:"أَدْخُلُ",     pro:"আদ-খু-লু",     bangla:"আমি প্রবেশ করি/করবো" },
  { arabic:"نَدْخُلُ",     pro:"নাদ-খু-লু",    bangla:"আমরা প্রবেশ করি/করবো" },
  { arabic:"تَدْخُلُ",     pro:"তাদ-খু-লু",    bangla:"তুমি প্রবেশ করো/করবে" },
  { arabic:"تَدْخُلُونَ",  pro:"তাদ-খু-লু-না", bangla:"তোমরা প্রবেশ করো/করবে" },
  { arabic:"يَدْخُلُ",     pro:"ইয়াদ-খু-লু",  bangla:"সে প্রবেশ করে/করবে" },
  { arabic:"يَدْخُلُونَ",  pro:"ইয়াদ-খু-লু-না",bangla:"তারা প্রবেশ করে/করবে" },
],
    command:[
      { arabic:"اُدْخُلْ",     pro:"উদ-খুল",       bangla:"প্রবেশ করো (তুমি)" },
      { arabic:"اُدْخُلُوا",   pro:"উদ-খু-লু",     bangla:"প্রবেশ করো (তোমরা)" },
    ],
    active:[
      { arabic:"دَاخِل",       pro:"দা-খিল",       bangla:"যিনি প্রবেশ করেন / প্রবেশকারী" },
    ],
    passive:[
      { arabic:"مَدْخُول",     pro:"মাদ-খুল",      bangla:"যেখানে প্রবেশ করা হয়" },
    ]
  }
},

{ id:191, arabic:"جَزَى", pro:"জা-যা", bangla:"প্রতিফল/পুরস্কার দেওয়া", english:"rewarded", count:73, cat:"cat2",
  root:"ج ز ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"جَزَيْتُ",     pro:"জা-যাই-তু",    bangla:"আমি প্রতিফল দিয়েছি" },
  { arabic:"جَزَيْنَا",    pro:"জা-যাই-না",    bangla:"আমরা প্রতিফল দিয়েছি" },
  { arabic:"جَزَيْتَ",     pro:"জা-যাই-তা",    bangla:"তুমি প্রতিফল দিয়েছো" },
  { arabic:"جَزَيْتُمْ",   pro:"জা-যাই-তুম",   bangla:"তোমরা প্রতিফল দিয়েছো" },
  { arabic:"جَزَى",        pro:"জা-যা",        bangla:"সে প্রতিফল দিয়েছে" },
  { arabic:"جَزَوْا",      pro:"জা-যও",        bangla:"তারা প্রতিফল দিয়েছে" },
],
present: [
  { arabic:"أَجْزِي",      pro:"আজ-যি",        bangla:"আমি প্রতিফল দিই/দেবো" },
  { arabic:"نَجْزِي",      pro:"নাজ-যি",       bangla:"আমরা প্রতিফল দিই/দেবো" },
  { arabic:"تَجْزِي",      pro:"তাজ-যি",       bangla:"তুমি প্রতিফল দাও/দেবে" },
  { arabic:"تَجْزُونَ",    pro:"তাজ-যু-না",    bangla:"তোমরা প্রতিফল দাও/দেবে" },
  { arabic:"يَجْزِي",      pro:"ইয়াজ-যি",     bangla:"সে প্রতিফল দেয়/দেবে" },
  { arabic:"يَجْزُونَ",    pro:"ইয়াজ-যু-না",  bangla:"তারা প্রতিফল দেয়/দেবে" },
],
    command:[
      { arabic:"اِجْزِ",       pro:"ইজ-যি",        bangla:"প্রতিফল দাও (তুমি)" },
      { arabic:"اِجْزُوا",     pro:"ইজ-যু",        bangla:"প্রতিফল দাও (তোমরা)" },
    ],
    active:[
      { arabic:"جَازٍ",        pro:"জা-যিন",       bangla:"যিনি প্রতিফল দেন" },
    ],
    passive:[
      { arabic:"مَجْزِي",      pro:"মাজ-যি",       bangla:"যাকে প্রতিফল দেওয়া হয়" },
    ]
  }
},

{ id:192, arabic:"أَطَاعَ", pro:"আ-ত-আ", bangla:"আনুগত্য করা", english:"obeyed", count:72, cat:"cat2",
  root:"ط و ع",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَطَعْتُ",     pro:"আ-তাআ-তু",     bangla:"আমি আনুগত্য করেছি" },
  { arabic:"أَطَعْنَا",    pro:"আ-তাআ-না",     bangla:"আমরা আনুগত্য করেছি" },
  { arabic:"أَطَعْتَ",     pro:"আ-তাআ-তা",     bangla:"তুমি আনুগত্য করেছো" },
  { arabic:"أَطَعْتُمْ",   pro:"আ-তাআ-তুম",    bangla:"তোমরা আনুগত্য করেছো" },
  { arabic:"أَطَاعَ",      pro:"আ-তা-আ",       bangla:"সে আনুগত্য করেছে" },
  { arabic:"أَطَاعُوا",    pro:"আ-তা-উ",       bangla:"তারা আনুগত্য করেছে" },
],
present: [
  { arabic:"أُطِيعُ",      pro:"উ-তি-উ",       bangla:"আমি আনুগত্য করি/করবো" },
  { arabic:"نُطِيعُ",      pro:"নু-তি-উ",      bangla:"আমরা আনুগত্য করি/করবো" },
  { arabic:"تُطِيعُ",      pro:"তু-তি-উ",      bangla:"তুমি আনুগত্য করো/করবে" },
  { arabic:"تُطِيعُونَ",   pro:"তু-তি-উ-না",   bangla:"তোমরা আনুগত্য করো/করবে" },
  { arabic:"يُطِيعُ",      pro:"ইউ-তি-উ",      bangla:"সে আনুগত্য করে/করবে" },
  { arabic:"يُطِيعُونَ",   pro:"ইউ-তি-উ-না",   bangla:"তারা আনুগত্য করে/করবে" },
],
    command:[
      { arabic:"أَطِعْ",       pro:"আ-তিআ",        bangla:"আনুগত্য করো (তুমি)" },
      { arabic:"أَطِيعُوا",    pro:"আ-তি-উ",       bangla:"আনুগত্য করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُطِيع",       pro:"মু-তিআ",       bangla:"যিনি আনুগত্য করেন / অনুগত" },
    ],
    passive:[
      { arabic:"مُطَاع",       pro:"মু-তাআ",       bangla:"যাকে মানা হয় / আনুগত্যের যোগ্য" },
    ]
  }
},
  { id:193, arabic:"أَوْحَى", pro:"আও-হা", bangla:"ওহি পাঠানো", english:"revealed", count:72, cat:"cat2",
  root:"و ح ي",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَوْحَيْتُ",   pro:"আও-হাই-তু",    bangla:"আমি ওহি পাঠিয়েছি" },
  { arabic:"أَوْحَيْنَا",  pro:"আও-হাই-না",    bangla:"আমরা ওহি পাঠিয়েছি" },
  { arabic:"أَوْحَيْتَ",   pro:"আও-হাই-তা",    bangla:"তুমি ওহি পাঠিয়েছো" },
  { arabic:"أَوْحَيْتُمْ", pro:"আও-হাই-তুম",   bangla:"তোমরা ওহি পাঠিয়েছো" },
  { arabic:"أَوْحَى",      pro:"আও-হা",        bangla:"সে ওহি পাঠিয়েছে" },
  { arabic:"أَوْحَوْا",    pro:"আও-হও",        bangla:"তারা ওহি পাঠিয়েছে" },
],
present: [
  { arabic:"أُوحِي",       pro:"উ-হি",         bangla:"আমি ওহি পাঠাই/পাঠাবো" },
  { arabic:"نُوحِي",       pro:"নু-হি",        bangla:"আমরা ওহি পাঠাই/পাঠাবো" },
  { arabic:"تُوحِي",       pro:"তু-হি",        bangla:"তুমি ওহি পাঠাও/পাঠাবে" },
  { arabic:"تُوحُونَ",     pro:"তু-হু-না",     bangla:"তোমরা ওহি পাঠাও/পাঠাবে" },
  { arabic:"يُوحِي",       pro:"ইউ-হি",        bangla:"সে ওহি পাঠায়/পাঠাবে" },
  { arabic:"يُوحُونَ",     pro:"ইউ-হু-না",     bangla:"তারা ওহি পাঠায়/পাঠাবে" },
],
    command:[
      { arabic:"أَوْحِ",       pro:"আও-হি",        bangla:"ওহি পাঠাও (তুমি)" },
      { arabic:"أَوْحُوا",     pro:"আও-হু",        bangla:"ওহি পাঠাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُوحٍ",        pro:"মু-হিন",       bangla:"যিনি ওহি পাঠান" },
    ],
    passive:[
      { arabic:"مُوحًى",       pro:"মু-হা",        bangla:"যাকে ওহি পাঠানো হয়" },
    ]
  }
},

{ id:194, arabic:"أَشْرَكَ", pro:"আশ-রা-কা", bangla:"শিরক করা", english:"associated", count:71, cat:"cat2",
  root:"ش ر ك",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَشْرَكْتُ",   pro:"আশ-রাক-তু",    bangla:"আমি শিরক করেছি" },
  { arabic:"أَشْرَكْنَا",  pro:"আশ-রাক-না",    bangla:"আমরা শিরক করেছি" },
  { arabic:"أَشْرَكْتَ",   pro:"আশ-রাক-তা",    bangla:"তুমি শিরক করেছো" },
  { arabic:"أَشْرَكْتُمْ", pro:"আশ-রাক-তুম",   bangla:"তোমরা শিরক করেছো" },
  { arabic:"أَشْرَكَ",     pro:"আশ-রা-কা",     bangla:"সে শিরক করেছে" },
  { arabic:"أَشْرَكُوا",   pro:"আশ-রা-কু",     bangla:"তারা শিরক করেছে" },
],
present: [
  { arabic:"أُشْرِكُ",     pro:"উশ-রি-কু",     bangla:"আমি শিরক করি/করবো" },
  { arabic:"نُشْرِكُ",     pro:"নুশ-রি-কু",    bangla:"আমরা শিরক করি/করবো" },
  { arabic:"تُشْرِكُ",     pro:"তুশ-রি-কু",    bangla:"তুমি শিরক করো/করবে" },
  { arabic:"تُشْرِكُونَ",  pro:"তুশ-রি-কু-না", bangla:"তোমরা শিরক করো/করবে" },
  { arabic:"يُشْرِكُ",     pro:"ইউশ-রি-কু",    bangla:"সে শিরক করে/করবে" },
  { arabic:"يُشْرِكُونَ",  pro:"ইউশ-রি-কু-না", bangla:"তারা শিরক করে/করবে" },
],
    command:[
      { arabic:"أَشْرِكْ",     pro:"আশ-রিক",       bangla:"শিরক করো (তুমি)" },
      { arabic:"أَشْرِكُوا",   pro:"আশ-রি-কু",     bangla:"শিরক করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُشْرِك",      pro:"মুশ-রিক",      bangla:"যিনি শিরক করেন / মুশরিক" },
    ],
    passive:[
      { arabic:"مُشْرَك",      pro:"মুশ-রাক",      bangla:"যাকে শরিক করা হয়" },
    ]
  }
},

{ id:195, arabic:"أَلْقَى", pro:"আল-কা", bangla:"নিক্ষেপ করা, প্রদান করা", english:"cast", count:71, cat:"cat2",
  root:"ل ق ي",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَلْقَيْتُ",   pro:"আল-কাই-তু",    bangla:"আমি নিক্ষেপ করেছি" },
  { arabic:"أَلْقَيْنَا",  pro:"আল-কাই-না",    bangla:"আমরা নিক্ষেপ করেছি" },
  { arabic:"أَلْقَيْتَ",   pro:"আল-কাই-তা",    bangla:"তুমি নিক্ষেপ করেছো" },
  { arabic:"أَلْقَيْتُمْ", pro:"আল-কাই-তুম",   bangla:"তোমরা নিক্ষেপ করেছো" },
  { arabic:"أَلْقَى",      pro:"আল-কা",        bangla:"সে নিক্ষেপ করেছে" },
  { arabic:"أَلْقَوْا",    pro:"আল-কও",        bangla:"তারা নিক্ষেপ করেছে" },
],
present: [
  { arabic:"أُلْقِي",      pro:"উল-কি",        bangla:"আমি নিক্ষেপ করি/করবো" },
  { arabic:"نُلْقِي",      pro:"নুল-কি",       bangla:"আমরা নিক্ষেপ করি/করবো" },
  { arabic:"تُلْقِي",      pro:"তুল-কি",       bangla:"তুমি নিক্ষেপ করো/করবে" },
  { arabic:"تُلْقُونَ",    pro:"তুল-কু-না",    bangla:"তোমরা নিক্ষেপ করো/করবে" },
  { arabic:"يُلْقِي",      pro:"ইউল-কি",       bangla:"সে নিক্ষেপ করে/করবে" },
  { arabic:"يُلْقُونَ",    pro:"ইউল-কু-না",    bangla:"তারা নিক্ষেপ করে/করবে" },
],
    command:[
      { arabic:"أَلْقِ",       pro:"আল-কি",        bangla:"নিক্ষেপ করো (তুমি)" },
      { arabic:"أَلْقُوا",     pro:"আল-কু",        bangla:"নিক্ষেপ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُلْقٍ",       pro:"মুল-কিন",      bangla:"যিনি নিক্ষেপ করেন" },
    ],
    passive:[
      { arabic:"مُلْقًى",      pro:"মুল-কা",       bangla:"যা নিক্ষেপ করা হয়" },
    ]
  }
},

{ id:196, arabic:"وَعَدَ", pro:"ওয়া-আ-দা", bangla:"প্রতিশ্রুতি দেওয়া", english:"promised", count:70, cat:"cat2",
  root:"و ع د",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"وَعَدْتُ",     pro:"ওয়া-আদ-তু",   bangla:"আমি প্রতিশ্রুতি দিয়েছি" },
  { arabic:"وَعَدْنَا",    pro:"ওয়া-আদ-না",   bangla:"আমরা প্রতিশ্রুতি দিয়েছি" },
  { arabic:"وَعَدْتَ",     pro:"ওয়া-আদ-তা",   bangla:"তুমি প্রতিশ্রুতি দিয়েছো" },
  { arabic:"وَعَدْتُمْ",   pro:"ওয়া-আদ-তুম",  bangla:"তোমরা প্রতিশ্রুতি দিয়েছো" },
  { arabic:"وَعَدَ",       pro:"ওয়া-আ-দা",    bangla:"সে প্রতিশ্রুতি দিয়েছে" },
  { arabic:"وَعَدُوا",     pro:"ওয়া-আ-দু",    bangla:"তারা প্রতিশ্রুতি দিয়েছে" },
],
present: [
  { arabic:"أَعِدُ",       pro:"আ-ই-দু",       bangla:"আমি প্রতিশ্রুতি দিই/দেবো" },
  { arabic:"نَعِدُ",       pro:"না-ই-দু",      bangla:"আমরা প্রতিশ্রুতি দিই/দেবো" },
  { arabic:"تَعِدُ",       pro:"তা-ই-দু",      bangla:"তুমি প্রতিশ্রুতি দাও/দেবে" },
  { arabic:"تَعِدُونَ",    pro:"তা-ই-দু-না",   bangla:"তোমরা প্রতিশ্রুতি দাও/দেবে" },
  { arabic:"يَعِدُ",       pro:"ইয়া-ই-দু",    bangla:"সে প্রতিশ্রুতি দেয়/দেবে" },
  { arabic:"يَعِدُونَ",    pro:"ইয়া-ই-দু-না", bangla:"তারা প্রতিশ্রুতি দেয়/দেবে" },
],
    command:[
      { arabic:"عِدْ",         pro:"ইদ",           bangla:"প্রতিশ্রুতি দাও (তুমি)" },
      { arabic:"عِدُوا",       pro:"ই-দু",         bangla:"প্রতিশ্রুতি দাও (তোমরা)" },
    ],
    active:[
      { arabic:"وَاعِد",       pro:"ওয়া-ইদ",      bangla:"যিনি প্রতিশ্রুতি দেন" },
    ],
    passive:[
      { arabic:"مَوْعُود",     pro:"মাও-উদ",       bangla:"যাকে প্রতিশ্রুতি দেওয়া হয়" },
    ]
  }
},

{ id:197, arabic:"أَنْفَقَ", pro:"আন-ফা-কা", bangla:"ব্যয় করা", english:"spent", count:68, cat:"cat2",
  root:"ن ف ق",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَنْفَقْتُ",   pro:"আন-ফাক-তু",    bangla:"আমি ব্যয় করেছি" },
  { arabic:"أَنْفَقْنَا",  pro:"আন-ফাক-না",    bangla:"আমরা ব্যয় করেছি" },
  { arabic:"أَنْفَقْتَ",   pro:"আন-ফাক-তা",    bangla:"তুমি ব্যয় করেছো" },
  { arabic:"أَنْفَقْتُمْ", pro:"আন-ফাক-তুম",   bangla:"তোমরা ব্যয় করেছো" },
  { arabic:"أَنْفَقَ",     pro:"আন-ফা-কা",     bangla:"সে ব্যয় করেছে" },
  { arabic:"أَنْفَقُوا",   pro:"আন-ফা-কু",     bangla:"তারা ব্যয় করেছে" },
],
present: [
  { arabic:"أُنْفِقُ",     pro:"উন-ফি-কু",     bangla:"আমি ব্যয় করি/করবো" },
  { arabic:"نُنْفِقُ",     pro:"নুন-ফি-কু",    bangla:"আমরা ব্যয় করি/করবো" },
  { arabic:"تُنْفِقُ",     pro:"তুন-ফি-কু",    bangla:"তুমি ব্যয় করো/করবে" },
  { arabic:"تُنْفِقُونَ",  pro:"তুন-ফি-কু-না", bangla:"তোমরা ব্যয় করো/করবে" },
  { arabic:"يُنْفِقُ",     pro:"ইউন-ফি-কু",    bangla:"সে ব্যয় করে/করবে" },
  { arabic:"يُنْفِقُونَ",  pro:"ইউন-ফি-কু-না", bangla:"তারা ব্যয় করে/করবে" },
],
    command:[
      { arabic:"أَنْفِقْ",     pro:"আন-ফিক",       bangla:"ব্যয় করো (তুমি)" },
      { arabic:"أَنْفِقُوا",   pro:"আন-ফি-কু",     bangla:"ব্যয় করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْفِق",      pro:"মুন-ফিক",      bangla:"যিনি ব্যয় করেন / দাতা" },
    ],
    passive:[
      { arabic:"مُنْفَق",      pro:"মুন-ফাক",      bangla:"যা ব্যয় করা হয়" },
    ]
  }
},
  { id:198, arabic:"غَفَرَ", pro:"গফা-রা", bangla:"ক্ষমা করা", english:"forgave", count:65, cat:"cat2",
  root:"غ ف ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"غَفَرْتُ",     pro:"গফার-তু",      bangla:"আমি ক্ষমা করেছি" },
  { arabic:"غَفَرْنَا",    pro:"গফার-না",      bangla:"আমরা ক্ষমা করেছি" },
  { arabic:"غَفَرْتَ",     pro:"গফার-তা",      bangla:"তুমি ক্ষমা করেছো" },
  { arabic:"غَفَرْتُمْ",   pro:"গফার-তুম",     bangla:"তোমরা ক্ষমা করেছো" },
  { arabic:"غَفَرَ",       pro:"গফা-রা",       bangla:"সে ক্ষমা করেছে" },
  { arabic:"غَفَرُوا",     pro:"গফা-রু",       bangla:"তারা ক্ষমা করেছে" },
],
present: [
  { arabic:"أَغْفِرُ",     pro:"আগ-ফি-রু",     bangla:"আমি ক্ষমা করি/করবো" },
  { arabic:"نَغْفِرُ",     pro:"নাগ-ফি-রু",    bangla:"আমরা ক্ষমা করি/করবো" },
  { arabic:"تَغْفِرُ",     pro:"তাগ-ফি-রু",    bangla:"তুমি ক্ষমা করো/করবে" },
  { arabic:"تَغْفِرُونَ",  pro:"তাগ-ফি-রু-না", bangla:"তোমরা ক্ষমা করো/করবে" },
  { arabic:"يَغْفِرُ",     pro:"ইয়াগ-ফি-রু",  bangla:"সে ক্ষমা করে/করবে" },
  { arabic:"يَغْفِرُونَ",  pro:"ইয়াগ-ফি-রু-না",bangla:"তারা ক্ষমা করে/করবে" },
],
    command:[
      { arabic:"اِغْفِرْ",     pro:"ইগ-ফির",       bangla:"ক্ষমা করো (তুমি)" },
      { arabic:"اِغْفِرُوا",   pro:"ইগ-ফি-রু",     bangla:"ক্ষমা করো (তোমরা)" },
    ],
    active:[
      { arabic:"غَافِر",       pro:"গা-ফির",       bangla:"যিনি ক্ষমা করেন / ক্ষমাকারী" },
    ],
    passive:[
      { arabic:"مَغْفُور",     pro:"মাগ-ফুর",      bangla:"যাকে ক্ষমা করা হয়" },
    ]
  }
},

{ id:199, arabic:"أَحَبَّ", pro:"আহ-বাবা", bangla:"ভালোবাসা", english:"loved", count:64, cat:"cat2",
  root:"ح ب ب",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَحْبَبْتُ",   pro:"আহ-বাব-তু",    bangla:"আমি ভালোবেসেছি" },
  { arabic:"أَحْبَبْنَا",  pro:"আহ-বাব-না",    bangla:"আমরা ভালোবেসেছি" },
  { arabic:"أَحْبَبْتَ",   pro:"আহ-বাব-তা",    bangla:"তুমি ভালোবেসেছো" },
  { arabic:"أَحْبَبْتُمْ", pro:"আহ-বাব-তুম",   bangla:"তোমরা ভালোবেসেছো" },
  { arabic:"أَحَبَّ",      pro:"আহ-বাবা",      bangla:"সে ভালোবেসেছে" },
  { arabic:"أَحَبُّوا",    pro:"আহ-বা-বু",     bangla:"তারা ভালোবেসেছে" },
],
present: [
  { arabic:"أُحِبُّ",      pro:"উ-হিব-বু",     bangla:"আমি ভালোবাসি/বাসবো" },
  { arabic:"نُحِبُّ",      pro:"নু-হিব-বু",    bangla:"আমরা ভালোবাসি/বাসবো" },
  { arabic:"تُحِبُّ",      pro:"তু-হিব-বু",    bangla:"তুমি ভালোবাসো/বাসবে" },
  { arabic:"تُحِبُّونَ",   pro:"তু-হিব-বু-না", bangla:"তোমরা ভালোবাসো/বাসবে" },
  { arabic:"يُحِبُّ",      pro:"ইউ-হিব-বু",    bangla:"সে ভালোবাসে/বাসবে" },
  { arabic:"يُحِبُّونَ",   pro:"ইউ-হিব-বু-না", bangla:"তারা ভালোবাসে/বাসবে" },
],
    command:[
      { arabic:"أَحْبِبْ",     pro:"আহ-বিব",       bangla:"ভালোবাসো (তুমি)" },
      { arabic:"أَحِبُّوا",    pro:"আ-হিব-বু",     bangla:"ভালোবাসো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحِب",        pro:"মু-হিব",       bangla:"যিনি ভালোবাসেন / প্রেমিক" },
    ],
    passive:[
      { arabic:"مَحْبُوب",     pro:"মাহ-বুব",      bangla:"যাকে ভালোবাসা হয় / প্রিয়" },
    ]
  }
},

{ id:200, arabic:"أَصَابَ", pro:"আ-ছা-বা", bangla:"পৌঁছা, আপতিত হওয়া", english:"afflicted", count:64, cat:"cat2",
  root:"ص و ب",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَصَبْتُ",     pro:"আ-ছাব-তু",     bangla:"আমি পৌঁছেছি" },
  { arabic:"أَصَبْنَا",    pro:"আ-ছাব-না",     bangla:"আমরা পৌঁছেছি" },
  { arabic:"أَصَبْتَ",     pro:"আ-ছাব-তা",     bangla:"তুমি পৌঁছেছো" },
  { arabic:"أَصَبْتُمْ",   pro:"আ-ছাব-তুম",    bangla:"তোমরা পৌঁছেছো" },
  { arabic:"أَصَابَ",      pro:"আ-ছা-বা",      bangla:"সে পৌঁছেছে" },
  { arabic:"أَصَابُوا",    pro:"আ-ছা-বু",      bangla:"তারা পৌঁছেছে" },
],
present: [
  { arabic:"أُصِيبُ",      pro:"উ-ছি-বু",      bangla:"আমি পৌঁছাই/পৌঁছাবো" },
  { arabic:"نُصِيبُ",      pro:"নু-ছি-বু",     bangla:"আমরা পৌঁছাই/পৌঁছাবো" },
  { arabic:"تُصِيبُ",      pro:"তু-ছি-বু",     bangla:"তুমি পৌঁছাও/পৌঁছাবে" },
  { arabic:"تُصِيبُونَ",   pro:"তু-ছি-বু-না",  bangla:"তোমরা পৌঁছাও/পৌঁছাবে" },
  { arabic:"يُصِيبُ",      pro:"ইউ-ছি-বু",     bangla:"সে পৌঁছায়/পৌঁছাবে" },
  { arabic:"يُصِيبُونَ",   pro:"ইউ-ছি-বু-না",  bangla:"তারা পৌঁছায়/পৌঁছাবে" },
],
    command:[
      { arabic:"أَصِبْ",       pro:"আ-ছিব",        bangla:"পৌঁছাও (তুমি)" },
      { arabic:"أَصِيبُوا",    pro:"আ-ছি-বু",      bangla:"পৌঁছাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُصِيب",       pro:"মু-ছিব",       bangla:"যা আপতিত হয়" },
    ],
    passive:[
      { arabic:"مُصَاب",       pro:"মু-ছাব",       bangla:"যার উপর আপতিত হয়" },
    ]
  }
},

{ id:201, arabic:"أَضَلَّ", pro:"আ-দাল-লা", bangla:"পথভ্রষ্ট করা", english:"misled", count:64, cat:"cat2",
  root:"ض ل ل",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَضْلَلْتُ",   pro:"আদ-লাল-তু",    bangla:"আমি পথভ্রষ্ট করেছি" },
  { arabic:"أَضْلَلْنَا",  pro:"আদ-লাল-না",    bangla:"আমরা পথভ্রষ্ট করেছি" },
  { arabic:"أَضْلَلْتَ",   pro:"আদ-লাল-তা",    bangla:"তুমি পথভ্রষ্ট করেছো" },
  { arabic:"أَضْلَلْتُمْ", pro:"আদ-লাল-তুম",   bangla:"তোমরা পথভ্রষ্ট করেছো" },
  { arabic:"أَضَلَّ",      pro:"আ-দাল-লা",     bangla:"সে পথভ্রষ্ট করেছে" },
  { arabic:"أَضَلُّوا",    pro:"আ-দাল-লু",     bangla:"তারা পথভ্রষ্ট করেছে" },
],
present: [
  { arabic:"أُضِلُّ",      pro:"উ-দিল-লু",     bangla:"আমি পথভ্রষ্ট করি/করবো" },
  { arabic:"نُضِلُّ",      pro:"নু-দিল-লু",    bangla:"আমরা পথভ্রষ্ট করি/করবো" },
  { arabic:"تُضِلُّ",      pro:"তু-দিল-লু",    bangla:"তুমি পথভ্রষ্ট করো/করবে" },
  { arabic:"تُضِلُّونَ",   pro:"তু-দিল-লু-না", bangla:"তোমরা পথভ্রষ্ট করো/করবে" },
  { arabic:"يُضِلُّ",      pro:"ইউ-দিল-লু",    bangla:"সে পথভ্রষ্ট করে/করবে" },
  { arabic:"يُضِلُّونَ",   pro:"ইউ-দিল-লু-না", bangla:"তারা পথভ্রষ্ট করে/করবে" },
],
    command:[
      { arabic:"أَضْلِلْ",     pro:"আদ-লিল",       bangla:"পথভ্রষ্ট করো (তুমি)" },
      { arabic:"أَضِلُّوا",    pro:"আ-দিল-লু",     bangla:"পথভ্রষ্ট করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُضِل",        pro:"মু-দিল",       bangla:"যিনি পথভ্রষ্ট করেন" },
    ],
    passive:[
      { arabic:"مُضَل",        pro:"মু-দাল",       bangla:"যাকে পথভ্রষ্ট করা হয়" },
    ]
  }
},

{ id:202, arabic:"تَابَ", pro:"তা-বা", bangla:"তাওবা করা, ফিরে আসা", english:"repented", count:63, cat:"cat2",
  root:"ت و ب",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"تُبْتُ",       pro:"তুব-তু",       bangla:"আমি তাওবা করেছি" },
  { arabic:"تُبْنَا",      pro:"তুব-না",       bangla:"আমরা তাওবা করেছি" },
  { arabic:"تُبْتَ",       pro:"তুব-তা",       bangla:"তুমি তাওবা করেছো" },
  { arabic:"تُبْتُمْ",     pro:"তুব-তুম",      bangla:"তোমরা তাওবা করেছো" },
  { arabic:"تَابَ",        pro:"তা-বা",        bangla:"সে তাওবা করেছে" },
  { arabic:"تَابُوا",      pro:"তা-বু",        bangla:"তারা তাওবা করেছে" },
],
present: [
  { arabic:"أَتُوبُ",      pro:"আ-তু-বু",      bangla:"আমি তাওবা করি/করবো" },
  { arabic:"نَتُوبُ",      pro:"না-তু-বু",     bangla:"আমরা তাওবা করি/করবো" },
  { arabic:"تَتُوبُ",      pro:"তা-তু-বু",     bangla:"তুমি তাওবা করো/করবে" },
  { arabic:"تَتُوبُونَ",   pro:"তা-তু-বু-না",  bangla:"তোমরা তাওবা করো/করবে" },
  { arabic:"يَتُوبُ",      pro:"ইয়া-তু-বু",   bangla:"সে তাওবা করে/করবে" },
  { arabic:"يَتُوبُونَ",   pro:"ইয়া-তু-বু-না",bangla:"তারা তাওবা করে/করবে" },
],
    command:[
      { arabic:"تُبْ",         pro:"তুব",          bangla:"তাওবা করো (তুমি)" },
      { arabic:"تُوبُوا",      pro:"তু-বু",        bangla:"তাওবা করো (তোমরা)" },
    ],
    active:[
      { arabic:"تَائِب",       pro:"তা-ইব",        bangla:"যিনি তাওবা করেন / তাওবাকারী" },
    ],
    passive:[
      { arabic:"مَتَاب",       pro:"মা-তাব",       bangla:"যেখানে ফিরে আসা হয়" },
    ]
  }
},
  { id:203, arabic:"كَسَبَ", pro:"কা-ছা-বা", bangla:"অর্জন করা", english:"earned", count:62, cat:"cat2",
  root:"ك س ب",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"كَسَبْتُ",     pro:"কা-ছাব-তু",    bangla:"আমি অর্জন করেছি" },
  { arabic:"كَسَبْنَا",    pro:"কা-ছাব-না",    bangla:"আমরা অর্জন করেছি" },
  { arabic:"كَسَبْتَ",     pro:"কা-ছাব-তা",    bangla:"তুমি অর্জন করেছো" },
  { arabic:"كَسَبْتُمْ",   pro:"কা-ছাব-তুম",   bangla:"তোমরা অর্জন করেছো" },
  { arabic:"كَسَبَ",       pro:"কা-ছা-বা",     bangla:"সে অর্জন করেছে" },
  { arabic:"كَسَبُوا",     pro:"কা-ছা-বু",     bangla:"তারা অর্জন করেছে" },
],
present: [
  { arabic:"أَكْسِبُ",     pro:"আক-ছি-বু",     bangla:"আমি অর্জন করি/করবো" },
  { arabic:"نَكْسِبُ",     pro:"নাক-ছি-বু",    bangla:"আমরা অর্জন করি/করবো" },
  { arabic:"تَكْسِبُ",     pro:"তাক-ছি-বু",    bangla:"তুমি অর্জন করো/করবে" },
  { arabic:"تَكْسِبُونَ",  pro:"তাক-ছি-বু-না", bangla:"তোমরা অর্জন করো/করবে" },
  { arabic:"يَكْسِبُ",     pro:"ইয়াক-ছি-বু",  bangla:"সে অর্জন করে/করবে" },
  { arabic:"يَكْسِبُونَ",  pro:"ইয়াক-ছি-বু-না",bangla:"তারা অর্জন করে/করবে" },
],
    command:[
      { arabic:"اِكْسِبْ",     pro:"ইক-ছিব",       bangla:"অর্জন করো (তুমি)" },
      { arabic:"اِكْسِبُوا",   pro:"ইক-ছি-বু",     bangla:"অর্জন করো (তোমরা)" },
    ],
    active:[
      { arabic:"كَاسِب",       pro:"কা-ছিব",       bangla:"যিনি অর্জন করেন / অর্জনকারী" },
    ],
    passive:[
      { arabic:"مَكْسُوب",     pro:"মাক-ছুব",      bangla:"যা অর্জন করা হয়" },
    ]
  }
},

{ id:204, arabic:"نَزَّلَ", pro:"নায-যা-লা", bangla:"নাজিল করা", english:"sent down", count:62, cat:"cat2",
  root:"ن ز ل",form:"ফর্ম - II",
  forms: {
    past: [
  { arabic:"نَزَّلْتُ",    pro:"নায-যাল-তু",   bangla:"আমি নাজিল করেছি" },
  { arabic:"نَزَّلْنَا",   pro:"নায-যাল-না",   bangla:"আমরা নাজিল করেছি" },
  { arabic:"نَزَّلْتَ",    pro:"নায-যাল-তা",   bangla:"তুমি নাজিল করেছো" },
  { arabic:"نَزَّلْتُمْ",  pro:"নায-যাল-তুম",  bangla:"তোমরা নাজিল করেছো" },
  { arabic:"نَزَّلَ",      pro:"নায-যা-লা",    bangla:"সে নাজিল করেছে" },
  { arabic:"نَزَّلُوا",    pro:"নায-যা-লু",    bangla:"তারা নাজিল করেছে" },
],
present: [
  { arabic:"أُنَزِّلُ",    pro:"উ-নায-যি-লু",   bangla:"আমি নাজিল করি/করবো" },
  { arabic:"نُنَزِّلُ",    pro:"নু-নায-যি-লু",  bangla:"আমরা নাজিল করি/করবো" },
  { arabic:"تُنَزِّلُ",    pro:"তু-নায-যি-লু",  bangla:"তুমি নাজিল করো/করবে" },
  { arabic:"تُنَزِّلُونَ", pro:"তু-নায-যি-লু-না",bangla:"তোমরা নাজিল করো/করবে" },
  { arabic:"يُنَزِّلُ",    pro:"ইউ-নায-যি-লু",  bangla:"সে নাজিল করে/করবে" },
  { arabic:"يُنَزِّلُونَ", pro:"ইউ-নায-যি-লু-না",bangla:"তারা নাজিল করে/করবে" },
],
    command:[
      { arabic:"نَزِّلْ",      pro:"নায-যিল",      bangla:"নাজিল করো (তুমি)" },
      { arabic:"نَزِّلُوا",    pro:"নায-যি-লু",    bangla:"নাজিল করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنَزِّل",     pro:"মু-নায-যিল",   bangla:"যিনি নাজিল করেন / নাজিলকারী" },
    ],
    passive:[
      { arabic:"مُنَزَّل",     pro:"মু-নায-যাল",   bangla:"যা নাজিল করা হয়" },
    ]
  }
},

{ id:205, arabic:"تَلَيٰ", pro:"তা-লা", bangla:"তিলাওয়াত করা", english:"recited", count:61, cat:"cat2",
  root:"ت ل و",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"تَلَوْتُ",     pro:"তা-লাও-তু",    bangla:"আমি তিলাওয়াত করেছি" },
  { arabic:"تَلَوْنَا",    pro:"তা-লাও-না",    bangla:"আমরা তিলাওয়াত করেছি" },
  { arabic:"تَلَوْتَ",     pro:"তা-লাও-তা",    bangla:"তুমি তিলাওয়াত করেছো" },
  { arabic:"تَلَوْتُمْ",   pro:"তা-লাও-তুম",   bangla:"তোমরা তিলাওয়াত করেছো" },
  { arabic:"تَلَا",        pro:"তা-লা",        bangla:"সে তিলাওয়াত করেছে" },
  { arabic:"تَلَوْا",      pro:"তা-লাও",       bangla:"তারা তিলাওয়াত করেছে" },
],
present: [
  { arabic:"أَتْلُو",      pro:"আত-লু",        bangla:"আমি তিলাওয়াত করি/করবো" },
  { arabic:"نَتْلُو",      pro:"নাত-লু",       bangla:"আমরা তিলাওয়াত করি/করবো" },
  { arabic:"تَتْلُو",      pro:"তাত-লু",       bangla:"তুমি তিলাওয়াত করো/করবে" },
  { arabic:"تَتْلُونَ",    pro:"তাত-লু-না",    bangla:"তোমরা তিলাওয়াত করো/করবে" },
  { arabic:"يَتْلُو",      pro:"ইয়াত-লু",     bangla:"সে তিলাওয়াত করে/করবে" },
  { arabic:"يَتْلُونَ",    pro:"ইয়াত-লু-না",  bangla:"তারা তিলাওয়াত করে/করবে" },
],
    command:[
      { arabic:"اُتْلُ",       pro:"উত-লু",        bangla:"তিলাওয়াত করো (তুমি)" },
      { arabic:"اُتْلُوا",     pro:"উত-লু",        bangla:"তিলাওয়াত করো (তোমরা)" },
    ],
    active:[
      { arabic:"تَالٍ",        pro:"তা-লি",        bangla:"যিনি তিলাওয়াত করেন / তিলাওয়াতকারী" },
    ],
    passive:[
      { arabic:"مَتْلُوّ",     pro:"মাত-লু",       bangla:"যা তিলাওয়াত করা হয়" },
    ]
  }
},

{ id:206, arabic:"رَزَقَ", pro:"রা-যা-কা", bangla:"জীবিকা দেওয়া", english:"provided", count:61, cat:"cat2",
  root:"ر ز ق",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"رَزَقْتُ",     pro:"রা-যাক-তু",    bangla:"আমি জীবিকা দিয়েছি" },
  { arabic:"رَزَقْنَا",    pro:"রা-যাক-না",    bangla:"আমরা জীবিকা দিয়েছি" },
  { arabic:"رَزَقْتَ",     pro:"রা-যাক-তা",    bangla:"তুমি জীবিকা দিয়েছো" },
  { arabic:"رَزَقْتُمْ",   pro:"রা-যাক-তুম",   bangla:"তোমরা জীবিকা দিয়েছো" },
  { arabic:"رَزَقَ",       pro:"রা-যা-কা",     bangla:"সে জীবিকা দিয়েছে" },
  { arabic:"رَزَقُوا",     pro:"রা-যা-কু",     bangla:"তারা জীবিকা দিয়েছে" },
],
present: [
  { arabic:"أَرْزُقُ",     pro:"আর-যু-কু",     bangla:"আমি জীবিকা দিই/দেবো" },
  { arabic:"نَرْزُقُ",     pro:"নার-যু-কু",    bangla:"আমরা জীবিকা দিই/দেবো" },
  { arabic:"تَرْزُقُ",     pro:"তার-যু-কু",    bangla:"তুমি জীবিকা দাও/দেবে" },
  { arabic:"تَرْزُقُونَ",  pro:"তার-যু-কু-না", bangla:"তোমরা জীবিকা দাও/দেবে" },
  { arabic:"يَرْزُقُ",     pro:"ইয়ার-যু-কু",  bangla:"সে জীবিকা দেয়/দেবে" },
  { arabic:"يَرْزُقُونَ",  pro:"ইয়ার-যু-কু-না",bangla:"তারা জীবিকা দেয়/দেবে" },
],
    command:[
      { arabic:"اُرْزُقْ",     pro:"উর-যুক",       bangla:"জীবিকা দাও (তুমি)" },
      { arabic:"اُرْزُقُوا",   pro:"উর-যু-কু",     bangla:"জীবিকা দাও (তোমরা)" },
    ],
    active:[
      { arabic:"رَازِق",       pro:"রা-যিক",       bangla:"যিনি জীবিকা দেন / রিযিকদাতা" },
    ],
    passive:[
      { arabic:"مَرْزُوق",     pro:"মার-যুক",      bangla:"যাকে জীবিকা দেওয়া হয়" },
    ]
  }
},

{ id:207, arabic:"قَضَىٰ", pro:"ক-দা", bangla:"মীমাংসা করা, সিদ্ধান্ত/আদেশ দেওয়া", english:"decreed", count:59, cat:"cat2",
  root:"ق ض ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"قَضَيْتُ",     pro:"কা-দাই-তু",    bangla:"আমি মীমাংসা করেছি" },
  { arabic:"قَضَيْنَا",    pro:"কা-দাই-না",    bangla:"আমরা মীমাংসা করেছি" },
  { arabic:"قَضَيْتَ",     pro:"কা-দাই-তা",    bangla:"তুমি মীমাংসা করেছো" },
  { arabic:"قَضَيْتُمْ",   pro:"কা-দাই-তুম",   bangla:"তোমরা মীমাংসা করেছো" },
  { arabic:"قَضَى",        pro:"কা-দা",        bangla:"সে মীমাংসা করেছে" },
  { arabic:"قَضَوْا",      pro:"কা-দাও",       bangla:"তারা মীমাংসা করেছে" },
],
present: [
  { arabic:"أَقْضِي",      pro:"আক-দি",        bangla:"আমি মীমাংসা করি/করবো" },
  { arabic:"نَقْضِي",      pro:"নাক-দি",       bangla:"আমরা মীমাংসা করি/করবো" },
  { arabic:"تَقْضِي",      pro:"তাক-দি",       bangla:"তুমি মীমাংসা করো/করবে" },
  { arabic:"تَقْضُونَ",    pro:"তাক-দু-না",    bangla:"তোমরা মীমাংসা করো/করবে" },
  { arabic:"يَقْضِي",      pro:"ইয়াক-দি",     bangla:"সে মীমাংসা করে/করবে" },
  { arabic:"يَقْضُونَ",    pro:"ইয়াক-দু-না",  bangla:"তারা মীমাংসা করে/করবে" },
],
    command:[
      { arabic:"اِقْضِ",       pro:"ইক-দি",        bangla:"মীমাংসা করো (তুমি)" },
      { arabic:"اِقْضُوا",     pro:"ইক-দু",        bangla:"মীমাংসা করো (তোমরা)" },
    ],
    active:[
      { arabic:"قَاضٍ",        pro:"কা-দি",        bangla:"যিনি মীমাংসা করেন / বিচারক" },
    ],
    passive:[
      { arabic:"مَقْضِيّ",     pro:"মাক-দি",       bangla:"যার মীমাংসা করা হয়" },
    ]
  }
},
  { id:208, arabic:"نَصَرَ", pro:"না-ছা-রা", bangla:"সাহায্য করা", english:"helped", count:59, cat:"cat2",
  root:"ن ص ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"نَصَرْتُ",     pro:"না-ছার-তু",    bangla:"আমি সাহায্য করেছি" },
  { arabic:"نَصَرْنَا",    pro:"না-ছার-না",    bangla:"আমরা সাহায্য করেছি" },
  { arabic:"نَصَرْتَ",     pro:"না-ছার-তা",    bangla:"তুমি সাহায্য করেছো" },
  { arabic:"نَصَرْتُمْ",   pro:"না-ছার-তুম",   bangla:"তোমরা সাহায্য করেছো" },
  { arabic:"نَصَرَ",       pro:"না-ছা-রা",     bangla:"সে সাহায্য করেছে" },
  { arabic:"نَصَرُوا",     pro:"না-ছা-রু",     bangla:"তারা সাহায্য করেছে" },
],
present: [
  { arabic:"أَنْصُرُ",     pro:"আন-ছু-রু",     bangla:"আমি সাহায্য করি/করবো" },
  { arabic:"نَنْصُرُ",     pro:"নান-ছু-রু",    bangla:"আমরা সাহায্য করি/করবো" },
  { arabic:"تَنْصُرُ",     pro:"তান-ছু-রু",    bangla:"তুমি সাহায্য করো/করবে" },
  { arabic:"تَنْصُرُونَ",  pro:"তান-ছু-রু-না", bangla:"তোমরা সাহায্য করো/করবে" },
  { arabic:"يَنْصُرُ",     pro:"ইয়ান-ছু-রু",  bangla:"সে সাহায্য করে/করবে" },
  { arabic:"يَنْصُرُونَ",  pro:"ইয়ান-ছু-রু-না",bangla:"তারা সাহায্য করে/করবে" },
],
    command:[
      { arabic:"اُنْصُرْ",     pro:"উন-ছুর",       bangla:"সাহায্য করো (তুমি)" },
      { arabic:"اُنْصُرُوا",   pro:"উন-ছু-রু",     bangla:"সাহায্য করো (তোমরা)" },
    ],
    active:[
      { arabic:"نَاصِر",       pro:"না-ছির",       bangla:"যিনি সাহায্য করেন / সাহায্যকারী" },
    ],
    passive:[
      { arabic:"مَنْصُور",     pro:"মান-ছুর",      bangla:"যাকে সাহায্য করা হয়" },
    ]
  }
},

{ id:209, arabic:"صَبَرَ", pro:"ছা-বা-রা", bangla:"ধৈর্যধারণ করা", english:"be patient", count:58, cat:"cat2",
  root:"ص ب ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"صَبَرْتُ",     pro:"ছা-বার-তু",    bangla:"আমি ধৈর্য ধরেছি" },
  { arabic:"صَبَرْنَا",    pro:"ছা-বার-না",    bangla:"আমরা ধৈর্য ধরেছি" },
  { arabic:"صَبَرْتَ",     pro:"ছা-বার-তা",    bangla:"তুমি ধৈর্য ধরেছো" },
  { arabic:"صَبَرْتُمْ",   pro:"ছা-বার-তুম",   bangla:"তোমরা ধৈর্য ধরেছো" },
  { arabic:"صَبَرَ",       pro:"ছা-বা-রা",     bangla:"সে ধৈর্য ধরেছে" },
  { arabic:"صَبَرُوا",     pro:"ছা-বা-রু",     bangla:"তারা ধৈর্য ধরেছে" },
],
present: [
  { arabic:"أَصْبِرُ",     pro:"আছ-বি-রু",     bangla:"আমি ধৈর্য ধরি/ধরবো" },
  { arabic:"نَصْبِرُ",     pro:"নাছ-বি-রু",    bangla:"আমরা ধৈর্য ধরি/ধরবো" },
  { arabic:"تَصْبِرُ",     pro:"তাছ-বি-রু",    bangla:"তুমি ধৈর্য ধরো/ধরবে" },
  { arabic:"تَصْبِرُونَ",  pro:"তাছ-বি-রু-না", bangla:"তোমরা ধৈর্য ধরো/ধরবে" },
  { arabic:"يَصْبِرُ",     pro:"ইয়াছ-বি-রু",  bangla:"সে ধৈর্য ধরে/ধরবে" },
  { arabic:"يَصْبِرُونَ",  pro:"ইয়াছ-বি-রু-না",bangla:"তারা ধৈর্য ধরে/ধরবে" },
],
    command:[
      { arabic:"اِصْبِرْ",     pro:"ইছ-বির",       bangla:"ধৈর্য ধরো (তুমি)" },
      { arabic:"اِصْبِرُوا",   pro:"ইছ-বি-রু",     bangla:"ধৈর্য ধরো (তোমরা)" },
    ],
    active:[
      { arabic:"صَابِر",       pro:"ছা-বির",       bangla:"যিনি ধৈর্য ধরেন / ধৈর্যশীল" },
    ],
    passive:[
      { arabic:"مَصْبُور",     pro:"মাছ-বুর",      bangla:"যে বিষয়ে ধৈর্যধারণ করা হয়" },
    ]
  }
},

{ id:210, arabic:"جَرَىٰ", pro:"জা-রা", bangla:"প্রবাহিত হওয়া", english:"flowed", count:57, cat:"cat2",
  root:"ج ر ي",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"جَرَيْتُ",     pro:"জা-রাই-তু",    bangla:"আমি প্রবাহিত হয়েছি" },
  { arabic:"جَرَيْنَا",    pro:"জা-রাই-না",    bangla:"আমরা প্রবাহিত হয়েছি" },
  { arabic:"جَرَيْتَ",     pro:"জা-রাই-তা",    bangla:"তুমি প্রবাহিত হয়েছো" },
  { arabic:"جَرَيْتُمْ",   pro:"জা-রাই-তুম",   bangla:"তোমরা প্রবাহিত হয়েছো" },
  { arabic:"جَرَى",        pro:"জা-রা",        bangla:"সে প্রবাহিত হয়েছে" },
  { arabic:"جَرَوْا",      pro:"জা-রাও",       bangla:"তারা প্রবাহিত হয়েছে" },
],
present: [
  { arabic:"أَجْرِي",      pro:"আজ-রি",        bangla:"আমি প্রবাহিত হই/হবো" },
  { arabic:"نَجْرِي",      pro:"নাজ-রি",       bangla:"আমরা প্রবাহিত হই/হবো" },
  { arabic:"تَجْرِي",      pro:"তাজ-রি",       bangla:"তুমি প্রবাহিত হও/হবে" },
  { arabic:"تَجْرُونَ",    pro:"তাজ-রু-না",    bangla:"তোমরা প্রবাহিত হও/হবে" },
  { arabic:"يَجْرِي",      pro:"ইয়াজ-রি",     bangla:"সে প্রবাহিত হয়/হবে" },
  { arabic:"يَجْرُونَ",    pro:"ইয়াজ-রু-না",  bangla:"তারা প্রবাহিত হয়/হবে" },
],
    command:[
      { arabic:"اِجْرِ",       pro:"ইজ-রি",        bangla:"প্রবাহিত হও (তুমি)" },
      { arabic:"اِجْرُوا",     pro:"ইজ-রু",        bangla:"প্রবাহিত হও (তোমরা)" },
    ],
    active:[
      { arabic:"جَارٍ",        pro:"জা-রি",        bangla:"যা প্রবাহিত হচ্ছে / প্রবাহমান" },
    ],
    passive:[
      { arabic:"مَجْرِيّ",     pro:"মাজ-রি",       bangla:"যাকে প্রবাহিত করা হয়" },
    ]
  }
},

{ id:211, arabic:"مَسَّ", pro:"মাছ-ছা", bangla:"স্পর্শ করা", english:"touched", count:56, cat:"cat2",
  root:"م س س",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"مَسَسْتُ",     pro:"মা-ছাছ-তু",    bangla:"আমি স্পর্শ করেছি" },
  { arabic:"مَسَسْنَا",    pro:"মা-ছাছ-না",    bangla:"আমরা স্পর্শ করেছি" },
  { arabic:"مَسَسْتَ",     pro:"মা-ছাছ-তা",    bangla:"তুমি স্পর্শ করেছো" },
  { arabic:"مَسَسْتُمْ",   pro:"মা-ছাছ-তুম",   bangla:"তোমরা স্পর্শ করেছো" },
  { arabic:"مَسَّ",        pro:"মাছ-ছা",       bangla:"সে স্পর্শ করেছে" },
  { arabic:"مَسُّوا",      pro:"মাছ-ছু",       bangla:"তারা স্পর্শ করেছে" },
],
present: [
  { arabic:"أَمَسُّ",      pro:"আ-মাছ-ছু",     bangla:"আমি স্পর্শ করি/করবো" },
  { arabic:"نَمَسُّ",      pro:"না-মাছ-ছু",    bangla:"আমরা স্পর্শ করি/করবো" },
  { arabic:"تَمَسُّ",      pro:"তা-মাছ-ছু",    bangla:"তুমি স্পর্শ করো/করবে" },
  { arabic:"تَمَسُّونَ",   pro:"তা-মাছ-ছু-না", bangla:"তোমরা স্পর্শ করো/করবে" },
  { arabic:"يَمَسُّ",      pro:"ইয়া-মাছ-ছু",  bangla:"সে স্পর্শ করে/করবে" },
  { arabic:"يَمَسُّونَ",   pro:"ইয়া-মাছ-ছু-না",bangla:"তারা স্পর্শ করে/করবে" },
],
    command:[
      { arabic:"مَسَّ",        pro:"মাছ-ছা",       bangla:"স্পর্শ করো (তুমি)" },
      { arabic:"مَسُّوا",      pro:"মাছ-ছু",       bangla:"স্পর্শ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مَاسّ",        pro:"মা-ছ",         bangla:"যিনি স্পর্শ করেন / স্পর্শকারী" },
    ],
    passive:[
      { arabic:"مَمْسُوس",     pro:"মাম-ছুছ",      bangla:"যাকে স্পর্শ করা হয়" },
    ]
  }
},

{ id:212, arabic:"ضَرَبَ", pro:"দা-রা-বা", bangla:"আঘাত করা, বর্ণনা করা, দৃষ্টান্ত দেওয়া", english:"struck, describe", count:55, cat:"cat2",
  root:"ض ر ب",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"ضَرَبْتُ",     pro:"দা-রাব-তু",    bangla:"আমি আঘাত করেছি" },
  { arabic:"ضَرَبْنَا",    pro:"দা-রাব-না",    bangla:"আমরা আঘাত করেছি" },
  { arabic:"ضَرَبْتَ",     pro:"দা-রাব-তা",    bangla:"তুমি আঘাত করেছো" },
  { arabic:"ضَرَبْتُمْ",   pro:"দা-রাব-তুম",   bangla:"তোমরা আঘাত করেছো" },
  { arabic:"ضَرَبَ",       pro:"দা-রা-বা",     bangla:"সে আঘাত করেছে" },
  { arabic:"ضَرَبُوا",     pro:"দা-রা-বু",     bangla:"তারা আঘাত করেছে" },
],
present: [
  { arabic:"أَضْرِبُ",     pro:"আদ-রি-বু",     bangla:"আমি আঘাত করি/করবো" },
  { arabic:"نَضْرِبُ",     pro:"নাদ-রি-বু",    bangla:"আমরা আঘাত করি/করবো" },
  { arabic:"تَضْرِبُ",     pro:"তাদ-রি-বু",    bangla:"তুমি আঘাত করো/করবে" },
  { arabic:"تَضْرِبُونَ",  pro:"তাদ-রি-বু-না", bangla:"তোমরা আঘাত করো/করবে" },
  { arabic:"يَضْرِبُ",     pro:"ইয়াদ-রি-বু",  bangla:"সে আঘাত করে/করবে" },
  { arabic:"يَضْرِبُونَ",  pro:"ইয়াদ-রি-বু-না",bangla:"তারা আঘাত করে/করবে" },
],
    command:[
      { arabic:"اِضْرِبْ",     pro:"ইদ-রিব",       bangla:"আঘাত করো (তুমি)" },
      { arabic:"اِضْرِبُوا",   pro:"ইদ-রি-বু",     bangla:"আঘাত করো (তোমরা)" },
    ],
    active:[
      { arabic:"ضَارِب",       pro:"দা-রিব",       bangla:"যিনি আঘাত করেন / আঘাতকারী" },
    ],
    passive:[
      { arabic:"مَضْرُوب",     pro:"মাদ-রুব",      bangla:"যাকে আঘাত করা হয়" },
    ]
  }
},
  { id:213, arabic:"قَاتَلَ", pro:"ক-তা-লা", bangla:"যুদ্ধ করা، হত্যাকারী", english:"fought، killer ", count:54, cat:"cat2",
  root:"ق ت ل",form:"ফর্ম - III",
  forms: {
    past: [
  { arabic:"قَاتَلْتُ",     pro:"কা-তাল-তু",    bangla:"আমি যুদ্ধ করেছি" },
  { arabic:"قَاتَلْنَا",    pro:"কা-তাল-না",    bangla:"আমরা যুদ্ধ করেছি" },
  { arabic:"قَاتَلْتَ",     pro:"কা-তাল-তা",    bangla:"তুমি যুদ্ধ করেছো" },
  { arabic:"قَاتَلْتُمْ",   pro:"কা-তাল-তুম",   bangla:"তোমরা যুদ্ধ করেছো" },
  { arabic:"قَاتَلَ",       pro:"কা-তা-লা",     bangla:"সে যুদ্ধ করেছে" },
  { arabic:"قَاتَلُوا",     pro:"কা-তা-লু",     bangla:"তারা যুদ্ধ করেছে" },
],
present: [
  { arabic:"أُقَاتِلُ",     pro:"উ-কা-তি-লু",     bangla:"আমি যুদ্ধ করি/করবো" },
  { arabic:"نُقَاتِلُ",     pro:"নু-কা-তি-লু",    bangla:"আমরা যুদ্ধ করি/করবো" },
  { arabic:"تُقَاتِلُ",     pro:"তু-কা-তি-লু",    bangla:"তুমি যুদ্ধ করো/করবে" },
  { arabic:"تُقَاتِلُونَ",  pro:"তু-কা-তি-লু-না", bangla:"তোমরা যুদ্ধ করো/করবে" },
  { arabic:"يُقَاتِلُ",     pro:"ইউ-কা-তি-লু",  bangla:"সে যুদ্ধ করে/করবে" },
  { arabic:"يُقَاتِلُونَ",  pro:"ইউ-কা-তি-লু-না",bangla:"তারা যুদ্ধ করে/করবে" },
],
    command:[
      { arabic:"قَاتِلْ",     pro:"কা-তিল",       bangla:"যুদ্ধ করো (তুমি)" },
      { arabic:"قَاتِلُوا",   pro:"কা-তি-লু",     bangla:"যুদ্ধ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُقَاتِل",       pro:"মু-কা-তিল",       bangla:"যিনি যুদ্ধ করেন / যোদ্ধা" },
    ],
    passive:[
      { arabic:"مُقَاتَل",     pro:"মু-কা-তাল",      bangla:"যার সাথে যুদ্ধ করা হয়" },
    ]
  }
},
{ id:214, arabic:"أَقَامَ", pro:"আ-ক-মা", bangla:"প্রতিষ্ঠা করা", english:"established", count:54, cat:"cat2",
  root:"ق و م",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَقَمْتُ",     pro:"আ-কাম-তু",    bangla:"আমি প্রতিষ্ঠা করেছি" },
  { arabic:"أَقَمْنَا",    pro:"আ-কাম-না",    bangla:"আমরা প্রতিষ্ঠা করেছি" },
  { arabic:"أَقَمْتَ",     pro:"আ-কাম-তা",    bangla:"তুমি প্রতিষ্ঠা করেছো" },
  { arabic:"أَقَمْتُمْ",   pro:"আ-কাম-তুম",   bangla:"তোমরা প্রতিষ্ঠা করেছো" },
  { arabic:"أَقَامَ",       pro:"আ-কা-মা",     bangla:"সে প্রতিষ্ঠা করেছে" },
  { arabic:"أَقَامُوا",     pro:"আ-কা-মু",     bangla:"তারা প্রতিষ্ঠা করেছে" },
],
present: [
  { arabic:"أُقِيمُ",     pro:"উ-কি-মু",     bangla:"আমি প্রতিষ্ঠা করি/করবো" },
  { arabic:"نُقِيمُ",     pro:"নু-কি-মু",    bangla:"আমরা প্রতিষ্ঠা করি/করবো" },
  { arabic:"تُقِيمُ",     pro:"তু-কি-মু",    bangla:"তুমি প্রতিষ্ঠা করো/করবে" },
  { arabic:"تُقِيمُونَ",  pro:"তু-কি-মু-না", bangla:"তোমরা প্রতিষ্ঠা করো/করবে" },
  { arabic:"يُقِيمُ",     pro:"ইউ-কি-মু",  bangla:"সে প্রতিষ্ঠা করে/করবে" },
  { arabic:"يُقِيمُونَ",  pro:"ইউ-কি-মু-না",bangla:"তারা প্রতিষ্ঠা করে/করবে" },
],
    command:[
      { arabic:"أَقِمْ",     pro:"আ-কিম",       bangla:"প্রতিষ্ঠা করো (তুমি)" },
      { arabic:"أَقِيمُوا",   pro:"আ-কি-মু",     bangla:"প্রতিষ্ঠা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُقِيم",       pro:"মু-কিম",       bangla:"যিনি প্রতিষ্ঠা করেন / প্রতিষ্ঠাকারী" },
    ],
    passive:[
      { arabic:"مُقَام",     pro:"মু-কাম",      bangla:"যা প্রতিষ্ঠা করা হয়" },
    ]
  }
},
{ id:215, arabic:"خَرَجَ", pro:"খ-রা-জা", bangla:"বের হওয়া", english:"went out", count:53, cat:"cat2",
  root:"خ ر ج",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"خَرَجْتُ",     pro:"খা-রাজ-তু",    bangla:"আমি বের হয়েছি" },
  { arabic:"خَرَجْنَا",    pro:"খা-রাজ-না",    bangla:"আমরা বের হয়েছি" },
  { arabic:"خَرَجْتَ",     pro:"খা-রাজ-তা",    bangla:"তুমি বের হয়েছো" },
  { arabic:"خَرَجْتُمْ",   pro:"খা-রাজ-তুম",   bangla:"তোমরা বের হয়েছো" },
  { arabic:"خَرَجَ",       pro:"খা-রা-জা",     bangla:"সে বের হয়েছে" },
  { arabic:"خَرَجُوا",     pro:"খা-রা-জু",     bangla:"তারা বের হয়েছে" },
],
present: [
  { arabic:"أَخْرُجُ",     pro:"আখ-রু-জু",     bangla:"আমি বের হই/হবো" },
  { arabic:"نَخْرُجُ",     pro:"নাখ-রু-জু",    bangla:"আমরা বের হই/হবো" },
  { arabic:"تَخْرُجُ",     pro:"তাখ-রু-জু",    bangla:"তুমি বের হও/হবে" },
  { arabic:"تَخْرُجُونَ",  pro:"তাখ-রু-জু-না", bangla:"তোমরা বের হও/হবে" },
  { arabic:"يَخْرُجُ",     pro:"ইয়াখ-রু-জু",  bangla:"সে বের হয়/হবে" },
  { arabic:"يَخْرُجُونَ",  pro:"ইয়াখ-রু-জু-না",bangla:"তারা বের হয়/হবে" },
],
    command:[
      { arabic:"اُخْرُجْ",     pro:"উখ-রুজ",       bangla:"বের হও (তুমি)" },
      { arabic:"اُخْرُجُوا",   pro:"উখ-রু-জু",     bangla:"বের হও (তোমরা)" },
    ],
    active:[
      { arabic:"خَارِج",       pro:"খা-রিজ",       bangla:"যিনি বের হন / বের হওয়াকারী" },
    ],
    passive:[
      { arabic:"مَخْرُوج",     pro:"মাখ-রুজ",      bangla:"যাকে বের করা হয়" },
    ]
  }
},
{ id:216, arabic:"ضَلَّ", pro:"দল-লা", bangla:"পথভ্রষ্ট হওয়া, হারিয়ে ফেলা", english:"went astray", count:53, cat:"cat2",
  root:"ض ل ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"ضَلَلْتُ",     pro:"দাল-লাল-তু",    bangla:"আমি পথভ্রষ্ট হয়েছি" },
  { arabic:"ضَلَلْنَا",    pro:"দাল-লাল-না",    bangla:"আমরা পথভ্রষ্ট হয়েছি" },
  { arabic:"ضَلَلْتَ",     pro:"দাল-লাল-তা",    bangla:"তুমি পথভ্রষ্ট হয়েছো" },
  { arabic:"ضَلَلْتُمْ",   pro:"দাল-লাল-তুম",   bangla:"তোমরা পথভ্রষ্ট হয়েছো" },
  { arabic:"ضَلَّ",       pro:"দাল-লা",     bangla:"সে পথভ্রষ্ট হয়েছে" },
  { arabic:"ضَلُّوا",     pro:"দাল-লু",     bangla:"তারা পথভ্রষ্ট হয়েছে" },
],
present: [
  { arabic:"أَضِلُّ",     pro:"আদ-দিল-লু",     bangla:"আমি পথভ্রষ্ট হই/হবো" },
  { arabic:"نَضِلُّ",     pro:"নাদ-দিল-লু",    bangla:"আমরা পথভ্রষ্ট হই/হবো" },
  { arabic:"تَضِلُّ",     pro:"তাদ-দিল-লু",    bangla:"তুমি পথভ্রষ্ট হও/হবে" },
  { arabic:"تَضِلُّونَ",  pro:"তাদ-দিল-লু-না", bangla:"তোমরা পথভ্রষ্ট হও/হবে" },
  { arabic:"يَضِلُّ",     pro:"ইয়াদ-দিল-লু",  bangla:"সে পথভ্রষ্ট হয়/হবে" },
  { arabic:"يَضِلُّونَ",  pro:"ইয়াদ-দিল-লু-না",bangla:"তারা পথভ্রষ্ট হয়/হবে" },
],
    command:[
      { arabic:"ضِلَّ",     pro:"দিল-লা",       bangla:"পথভ্রষ্ট হও (তুমি)" },
      { arabic:"ضِلُّوا",   pro:"দিল-লু",     bangla:"পথভ্রষ্ট হও (তোমরা)" },
    ],
    active:[
      { arabic:"ضَالّ",       pro:"দাল-ল",       bangla:"যিনি পথভ্রষ্ট হয়েছেন" },
    ],
    passive:[
      { arabic:"مَضْلُول",     pro:"মাদ-লুল",      bangla:"যাকে পথভ্রষ্ট করা হয়" },
    ]
  }
},
{ id:217, arabic:"بَعَثَ", pro:"বা-আ-ছা", bangla:"পাঠানো, উত্থিত করা", english:"sent / resurrected", count:52, cat:"cat2",
  root:"ب ع ث",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"بَعَثْتُ",     pro:"বা-আস-তু",    bangla:"আমি পাঠিয়েছি" },
  { arabic:"بَعَثْنَا",    pro:"বা-আস-না",    bangla:"আমরা পাঠিয়েছি" },
  { arabic:"بَعَثْتَ",     pro:"বা-আস-তা",    bangla:"তুমি পাঠিয়েছো" },
  { arabic:"بَعَثْتُمْ",   pro:"বা-আস-তুম",   bangla:"তোমরা পাঠিয়েছো" },
  { arabic:"بَعَثَ",       pro:"বা-আ-সা",     bangla:"সে পাঠিয়েছে" },
  { arabic:"بَعَثُوا",     pro:"বা-আ-সু",     bangla:"তারা পাঠিয়েছে" },
],
present: [
  { arabic:"أَبْعَثُ",     pro:"আব-আ-সু",     bangla:"আমি পাঠাই/পাঠাবো" },
  { arabic:"نَبْعَثُ",     pro:"নাব-আ-সু",    bangla:"আমরা পাঠাই/পাঠাবো" },
  { arabic:"تَبْعَثُ",     pro:"তাব-আ-সু",    bangla:"তুমি পাঠাও/পাঠাবে" },
  { arabic:"تَبْعَثُونَ",  pro:"তাব-আ-সু-না", bangla:"তোমরা পাঠাও/পাঠাবে" },
  { arabic:"يَبْعَثُ",     pro:"ইয়াব-আ-সু",  bangla:"সে পাঠায়/পাঠাবে" },
  { arabic:"يَبْعَثُونَ",  pro:"ইয়াব-আ-সু-না",bangla:"তারা পাঠায়/পাঠাবে" },
],
    command:[
      { arabic:"اِبْعَثْ",     pro:"ইব-আস",       bangla:"পাঠাও (তুমি)" },
      { arabic:"اِبْعَثُوا",   pro:"ইব-আ-সু",     bangla:"পাঠাও (তোমরা)" },
    ],
    active:[
      { arabic:"بَاعِث",       pro:"বা-ইস",       bangla:"যিনি পাঠান / পাঠানোকারী" },
    ],
    passive:[
      { arabic:"مَبْعُوث",     pro:"মাব-উস",      bangla:"যাকে পাঠানো হয়" },
    ]
  }
},
{ id:218, arabic:"أَحْيَا", pro:"আহ-ইয়া", bangla:"জীবিত করা", english:"gave life", count:51, cat:"cat2",
  root:"ح ي ي",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَحْيَيْتُ",     pro:"আহ-ইয়াই-তু",    bangla:"আমি জীবিত করেছি" },
  { arabic:"أَحْيَيْنَا",    pro:"আহ-ইয়াই-না",    bangla:"আমরা জীবিত করেছি" },
  { arabic:"أَحْيَيْتَ",     pro:"আহ-ইয়াই-তা",    bangla:"তুমি জীবিত করেছো" },
  { arabic:"أَحْيَيْتُمْ",   pro:"আহ-ইয়াই-তুম",   bangla:"তোমরা জীবিত করেছো" },
  { arabic:"أَحْيَا",       pro:"আহ-ইয়া",     bangla:"সে জীবিত করেছে" },
  { arabic:"أَحْيَوْا",     pro:"আহ-ইয়াও",     bangla:"তারা জীবিত করেছে" },
],
present: [
  { arabic:"أُحْيِي",     pro:"উহ-ইয়ি",     bangla:"আমি জীবিত করি/করবো" },
  { arabic:"نُحْيِي",     pro:"নুহ-ইয়ি",    bangla:"আমরা জীবিত করি/করবো" },
  { arabic:"تُحْيِي",     pro:"তুহ-ইয়ি",    bangla:"তুমি জীবিত করো/করবে" },
  { arabic:"تُحْيُونَ",  pro:"তুহ-ইয়ু-না", bangla:"তোমরা জীবিত করো/করবে" },
  { arabic:"يُحْيِي",     pro:"ইউহ-ইয়ি",  bangla:"সে জীবিত করে/করবে" },
  { arabic:"يُحْيُونَ",  pro:"ইউহ-ইয়ু-না",bangla:"তারা জীবিত করে/করবে" },
],
    command:[
      { arabic:"أَحْيِ",     pro:"আহ-ইয়ি",       bangla:"জীবিত করো (তুমি)" },
      { arabic:"أَحْيُوا",   pro:"আহ-ইয়ু",     bangla:"জীবিত করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحْيِي",       pro:"মুহ-ইয়ি",       bangla:"যিনি জীবিত করেন" },
    ],
    passive:[
      { arabic:"مُحْيَا",     pro:"মুহ-ইয়া",      bangla:"যাকে জীবিত করা হয়" },
    ]
  }
},
{ id:219, arabic:"تَذَكَّرَ", pro:"তা-যাক-কা-রা", bangla:"স্মরণ করা, উপদেশ গ্রহণ করা", english:"remembered", count:51, cat:"cat2",
  root:"ذ ك ر",form:"ফর্ম - V",
  forms: {
    past: [
  { arabic:"تَذَكَّرْتُ",     pro:"তাজাক-কার-তু",    bangla:"আমি স্মরণ করেছি" },
  { arabic:"تَذَكَّرْنَا",    pro:"তাজাক-কার-না",    bangla:"আমরা স্মরণ করেছি" },
  { arabic:"تَذَكَّرْتَ",     pro:"তাজাক-কার-তা",    bangla:"তুমি স্মরণ করেছো" },
  { arabic:"تَذَكَّرْتُمْ",   pro:"তাজাক-কার-তুম",   bangla:"তোমরা স্মরণ করেছো" },
  { arabic:"تَذَكَّرَ",       pro:"তাজাক-কা-রা",     bangla:"সে স্মরণ করেছে" },
  { arabic:"تَذَكَّرُوا",     pro:"তাজাক-কা-রু",     bangla:"তারা স্মরণ করেছে" },
],
present: [
  { arabic:"أَتَذَكَّرُ",     pro:"আ-তাজাক-কা-রু",     bangla:"আমি স্মরণ করি/করবো" },
  { arabic:"نَتَذَكَّرُ",     pro:"না-তাজাক-কা-রু",    bangla:"আমরা স্মরণ করি/করবো" },
  { arabic:"تَتَذَكَّرُ",     pro:"তা-তাজাক-কা-রু",    bangla:"তুমি স্মরণ করো/করবে" },
  { arabic:"تَتَذَكَّرُونَ",  pro:"তা-তাজাক-কা-রু-না", bangla:"তোমরা স্মরণ করো/করবে" },
  { arabic:"يَتَذَكَّرُ",     pro:"ইয়া-তাজাক-কা-রু",  bangla:"সে স্মরণ করে/করবে" },
  { arabic:"يَتَذَكَّرُونَ",  pro:"ইয়া-তাজাক-কা-রু-না",bangla:"তারা স্মরণ করে/করবে" },
],
    command:[
      { arabic:"تَذَكَّرْ",     pro:"তা-জাক-কার",       bangla:"স্মরণ করো (তুমি)" },
      { arabic:"تَذَكَّرُوا",   pro:"তা-জাক-কা-রু",     bangla:"স্মরণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَذَكِّر",       pro:"মু-তা-জাক-কির",       bangla:"যিনি স্মরণ করেন" },
    ],
    passive:[
      { arabic:"مُتَذَكَّر",     pro:"মু-তা-জাক-কার",      bangla:"যা স্মরণ করা হয়" },
    ]
  }
},
{ id:220, arabic:"أَهْلَكَ", pro:"আহ্‌লা-কা", bangla:"ধ্বংস করা", english:"destroyed", count:51, cat:"cat2",
  root:"ه ل ك",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَهْلَكْتُ",     pro:"আহ্‌লাক্‌-তু",     bangla:"আমি ধ্বংস করেছি" },
  { arabic:"أَهْلَكْنَا",    pro:"আহ্‌লাক্‌-না",     bangla:"আমরা ধ্বংস করেছি" },
  { arabic:"أَهْلَكْتَ",     pro:"আহ্‌লাক্‌-তা",     bangla:"তুমি ধ্বংস করেছো" },
  { arabic:"أَهْلَكْتُمْ",   pro:"আহ্‌লাক্‌-তুম",    bangla:"তোমরা ধ্বংস করেছো" },
  { arabic:"أَهْلَكَ",       pro:"আহ্‌লা-কা",       bangla:"সে ধ্বংস করেছে" },
  { arabic:"أَهْلَكُوا",     pro:"আহ্‌লা-কূ",       bangla:"তারা ধ্বংস করেছে" },
],
present: [
  { arabic:"أُهْلِكُ",       pro:"উহ্‌লি-কু",        bangla:"আমি ধ্বংস করি/করবো" },
  { arabic:"نُهْلِكُ",       pro:"নুহ্‌লি-কু",       bangla:"আমরা ধ্বংস করি/করবো" },
  { arabic:"تُهْلِكُ",       pro:"তুহ্‌লি-কু",       bangla:"তুমি ধ্বংস করো/করবে" },
  { arabic:"تُهْلِكُونَ",    pro:"তুহ্‌লি-কূ-না",    bangla:"তোমরা ধ্বংস করো/করবে" },
  { arabic:"يُهْلِكُ",       pro:"ইয়ুহ্‌লি-কু",     bangla:"সে ধ্বংস করে/করবে" },
  { arabic:"يُهْلِكُونَ",    pro:"ইয়ুহ্‌লি-কূ-না",   bangla:"তারা ধ্বংস করে/করবে" },
],
    command:[
      { arabic:"أَهْلِكْ",     pro:"আহ্‌লিক্",       bangla:"ধ্বংস করো (তুমি)" },
      { arabic:"أَهْلِكُوا",   pro:"আহ্‌লি-কূ",      bangla:"ধ্বংস করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُهْلِك",       pro:"মুহ্‌লিক",        bangla:"যিনি ধ্বংস করেন" },
    ],
    passive:[
      { arabic:"مُهْلَك",     pro:"মুহ্‌লাক",         bangla:"যা ধ্বংস করা হয়" },
    ]
  }
},
{ id:221, arabic:"اِفْتَرَى", pro:"ইফতা-রা", bangla:"মিথ্যা রচনা করা", english:"fabricated a lie", count:50, cat:"cat2",
  root:"ف ر ي",form:"ফর্ম - VIII",
  forms: {
    past: [
  { arabic:"اِفْتَرَيْتُ",     pro:"ইফতারাই-তু",      bangla:"আমি মিথ্যা রচনা করেছি" },
  { arabic:"اِفْتَرَيْنَا",    pro:"ইফতারাই-না",      bangla:"আমরা মিথ্যা রচনা করেছি" },
  { arabic:"اِفْتَرَيْتَ",     pro:"ইফতারাই-তা",      bangla:"তুমি মিথ্যা রচনা করেছো" },
  { arabic:"اِفْتَرَيْتُمْ",   pro:"ইফতারাই-তুম",     bangla:"তোমরা মিথ্যা রচনা করেছো" },
  { arabic:"اِفْتَرَى",        pro:"ইফতা-রা",         bangla:"সে মিথ্যা রচনা করেছে" },
  { arabic:"اِفْتَرَوْا",      pro:"ইফতারা-ও",        bangla:"তারা মিথ্যা রচনা করেছে" },
],
present: [
  { arabic:"أَفْتَرِي",     pro:"আফতা-রি",         bangla:"আমি মিথ্যা রচনা করি/করবো" },
  { arabic:"نَفْتَرِي",     pro:"নাফতা-রি",        bangla:"আমরা মিথ্যা রচনা করি/করবো" },
  { arabic:"تَفْتَرِي",     pro:"তাফতা-রি",        bangla:"তুমি মিথ্যা রচনা করো/করবে" },
  { arabic:"تَفْتَرُونَ",   pro:"তাফতা-রু-না",     bangla:"তোমরা মিথ্যা রচনা করো/করবে" },
  { arabic:"يَفْتَرِي",     pro:"ইয়াফতা-রি",      bangla:"সে মিথ্যা রচনা করে/করবে" },
  { arabic:"يَفْتَرُونَ",   pro:"ইয়াফতা-রু-না",   bangla:"তারা মিথ্যা রচনা করে/করবে" },
],
    command:[
      { arabic:"اِفْتَرِ",     pro:"ইফতা-রি",     bangla:"মিথ্যা রচনা করো (তুমি)" },
      { arabic:"اِفْتَرُوا",   pro:"ইফতা-রু",     bangla:"মিথ্যা রচনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُفْتَرٍ",       pro:"মুফতা-রিন",       bangla:"যিনি মিথ্যা রচনা করেন" },
    ],
    passive:[
      { arabic:"مُفْتَرًى",    pro:"মুফতা-রান",       bangla:"যা মিথ্যা রচিত হয়" },
    ]
  }
},

{ id:222, arabic:"زَادَ", pro:"যা-দা", bangla:"বৃদ্ধি করা", english:"increased", count:49, cat:"cat2",
  root:"ز ي د",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"زِدْتُ",     pro:"যিদ্‌-তু",     bangla:"আমি বৃদ্ধি করেছি" },
  { arabic:"زِدْنَا",    pro:"যিদ্‌-না",     bangla:"আমরা বৃদ্ধি করেছি" },
  { arabic:"زِدْتَ",     pro:"যিদ্‌-তা",     bangla:"তুমি বৃদ্ধি করেছো" },
  { arabic:"زِدْتُمْ",   pro:"যিদ্‌-তুম",    bangla:"তোমরা বৃদ্ধি করেছো" },
  { arabic:"زَادَ",      pro:"যা-দা",       bangla:"সে বৃদ্ধি করেছে" },
  { arabic:"زَادُوا",    pro:"যা-দু",       bangla:"তারা বৃদ্ধি করেছে" },
],
present: [
  { arabic:"أَزِيدُ",     pro:"আযি-দু",        bangla:"আমি বৃদ্ধি করি/করবো" },
  { arabic:"نَزِيدُ",     pro:"নাযি-দু",       bangla:"আমরা বৃদ্ধি করি/করবো" },
  { arabic:"تَزِيدُ",     pro:"তাযি-দু",       bangla:"তুমি বৃদ্ধি করো/করবে" },
  { arabic:"تَزِيدُونَ",  pro:"তাযি-দূ-না",    bangla:"তোমরা বৃদ্ধি করো/করবে" },
  { arabic:"يَزِيدُ",     pro:"ইয়াযি-দু",     bangla:"সে বৃদ্ধি করে/করবে" },
  { arabic:"يَزِيدُونَ",  pro:"ইয়াযি-দূ-না",  bangla:"তারা বৃদ্ধি করে/করবে" },
],
    command:[
      { arabic:"زِدْ",     pro:"যিদ্",       bangla:"বৃদ্ধি করো (তুমি)" },
      { arabic:"زِيدُوا",  pro:"যী-দু",      bangla:"বৃদ্ধি করো (তোমরা)" },
    ],
    active:[
      { arabic:"زَائِد",       pro:"যা-য়িদ",       bangla:"যিনি বৃদ্ধি করেন" },
    ],
    passive:[
      { arabic:"مَزِيد",     pro:"মাযীদ",         bangla:"যা বৃদ্ধি করা হয়" },
    ]
  }
},

{ id:223, arabic:"عَقَلَ", pro:"আ-কা-লা", bangla:"বোঝা", english:"understood", count:49, cat:"cat2",
  root:"ع ق ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"عَقَلْتُ",     pro:"আকাল্‌-তু",     bangla:"আমি বুঝেছি" },
  { arabic:"عَقَلْنَا",    pro:"আকাল্‌-না",     bangla:"আমরা বুঝেছি" },
  { arabic:"عَقَلْتَ",     pro:"আকাল্‌-তা",     bangla:"তুমি বুঝেছো" },
  { arabic:"عَقَلْتُمْ",   pro:"আকাল্‌-তুম",    bangla:"তোমরা বুঝেছো" },
  { arabic:"عَقَلَ",       pro:"আ-কা-লা",       bangla:"সে বুঝেছে" },
  { arabic:"عَقَلُوا",     pro:"আ-কা-লু",       bangla:"তারা বুঝেছে" },
],
present: [
  { arabic:"أَعْقِلُ",     pro:"আ'ক্বি-লু",      bangla:"আমি বুঝি/বুঝবো" },
  { arabic:"نَعْقِلُ",     pro:"না'ক্বি-লু",     bangla:"আমরা বুঝি/বুঝবো" },
  { arabic:"تَعْقِلُ",     pro:"তা'ক্বি-লু",     bangla:"তুমি বোঝো/বুঝবে" },
  { arabic:"تَعْقِلُونَ",  pro:"তা'ক্বি-লূ-না",  bangla:"তোমরা বোঝো/বুঝবে" },
  { arabic:"يَعْقِلُ",     pro:"ইয়া'ক্বি-লু",   bangla:"সে বোঝে/বুঝবে" },
  { arabic:"يَعْقِلُونَ",  pro:"ইয়া'ক্বি-লূ-না", bangla:"তারা বোঝে/বুঝবে" },
],
    command:[
      { arabic:"اِعْقِلْ",     pro:"ই'ক্বিল্",     bangla:"বোঝো (তুমি)" },
      { arabic:"اِعْقِلُوا",   pro:"ই'ক্বি-লু",    bangla:"বোঝো (তোমরা)" },
    ],
    active:[
      { arabic:"عَاقِل",       pro:"আ-ক্বিল",       bangla:"যিনি বোঝেন" },
    ],
    passive:[
      { arabic:"مَعْقُول",   pro:"মা'ক্বূল",       bangla:"যা বোঝানো হয়" },
    ]
  }
},

{ id:224, arabic:"كَتَبَ", pro:"কা-তা-বা", bangla:"লেখা, দরজ করা", english:"wrote", count:49, cat:"cat2",
  root:"ك ت ب",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"كَتَبْتُ",     pro:"কাতাব্‌-তু",     bangla:"আমি লিখেছি" },
  { arabic:"كَتَبْنَا",    pro:"কাতাব্‌-না",     bangla:"আমরা লিখেছি" },
  { arabic:"كَتَبْتَ",     pro:"কাতাব্‌-তা",     bangla:"তুমি লিখেছো" },
  { arabic:"كَتَبْتُمْ",   pro:"কাতাব্‌-তুম",    bangla:"তোমরা লিখেছো" },
  { arabic:"كَتَبَ",       pro:"কা-তা-বা",       bangla:"সে লিখেছে" },
  { arabic:"كَتَبُوا",     pro:"কা-তা-বু",       bangla:"তারা লিখেছে" },
],
present: [
  { arabic:"أَكْتُبُ",     pro:"আক্‌তু-বু",       bangla:"আমি লিখি/লিখবো" },
  { arabic:"نَكْتُبُ",     pro:"নাক্‌তু-বু",      bangla:"আমরা লিখি/লিখবো" },
  { arabic:"تَكْتُبُ",     pro:"তাক্‌তু-বু",      bangla:"তুমি লেখো/লিখবে" },
  { arabic:"تَكْتُبُونَ",  pro:"তাক্‌তু-বূ-না",   bangla:"তোমরা লেখো/লিখবে" },
  { arabic:"يَكْتُبُ",     pro:"ইয়াক্‌তু-বু",    bangla:"সে লেখে/লিখবে" },
  { arabic:"يَكْتُبُونَ",  pro:"ইয়াক্‌তু-বূ-না",  bangla:"তারা লেখে/লিখবে" },
],
    command:[
      { arabic:"اُكْتُبْ",     pro:"উক্‌তুব্",     bangla:"লেখো (তুমি)" },
      { arabic:"اُكْتُبُوا",   pro:"উক্‌তু-বু",    bangla:"লেখো (তোমরা)" },
    ],
    active:[
      { arabic:"كَاتِب",       pro:"কা-তিব",        bangla:"যিনি লেখেন" },
    ],
    passive:[
      { arabic:"مَكْتُوب",   pro:"মাক্‌তূব",       bangla:"যা লেখা হয়" },
    ]
  }
},

{ id:225, arabic:"ظَنَّ", pro:"যান্না", bangla:"ধারণা করা", english:"assumed/thought", count:47, cat:"cat2",
  root:"ظ ن ن",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"ظَنَنْتُ",     pro:"যানান্‌-তু",     bangla:"আমি ধারণা করেছি" },
  { arabic:"ظَنَنَّا",     pro:"যানান্‌-না",     bangla:"আমরা ধারণা করেছি" },
  { arabic:"ظَنَنْتَ",     pro:"যানান্‌-তা",     bangla:"তুমি ধারণা করেছো" },
  { arabic:"ظَنَنْتُمْ",   pro:"যানান্‌-তুম",    bangla:"তোমরা ধারণা করেছো" },
  { arabic:"ظَنَّ",        pro:"যান্না",         bangla:"সে ধারণা করেছে" },
  { arabic:"ظَنُّوا",      pro:"যান্নু",         bangla:"তারা ধারণা করেছে" },
],
present: [
  { arabic:"أَظُنُّ",      pro:"আযুন্নু",        bangla:"আমি ধারণা করি/করবো" },
  { arabic:"نَظُنُّ",      pro:"নাযুন্নু",       bangla:"আমরা ধারণা করি/করবো" },
  { arabic:"تَظُنُّ",      pro:"তাযুন্নু",       bangla:"তুমি ধারণা করো/করবে" },
  { arabic:"تَظُنُّونَ",   pro:"তাযুন্নূ-না",    bangla:"তোমরা ধারণা করো/করবে" },
  { arabic:"يَظُنُّ",      pro:"ইয়াযুন্নু",     bangla:"সে ধারণা করে/করবে" },
  { arabic:"يَظُنُّونَ",   pro:"ইয়াযুন্নূ-না",  bangla:"তারা ধারণা করে/করবে" },
],
    command:[
      { arabic:"ظُنَّ",     pro:"যুন্না",      bangla:"ধারণা করো (তুমি)" },
      { arabic:"ظُنُّوا",   pro:"যুন্নু",      bangla:"ধারণা করো (তোমরা)" },
    ],
    active:[
      { arabic:"ظَانّ",       pro:"যা-ন্ন",       bangla:"যিনি ধারণা করেন" },
    ],
    passive:[
      { arabic:"مَظْنُون",  pro:"মাযনূন",        bangla:"যা ধারণা করা হয়" },
    ]
  }
},
{ id:226, arabic:"شَكَرَ", pro:"শা-কা-রা", bangla:"কৃতজ্ঞতা প্রকাশ করা", english:"thanked", count:46, cat:"cat2",
  root:"ش ك ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"شَكَرْتُ",     pro:"শাকার্‌-তু",     bangla:"আমি কৃতজ্ঞতা প্রকাশ করেছি" },
  { arabic:"شَكَرْنَا",    pro:"শাকার্‌-না",     bangla:"আমরা কৃতজ্ঞতা প্রকাশ করেছি" },
  { arabic:"شَكَرْتَ",     pro:"শাকার্‌-তা",     bangla:"তুমি কৃতজ্ঞতা প্রকাশ করেছো" },
  { arabic:"شَكَرْتُمْ",   pro:"শাকার্‌-তুম",    bangla:"তোমরা কৃতজ্ঞতা প্রকাশ করেছো" },
  { arabic:"شَكَرَ",       pro:"শা-কা-রা",       bangla:"সে কৃতজ্ঞতা প্রকাশ করেছে" },
  { arabic:"شَكَرُوا",     pro:"শা-কা-রু",       bangla:"তারা কৃতজ্ঞতা প্রকাশ করেছে" },
],
present: [
  { arabic:"أَشْكُرُ",     pro:"আশ্‌কু-রু",       bangla:"আমি কৃতজ্ঞতা প্রকাশ করি/করবো" },
  { arabic:"نَشْكُرُ",     pro:"নাশ্‌কু-রু",      bangla:"আমরা কৃতজ্ঞতা প্রকাশ করি/করবো" },
  { arabic:"تَشْكُرُ",     pro:"তাশ্‌কু-রু",      bangla:"তুমি কৃতজ্ঞতা প্রকাশ করো/করবে" },
  { arabic:"تَشْكُرُونَ",  pro:"তাশ্‌কু-রূ-না",   bangla:"তোমরা কৃতজ্ঞতা প্রকাশ করো/করবে" },
  { arabic:"يَشْكُرُ",     pro:"ইয়াশ্‌কু-রু",    bangla:"সে কৃতজ্ঞতা প্রকাশ করে/করবে" },
  { arabic:"يَشْكُرُونَ",  pro:"ইয়াশ্‌কু-রূ-না",  bangla:"তারা কৃতজ্ঞতা প্রকাশ করে/করবে" },
],
    command:[
      { arabic:"اُشْكُرْ",     pro:"উশ্‌কুর্",     bangla:"কৃতজ্ঞতা প্রকাশ করো (তুমি)" },
      { arabic:"اُشْكُرُوا",   pro:"উশ্‌কু-রু",    bangla:"কৃতজ্ঞতা প্রকাশ করো (তোমরা)" },
    ],
    active:[
      { arabic:"شَاكِر",       pro:"শা-কির",        bangla:"যিনি কৃতজ্ঞতা প্রকাশ করেন" },
    ],
    passive:[
      { arabic:"مَشْكُور",   pro:"মাশকূর",         bangla:"যাকে কৃতজ্ঞতা প্রকাশ করা হয়" },
    ]
  }
},

{ id:227, arabic:"أَنْبَأَ", pro:"আন্‌বা-আ", bangla:"সংবাদ দেওয়া", english:"informed", count:46, cat:"cat2",
  root:"ن ب ا",form:"ফর্ম - II",
  forms: {
    past: [
  { arabic:"أَنْبَأْتُ",     pro:"আন্‌বাত্‌-তু",     bangla:"আমি সংবাদ দিয়েছি" },
  { arabic:"أَنْبَأْنَا",    pro:"আন্‌বাত্‌-না",     bangla:"আমরা সংবাদ দিয়েছি" },
  { arabic:"أَنْبَأْتَ",     pro:"আন্‌বাত্‌-তা",     bangla:"তুমি সংবাদ দিয়েছো" },
  { arabic:"أَنْبَأْتُمْ",   pro:"আন্‌বাত্‌-তুম",    bangla:"তোমরা সংবাদ দিয়েছো" },
  { arabic:"أَنْبَأَ",       pro:"আন্‌বা-আ",         bangla:"সে সংবাদ দিয়েছে" },
  { arabic:"أَنْبَأُوا",     pro:"আন্‌বা-উ",         bangla:"তারা সংবাদ দিয়েছে" },
],
present: [
  { arabic:"أُنْبِئُ",     pro:"উন্‌বি-উ",        bangla:"আমি সংবাদ দিই/দিবো" },
  { arabic:"نُنْبِئُ",     pro:"নুন্‌বি-উ",       bangla:"আমরা সংবাদ দিই/দিবো" },
  { arabic:"تُنْبِئُ",     pro:"তুন্‌বি-উ",       bangla:"তুমি সংবাদ দাও/দিবে" },
  { arabic:"تُنْبِئُونَ",  pro:"তুন্‌বি-উ-না",    bangla:"তোমরা সংবাদ দাও/দিবে" },
  { arabic:"يُنْبِئُ",     pro:"ইয়ুন্‌বি-উ",     bangla:"সে সংবাদ দেয়/দিবে" },
  { arabic:"يُنْبِئُونَ",  pro:"ইয়ুন্‌বি-উ-না",  bangla:"তারা সংবাদ দেয়/দিবে" },
],
    command:[
      { arabic:"أَنْبِئْ",     pro:"আন্‌বি",       bangla:"সংবাদ দাও (তুমি)" },
      { arabic:"أَنْبِئُوا",   pro:"আন্‌বি-উ",     bangla:"সংবাদ দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْبِئ",       pro:"মুন্‌বি",        bangla:"যিনি সংবাদ দেন" },
    ],
    passive:[
      { arabic:"مُنْبَأ",     pro:"মুন্‌বা",         bangla:"যাকে সংবাদ দেওয়া হয়" },
    ]
  }
},

{ id:228, arabic:"حَكَمَ", pro:"হা-কা-মা", bangla:"বিচার করা, মীমাংসা করা", english:"judged", count:45, cat:"cat2",
  root:"ح ك م",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"حَكَمْتُ",     pro:"হাকাম্‌-তু",     bangla:"আমি বিচার করেছি" },
  { arabic:"حَكَمْنَا",    pro:"হাকাম্‌-না",     bangla:"আমরা বিচার করেছি" },
  { arabic:"حَكَمْتَ",     pro:"হাকাম্‌-তা",     bangla:"তুমি বিচার করেছো" },
  { arabic:"حَكَمْتُمْ",   pro:"হাকাম্‌-তুম",    bangla:"তোমরা বিচার করেছো" },
  { arabic:"حَكَمَ",       pro:"হা-কা-মা",       bangla:"সে বিচার করেছে" },
  { arabic:"حَكَمُوا",     pro:"হা-কা-মু",       bangla:"তারা বিচার করেছে" },
],
present: [
  { arabic:"أَحْكُمُ",     pro:"আহ্‌কু-মু",       bangla:"আমি বিচার করি/করবো" },
  { arabic:"نَحْكُمُ",     pro:"নাহ্‌কু-মু",      bangla:"আমরা বিচার করি/করবো" },
  { arabic:"تَحْكُمُ",     pro:"তাহ্‌কু-মু",      bangla:"তুমি বিচার করো/করবে" },
  { arabic:"تَحْكُمُونَ",  pro:"তাহ্‌কু-মূ-না",   bangla:"তোমরা বিচার করো/করবে" },
  { arabic:"يَحْكُمُ",     pro:"ইয়াহ্‌কু-মু",    bangla:"সে বিচার করে/করবে" },
  { arabic:"يَحْكُمُونَ",  pro:"ইয়াহ্‌কু-মূ-না",  bangla:"তারা বিচার করে/করবে" },
],
    command:[
      { arabic:"اُحْكُمْ",     pro:"উহ্‌কুম্",     bangla:"বিচার করো (তুমি)" },
      { arabic:"اُحْكُمُوا",   pro:"উহ্‌কু-মু",    bangla:"বিচার করো (তোমরা)" },
    ],
    active:[
      { arabic:"حَاكِم",       pro:"হা-কিম",        bangla:"যিনি বিচার করেন" },
    ],
    passive:[
      { arabic:"مَحْكُوم",   pro:"মাহকূম",         bangla:"যার বিচার করা হয়" },
    ]
  }
},

{ id:229, arabic:"وَذَرَ", pro:"ওয়া-যা-রা", bangla:"ত্যাগ করা, ছেড়ে দেওয়া", english:"left/forsook", count:45, cat:"cat2",
  root:"و ذ ر",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"وَذَرْتُ",     pro:"ওয়াযার্‌-তু",     bangla:"আমি ত্যাগ করেছি" },
  { arabic:"وَذَرْنَا",    pro:"ওয়াযার্‌-না",     bangla:"আমরা ত্যাগ করেছি" },
  { arabic:"وَذَرْتَ",     pro:"ওয়াযার্‌-তা",     bangla:"তুমি ত্যাগ করেছো" },
  { arabic:"وَذَرْتُمْ",   pro:"ওয়াযার্‌-তুম",    bangla:"তোমরা ত্যাগ করেছো" },
  { arabic:"وَذَرَ",       pro:"ওয়া-যা-রা",       bangla:"সে ত্যাগ করেছে" },
  { arabic:"وَذَرُوا",     pro:"ওয়া-যা-রু",       bangla:"তারা ত্যাগ করেছে" },
],
present: [
  { arabic:"أَذَرُ",     pro:"আ-যা-রু",        bangla:"আমি ত্যাগ করি/করবো" },
  { arabic:"نَذَرُ",     pro:"না-যা-রু",       bangla:"আমরা ত্যাগ করি/করবো" },
  { arabic:"تَذَرُ",     pro:"তা-যা-রু",       bangla:"তুমি ত্যাগ করো/করবে" },
  { arabic:"تَذَرُونَ",  pro:"তা-যা-রূ-না",    bangla:"তোমরা ত্যাগ করো/করবে" },
  { arabic:"يَذَرُ",     pro:"ইয়া-যা-রু",     bangla:"সে ত্যাগ করে/করবে" },
  { arabic:"يَذَرُونَ",  pro:"ইয়া-যা-রূ-না",   bangla:"তারা ত্যাগ করে/করবে" },
],
    command:[
      { arabic:"ذَرْ",     pro:"যার্",       bangla:"ত্যাগ করো (তুমি)" },
      { arabic:"ذَرُوا",   pro:"যা-রু",      bangla:"ত্যাগ করো (তোমরা)" },
    ],
    active:[
      { arabic:"وَاذِر",       pro:"ওয়া-যির",       bangla:"যিনি ত্যাগ করেন" },
    ],
    passive:[
      { arabic:"مَوْذُور",   pro:"মাওযূর",         bangla:"যা ত্যাগ করা হয়" },
    ]
  }
},

{ id:230, arabic:"حَسِبَ", pro:"হা-সি-বা", bangla:"ধারণা করা, মনে করা", english:"thought/reckoned", count:44, cat:"cat2",
  root:"ح س ب",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"حَسِبْتُ",     pro:"হাসিব্‌-তু",     bangla:"আমি ধারণা করেছি" },
  { arabic:"حَسِبْنَا",    pro:"হাসিব্‌-না",     bangla:"আমরা ধারণা করেছি" },
  { arabic:"حَسِبْتَ",     pro:"হাসিব্‌-তা",     bangla:"তুমি ধারণা করেছো" },
  { arabic:"حَسِبْتُمْ",   pro:"হাসিব্‌-তুম",    bangla:"তোমরা ধারণা করেছো" },
  { arabic:"حَسِبَ",       pro:"হা-সি-বা",       bangla:"সে ধারণা করেছে" },
  { arabic:"حَسِبُوا",     pro:"হা-সি-বু",       bangla:"তারা ধারণা করেছে" },
],
present: [
  { arabic:"أَحْسَبُ",     pro:"আহ্‌সা-বু",       bangla:"আমি ধারণা করি/করবো" },
  { arabic:"نَحْسَبُ",     pro:"নাহ্‌সা-বু",      bangla:"আমরা ধারণা করি/করবো" },
  { arabic:"تَحْسَبُ",     pro:"তাহ্‌সা-বু",      bangla:"তুমি ধারণা করো/করবে" },
  { arabic:"تَحْسَبُونَ",  pro:"তাহ্‌সা-বূ-না",   bangla:"তোমরা ধারণা করো/করবে" },
  { arabic:"يَحْسَبُ",     pro:"ইয়াহ্‌সা-বু",    bangla:"সে ধারণা করে/করবে" },
  { arabic:"يَحْسَبُونَ",  pro:"ইয়াহ্‌সা-বূ-না",  bangla:"তারা ধারণা করে/করবে" },
],
    command:[
      { arabic:"اِحْسَبْ",     pro:"ইহ্‌সাব্",     bangla:"ধারণা করো (তুমি)" },
      { arabic:"اِحْسَبُوا",   pro:"ইহ্‌সা-বু",    bangla:"ধারণা করো (তোমরা)" },
    ],
    active:[
      { arabic:"حَاسِب",       pro:"হা-সিব",        bangla:"যিনি ধারণা করেন" },
    ],
    passive:[
      { arabic:"مَحْسُوب",   pro:"মাহসূব",         bangla:"যা ধারণা করা হয়" },
    ]
  }
},
{ id:231, arabic:"شَهِدَ", pro:"শা-হি-দা", bangla:"সাক্ষ্য দেওয়া", english:"testified/witnessed", count:44, cat:"cat2",
  root:"ش ه د",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"شَهِدْتُ",     pro:"শাহিদ্‌-তু",     bangla:"আমি সাক্ষ্য দিয়েছি" },
  { arabic:"شَهِدْنَا",    pro:"শাহিদ্‌-না",     bangla:"আমরা সাক্ষ্য দিয়েছি" },
  { arabic:"شَهِدْتَ",     pro:"শাহিদ্‌-তা",     bangla:"তুমি সাক্ষ্য দিয়েছো" },
  { arabic:"شَهِدْتُمْ",   pro:"শাহিদ্‌-তুম",    bangla:"তোমরা সাক্ষ্য দিয়েছো" },
  { arabic:"شَهِدَ",       pro:"শা-হি-দা",       bangla:"সে সাক্ষ্য দিয়েছে" },
  { arabic:"شَهِدُوا",     pro:"শা-হি-দু",       bangla:"তারা সাক্ষ্য দিয়েছে" },
],
present: [
  { arabic:"أَشْهَدُ",     pro:"আশ্‌হা-দু",       bangla:"আমি সাক্ষ্য দিই/দিবো" },
  { arabic:"نَشْهَدُ",     pro:"নাশ্‌হা-দু",      bangla:"আমরা সাক্ষ্য দিই/দিবো" },
  { arabic:"تَشْهَدُ",     pro:"তাশ্‌হা-দু",      bangla:"তুমি সাক্ষ্য দাও/দিবে" },
  { arabic:"تَشْهَدُونَ",  pro:"তাশ্‌হা-দূ-না",   bangla:"তোমরা সাক্ষ্য দাও/দিবে" },
  { arabic:"يَشْهَدُ",     pro:"ইয়াশ্‌হা-দু",    bangla:"সে সাক্ষ্য দেয়/দিবে" },
  { arabic:"يَشْهَدُونَ",  pro:"ইয়াশ্‌হা-দূ-না",  bangla:"তারা সাক্ষ্য দেয়/দিবে" },
],
    command:[
      { arabic:"اِشْهَدْ",     pro:"ইশ্‌হাদ্",     bangla:"সাক্ষ্য দাও (তুমি)" },
      { arabic:"اِشْهَدُوا",   pro:"ইশ্‌হা-দু",    bangla:"সাক্ষ্য দাও (তোমরা)" },
    ],
    active:[
      { arabic:"شَاهِد",       pro:"শা-হিদ",        bangla:"যিনি সাক্ষ্য দেন" },
    ],
    passive:[
      { arabic:"مَشْهُود",   pro:"মাশহূদ",         bangla:"যার সাক্ষ্য দেওয়া হয়" },
    ]
  }
},

{ id:232, arabic:"مَلَكَ", pro:"মা-লা-কা", bangla:"মালিক হওয়া, ক্ষমতা রাখা", english:"possessed/owned", count:44, cat:"cat2",
  root:"م ل ك",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"مَلَكْتُ",     pro:"মালাক্‌-তু",     bangla:"আমি মালিক হয়েছি" },
  { arabic:"مَلَكْنَا",    pro:"মালাক্‌-না",     bangla:"আমরা মালিক হয়েছি" },
  { arabic:"مَلَكْتَ",     pro:"মালাক্‌-তা",     bangla:"তুমি মালিক হয়েছো" },
  { arabic:"مَلَكْتُمْ",   pro:"মালাক্‌-তুম",    bangla:"তোমরা মালিক হয়েছো" },
  { arabic:"مَلَكَ",       pro:"মা-লা-কা",       bangla:"সে মালিক হয়েছে" },
  { arabic:"مَلَكُوا",     pro:"মা-লা-কু",       bangla:"তারা মালিক হয়েছে" },
],
present: [
  { arabic:"أَمْلِكُ",     pro:"আম্‌লি-কু",       bangla:"আমি মালিক হই/হবো" },
  { arabic:"نَمْلِكُ",     pro:"নাম্‌লি-কু",      bangla:"আমরা মালিক হই/হবো" },
  { arabic:"تَمْلِكُ",     pro:"তাম্‌লি-কু",      bangla:"তুমি মালিক হও/হবে" },
  { arabic:"تَمْلِكُونَ",  pro:"তাম্‌লি-কূ-না",   bangla:"তোমরা মালিক হও/হবে" },
  { arabic:"يَمْلِكُ",     pro:"ইয়াম্‌লি-কু",    bangla:"সে মালিক হয়/হবে" },
  { arabic:"يَمْلِكُونَ",  pro:"ইয়াম্‌লি-কূ-না",  bangla:"তারা মালিক হয়/হবে" },
],
    command:[
      { arabic:"اِمْلِكْ",     pro:"ইম্‌লিক্",     bangla:"মালিক হও (তুমি)" },
      { arabic:"اِمْلِكُوا",   pro:"ইম্‌লি-কু",    bangla:"মালিক হও (তোমরা)" },
    ],
    active:[
      { arabic:"مَالِك",       pro:"মা-লিক",        bangla:"যিনি মালিক হন" },
    ],
    passive:[
      { arabic:"مَمْلُوك",   pro:"মামলূক",         bangla:"যা মালিকানাধীন হয়" },
    ]
  }
},

{ id:233, arabic:"نَادَى", pro:"না-দা", bangla:"ডাকা", english:"called out", count:44, cat:"cat2",
  root:"ن د و",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"نَادَيْتُ",     pro:"নাদাই-তু",      bangla:"আমি ডেকেছি" },
  { arabic:"نَادَيْنَا",    pro:"নাদাই-না",      bangla:"আমরা ডেকেছি" },
  { arabic:"نَادَيْتَ",     pro:"নাদাই-তা",      bangla:"তুমি ডেকেছো" },
  { arabic:"نَادَيْتُمْ",   pro:"নাদাই-তুম",     bangla:"তোমরা ডেকেছো" },
  { arabic:"نَادَى",        pro:"না-দা",         bangla:"সে ডেকেছে" },
  { arabic:"نَادَوْا",      pro:"না-দাও",        bangla:"তারা ডেকেছে" },
],
present: [
  { arabic:"أُنَادِي",     pro:"উনা-দি",        bangla:"আমি ডাকি/ডাকবো" },
  { arabic:"نُنَادِي",     pro:"নুনা-দি",       bangla:"আমরা ডাকি/ডাকবো" },
  { arabic:"تُنَادِي",     pro:"তুনা-দি",       bangla:"তুমি ডাকো/ডাকবে" },
  { arabic:"تُنَادُونَ",   pro:"তুনা-দূ-না",    bangla:"তোমরা ডাকো/ডাকবে" },
  { arabic:"يُنَادِي",     pro:"ইয়ুনা-দি",     bangla:"সে ডাকে/ডাকবে" },
  { arabic:"يُنَادُونَ",   pro:"ইয়ুনা-দূ-না",  bangla:"তারা ডাকে/ডাকবে" },
],
    command:[
      { arabic:"نَادِ",     pro:"না-দি",       bangla:"ডাকো (তুমি)" },
      { arabic:"نَادُوا",   pro:"না-দু",       bangla:"ডাকো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنَادٍ",       pro:"মুনা-দিন",      bangla:"যিনি ডাকেন" },
    ],
    passive:[
      { arabic:"مُنَادًى",    pro:"মুনা-দান",       bangla:"যাকে ডাকা হয়" },
    ]
  }
},

{ id:234, arabic:"أَنْذَرَ", pro:"আন্‌যা-রা", bangla:"সতর্ক করা", english:"warned", count:44, cat:"cat2",
  root:"ن ذ ر",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَنْذَرْتُ",     pro:"আন্‌যার্‌-তু",     bangla:"আমি সতর্ক করেছি" },
  { arabic:"أَنْذَرْنَا",    pro:"আন্‌যার্‌-না",     bangla:"আমরা সতর্ক করেছি" },
  { arabic:"أَنْذَرْتَ",     pro:"আন্‌যার্‌-তা",     bangla:"তুমি সতর্ক করেছো" },
  { arabic:"أَنْذَرْتُمْ",   pro:"আন্‌যার্‌-তুম",    bangla:"তোমরা সতর্ক করেছো" },
  { arabic:"أَنْذَرَ",       pro:"আন্‌যা-রা",        bangla:"সে সতর্ক করেছে" },
  { arabic:"أَنْذَرُوا",     pro:"আন্‌যা-রু",        bangla:"তারা সতর্ক করেছে" },
],
present: [
  { arabic:"أُنْذِرُ",     pro:"উন্‌যি-রু",       bangla:"আমি সতর্ক করি/করবো" },
  { arabic:"نُنْذِرُ",     pro:"নুন্‌যি-রু",      bangla:"আমরা সতর্ক করি/করবো" },
  { arabic:"تُنْذِرُ",     pro:"তুন্‌যি-রু",      bangla:"তুমি সতর্ক করো/করবে" },
  { arabic:"تُنْذِرُونَ",  pro:"তুন্‌যি-রূ-না",   bangla:"তোমরা সতর্ক করো/করবে" },
  { arabic:"يُنْذِرُ",     pro:"ইয়ুন্‌যি-রু",    bangla:"সে সতর্ক করে/করবে" },
  { arabic:"يُنْذِرُونَ",  pro:"ইয়ুন্‌যি-রূ-না",  bangla:"তারা সতর্ক করে/করবে" },
],
    command:[
      { arabic:"أَنْذِرْ",     pro:"আন্‌যির্",     bangla:"সতর্ক করো (তুমি)" },
      { arabic:"أَنْذِرُوا",   pro:"আন্‌যি-রু",    bangla:"সতর্ক করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْذِر",       pro:"মুন্‌যির",       bangla:"যিনি সতর্ক করেন" },
    ],
    passive:[
      { arabic:"مُنْذَر",     pro:"মুন্‌যার",        bangla:"যাকে সতর্ক করা হয়" },
    ]
  }
},

{ id:235, arabic:"أَدْخَلَ", pro:"আদ্‌খা-লা", bangla:"প্রবেশ করানো", english:"caused to enter", count:42, cat:"cat2",
  root:"د خ ل",form:"ফর্ম - IV",
  forms: {
    past: [
  { arabic:"أَدْخَلْتُ",     pro:"আদ্‌খাল্‌-তু",     bangla:"আমি প্রবেশ করিয়েছি" },
  { arabic:"أَدْخَلْنَا",    pro:"আদ্‌খাল্‌-না",     bangla:"আমরা প্রবেশ করিয়েছি" },
  { arabic:"أَدْخَلْتَ",     pro:"আদ্‌খাল্‌-তা",     bangla:"তুমি প্রবেশ করিয়েছো" },
  { arabic:"أَدْخَلْتُمْ",   pro:"আদ্‌খাল্‌-তুম",    bangla:"তোমরা প্রবেশ করিয়েছো" },
  { arabic:"أَدْخَلَ",       pro:"আদ্‌খা-লা",        bangla:"সে প্রবেশ করিয়েছে" },
  { arabic:"أَدْخَلُوا",     pro:"আদ্‌খা-লু",        bangla:"তারা প্রবেশ করিয়েছে" },
],
present: [
  { arabic:"أُدْخِلُ",     pro:"উদ্‌খি-লু",       bangla:"আমি প্রবেশ করাই/করাবো" },
  { arabic:"نُدْخِلُ",     pro:"নুদ্‌খি-লু",      bangla:"আমরা প্রবেশ করাই/করাবো" },
  { arabic:"تُدْخِلُ",     pro:"তুদ্‌খি-লু",      bangla:"তুমি প্রবেশ করাও/করাবে" },
  { arabic:"تُدْخِلُونَ",  pro:"তুদ্‌খি-লূ-না",   bangla:"তোমরা প্রবেশ করাও/করাবে" },
  { arabic:"يُدْخِلُ",     pro:"ইয়ুদ্‌খি-লু",    bangla:"সে প্রবেশ করায়/করাবে" },
  { arabic:"يُدْخِلُونَ",  pro:"ইয়ুদ্‌খি-লূ-না",  bangla:"তারা প্রবেশ করায়/করাবে" },
],
    command:[
      { arabic:"أَدْخِلْ",     pro:"আদ্‌খিল্",     bangla:"প্রবেশ করাও (তুমি)" },
      { arabic:"أَدْخِلُوا",   pro:"আদ্‌খি-লু",    bangla:"প্রবেশ করাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُدْخِل",       pro:"মুদ্‌খিল",       bangla:"যিনি প্রবেশ করান" },
    ],
    passive:[
      { arabic:"مُدْخَل",     pro:"মুদ্‌খাল",        bangla:"যা প্রবেশ করানো হয়" },
    ]
  }
},
{ id:236, arabic:"سَبَّحَ", pro:"সাব-বা-হা", bangla:"তাসবীহ করা, প্রশংসা করা", english:"glorified", count:42, cat:"cat2",
  root:"س ب ح",form:"ফর্ম - II",
forms: {
  past: [
    { arabic:"سَبَّحْتُ",      pro:"সাব-বাহ-তু",      bangla:"আমি প্রশংসা করেছি" },
    { arabic:"سَبَّحْنَا",     pro:"সাব-বাহ-না",      bangla:"আমরা প্রশংসা করেছি" },
    { arabic:"سَبَّحْتَ",      pro:"সাব-বাহ-তা",      bangla:"তুমি প্রশংসা করেছ" },
    { arabic:"سَبَّحْتُمْ",    pro:"সাব-বাহ-তুম",     bangla:"তোমরা প্রশংসা করেছ" },
    { arabic:"سَبَّحَ",        pro:"সাব-বা-হা",       bangla:"সে প্রশংসা করেছে" },
    { arabic:"سَبَّحُوا",      pro:"সাব-বা-হূ",       bangla:"তারা প্রশংসা করেছে" },
  ],
  present: [
    { arabic:"أُسَبِّحُ",      pro:"উ-সাব-বি-হু",      bangla:"আমি প্রশংসা করি/করব" },
    { arabic:"نُسَبِّحُ",      pro:"নু-সাব-বি-হু",     bangla:"আমরা প্রশংসা করি/করব" },
    { arabic:"تُسَبِّحُ",      pro:"তু-সাব-বি-হু",     bangla:"তুমি প্রশংসা করো/করবে" },
    { arabic:"تُسَبِّحُونَ",   pro:"তু-সাব-বি-হূ-না",  bangla:"তোমরা প্রশংসা করো/করবে" },
    { arabic:"يُسَبِّحُ",      pro:"ইউ-সাব-বি-হু",     bangla:"সে প্রশংসা করে/করবে" },
    { arabic:"يُسَبِّحُونَ",   pro:"ইউ-সাব-বি-হূ-না",  bangla:"তারা প্রশংসা করে/করবে" },
  ],
  command:[
    { arabic:"سَبِّحْ",        pro:"সাব-বিহ",          bangla:"প্রশংসা করো (তুমি)" },
    { arabic:"سَبِّحُوا",      pro:"সাব-বি-হূ",        bangla:"প্রশংসা করো (তোমরা)" },
  ],
  active:[
    { arabic:"مُسَبِّح",       pro:"মু-সাব-বিহ",       bangla:"যিনি প্রশংসা করেন" },
  ],
  passive:[
    { arabic:"مُسَبَّح",       pro:"মু-সাব-বাহ",       bangla:"যার প্রশংসা করা হয়" },
  ]
}
},
{ id:237, arabic:"اِسْتَطَاعَ", pro:"ইস্তাতা-আ", bangla:"পারা, সক্ষম হওয়া", english:"was able to", count:42, cat:"cat2",
  root:"ط و ع",form:"ফর্ম - X",
  forms: {
    past: [
  { arabic:"اِسْتَطَعْتُ",     pro:"ইস্তাতা'‌-তু",     bangla:"আমি পেরেছি" },
  { arabic:"اِسْتَطَعْنَا",    pro:"ইস্তাতা'‌-না",     bangla:"আমরা পেরেছি" },
  { arabic:"اِسْتَطَعْتَ",     pro:"ইস্তাতা'‌-তা",     bangla:"তুমি পেরেছো" },
  { arabic:"اِسْتَطَعْتُمْ",   pro:"ইস্তাতা'‌-তুম",    bangla:"তোমরা পেরেছো" },
  { arabic:"اِسْتَطَاعَ",      pro:"ইস্তাতা-আ",        bangla:"সে পেরেছে" },
  { arabic:"اِسْتَطَاعُوا",    pro:"ইস্তাতা-উ",        bangla:"তারা পেরেছে" },
],
present: [
  { arabic:"أَسْتَطِيعُ",     pro:"আস্তাতি-উ",        bangla:"আমি পারি/পারবো" },
  { arabic:"نَسْتَطِيعُ",     pro:"নাস্তাতি-উ",       bangla:"আমরা পারি/পারবো" },
  { arabic:"تَسْتَطِيعُ",     pro:"তাস্তাতি-উ",       bangla:"তুমি পারো/পারবে" },
  { arabic:"تَسْتَطِيعُونَ",  pro:"তাস্তাতি-উ-না",    bangla:"তোমরা পারো/পারবে" },
  { arabic:"يَسْتَطِيعُ",     pro:"ইয়াস্তাতি-উ",     bangla:"সে পারে/পারবে" },
  { arabic:"يَسْتَطِيعُونَ",  pro:"ইয়াস্তাতি-উ-না",   bangla:"তারা পারে/পারবে" },
],
    command:[
      { arabic:"اِسْتَطِعْ",     pro:"ইস্তাতি'",      bangla:"পারো (তুমি)" },
      { arabic:"اِسْتَطِيعُوا",  pro:"ইস্তাতি-উ",     bangla:"পারো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَطِيع",       pro:"মুস্তাতি-উ",       bangla:"যিনি পারেন" },
    ],
    passive:[
      { arabic:"مُسْتَطَاع",     pro:"মুস্তাতা-আ",       bangla:"যা পারা হয়" },
    ]
  }
},

{ id:238, arabic:"حَمَلَ", pro:"হা-মা-লা", bangla:"বহন করা, চাপিয়ে দেওয়া", english:"carried", count:41, cat:"cat2",
  root:"ح م ل",form:"ফর্ম - I",
  forms: {
    past: [
  { arabic:"حَمَلْتُ",     pro:"হামাল্‌-তু",     bangla:"আমি বহন করেছি" },
  { arabic:"حَمَلْنَا",    pro:"হামাল্‌-না",     bangla:"আমরা বহন করেছি" },
  { arabic:"حَمَلْتَ",     pro:"হামাল্‌-তা",     bangla:"তুমি বহন করেছো" },
  { arabic:"حَمَلْتُمْ",   pro:"হামাল্‌-তুম",    bangla:"তোমরা বহন করেছো" },
  { arabic:"حَمَلَ",       pro:"হা-মা-লা",       bangla:"সে বহন করেছে" },
  { arabic:"حَمَلُوا",     pro:"হা-মা-লু",       bangla:"তারা বহন করেছে" },
],
present: [
  { arabic:"أَحْمِلُ",     pro:"আহ্‌মি-লু",       bangla:"আমি বহন করি/করবো" },
  { arabic:"نَحْمِلُ",     pro:"নাহ্‌মি-লু",      bangla:"আমরা বহন করি/করবো" },
  { arabic:"تَحْمِلُ",     pro:"তাহ্‌মি-লু",      bangla:"তুমি বহন করো/করবে" },
  { arabic:"تَحْمِلُونَ",  pro:"তাহ্‌মি-লূ-না",   bangla:"তোমরা বহন করো/করবে" },
  { arabic:"يَحْمِلُ",     pro:"ইয়াহ্‌মি-লু",    bangla:"সে বহন করে/করবে" },
  { arabic:"يَحْمِلُونَ",  pro:"ইয়াহ্‌মি-লূ-না",  bangla:"তারা বহন করে/করবে" },
],
    command:[
      { arabic:"اِحْمِلْ",     pro:"ইহ্‌মিল্",     bangla:"বহন করো (তুমি)" },
      { arabic:"اِحْمِلُوا",   pro:"ইহ্‌মি-লু",    bangla:"বহন করো (তোমরা)" },
    ],
    active:[
      { arabic:"حَامِل",       pro:"হা-মিল",        bangla:"যিনি বহন করেন" },
    ],
    passive:[
      { arabic:"مَحْمُول",   pro:"মাহমূল",         bangla:"যা বহন করা হয়" },
    ]
  }
},

{ id:239, arabic:"عَذَّبَ", pro:"আয্‌যা-বা", bangla:"শাস্তি দেওয়া", english:"punished", count:41, cat:"cat2",
  root:"ع ذ ب",form:"ফর্ম - II",
  forms: {
    past: [
  { arabic:"عَذَّبْتُ",     pro:"আয্‌যাব্‌-তু",     bangla:"আমি শাস্তি দিয়েছি" },
  { arabic:"عَذَّبْنَا",    pro:"আয্‌যাব্‌-না",     bangla:"আমরা শাস্তি দিয়েছি" },
  { arabic:"عَذَّبْتَ",     pro:"আয্‌যাব্‌-তা",     bangla:"তুমি শাস্তি দিয়েছো" },
  { arabic:"عَذَّبْتُمْ",   pro:"আয্‌যাব্‌-তুম",    bangla:"তোমরা শাস্তি দিয়েছো" },
  { arabic:"عَذَّبَ",       pro:"আয্‌যা-বা",        bangla:"সে শাস্তি দিয়েছে" },
  { arabic:"عَذَّبُوا",     pro:"আয্‌যা-বু",        bangla:"তারা শাস্তি দিয়েছে" },
],
present: [
  { arabic:"أُعَذِّبُ",     pro:"উআয্‌যি-বু",       bangla:"আমি শাস্তি দিই/দিবো" },
  { arabic:"نُعَذِّبُ",     pro:"নুআয্‌যি-বু",      bangla:"আমরা শাস্তি দিই/দিবো" },
  { arabic:"تُعَذِّبُ",     pro:"তুআয্‌যি-বু",      bangla:"তুমি শাস্তি দাও/দিবে" },
  { arabic:"تُعَذِّبُونَ",  pro:"তুআয্‌যি-বূ-না",   bangla:"তোমরা শাস্তি দাও/দিবে" },
  { arabic:"يُعَذِّبُ",     pro:"ইয়ুআয্‌যি-বু",    bangla:"সে শাস্তি দেয়/দিবে" },
  { arabic:"يُعَذِّبُونَ",  pro:"ইয়ুআয্‌যি-বূ-না",  bangla:"তারা শাস্তি দেয়/দিবে" },
],
    command:[
      { arabic:"عَذِّبْ",     pro:"আয্‌যিব্",     bangla:"শাস্তি দাও (তুমি)" },
      { arabic:"عَذِّبُوا",   pro:"আয্‌যি-বু",    bangla:"শাস্তি দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُعَذِّب",       pro:"মুআয্‌যিব",       bangla:"যিনি শাস্তি দেন" },
    ],
    passive:[
      { arabic:"مُعَذَّب",     pro:"মুআয্‌যাব",        bangla:"যাকে শাস্তি দেওয়া হয়" },
    ]
  }
},

{ id:240, arabic:"عَلَّمَ", pro:"আল্‌লা-মা", bangla:"শেখানো", english:"taught", count:41, cat:"cat2",
  root:"ع ل م",form:"ফর্ম - II",
  forms: {
    past: [
  { arabic:"عَلَّمْتُ",     pro:"আল্‌লাম্‌-তু",     bangla:"আমি শিখিয়েছি" },
  { arabic:"عَلَّمْنَا",    pro:"আল্‌লাম্‌-না",     bangla:"আমরা শিখিয়েছি" },
  { arabic:"عَلَّمْتَ",     pro:"আল্‌লাম্‌-তা",     bangla:"তুমি শিখিয়েছো" },
  { arabic:"عَلَّمْتُمْ",   pro:"আল্‌লাম্‌-তুম",    bangla:"তোমরা শিখিয়েছো" },
  { arabic:"عَلَّمَ",       pro:"আল্‌লা-মা",        bangla:"সে শিখিয়েছে" },
  { arabic:"عَلَّمُوا",     pro:"আল্‌লা-মু",        bangla:"তারা শিখিয়েছে" },
],
present: [
  { arabic:"أُعَلِّمُ",     pro:"উআল্‌লি-মু",       bangla:"আমি শেখাই/শেখাবো" },
  { arabic:"نُعَلِّمُ",     pro:"নুআল্‌লি-মু",      bangla:"আমরা শেখাই/শেখাবো" },
  { arabic:"تُعَلِّمُ",     pro:"তুআল্‌লি-মু",      bangla:"তুমি শেখাও/শেখাবে" },
  { arabic:"تُعَلِّمُونَ",  pro:"তুআল্‌লি-মূ-না",   bangla:"তোমরা শেখাও/শেখাবে" },
  { arabic:"يُعَلِّمُ",     pro:"ইয়ুআল্‌লি-মু",    bangla:"সে শেখায়/শেখাবে" },
  { arabic:"يُعَلِّمُونَ",  pro:"ইয়ুআল্‌লি-মূ-না",  bangla:"তারা শেখায়/শেখাবে" },
],
    command:[
      { arabic:"عَلِّمْ",     pro:"আল্‌লিম্",     bangla:"শেখাও (তুমি)" },
      { arabic:"عَلِّمُوا",   pro:"আল্‌লি-মু",    bangla:"শেখাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُعَلِّم",       pro:"মুআল্‌লিম",       bangla:"যিনি শেখান" },
    ],
    passive:[
      { arabic:"مُعَلَّم",     pro:"মুআল্‌লাম",        bangla:"যাকে শেখানো হয়" },
    ]
  }
},
{ id:241, arabic:"بِئْسَ", pro:"বি'-সা", bangla:"খারাপ", english:"evil, bad", count:40, cat:"cat2",
  root:"ب أ س",form:"এই ক্রিয়াপদের ফর্ম হয় না",
  forms: {
    active:[
      { arabic:"-", pro:"-", bangla:"এই শব্দটি ক্রিয়াপদের মতো রূপান্তর হয় না।" },
    ]
  }
},
{ id:242, arabic:"بَلَغَ", pro:"বা-লা-গা", bangla:"পৌঁছা", english:"reached", count:40, cat:"cat2",
  root:"ب ل غ",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"بَلَغْتُ",     pro:"বা-লাগ-তু",      bangla:"আমি পৌঁছেছি" },
      { arabic:"بَلَغْنَا",    pro:"বা-লাগ-না",      bangla:"আমরা পৌঁছেছি" },
      { arabic:"بَلَغْتَ",     pro:"বা-লাগ-তা",      bangla:"তুমি পৌঁছেছ" },
      { arabic:"بَلَغْتُمْ",   pro:"বা-লাগ-তুম",     bangla:"তোমরা পৌঁছেছ" },
      { arabic:"بَلَغَ",       pro:"বা-লা-গা",       bangla:"সে পৌঁছেছে" },
      { arabic:"بَلَغُوا",     pro:"বা-লা-গূ",       bangla:"তারা পৌঁছেছে" },
    ],
    present: [
      { arabic:"أَبْلُغُ",      pro:"আব-লু-গু",       bangla:"আমি পৌঁছি/পৌঁছব" },
      { arabic:"نَبْلُغُ",      pro:"নাব-লু-গু",      bangla:"আমরা পৌঁছি/পৌঁছব" },
      { arabic:"تَبْلُغُ",      pro:"তাব-লু-গু",      bangla:"তুমি পৌঁছাও/পৌঁছবে" },
      { arabic:"تَبْلُغُونَ",   pro:"তাব-লু-গূ-না",   bangla:"তোমরা পৌঁছাও/পৌঁছবে" },
      { arabic:"يَبْلُغُ",      pro:"ইয়াব-লু-গু",    bangla:"সে পৌঁছায়/পৌঁছবে" },
      { arabic:"يَبْلُغُونَ",   pro:"ইয়াব-লু-গূ-না", bangla:"তারা পৌঁছায়/পৌঁছবে" },
    ],
    command:[
      { arabic:"اُبْلُغْ",      pro:"উব-লুগ",         bangla:"পৌঁছাও (তুমি)" },
      { arabic:"اُبْلُغُوا",    pro:"উব-লু-গূ",       bangla:"পৌঁছাও (তোমরা)" },
    ],
    active:[
      { arabic:"بَالِغ",        pro:"বা-লিগ",         bangla:"যিনি পৌঁছান" },
    ],
    passive:[
      { arabic:"مَبْلُوغ",      pro:"মাব-লূগ",        bangla:"যেখানে পৌঁছানো হয়েছে" },
    ]
  }
},

{ id:243, arabic:"تَرَكَ", pro:"তা-রা-কা", bangla:"ত্যাগ করা, ছেড়ে দেওয়া", english:"left", count:40, cat:"cat2",
  root:"ت ر ك",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"تَرَكْتُ",     pro:"তা-রাক-তু",      bangla:"আমি ত্যাগ করেছি" },
      { arabic:"تَرَكْنَا",    pro:"তা-রাক-না",      bangla:"আমরা ত্যাগ করেছি" },
      { arabic:"تَرَكْتَ",     pro:"তা-রাক-তা",      bangla:"তুমি ত্যাগ করেছ" },
      { arabic:"تَرَكْتُمْ",   pro:"তা-রাক-তুম",     bangla:"তোমরা ত্যাগ করেছ" },
      { arabic:"تَرَكَ",       pro:"তা-রা-কা",       bangla:"সে ত্যাগ করেছে" },
      { arabic:"تَرَكُوا",     pro:"তা-রা-কূ",       bangla:"তারা ত্যাগ করেছে" },
    ],
    present: [
      { arabic:"أَتْرُكُ",      pro:"আত-রু-কু",       bangla:"আমি ত্যাগ করি/করব" },
      { arabic:"نَتْرُكُ",      pro:"নাত-রু-কু",      bangla:"আমরা ত্যাগ করি/করব" },
      { arabic:"تَتْرُكُ",      pro:"তাত-রু-কু",      bangla:"তুমি ত্যাগ করো/করবে" },
      { arabic:"تَتْرُكُونَ",   pro:"তাত-রু-কূ-না",   bangla:"তোমরা ত্যাগ করো/করবে" },
      { arabic:"يَتْرُكُ",      pro:"ইয়াত-রু-কু",    bangla:"সে ত্যাগ করে/করবে" },
      { arabic:"يَتْرُكُونَ",   pro:"ইয়াত-রু-কূ-না", bangla:"তারা ত্যাগ করে/করবে" },
    ],
    command:[
      { arabic:"اُتْرُكْ",      pro:"উত-রুক",         bangla:"ত্যাগ করো (তুমি)" },
      { arabic:"اُتْرُكُوا",    pro:"উত-রু-কূ",       bangla:"ত্যাগ করো (তোমরা)" },
    ],
    active:[
      { arabic:"تَارِك",        pro:"তা-রিক",         bangla:"যিনি ত্যাগ করেন" },
    ],
    passive:[
      { arabic:"مَتْرُوك",      pro:"মাত-রূক",        bangla:"যা ত্যাগ করা হয়েছে" },
    ]
  }
},

{ id:244, arabic:"خَشِيَ", pro:"খা-শি-ইয়া", bangla:"ভয় করা", english:"feared", count:40, cat:"cat2",
  root:"خ ش ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"خَشِيتُ",      pro:"খা-শি-তু",        bangla:"আমি ভয় করেছি" },
      { arabic:"خَشِينَا",     pro:"খা-শি-না",        bangla:"আমরা ভয় করেছি" },
      { arabic:"خَشِيتَ",      pro:"খা-শি-তা",        bangla:"তুমি ভয় করেছ" },
      { arabic:"خَشِيتُمْ",    pro:"খা-শি-তুম",       bangla:"তোমরা ভয় করেছ" },
      { arabic:"خَشِيَ",       pro:"খা-শি-ইয়া",      bangla:"সে ভয় করেছে" },
      { arabic:"خَشُوا",       pro:"খা-শূ",           bangla:"তারা ভয় করেছে" },
    ],
    present: [
      { arabic:"أَخْشَى",       pro:"আখ-শা",          bangla:"আমি ভয় করি/করব" },
      { arabic:"نَخْشَى",       pro:"নাখ-শা",         bangla:"আমরা ভয় করি/করব" },
      { arabic:"تَخْشَى",       pro:"তাখ-শা",         bangla:"তুমি ভয় করো/করবে" },
      { arabic:"تَخْشَوْنَ",    pro:"তাখ-শাও-না",     bangla:"তোমরা ভয় করো/করবে" },
      { arabic:"يَخْشَى",       pro:"ইয়াখ-শা",       bangla:"সে ভয় করে/করবে" },
      { arabic:"يَخْشَوْنَ",    pro:"ইয়াখ-শাও-না",   bangla:"তারা ভয় করে/করবে" },
    ],
    command:[
      { arabic:"اخْشَ",         pro:"ইখ-শা",          bangla:"ভয় করো (তুমি)" },
      { arabic:"اخْشَوْا",      pro:"ইখ-শাও",         bangla:"ভয় করো (তোমরা)" },
    ],
    active:[
      { arabic:"خَاشٍ",         pro:"খা-শিন",         bangla:"যিনি ভয় করেন" },
    ],
    passive:[
      { arabic:"مَخْشِيّ",      pro:"মাখ-শিয়্য",      bangla:"যাকে ভয় করা হয়" },
    ]
  }
},

{ id:245, arabic:"أَرَى", pro:"আ-রা", bangla:"দেখানো", english:"showed", count:40, cat:"cat2",
  root:"ر أ ي",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَرَيْتُ",      pro:"আ-রাই-তু",       bangla:"আমি দেখিয়েছি" },
      { arabic:"أَرَيْنَا",     pro:"আ-রাই-না",       bangla:"আমরা দেখিয়েছি" },
      { arabic:"أَرَيْتَ",      pro:"আ-রাই-তা",       bangla:"তুমি দেখিয়েছ" },
      { arabic:"أَرَيْتُمْ",    pro:"আ-রাই-তুম",      bangla:"তোমরা দেখিয়েছ" },
      { arabic:"أَرَى",         pro:"আ-রা",           bangla:"সে দেখিয়েছে" },
      { arabic:"أَرَوْا",       pro:"আ-রাও",          bangla:"তারা দেখিয়েছে" },
    ],
    present: [
      { arabic:"أُرِي",         pro:"উ-রি",           bangla:"আমি দেখাই/দেখাব" },
      { arabic:"نُرِي",         pro:"নু-রি",          bangla:"আমরা দেখাই/দেখাব" },
      { arabic:"تُرِي",         pro:"তু-রি",          bangla:"তুমি দেখাও/দেখাবে" },
      { arabic:"تُرُونَ",       pro:"তু-রূ-না",       bangla:"তোমরা দেখাও/দেখাবে" },
      { arabic:"يُرِي",         pro:"ইউ-রি",          bangla:"সে দেখায়/দেখাবে" },
      { arabic:"يُرُونَ",       pro:"ইউ-রূ-না",       bangla:"তারা দেখায়/দেখাবে" },
    ],
    command:[
      { arabic:"أَرِ",          pro:"আ-রি",           bangla:"দেখাও (তুমি)" },
      { arabic:"أَرُوا",        pro:"আ-রূ",           bangla:"দেখাও (তোমরা)" },
    ],
        active:[
      { arabic:"مُرِي",      pro:"মু-রী",         bangla:"যিনি দেখান" },
    ],
    passive:[
      { arabic:"مُرًى",      pro:"মু-রান",        bangla:"যাকে দেখানো হয়" },
    ]
  }
},
 { id:246, arabic:"اِسْتِغْفَار", pro:"ইস-তিগ-ফার", bangla:"ক্ষমা চাওয়া", english:"asked for forgiveness", count:40, cat:"cat2",
  root:"غ ف ر",form:"ফর্ম - X",
  forms: {
    past: [
      { arabic:"اِسْتَغْفَرْتُ",   pro:"ইস-তাগ-ফার-তু",   bangla:"আমি ক্ষমা চেয়েছি" },
      { arabic:"اِسْتَغْفَرْنَا",  pro:"ইস-তাগ-ফার-না",   bangla:"আমরা ক্ষমা চেয়েছি" },
      { arabic:"اِسْتَغْفَرْتَ",   pro:"ইস-তাগ-ফার-তা",   bangla:"তুমি ক্ষমা চেয়েছো" },
      { arabic:"اِسْتَغْفَرْتُمْ", pro:"ইস-তাগ-ফার-তুম",  bangla:"তোমরা ক্ষমা চেয়েছো" },
      { arabic:"اِسْتَغْفَرَ",     pro:"ইস-তাগ-ফা-রা",    bangla:"সে ক্ষমা চেয়েছে" },
      { arabic:"اِسْتَغْفَرُوا",   pro:"ইস-তাগ-ফা-রু",    bangla:"তারা ক্ষমা চেয়েছে" },
    ],
    present: [
      { arabic:"أَسْتَغْفِرُ",     pro:"আস-তাগ-ফি-রু",    bangla:"আমি ক্ষমা চাই/চাইবো" },
      { arabic:"نَسْتَغْفِرُ",     pro:"নাস-তাগ-ফি-রু",   bangla:"আমরা ক্ষমা চাই/চাইবো" },
      { arabic:"تَسْتَغْفِرُ",     pro:"তাস-তাগ-ফি-রু",   bangla:"তুমি ক্ষমা চাও/চাইবে" },
      { arabic:"تَسْتَغْفِرُونَ",  pro:"তাস-তাগ-ফি-রূ-না", bangla:"তোমরা ক্ষমা চাও/চাইবে" },
      { arabic:"يَسْتَغْفِرُ",     pro:"ইয়াস-তাগ-ফি-রু",  bangla:"সে ক্ষমা চায়/চাইবে" },
      { arabic:"يَسْتَغْفِرُونَ",  pro:"ইয়াস-তাগ-ফি-রূ-না", bangla:"তারা ক্ষমা চায়/চাইবে" },
    ],
    command:[
      { arabic:"اِسْتَغْفِرْ",     pro:"ইস-তাগ-ফির",      bangla:"ক্ষমা চাও (তুমি)" },
      { arabic:"اِسْتَغْفِرُوا",   pro:"ইস-তাগ-ফি-রু",    bangla:"ক্ষমা চাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَغْفِر",      pro:"মুস-তাগ-ফির",     bangla:"যিনি ক্ষমা চান" },
    ],
    passive:[
      { arabic:"مُسْتَغْفَر",      pro:"মুস-তাগ-ফার",     bangla:"যার নিকট ক্ষমা চাওয়া হয়" },
    ]
  }
},
{ id:247, arabic:"اِسْتِكْبَار", pro:"ইস-তিক-বার", bangla:"অহংকার করা", english:"was arrogant", count:40, cat:"cat2",
  root:"ك ب ر",form:"ফর্ম - X",
  forms: {
    past: [
      { arabic:"اِسْتَكْبَرْتُ",   pro:"ইস-তাক-বার-তু",   bangla:"আমি অহংকার করেছি" },
      { arabic:"اِسْتَكْبَرْنَا",  pro:"ইস-তাক-বার-না",   bangla:"আমরা অহংকার করেছি" },
      { arabic:"اِسْتَكْبَرْتَ",   pro:"ইস-তাক-বার-তা",   bangla:"তুমি অহংকার করেছো" },
      { arabic:"اِسْتَكْبَرْتُمْ", pro:"ইস-তাক-বার-তুম",  bangla:"তোমরা অহংকার করেছো" },
      { arabic:"اِسْتَكْبَرَ",     pro:"ইস-তাক-বা-রা",    bangla:"সে অহংকার করেছে" },
      { arabic:"اِسْتَكْبَرُوا",   pro:"ইস-তাক-বা-রু",    bangla:"তারা অহংকার করেছে" },
    ],
    present: [
      { arabic:"أَسْتَكْبِرُ",     pro:"আস-তাক-বি-রু",    bangla:"আমি অহংকার করি/করবো" },
      { arabic:"نَسْتَكْبِرُ",     pro:"নাস-তাক-বি-রু",   bangla:"আমরা অহংকার করি/করবো" },
      { arabic:"تَسْتَكْبِرُ",     pro:"তাস-তাক-বি-রু",   bangla:"তুমি অহংকার করো/করবে" },
      { arabic:"تَسْتَكْبِرُونَ",  pro:"তাস-তাক-বি-রূ-না", bangla:"তোমরা অহংকার করো/করবে" },
      { arabic:"يَسْتَكْبِرُ",     pro:"ইয়াস-তাক-বি-রু",  bangla:"সে অহংকার করে/করবে" },
      { arabic:"يَسْتَكْبِرُونَ",  pro:"ইয়াস-তাক-বি-রূ-না", bangla:"তারা অহংকার করে/করবে" },
    ],
    command:[
      { arabic:"اِسْتَكْبِرْ",     pro:"ইস-তাক-বির",      bangla:"অহংকার করো (তুমি)" },
      { arabic:"اِسْتَكْبِرُوا",   pro:"ইস-তাক-বি-রু",    bangla:"অহংকার করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَكْبِر",      pro:"মুস-তাক-বির",     bangla:"যিনি অহংকার করেন" },
    ],
    passive:[
      { arabic:"مُسْتَكْبَر",      pro:"মুস-তাক-বার",     bangla:"যা নিয়ে অহংকার করা হয়" },
    ]
  }
},

{ id:248, arabic:"اِهْتِدَاء", pro:"ইহ-তি-দা", bangla:"সঠিক পথ পাওয়া", english:"was guided", count:40, cat:"cat2",
  root:"ه د ي",form:"ফর্ম - VIII",
  forms: {
    past: [
      { arabic:"اِهْتَدَيْتُ",     pro:"ইহ-তা-দাই-তু",    bangla:"আমি সঠিক পথ পেয়েছি" },
      { arabic:"اِهْتَدَيْنَا",    pro:"ইহ-তা-দাই-না",    bangla:"আমরা সঠিক পথ পেয়েছি" },
      { arabic:"اِهْتَدَيْتَ",     pro:"ইহ-তা-দাই-তা",    bangla:"তুমি সঠিক পথ পেয়েছো" },
      { arabic:"اِهْتَدَيْتُمْ",   pro:"ইহ-তা-দাই-তুম",   bangla:"তোমরা সঠিক পথ পেয়েছো" },
      { arabic:"اِهْتَدَى",        pro:"ইহ-তা-দা",        bangla:"সে সঠিক পথ পেয়েছে" },
      { arabic:"اِهْتَدَوْا",      pro:"ইহ-তা-দাও",       bangla:"তারা সঠিক পথ পেয়েছে" },
    ],
    present: [
      { arabic:"أَهْتَدِي",        pro:"আহ-তা-দি",        bangla:"আমি সঠিক পথ পাই/পাবো" },
      { arabic:"نَهْتَدِي",        pro:"নাহ-তা-দি",       bangla:"আমরা সঠিক পথ পাই/পাবো" },
      { arabic:"تَهْتَدِي",        pro:"তাহ-তা-দি",       bangla:"তুমি সঠিক পথ পাও/পাবে" },
      { arabic:"تَهْتَدُونَ",      pro:"তাহ-তা-দূ-না",    bangla:"তোমরা সঠিক পথ পাও/পাবে" },
      { arabic:"يَهْتَدِي",        pro:"ইয়াহ-তা-দি",      bangla:"সে সঠিক পথ পায়/পাবে" },
      { arabic:"يَهْتَدُونَ",      pro:"ইয়াহ-তা-দূ-না",   bangla:"তারা সঠিক পথ পায়/পাবে" },
    ],
    command:[
      { arabic:"اِهْتَدِ",         pro:"ইহ-তা-দি",        bangla:"সঠিক পথ পাও (তুমি)" },
      { arabic:"اِهْتَدُوا",       pro:"ইহ-তা-দু",        bangla:"সঠিক পথ পাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُهْتَدٍ",         pro:"মুহ-তা-দি",       bangla:"যিনি সঠিক পথ পান" },
    ],
    passive:[
      { arabic:"مُهْتَدًى",        pro:"মুহ-তা-দান",      bangla:"যাকে সঠিক পথ দেখানো হয়" },
    ]
  }
},

{ id:249, arabic:"تَوَكُّل", pro:"তা-ওয়াক-কুল", bangla:"নির্ভর করা, ভরসা করা", english:"relied/trusted", count:40, cat:"cat2",
  root:"و ك ل",form:"ফর্ম - V",
  forms: {
    past: [
      { arabic:"تَوَكَّلْتُ",      pro:"তা-ওয়াক-কাল-তু",  bangla:"আমি নির্ভর করেছি" },
      { arabic:"تَوَكَّلْنَا",     pro:"তা-ওয়াক-কাল-না",  bangla:"আমরা নির্ভর করেছি" },
      { arabic:"تَوَكَّلْتَ",      pro:"তা-ওয়াক-কাল-তা",  bangla:"তুমি নির্ভর করেছো" },
      { arabic:"تَوَكَّلْتُمْ",    pro:"তা-ওয়াক-কাল-তুম", bangla:"তোমরা নির্ভর করেছো" },
      { arabic:"تَوَكَّلَ",        pro:"তা-ওয়াক-কা-লা",   bangla:"সে নির্ভর করেছে" },
      { arabic:"تَوَكَّلُوا",      pro:"তা-ওয়াক-কা-লু",   bangla:"তারা নির্ভর করেছে" },
    ],
    present: [
      { arabic:"أَتَوَكَّلُ",      pro:"আ-তা-ওয়াক-কা-লু", bangla:"আমি নির্ভর করি/করবো" },
      { arabic:"نَتَوَكَّلُ",      pro:"না-তা-ওয়াক-কা-লু", bangla:"আমরা নির্ভর করি/করবো" },
      { arabic:"تَتَوَكَّلُ",      pro:"তা-তা-ওয়াক-কা-লু", bangla:"তুমি নির্ভর করো/করবে" },
      { arabic:"تَتَوَكَّلُونَ",   pro:"তা-তা-ওয়াক-কা-লূ-না", bangla:"তোমরা নির্ভর করো/করবে" },
      { arabic:"يَتَوَكَّلُ",      pro:"ইয়া-তা-ওয়াক-কা-লু", bangla:"সে নির্ভর করে/করবে" },
      { arabic:"يَتَوَكَّلُونَ",   pro:"ইয়া-তা-ওয়াক-কা-লূ-না", bangla:"তারা নির্ভর করে/করবে" },
    ],
    command:[
      { arabic:"تَوَكَّلْ",        pro:"তা-ওয়াক-কাল",     bangla:"নির্ভর করো (তুমি)" },
      { arabic:"تَوَكَّلُوا",      pro:"তা-ওয়াক-কা-লু",   bangla:"নির্ভর করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَوَكِّل",       pro:"মু-তা-ওয়াক-কিল",  bangla:"যিনি নির্ভর করেন" },
    ],
    passive:[
      { arabic:"مُتَوَكَّل",       pro:"মু-তা-ওয়াক-কাল",  bangla:"যার উপর নির্ভর করা হয়" },
    ]
  }
},

{ id:250, arabic:"تَحْرِيم", pro:"তাহ-রীম", bangla:"নিষিদ্ধ করা", english:"forbade", count:39, cat:"cat2",
  root:"ح ر م",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"حَرَّمْتُ",        pro:"হার-রাম-তু",      bangla:"আমি নিষিদ্ধ করেছি" },
      { arabic:"حَرَّمْنَا",       pro:"হার-রাম-না",      bangla:"আমরা নিষিদ্ধ করেছি" },
      { arabic:"حَرَّمْتَ",        pro:"হার-রাম-তা",      bangla:"তুমি নিষিদ্ধ করেছো" },
      { arabic:"حَرَّمْتُمْ",      pro:"হার-রাম-তুম",     bangla:"তোমরা নিষিদ্ধ করেছো" },
      { arabic:"حَرَّمَ",          pro:"হার-রা-মা",       bangla:"সে নিষিদ্ধ করেছে" },
      { arabic:"حَرَّمُوا",        pro:"হার-রা-মু",       bangla:"তারা নিষিদ্ধ করেছে" },
    ],
    present: [
      { arabic:"أُحَرِّمُ",        pro:"উ-হার-রি-মু",     bangla:"আমি নিষিদ্ধ করি/করবো" },
      { arabic:"نُحَرِّمُ",        pro:"নু-হার-রি-মু",    bangla:"আমরা নিষিদ্ধ করি/করবো" },
      { arabic:"تُحَرِّمُ",        pro:"তু-হার-রি-মু",    bangla:"তুমি নিষিদ্ধ করো/করবে" },
      { arabic:"تُحَرِّمُونَ",     pro:"তু-হার-রি-মূ-না", bangla:"তোমরা নিষিদ্ধ করো/করবে" },
      { arabic:"يُحَرِّمُ",        pro:"ইউ-হার-রি-মু",    bangla:"সে নিষিদ্ধ করে/করবে" },
      { arabic:"يُحَرِّمُونَ",     pro:"ইউ-হার-রি-মূ-না", bangla:"তারা নিষিদ্ধ করে/করবে" },
    ],
    command:[
      { arabic:"حَرِّمْ",          pro:"হার-রিম",         bangla:"নিষিদ্ধ করো (তুমি)" },
      { arabic:"حَرِّمُوا",        pro:"হার-রি-মু",       bangla:"নিষিদ্ধ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحَرِّم",         pro:"মু-হার-রিম",      bangla:"যিনি নিষিদ্ধ করেন" },
    ],
    passive:[
      { arabic:"مُحَرَّم",         pro:"মু-হার-রাম",      bangla:"যা নিষিদ্ধ করা হয়" },
    ]
  }
},
{ id:251, arabic:"مَوْت", pro:"মাওত", bangla:"মারা যাওয়া", english:"died", count:39, cat:"cat2",
  root:"م و ت",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"مُتُّ",            pro:"মুত-তু",          bangla:"আমি মারা গিয়েছি" },
      { arabic:"مُتْنَا",          pro:"মুত-না",          bangla:"আমরা মারা গিয়েছি" },
      { arabic:"مُتَّ",            pro:"মুত-তা",          bangla:"তুমি মারা গিয়েছো" },
      { arabic:"مُتُّمْ",          pro:"মুত-তুম",         bangla:"তোমরা মারা গিয়েছো" },
      { arabic:"مَاتَ",            pro:"মা-তা",           bangla:"সে মারা গিয়েছে" },
      { arabic:"مَاتُوا",          pro:"মা-তু",           bangla:"তারা মারা গিয়েছে" },
    ],
    present: [
      { arabic:"أَمُوتُ",          pro:"আ-মূ-তু",         bangla:"আমি মারা যাই/যাবো" },
      { arabic:"نَمُوتُ",          pro:"না-মূ-তু",        bangla:"আমরা মারা যাই/যাবো" },
      { arabic:"تَمُوتُ",          pro:"তা-মূ-তু",        bangla:"তুমি মারা যাও/যাবে" },
      { arabic:"تَمُوتُونَ",       pro:"তা-মূ-তূ-না",     bangla:"তোমরা মারা যাও/যাবে" },
      { arabic:"يَمُوتُ",          pro:"ইয়া-মূ-তু",       bangla:"সে মারা যায়/যাবে" },
      { arabic:"يَمُوتُونَ",       pro:"ইয়া-মূ-তূ-না",    bangla:"তারা মারা যায়/যাবে" },
    ],
    command:[
      { arabic:"مُتْ",             pro:"মুত",             bangla:"মারা যাও (তুমি)" },
      { arabic:"مُوتُوا",          pro:"মূ-তু",           bangla:"মারা যাও (তোমরা)" },
    ],
    active:[
      { arabic:"مَائِت",           pro:"মা-য়িত",          bangla:"যিনি মারা যান" },
    ],
    passive:[
      { arabic:"مُمَات",           pro:"মু-মাত",          bangla:"যাকে মেরে ফেলা হয়" },
    ]
  }
},

{ id:252, arabic:"تَبْشِير", pro:"তাব-শীর", bangla:"সুসংবাদ দেওয়া", english:"gave good news", count:38, cat:"cat2",
  root:"ب ش ر",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"بَشَّرْتُ",        pro:"বাশ-শার-তু",      bangla:"আমি সুসংবাদ দিয়েছি" },
      { arabic:"بَشَّرْنَا",       pro:"বাশ-শার-না",      bangla:"আমরা সুসংবাদ দিয়েছি" },
      { arabic:"بَشَّرْتَ",        pro:"বাশ-শার-তা",      bangla:"তুমি সুসংবাদ দিয়েছো" },
      { arabic:"بَشَّرْتُمْ",      pro:"বাশ-শার-তুম",     bangla:"তোমরা সুসংবাদ দিয়েছো" },
      { arabic:"بَشَّرَ",          pro:"বাশ-শা-রা",       bangla:"সে সুসংবাদ দিয়েছে" },
      { arabic:"بَشَّرُوا",        pro:"বাশ-শা-রু",       bangla:"তারা সুসংবাদ দিয়েছে" },
    ],
    present: [
      { arabic:"أُبَشِّرُ",        pro:"উ-বাশ-শি-রু",     bangla:"আমি সুসংবাদ দিই/দেবো" },
      { arabic:"نُبَشِّرُ",        pro:"নু-বাশ-শি-রু",    bangla:"আমরা সুসংবাদ দিই/দেবো" },
      { arabic:"تُبَشِّرُ",        pro:"তু-বাশ-শি-রু",    bangla:"তুমি সুসংবাদ দাও/দেবে" },
      { arabic:"تُبَشِّرُونَ",     pro:"তু-বাশ-শি-রূ-না", bangla:"তোমরা সুসংবাদ দাও/দেবে" },
      { arabic:"يُبَشِّرُ",        pro:"ইউ-বাশ-শি-রু",    bangla:"সে সুসংবাদ দেয়/দেবে" },
      { arabic:"يُبَشِّرُونَ",     pro:"ইউ-বাশ-শি-রূ-না", bangla:"তারা সুসংবাদ দেয়/দেবে" },
    ],
    command:[
      { arabic:"بَشِّرْ",          pro:"বাশ-শির",         bangla:"সুসংবাদ দাও (তুমি)" },
      { arabic:"بَشِّرُوا",        pro:"বাশ-শি-রু",       bangla:"সুসংবাদ দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُبَشِّر",         pro:"মু-বাশ-শির",      bangla:"যিনি সুসংবাদ দেন" },
    ],
    passive:[
      { arabic:"مُبَشَّر",         pro:"মু-বাশ-শার",      bangla:"যাকে সুসংবাদ দেওয়া হয়" },
    ]
  }
},

{ id:253, arabic:"رِضْوَان", pro:"রিদ-ওয়ান", bangla:"পছন্দ করা, সন্তুষ্ট হওয়া", english:"was pleased", count:38, cat:"cat2",
  root:"ر ض و",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"رَضِيتُ",          pro:"রা-দ্বি-তু",      bangla:"আমি পছন্দ করেছি" },
      { arabic:"رَضِينَا",         pro:"রা-দ্বি-না",      bangla:"আমরা পছন্দ করেছি" },
      { arabic:"رَضِيتَ",          pro:"রা-দ্বি-তা",      bangla:"তুমি পছন্দ করেছো" },
      { arabic:"رَضِيتُمْ",        pro:"রা-দ্বি-তুম",     bangla:"তোমরা পছন্দ করেছো" },
      { arabic:"رَضِيَ",           pro:"রা-দ্বি-ইয়া",     bangla:"সে পছন্দ করেছে" },
      { arabic:"رَضُوا",           pro:"রা-দু",           bangla:"তারা পছন্দ করেছে" },
    ],
    present: [
      { arabic:"أَرْضَى",          pro:"আর-দা",           bangla:"আমি পছন্দ করি/করবো" },
      { arabic:"نَرْضَى",          pro:"নার-দা",          bangla:"আমরা পছন্দ করি/করবো" },
      { arabic:"تَرْضَى",          pro:"তার-দা",          bangla:"তুমি পছন্দ করো/করবে" },
      { arabic:"تَرْضَوْنَ",       pro:"তার-দাও-না",      bangla:"তোমরা পছন্দ করো/করবে" },
      { arabic:"يَرْضَى",          pro:"ইয়ার-দা",         bangla:"সে পছন্দ করে/করবে" },
      { arabic:"يَرْضَوْنَ",       pro:"ইয়ার-দাও-না",     bangla:"তারা পছন্দ করে/করবে" },
    ],
    command:[
      { arabic:"اِرْضَ",           pro:"ইর-দা",           bangla:"পছন্দ করো (তুমি)" },
      { arabic:"اِرْضَوْا",        pro:"ইর-দাও",          bangla:"পছন্দ করো (তোমরা)" },
    ],
    active:[
      { arabic:"رَاضٍ",            pro:"রা-দ্বিন",        bangla:"যিনি পছন্দ করেন" },
    ],
    passive:[
      { arabic:"مَرْضِيّ",         pro:"মার-দ্বি",        bangla:"যাকে পছন্দ করা হয়" },
    ]
  }
},

{ id:254, arabic:"حُزْن", pro:"হুয্‌ন", bangla:"দুঃখ করা, চিন্তিত হওয়া", english:"grieved", count:37, cat:"cat2",
  root:"ح ز ن",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"حَزِنْتُ",         pro:"হা-যিন-তু",       bangla:"আমি দুঃখ করেছি" },
      { arabic:"حَزِنَّا",         pro:"হা-যিন-না",       bangla:"আমরা দুঃখ করেছি" },
      { arabic:"حَزِنْتَ",         pro:"হা-যিন-তা",       bangla:"তুমি দুঃখ করেছো" },
      { arabic:"حَزِنْتُمْ",       pro:"হা-যিন-তুম",      bangla:"তোমরা দুঃখ করেছো" },
      { arabic:"حَزِنَ",           pro:"হা-যি-না",        bangla:"সে দুঃখ করেছে" },
      { arabic:"حَزِنُوا",         pro:"হা-যি-নু",        bangla:"তারা দুঃখ করেছে" },
    ],
    present: [
      { arabic:"أَحْزَنُ",         pro:"আহ-যা-নু",        bangla:"আমি দুঃখ করি/করবো" },
      { arabic:"نَحْزَنُ",         pro:"নাহ-যা-নু",       bangla:"আমরা দুঃখ করি/করবো" },
      { arabic:"تَحْزَنُ",         pro:"তাহ-যা-নু",       bangla:"তুমি দুঃখ করো/করবে" },
      { arabic:"تَحْزَنُونَ",      pro:"তাহ-যা-নূ-না",    bangla:"তোমরা দুঃখ করো/করবে" },
      { arabic:"يَحْزَنُ",         pro:"ইয়াহ-যা-নু",      bangla:"সে দুঃখ করে/করবে" },
      { arabic:"يَحْزَنُونَ",      pro:"ইয়াহ-যা-নূ-না",   bangla:"তারা দুঃখ করে/করবে" },
    ],
    command:[
      { arabic:"اِحْزَنْ",         pro:"ইহ-যান",          bangla:"দুঃখ করো (তুমি)" },
      { arabic:"اِحْزَنُوا",       pro:"ইহ-যা-নু",        bangla:"দুঃখ করো (তোমরা)" },
    ],
    active:[
      { arabic:"حَازِن",           pro:"হা-যিন",          bangla:"যিনি দুঃখ করেন" },
    ],
    passive:[
      { arabic:"مَحْزُون",         pro:"মাহ-যূন",         bangla:"যে বিষয়ে দুঃখ করা হয়" },
    ]
  }
},

{ id:255, arabic:"حَشْر", pro:"হাশর", bangla:"একত্র করা, জড়ো করা", english:"gathered", count:37, cat:"cat2",
  root:"ح ش ر",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"حَشَرْتُ",         pro:"হা-শার-তু",       bangla:"আমি একত্র করেছি" },
      { arabic:"حَشَرْنَا",        pro:"হা-শার-না",       bangla:"আমরা একত্র করেছি" },
      { arabic:"حَشَرْتَ",         pro:"হা-শার-তা",       bangla:"তুমি একত্র করেছো" },
      { arabic:"حَشَرْتُمْ",       pro:"হা-শার-তুম",      bangla:"তোমরা একত্র করেছো" },
      { arabic:"حَشَرَ",           pro:"হা-শা-রা",        bangla:"সে একত্র করেছে" },
      { arabic:"حَشَرُوا",         pro:"হা-শা-রু",        bangla:"তারা একত্র করেছে" },
    ],
    present: [
      { arabic:"أَحْشُرُ",         pro:"আহ-শু-রু",        bangla:"আমি একত্র করি/করবো" },
      { arabic:"نَحْشُرُ",         pro:"নাহ-শু-রু",       bangla:"আমরা একত্র করি/করবো" },
      { arabic:"تَحْشُرُ",         pro:"তাহ-শু-রু",       bangla:"তুমি একত্র করো/করবে" },
      { arabic:"تَحْشُرُونَ",      pro:"তাহ-শু-রূ-না",    bangla:"তোমরা একত্র করো/করবে" },
      { arabic:"يَحْشُرُ",         pro:"ইয়াহ-শু-রু",      bangla:"সে একত্র করে/করবে" },
      { arabic:"يَحْشُرُونَ",      pro:"ইয়াহ-শু-রূ-না",   bangla:"তারা একত্র করে/করবে" },
    ],
    command:[
      { arabic:"اُحْشُرْ",         pro:"উহ-শুর",          bangla:"একত্র করো (তুমি)" },
      { arabic:"اُحْشُرُوا",       pro:"উহ-শু-রু",        bangla:"একত্র করো (তোমরা)" },
    ],
    active:[
      { arabic:"حَاشِر",           pro:"হা-শির",          bangla:"যিনি একত্র করেন" },
    ],
    passive:[
      { arabic:"مَحْشُور",         pro:"মাহ-শূর",         bangla:"যাকে একত্র করা হয়" },
    ]
  }
},
{ id:256, arabic:"صَدّ", pro:"সাদ্দ", bangla:"বাধা দেওয়া", english:"prevented/hindered", count:37, cat:"cat2",
  root:"ص د د",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"صَدَدْتُ",         pro:"সা-দাদ-তু",       bangla:"আমি বাধা দিয়েছি" },
      { arabic:"صَدَدْنَا",        pro:"সা-দাদ-না",       bangla:"আমরা বাধা দিয়েছি" },
      { arabic:"صَدَدْتَ",         pro:"সা-দাদ-তা",       bangla:"তুমি বাধা দিয়েছো" },
      { arabic:"صَدَدْتُمْ",       pro:"সা-দাদ-তুম",      bangla:"তোমরা বাধা দিয়েছো" },
      { arabic:"صَدَّ",            pro:"সাদ-দা",          bangla:"সে বাধা দিয়েছে" },
      { arabic:"صَدُّوا",          pro:"সাদ-দু",          bangla:"তারা বাধা দিয়েছে" },
    ],
    present: [
      { arabic:"أَصُدُّ",          pro:"আ-সুদ-দু",        bangla:"আমি বাধা দিই/দেবো" },
      { arabic:"نَصُدُّ",          pro:"না-সুদ-দু",       bangla:"আমরা বাধা দিই/দেবো" },
      { arabic:"تَصُدُّ",          pro:"তা-সুদ-দু",       bangla:"তুমি বাধা দাও/দেবে" },
      { arabic:"تَصُدُّونَ",       pro:"তা-সুদ-দূ-না",    bangla:"তোমরা বাধা দাও/দেবে" },
      { arabic:"يَصُدُّ",          pro:"ইয়া-সুদ-দু",      bangla:"সে বাধা দেয়/দেবে" },
      { arabic:"يَصُدُّونَ",       pro:"ইয়া-সুদ-দূ-না",   bangla:"তারা বাধা দেয়/দেবে" },
    ],
    command:[
      { arabic:"صُدَّ",            pro:"সুদ-দা",          bangla:"বাধা দাও (তুমি)" },
      { arabic:"صُدُّوا",          pro:"সুদ-দু",          bangla:"বাধা দাও (তোমরা)" },
    ],
    active:[
      { arabic:"صَادّ",            pro:"সাদ-দ",           bangla:"যিনি বাধা দেন" },
    ],
    passive:[
      { arabic:"مَصْدُود",         pro:"মাস-দূদ",         bangla:"যাকে বাধা দেওয়া হয়" },
    ]
  }
},

{ id:257, arabic:"تَنْجِيَة", pro:"তান-জি-ইয়া", bangla:"রক্ষা করা, মুক্তি দেওয়া", english:"rescued/saved", count:37, cat:"cat2",
  root:"ن ج و",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"نَجَّيْتُ",        pro:"নাজ-জাই-তু",      bangla:"আমি রক্ষা করেছি" },
      { arabic:"نَجَّيْنَا",       pro:"নাজ-জাই-না",      bangla:"আমরা রক্ষা করেছি" },
      { arabic:"نَجَّيْتَ",        pro:"নাজ-জাই-তা",      bangla:"তুমি রক্ষা করেছো" },
      { arabic:"نَجَّيْتُمْ",      pro:"নাজ-জাই-তুম",     bangla:"তোমরা রক্ষা করেছো" },
      { arabic:"نَجَّى",           pro:"নাজ-জা",          bangla:"সে রক্ষা করেছে" },
      { arabic:"نَجَّوْا",         pro:"নাজ-জাও",         bangla:"তারা রক্ষা করেছে" },
    ],
    present: [
      { arabic:"أُنَجِّي",         pro:"উ-নাজ-জি",        bangla:"আমি রক্ষা করি/করবো" },
      { arabic:"نُنَجِّي",         pro:"নু-নাজ-জি",       bangla:"আমরা রক্ষা করি/করবো" },
      { arabic:"تُنَجِّي",         pro:"তু-নাজ-জি",       bangla:"তুমি রক্ষা করো/করবে" },
      { arabic:"تُنَجُّونَ",       pro:"তু-নাজ-জূ-না",    bangla:"তোমরা রক্ষা করো/করবে" },
      { arabic:"يُنَجِّي",         pro:"ইউ-নাজ-জি",       bangla:"সে রক্ষা করে/করবে" },
      { arabic:"يُنَجُّونَ",       pro:"ইউ-নাজ-জূ-না",    bangla:"তারা রক্ষা করে/করবে" },
    ],
    command:[
      { arabic:"نَجِّ",            pro:"নাজ-জি",          bangla:"রক্ষা করো (তুমি)" },
      { arabic:"نَجُّوا",          pro:"নাজ-জু",          bangla:"রক্ষা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنَجٍّ",          pro:"মু-নাজ-জি",       bangla:"যিনি রক্ষা করেন" },
    ],
    passive:[
      { arabic:"مُنَجًّى",         pro:"মু-নাজ-জান",      bangla:"যাকে রক্ষা করা হয়" },
    ]
  }
},

{ id:258, arabic:"ذَوْق", pro:"যাওক", bangla:"স্বাদ গ্রহণ করা", english:"tasted", count:36, cat:"cat2",
  root:"ذ و ق",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"ذُقْتُ",           pro:"যুক-তু",          bangla:"আমি স্বাদ গ্রহণ করেছি" },
      { arabic:"ذُقْنَا",          pro:"যুক-না",          bangla:"আমরা স্বাদ গ্রহণ করেছি" },
      { arabic:"ذُقْتَ",           pro:"যুক-তা",          bangla:"তুমি স্বাদ গ্রহণ করেছো" },
      { arabic:"ذُقْتُمْ",         pro:"যুক-তুম",         bangla:"তোমরা স্বাদ গ্রহণ করেছো" },
      { arabic:"ذَاقَ",            pro:"যা-কা",           bangla:"সে স্বাদ গ্রহণ করেছে" },
      { arabic:"ذَاقُوا",          pro:"যা-কু",           bangla:"তারা স্বাদ গ্রহণ করেছে" },
    ],
    present: [
      { arabic:"أَذُوقُ",          pro:"আ-যূ-কু",         bangla:"আমি স্বাদ গ্রহণ করি/করবো" },
      { arabic:"نَذُوقُ",          pro:"না-যূ-কু",        bangla:"আমরা স্বাদ গ্রহণ করি/করবো" },
      { arabic:"تَذُوقُ",          pro:"তা-যূ-কু",        bangla:"তুমি স্বাদ গ্রহণ করো/করবে" },
      { arabic:"تَذُوقُونَ",       pro:"তা-যূ-কূ-না",     bangla:"তোমরা স্বাদ গ্রহণ করো/করবে" },
      { arabic:"يَذُوقُ",          pro:"ইয়া-যূ-কু",       bangla:"সে স্বাদ গ্রহণ করে/করবে" },
      { arabic:"يَذُوقُونَ",       pro:"ইয়া-যূ-কূ-না",    bangla:"তারা স্বাদ গ্রহণ করে/করবে" },
    ],
    command:[
      { arabic:"ذُقْ",             pro:"যুক",             bangla:"স্বাদ গ্রহণ করো (তুমি)" },
      { arabic:"ذُوقُوا",          pro:"যূ-কু",           bangla:"স্বাদ গ্রহণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"ذَائِق",           pro:"যা-য়িক",          bangla:"যিনি স্বাদ গ্রহণ করেন" },
    ],
    passive:[
      { arabic:"مَذُوق",           pro:"মা-যূক",          bangla:"যা স্বাদ গ্রহণ করানো হয়" },
    ]
  }
},

{ id:259, arabic:"رَدّ", pro:"রাদ্দ", bangla:"ফিরত দেওয়া, ফিরিয়ে দেওয়া", english:"returned/sent back", count:36, cat:"cat2",
  root:"ر د د",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"رَدَدْتُ",         pro:"রা-দাদ-তু",       bangla:"আমি ফিরত দিয়েছি" },
      { arabic:"رَدَدْنَا",        pro:"রা-দাদ-না",       bangla:"আমরা ফিরত দিয়েছি" },
      { arabic:"رَدَدْتَ",         pro:"রা-দাদ-তা",       bangla:"তুমি ফিরত দিয়েছো" },
      { arabic:"رَدَدْتُمْ",       pro:"রা-দাদ-তুম",      bangla:"তোমরা ফিরত দিয়েছো" },
      { arabic:"رَدَّ",            pro:"রাদ-দা",          bangla:"সে ফিরত দিয়েছে" },
      { arabic:"رَدُّوا",          pro:"রাদ-দু",          bangla:"তারা ফিরত দিয়েছে" },
    ],
    present: [
      { arabic:"أَرُدُّ",          pro:"আ-রুদ-দু",        bangla:"আমি ফিরত দিই/দেবো" },
      { arabic:"نَرُدُّ",          pro:"না-রুদ-দু",       bangla:"আমরা ফিরত দিই/দেবো" },
      { arabic:"تَرُدُّ",          pro:"তা-রুদ-দু",       bangla:"তুমি ফিরত দাও/দেবে" },
      { arabic:"تَرُدُّونَ",       pro:"তা-রুদ-দূ-না",    bangla:"তোমরা ফিরত দাও/দেবে" },
      { arabic:"يَرُدُّ",          pro:"ইয়া-রুদ-দু",      bangla:"সে ফিরত দেয়/দেবে" },
      { arabic:"يَرُدُّونَ",       pro:"ইয়া-রুদ-দূ-না",   bangla:"তারা ফিরত দেয়/দেবে" },
    ],
    command:[
      { arabic:"رُدَّ",            pro:"রুদ-দা",          bangla:"ফিরত দাও (তুমি)" },
      { arabic:"رُدُّوا",          pro:"রুদ-দু",          bangla:"ফিরত দাও (তোমরা)" },
    ],
    active:[
      { arabic:"رَادّ",            pro:"রাদ-দ",           bangla:"যিনি ফিরত দেন" },
    ],
    passive:[
      { arabic:"مَرْدُود",         pro:"মার-দূদ",         bangla:"যাকে ফিরত দেওয়া হয়" },
    ]
  }
},

{ id:260, arabic:"تَبْيِين", pro:"তাব-য়ীন", bangla:"বর্ণনা করা, স্পষ্ট করা", english:"explained/made clear", count:35, cat:"cat2",
  root:"ب ي ن",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"بَيَّنْتُ",        pro:"বাই-ইয়ান-তু",     bangla:"আমি বর্ণনা করেছি" },
      { arabic:"بَيَّنَّا",        pro:"বাই-ইয়ান-না",     bangla:"আমরা বর্ণনা করেছি" },
      { arabic:"بَيَّنْتَ",        pro:"বাই-ইয়ান-তা",     bangla:"তুমি বর্ণনা করেছো" },
      { arabic:"بَيَّنْتُمْ",      pro:"বাই-ইয়ান-তুম",    bangla:"তোমরা বর্ণনা করেছো" },
      { arabic:"بَيَّنَ",          pro:"বাই-ইয়া-না",      bangla:"সে বর্ণনা করেছে" },
      { arabic:"بَيَّنُوا",        pro:"বাই-ইয়া-নু",      bangla:"তারা বর্ণনা করেছে" },
    ],
    present: [
      { arabic:"أُبَيِّنُ",        pro:"উ-বাই-য়ি-নু",     bangla:"আমি বর্ণনা করি/করবো" },
      { arabic:"نُبَيِّنُ",        pro:"নু-বাই-য়ি-নু",    bangla:"আমরা বর্ণনা করি/করবো" },
      { arabic:"تُبَيِّنُ",        pro:"তু-বাই-য়ি-নু",    bangla:"তুমি বর্ণনা করো/করবে" },
      { arabic:"تُبَيِّنُونَ",     pro:"তু-বাই-য়ি-নূ-না", bangla:"তোমরা বর্ণনা করো/করবে" },
      { arabic:"يُبَيِّنُ",        pro:"ইউ-বাই-য়ি-নু",    bangla:"সে বর্ণনা করে/করবে" },
      { arabic:"يُبَيِّنُونَ",     pro:"ইউ-বাই-য়ি-নূ-না", bangla:"তারা বর্ণনা করে/করবে" },
    ],
    command:[
      { arabic:"بَيِّنْ",          pro:"বাই-য়িন",         bangla:"বর্ণনা করো (তুমি)" },
      { arabic:"بَيِّنُوا",        pro:"বাই-য়ি-নু",       bangla:"বর্ণনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُبَيِّن",         pro:"মু-বাই-য়িন",      bangla:"যিনি বর্ণনা করেন" },
    ],
    passive:[
      { arabic:"مُبَيَّن",         pro:"মু-বাই-য়ান",      bangla:"যা বর্ণনা করা হয়" },
    ]
  }
},
{ id:261, arabic:"اِخْتِلاف", pro:"ইখ-তি-লাফ", bangla:"মতভেদ করা, দ্বিমত হওয়া", english:"differed/disagreed", count:35, cat:"cat2",
  root:"خ ل ف",form:"ফর্ম - VIII",
  forms: {
    past: [
      { arabic:"اِخْتَلَفْتُ",     pro:"ইখ-তা-লাফ-তু",    bangla:"আমি মতভেদ করেছি" },
      { arabic:"اِخْتَلَفْنَا",    pro:"ইখ-তা-লাফ-না",    bangla:"আমরা মতভেদ করেছি" },
      { arabic:"اِخْتَلَفْتَ",     pro:"ইখ-তা-লাফ-তা",    bangla:"তুমি মতভেদ করেছো" },
      { arabic:"اِخْتَلَفْتُمْ",   pro:"ইখ-তা-লাফ-তুম",   bangla:"তোমরা মতভেদ করেছো" },
      { arabic:"اِخْتَلَفَ",       pro:"ইখ-তা-লা-ফা",     bangla:"সে মতভেদ করেছে" },
      { arabic:"اِخْتَلَفُوا",     pro:"ইখ-তা-লা-ফু",     bangla:"তারা মতভেদ করেছে" },
    ],
    present: [
      { arabic:"أَخْتَلِفُ",       pro:"আখ-তা-লি-ফু",     bangla:"আমি মতভেদ করি/করবো" },
      { arabic:"نَخْتَلِفُ",       pro:"নাখ-তা-লি-ফু",    bangla:"আমরা মতভেদ করি/করবো" },
      { arabic:"تَخْتَلِفُ",       pro:"তাখ-তা-লি-ফু",    bangla:"তুমি মতভেদ করো/করবে" },
      { arabic:"تَخْتَلِفُونَ",    pro:"তাখ-তা-লি-ফূ-না", bangla:"তোমরা মতভেদ করো/করবে" },
      { arabic:"يَخْتَلِفُ",       pro:"ইয়াখ-তা-লি-ফু",   bangla:"সে মতভেদ করে/করবে" },
      { arabic:"يَخْتَلِفُونَ",    pro:"ইয়াখ-তা-লি-ফূ-না", bangla:"তারা মতভেদ করে/করবে" },
    ],
    command:[
      { arabic:"اِخْتَلِفْ",       pro:"ইখ-তা-লিফ",       bangla:"মতভেদ করো (তুমি)" },
      { arabic:"اِخْتَلِفُوا",     pro:"ইখ-তা-লি-ফু",     bangla:"মতভেদ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُخْتَلِف",        pro:"মুখ-তা-লিফ",      bangla:"যিনি মতভেদ করেন" },
    ],
    passive:[
      { arabic:"مُخْتَلَف",        pro:"মুখ-তা-লাফ",      bangla:"যে বিষয়ে মতভেদ করা হয়" },
    ]
  }
},

{ id:262, arabic:"ذَهَاب", pro:"যা-হাব", bangla:"চলে যাওয়া, নিয়ে যাওয়া", english:"went/took away", count:35, cat:"cat2",
  root:"ذ ه ب",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"ذَهَبْتُ",         pro:"যা-হাব-তু",       bangla:"আমি গিয়েছি" },
      { arabic:"ذَهَبْنَا",        pro:"যা-হাব-না",       bangla:"আমরা গিয়েছি" },
      { arabic:"ذَهَبْتَ",         pro:"যা-হাব-তা",       bangla:"তুমি গিয়েছো" },
      { arabic:"ذَهَبْتُمْ",       pro:"যা-হাব-তুম",      bangla:"তোমরা গিয়েছো" },
      { arabic:"ذَهَبَ",           pro:"যা-হা-বা",        bangla:"সে গিয়েছে" },
      { arabic:"ذَهَبُوا",         pro:"যা-হা-বু",        bangla:"তারা গিয়েছে" },
    ],
    present: [
      { arabic:"أَذْهَبُ",         pro:"আয-হা-বু",        bangla:"আমি যাই/যাবো" },
      { arabic:"نَذْهَبُ",         pro:"নায-হা-বু",       bangla:"আমরা যাই/যাবো" },
      { arabic:"تَذْهَبُ",         pro:"তায-হা-বু",       bangla:"তুমি যাও/যাবে" },
      { arabic:"تَذْهَبُونَ",      pro:"তায-হা-বূ-না",    bangla:"তোমরা যাও/যাবে" },
      { arabic:"يَذْهَبُ",         pro:"ইয়ায-হা-বু",      bangla:"সে যায়/যাবে" },
      { arabic:"يَذْهَبُونَ",      pro:"ইয়ায-হা-বূ-না",   bangla:"তারা যায়/যাবে" },
    ],
    command:[
      { arabic:"اِذْهَبْ",         pro:"ইয-হাব",          bangla:"যাও (তুমি)" },
      { arabic:"اِذْهَبُوا",       pro:"ইয-হা-বু",        bangla:"যাও (তোমরা)" },
    ],
    active:[
      { arabic:"ذَاهِب",           pro:"যা-হিব",          bangla:"যিনি যান" },
    ],
    passive:[
      { arabic:"مَذْهُوب",         pro:"মায-হূব",         bangla:"যাকে নিয়ে যাওয়া হয়" },
    ]
  }
},

{ id:263, arabic:"سُجُود", pro:"সুজূদ", bangla:"সিজদা করা", english:"prostrated", count:35, cat:"cat2",
  root:"س ج د",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"سَجَدْتُ",         pro:"সা-জাদ-তু",       bangla:"আমি সিজদা করেছি" },
      { arabic:"سَجَدْنَا",        pro:"সা-জাদ-না",       bangla:"আমরা সিজদা করেছি" },
      { arabic:"سَجَدْتَ",         pro:"সা-জাদ-তা",       bangla:"তুমি সিজদা করেছো" },
      { arabic:"سَجَدْتُمْ",       pro:"সা-জাদ-তুম",      bangla:"তোমরা সিজদা করেছো" },
      { arabic:"سَجَدَ",           pro:"সা-জা-দা",        bangla:"সে সিজদা করেছে" },
      { arabic:"سَجَدُوا",         pro:"সা-জা-দু",        bangla:"তারা সিজদা করেছে" },
    ],
    present: [
      { arabic:"أَسْجُدُ",         pro:"আস-জু-দু",        bangla:"আমি সিজদা করি/করবো" },
      { arabic:"نَسْجُدُ",         pro:"নাস-জু-দু",       bangla:"আমরা সিজদা করি/করবো" },
      { arabic:"تَسْجُدُ",         pro:"তাস-জু-দু",       bangla:"তুমি সিজদা করো/করবে" },
      { arabic:"تَسْجُدُونَ",      pro:"তাস-জু-দূ-না",    bangla:"তোমরা সিজদা করো/করবে" },
      { arabic:"يَسْجُدُ",         pro:"ইয়াস-জু-দু",      bangla:"সে সিজদা করে/করবে" },
      { arabic:"يَسْجُدُونَ",      pro:"ইয়াস-জু-দূ-না",   bangla:"তারা সিজদা করে/করবে" },
    ],
    command:[
      { arabic:"اُسْجُدْ",         pro:"উস-জুদ",          bangla:"সিজদা করো (তুমি)" },
      { arabic:"اُسْجُدُوا",       pro:"উস-জু-দু",        bangla:"সিজদা করো (তোমরা)" },
    ],
    active:[
      { arabic:"سَاجِد",           pro:"সা-জিদ",          bangla:"যিনি সিজদা করেন" },
    ],
    passive:[
      { arabic:"مَسْجُود",         pro:"মাস-জূদ",         bangla:"যাকে সিজদা করা হয়" },
    ]
  }
},

{ id:264, arabic:"اِسْتِوَاء", pro:"ইস-তি-ওয়া", bangla:"স্থির হওয়া, সমান হওয়া, প্রতিষ্ঠিত হওয়া", english:"settled/established", count:35, cat:"cat2",
  root:"س و ي",form:"ফর্ম - VIII",
  forms: {
    past: [
      { arabic:"اِسْتَوَيْتُ",     pro:"ইস-তা-ওয়াই-তু",   bangla:"আমি স্থির হয়েছি" },
      { arabic:"اِسْتَوَيْنَا",    pro:"ইস-তা-ওয়াই-না",   bangla:"আমরা স্থির হয়েছি" },
      { arabic:"اِسْتَوَيْتَ",     pro:"ইস-তা-ওয়াই-তা",   bangla:"তুমি স্থির হয়েছো" },
      { arabic:"اِسْتَوَيْتُمْ",   pro:"ইস-তা-ওয়াই-তুম",  bangla:"তোমরা স্থির হয়েছো" },
      { arabic:"اِسْتَوَى",        pro:"ইস-তা-ওয়া",       bangla:"সে স্থির হয়েছে" },
      { arabic:"اِسْتَوَوْا",      pro:"ইস-তা-ওয়াও",      bangla:"তারা স্থির হয়েছে" },
    ],
    present: [
      { arabic:"أَسْتَوِي",        pro:"আস-তা-বি",        bangla:"আমি স্থির হই/হবো" },
      { arabic:"نَسْتَوِي",        pro:"নাস-তা-বি",       bangla:"আমরা স্থির হই/হবো" },
      { arabic:"تَسْتَوِي",        pro:"তাস-তা-বি",       bangla:"তুমি স্থির হও/হবে" },
      { arabic:"تَسْتَوُونَ",      pro:"তাস-তা-বূ-না",    bangla:"তোমরা স্থির হও/হবে" },
      { arabic:"يَسْتَوِي",        pro:"ইয়াস-তা-বি",      bangla:"সে স্থির হয়/হবে" },
      { arabic:"يَسْتَوُونَ",      pro:"ইয়াস-তা-বূ-না",   bangla:"তারা স্থির হয়/হবে" },
    ],
    command:[
      { arabic:"اِسْتَوِ",         pro:"ইস-তা-বি",        bangla:"স্থির হও (তুমি)" },
      { arabic:"اِسْتَوُوا",       pro:"ইস-তা-বু",        bangla:"স্থির হও (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَوٍ",         pro:"মুস-তা-বিন",      bangla:"যিনি স্থির হন" },
    ],
    passive:[
      { arabic:"مُسْتَوًى",        pro:"মুস-তা-ওয়ান",     bangla:"যা স্থির করা হয়" },
    ]
  }
},

{ id:265, arabic:"نِسْيَان", pro:"নিস-য়ান", bangla:"ভুলে যাওয়া", english:"forgot", count:35, cat:"cat2",
  root:"ن س ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"نَسِيتُ",          pro:"না-সি-তু",        bangla:"আমি ভুলে গিয়েছি" },
      { arabic:"نَسِينَا",         pro:"না-সি-না",        bangla:"আমরা ভুলে গিয়েছি" },
      { arabic:"نَسِيتَ",          pro:"না-সি-তা",        bangla:"তুমি ভুলে গিয়েছো" },
      { arabic:"نَسِيتُمْ",        pro:"না-সি-তুম",       bangla:"তোমরা ভুলে গিয়েছো" },
      { arabic:"نَسِيَ",           pro:"না-সি-য়া",        bangla:"সে ভুলে গিয়েছে" },
      { arabic:"نَسُوا",           pro:"না-সু",           bangla:"তারা ভুলে গিয়েছে" },
    ],
    present: [
      { arabic:"أَنْسَى",          pro:"আন-সা",           bangla:"আমি ভুলে যাই/যাবো" },
      { arabic:"نَنْسَى",          pro:"নান-সা",          bangla:"আমরা ভুলে যাই/যাবো" },
      { arabic:"تَنْسَى",          pro:"তান-সা",          bangla:"তুমি ভুলে যাও/যাবে" },
      { arabic:"تَنْسَوْنَ",       pro:"তান-সাও-না",      bangla:"তোমরা ভুলে যাও/যাবে" },
      { arabic:"يَنْسَى",          pro:"ইয়ান-সা",         bangla:"সে ভুলে যায়/যাবে" },
      { arabic:"يَنْسَوْنَ",       pro:"ইয়ান-সাও-না",     bangla:"তারা ভুলে যায়/যাবে" },
    ],
    command:[
      { arabic:"اِنْسَ",           pro:"ইন-সা",           bangla:"ভুলে যাও (তুমি)" },
      { arabic:"اِنْسَوْا",        pro:"ইন-সাও",          bangla:"ভুলে যাও (তোমরা)" },
    ],
    active:[
      { arabic:"نَاسٍ",            pro:"না-সিন",          bangla:"যিনি ভুলে যান" },
    ],
    passive:[
      { arabic:"مَنْسِيّ",         pro:"মান-সি",          bangla:"যা ভুলে যাওয়া হয়" },
    ]
  }
},

{ id:266, arabic:"اِبْتِغَاء", pro:"ইব-তি-গা", bangla:"সন্ধান করা, চাওয়া, আশা করা", english:"sought/desired", count:34, cat:"cat2",
  root:"ب غ ي",form:"ফর্ম - VIII",
  forms: {
    past: [
      { arabic:"اِبْتَغَيْتُ",     pro:"ইব-তা-গাই-তু",    bangla:"আমি সন্ধান করেছি" },
      { arabic:"اِبْتَغَيْنَا",    pro:"ইব-তা-গাই-না",    bangla:"আমরা সন্ধান করেছি" },
      { arabic:"اِبْتَغَيْتَ",     pro:"ইব-তা-গাই-তা",    bangla:"তুমি সন্ধান করেছো" },
      { arabic:"اِبْتَغَيْتُمْ",   pro:"ইব-তা-গাই-তুম",   bangla:"তোমরা সন্ধান করেছো" },
      { arabic:"اِبْتَغَى",        pro:"ইব-তা-গা",        bangla:"সে সন্ধান করেছে" },
      { arabic:"اِبْتَغَوْا",      pro:"ইব-তা-গাও",       bangla:"তারা সন্ধান করেছে" },
    ],
    present: [
      { arabic:"أَبْتَغِي",        pro:"আব-তা-গি",        bangla:"আমি সন্ধান করি/করবো" },
      { arabic:"نَبْتَغِي",        pro:"নাব-তা-গি",       bangla:"আমরা সন্ধান করি/করবো" },
      { arabic:"تَبْتَغِي",        pro:"তাব-তা-গি",       bangla:"তুমি সন্ধান করো/করবে" },
      { arabic:"تَبْتَغُونَ",      pro:"তাব-তা-গূ-না",    bangla:"তোমরা সন্ধান করো/করবে" },
      { arabic:"يَبْتَغِي",        pro:"ইয়াব-তা-গি",      bangla:"সে সন্ধান করে/করবে" },
      { arabic:"يَبْتَغُونَ",      pro:"ইয়াব-তা-গূ-না",   bangla:"তারা সন্ধান করে/করবে" },
    ],
    command:[
      { arabic:"اِبْتَغِ",         pro:"ইব-তা-গি",        bangla:"সন্ধান করো (তুমি)" },
      { arabic:"اِبْتَغُوا",       pro:"ইব-তা-গু",        bangla:"সন্ধান করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُبْتَغٍ",         pro:"মুব-তা-গিন",      bangla:"যিনি সন্ধান করেন" },
    ],
    passive:[
      { arabic:"مُبْتَغًى",        pro:"মুব-তা-গান",      bangla:"যা সন্ধান করা হয়" },
    ]
  }
},

{ id:267, arabic:"قِيَام", pro:"কি-য়াম", bangla:"দাঁড়ানো, ওঠা, প্রতিষ্ঠিত হওয়া", english:"stood/rose", count:33, cat:"cat2",
  root:"ق و م",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"قُمْتُ",           pro:"কুম-তু",          bangla:"আমি দাঁড়িয়েছি" },
      { arabic:"قُمْنَا",          pro:"কুম-না",          bangla:"আমরা দাঁড়িয়েছি" },
      { arabic:"قُمْتَ",           pro:"কুম-তা",          bangla:"তুমি দাঁড়িয়েছো" },
      { arabic:"قُمْتُمْ",         pro:"কুম-তুম",         bangla:"তোমরা দাঁড়িয়েছো" },
      { arabic:"قَامَ",            pro:"কা-মা",           bangla:"সে দাঁড়িয়েছে" },
      { arabic:"قَامُوا",          pro:"কা-মু",           bangla:"তারা দাঁড়িয়েছে" },
    ],
    present: [
      { arabic:"أَقُومُ",          pro:"আ-কূ-মু",         bangla:"আমি দাঁড়াই/দাঁড়াবো" },
      { arabic:"نَقُومُ",          pro:"না-কূ-মু",        bangla:"আমরা দাঁড়াই/দাঁড়াবো" },
      { arabic:"تَقُومُ",          pro:"তা-কূ-মু",        bangla:"তুমি দাঁড়াও/দাঁড়াবে" },
      { arabic:"تَقُومُونَ",       pro:"তা-কূ-মূ-না",     bangla:"তোমরা দাঁড়াও/দাঁড়াবে" },
      { arabic:"يَقُومُ",          pro:"ইয়া-কূ-মু",       bangla:"সে দাঁড়ায়/দাঁড়াবে" },
      { arabic:"يَقُومُونَ",       pro:"ইয়া-কূ-মূ-না",    bangla:"তারা দাঁড়ায়/দাঁড়াবে" },
    ],
    command:[
      { arabic:"قُمْ",             pro:"কুম",             bangla:"দাঁড়াও (তুমি)" },
      { arabic:"قُومُوا",          pro:"কূ-মু",           bangla:"দাঁড়াও (তোমরা)" },
    ],
    active:[
      { arabic:"قَائِم",           pro:"কা-য়িম",          bangla:"যিনি দাঁড়ান" },
    ],
    passive:[
      { arabic:"مَقُوم",           pro:"মা-কূম",          bangla:"যাকে দাঁড় করানো হয়" },
    ]
  }
},

{ id:268, arabic:"إِعْرَاض", pro:"ই-রাদ", bangla:"উপেক্ষা করা, মুখ ফিরিয়ে নেওয়া", english:"turned away", count:32, cat:"cat2",
  root:"ع ر ض",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَعْرَضْتُ",       pro:"আ'-রাদ-তু",       bangla:"আমি উপেক্ষা করেছি" },
      { arabic:"أَعْرَضْنَا",      pro:"আ'-রাদ-না",       bangla:"আমরা উপেক্ষা করেছি" },
      { arabic:"أَعْرَضْتَ",       pro:"আ'-রাদ-তা",       bangla:"তুমি উপেক্ষা করেছো" },
      { arabic:"أَعْرَضْتُمْ",     pro:"আ'-রাদ-তুম",      bangla:"তোমরা উপেক্ষা করেছো" },
      { arabic:"أَعْرَضَ",         pro:"আ'-রা-দা",        bangla:"সে উপেক্ষা করেছে" },
      { arabic:"أَعْرَضُوا",       pro:"আ'-রা-দু",        bangla:"তারা উপেক্ষা করেছে" },
    ],
    present: [
      { arabic:"أُعْرِضُ",         pro:"উ'-রি-দু",        bangla:"আমি উপেক্ষা করি/করবো" },
      { arabic:"نُعْرِضُ",         pro:"নু'-রি-দু",       bangla:"আমরা উপেক্ষা করি/করবো" },
      { arabic:"تُعْرِضُ",         pro:"তু'-রি-দু",       bangla:"তুমি উপেক্ষা করো/করবে" },
      { arabic:"تُعْرِضُونَ",      pro:"তু'-রি-দূ-না",    bangla:"তোমরা উপেক্ষা করো/করবে" },
      { arabic:"يُعْرِضُ",         pro:"ইউ'-রি-দু",       bangla:"সে উপেক্ষা করে/করবে" },
      { arabic:"يُعْرِضُونَ",      pro:"ইউ'-রি-দূ-না",    bangla:"তারা উপেক্ষা করে/করবে" },
    ],
    command:[
      { arabic:"أَعْرِضْ",         pro:"আ'-রিদ",          bangla:"উপেক্ষা করো (তুমি)" },
      { arabic:"أَعْرِضُوا",       pro:"আ'-রি-দু",        bangla:"উপেক্ষা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُعْرِض",          pro:"মু'-রিদ",         bangla:"যিনি উপেক্ষা করেন" },
    ],
    passive:[
      { arabic:"مُعْرَض",          pro:"মু'-রাদ",         bangla:"যাকে উপেক্ষা করা হয়" },
    ]
  }
},

{ id:269, arabic:"كِفَايَة", pro:"কি-ফা-য়া", bangla:"যথেষ্ট হওয়া", english:"was sufficient", count:32, cat:"cat2",
  root:"ك ف ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"كَفَيْتُ",         pro:"কা-ফাই-তু",       bangla:"আমি যথেষ্ট হয়েছি" },
      { arabic:"كَفَيْنَا",        pro:"কা-ফাই-না",       bangla:"আমরা যথেষ্ট হয়েছি" },
      { arabic:"كَفَيْتَ",         pro:"কা-ফাই-তা",       bangla:"তুমি যথেষ্ট হয়েছো" },
      { arabic:"كَفَيْتُمْ",       pro:"কা-ফাই-তুম",      bangla:"তোমরা যথেষ্ট হয়েছো" },
      { arabic:"كَفَى",            pro:"কা-ফা",           bangla:"সে যথেষ্ট হয়েছে" },
      { arabic:"كَفَوْا",          pro:"কা-ফাও",          bangla:"তারা যথেষ্ট হয়েছে" },
    ],
    present: [
      { arabic:"أَكْفِي",          pro:"আক-ফি",           bangla:"আমি যথেষ্ট হই/হবো" },
      { arabic:"نَكْفِي",          pro:"নাক-ফি",          bangla:"আমরা যথেষ্ট হই/হবো" },
      { arabic:"تَكْفِي",          pro:"তাক-ফি",          bangla:"তুমি যথেষ্ট হও/হবে" },
      { arabic:"تَكْفُونَ",        pro:"তাক-ফূ-না",       bangla:"তোমরা যথেষ্ট হও/হবে" },
      { arabic:"يَكْفِي",          pro:"ইয়াক-ফি",         bangla:"সে যথেষ্ট হয়/হবে" },
      { arabic:"يَكْفُونَ",        pro:"ইয়াক-ফূ-না",      bangla:"তারা যথেষ্ট হয়/হবে" },
    ],
    command:[
      { arabic:"اِكْفِ",           pro:"ইক-ফি",           bangla:"যথেষ্ট হও (তুমি)" },
      { arabic:"اِكْفُوا",         pro:"ইক-ফু",           bangla:"যথেষ্ট হও (তোমরা)" },
    ],
    active:[
      { arabic:"كَافٍ",            pro:"কা-ফিন",          bangla:"যিনি যথেষ্ট হন" },
    ],
    passive:[
      { arabic:"مَكْفِيّ",         pro:"মাক-ফি",          bangla:"যে বিষয়ে যথেষ্ট করা হয়" },
    ]
  }
},

{ id:270, arabic:"نَهْي", pro:"নাহ্‌য়ি", bangla:"নিষেধ করা, বিরত রাখা", english:"forbade", count:32, cat:"cat2",
  root:"ن ه ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"نَهَيْتُ",         pro:"না-হাই-তু",       bangla:"আমি নিষেধ করেছি" },
      { arabic:"نَهَيْنَا",        pro:"না-হাই-না",       bangla:"আমরা নিষেধ করেছি" },
      { arabic:"نَهَيْتَ",         pro:"না-হাই-তা",       bangla:"তুমি নিষেধ করেছো" },
      { arabic:"نَهَيْتُمْ",       pro:"না-হাই-তুম",      bangla:"তোমরা নিষেধ করেছো" },
      { arabic:"نَهَى",            pro:"না-হা",           bangla:"সে নিষেধ করেছে" },
      { arabic:"نَهَوْا",          pro:"না-হাও",          bangla:"তারা নিষেধ করেছে" },
    ],
    present: [
      { arabic:"أَنْهَى",          pro:"আন-হা",           bangla:"আমি নিষেধ করি/করবো" },
      { arabic:"نَنْهَى",          pro:"নান-হা",          bangla:"আমরা নিষেধ করি/করবো" },
      { arabic:"تَنْهَى",          pro:"তান-হা",          bangla:"তুমি নিষেধ করো/করবে" },
      { arabic:"تَنْهَوْنَ",       pro:"তান-হাও-না",      bangla:"তোমরা নিষেধ করো/করবে" },
      { arabic:"يَنْهَى",          pro:"ইয়ান-হা",         bangla:"সে নিষেধ করে/করবে" },
      { arabic:"يَنْهَوْنَ",       pro:"ইয়ান-হাও-না",     bangla:"তারা নিষেধ করে/করবে" },
    ],
    command:[
      { arabic:"اِنْهَ",           pro:"ইন-হা",           bangla:"নিষেধ করো (তুমি)" },
      { arabic:"اِنْهَوْا",        pro:"ইন-হাও",          bangla:"নিষেধ করো (তোমরা)" },
    ],
    active:[
      { arabic:"نَاهٍ",            pro:"না-হিন",          bangla:"যিনি নিষেধ করেন" },
    ],
    passive:[
      { arabic:"مَنْهِيّ",         pro:"মান-হি",          bangla:"যাকে নিষেধ করা হয়" },
    ]
  }
},
{ id:271, arabic:"نَفْع", pro:"নাফ্‌'", bangla:"উপকার করা", english:"benefited", count:31, cat:"cat2",
  root:"ن ف ع",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"نَفَعْتُ",         pro:"না-ফা'-তু",       bangla:"আমি উপকার করেছি" },
      { arabic:"نَفَعْنَا",        pro:"না-ফা'-না",       bangla:"আমরা উপকার করেছি" },
      { arabic:"نَفَعْتَ",         pro:"না-ফা'-তা",       bangla:"তুমি উপকার করেছো" },
      { arabic:"نَفَعْتُمْ",       pro:"না-ফা'-তুম",      bangla:"তোমরা উপকার করেছো" },
      { arabic:"نَفَعَ",           pro:"না-ফা-'আ",        bangla:"সে উপকার করেছে" },
      { arabic:"نَفَعُوا",         pro:"না-ফা-'উ",        bangla:"তারা উপকার করেছে" },
    ],
    present: [
      { arabic:"أَنْفَعُ",         pro:"আন-ফা-'উ",        bangla:"আমি উপকার করি/করবো" },
      { arabic:"نَنْفَعُ",         pro:"নান-ফা-'উ",       bangla:"আমরা উপকার করি/করবো" },
      { arabic:"تَنْفَعُ",         pro:"তান-ফা-'উ",       bangla:"তুমি উপকার করো/করবে" },
      { arabic:"تَنْفَعُونَ",      pro:"তান-ফা-'ঊ-না",    bangla:"তোমরা উপকার করো/করবে" },
      { arabic:"يَنْفَعُ",         pro:"ইয়ান-ফা-'উ",      bangla:"সে উপকার করে/করবে" },
      { arabic:"يَنْفَعُونَ",      pro:"ইয়ান-ফা-'ঊ-না",   bangla:"তারা উপকার করে/করবে" },
    ],
    command:[
      { arabic:"اِنْفَعْ",         pro:"ইন-ফা'",          bangla:"উপকার করো (তুমি)" },
      { arabic:"اِنْفَعُوا",       pro:"ইন-ফা-'উ",        bangla:"উপকার করো (তোমরা)" },
    ],
    active:[
      { arabic:"نَافِع",           pro:"না-ফি'",          bangla:"যিনি উপকার করেন" },
    ],
    passive:[
      { arabic:"مَنْفُوع",         pro:"মান-ফূ'",         bangla:"যার উপকার করা হয়" },
    ]
  }
},

{ id:272, arabic:"سُوْء", pro:"সূ", bangla:"নিকৃষ্ট হওয়া", english:"was evil/harmed", count:30, cat:"cat2",
  root:"س و ا",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"سُؤْتُ",           pro:"সু'-তু",          bangla:"আমি নিকৃষ্ট হয়েছি" },
      { arabic:"سُؤْنَا",          pro:"সু'-না",          bangla:"আমরা নিকৃষ্ট হয়েছি" },
      { arabic:"سُؤْتَ",           pro:"সু'-তা",          bangla:"তুমি নিকৃষ্ট হয়েছো" },
      { arabic:"سُؤْتُمْ",         pro:"সু'-তুম",         bangla:"তোমরা নিকৃষ্ট হয়েছো" },
      { arabic:"سَاءَ",            pro:"সা-আ",            bangla:"সে নিকৃষ্ট হয়েছে" },
      { arabic:"سَاءُوا",          pro:"সা-উ",            bangla:"তারা নিকৃষ্ট হয়েছে" },
    ],
    present: [
      { arabic:"أَسُوءُ",          pro:"আ-সূ'উ",          bangla:"আমি নিকৃষ্ট হই/হবো" },
      { arabic:"نَسُوءُ",          pro:"না-সূ'উ",         bangla:"আমরা নিকৃষ্ট হই/হবো" },
      { arabic:"تَسُوءُ",          pro:"তা-সূ'উ",         bangla:"তুমি নিকৃষ্ট হও/হবে" },
      { arabic:"تَسُوءُونَ",       pro:"তা-সূ-উ-না",      bangla:"তোমরা নিকৃষ্ট হও/হবে" },
      { arabic:"يَسُوءُ",          pro:"ইয়া-সূ'উ",        bangla:"সে নিকৃষ্ট হয়/হবে" },
      { arabic:"يَسُوءُونَ",       pro:"ইয়া-সূ-উ-না",     bangla:"তারা নিকৃষ্ট হয়/হবে" },
    ],
    command:[
      { arabic:"سُؤْ",             pro:"সু'",             bangla:"নিকৃষ্ট হও (তুমি)" },
      { arabic:"سُؤُوا",           pro:"সু-উ",            bangla:"নিকৃষ্ট হও (তোমরা)" },
    ],
    active:[
      { arabic:"سَائِء",           pro:"সা-য়ি'",          bangla:"যা নিকৃষ্ট" },
    ],
    passive:[
      { arabic:"مَسُوء",           pro:"মা-সূ'",          bangla:"যাকে নিকৃষ্ট করা হয়" },
    ]
  }
},

{ id:273, arabic:"عَسَى", pro:"'আ-সা", bangla:"আশা করা, সম্ভাবনা", english:"perhaps/hoped", count:30, cat:"cat2",
  root:"ع س ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"عَسَيْتُ",         pro:"'আ-সাই-তু",       bangla:"আমি আশা করেছি" },
      { arabic:"عَسَيْنَا",        pro:"'আ-সাই-না",       bangla:"আমরা আশা করেছি" },
      { arabic:"عَسَيْتَ",         pro:"'আ-সাই-তা",       bangla:"তুমি আশা করেছো" },
      { arabic:"عَسَيْتُمْ",       pro:"'আ-সাই-তুম",      bangla:"তোমরা আশা করেছো" },
      { arabic:"عَسَى",            pro:"'আ-সা",           bangla:"সে আশা করেছে" },
      { arabic:"عَسَوْا",          pro:"'আ-সাও",          bangla:"তারা আশা করেছে" },
    ],
    present: [
      { arabic:"أَعْسَى",          pro:"আ'-সা",           bangla:"আমি আশা করি/করবো" },
      { arabic:"نَعْسَى",          pro:"না'-সা",          bangla:"আমরা আশা করি/করবো" },
      { arabic:"تَعْسَى",          pro:"তা'-সা",          bangla:"তুমি আশা করো/করবে" },
      { arabic:"تَعْسَوْنَ",       pro:"তা'-সাও-না",      bangla:"তোমরা আশা করো/করবে" },
      { arabic:"يَعْسَى",          pro:"ইয়া'-সা",         bangla:"সে আশা করে/করবে" },
      { arabic:"يَعْسَوْنَ",       pro:"ইয়া'-সাও-না",     bangla:"তারা আশা করে/করবে" },
    ],
    command:[
      { arabic:"اِعْسَ",           pro:"ই'-সা",           bangla:"আশা করো (তুমি)" },
      { arabic:"اِعْسَوْا",        pro:"ই'-সাও",          bangla:"আশা করো (তোমরা)" },
    ],
    active:[
      { arabic:"عَاسٍ",            pro:"'আ-সিন",          bangla:"যিনি আশা করেন" },
    ],
    passive:[
      { arabic:"مَعْسِيّ",         pro:"মা'-সি",          bangla:"যে বিষয়ে আশা করা হয়" },
    ]
  }
},

{ id:274, arabic:"لَبْث", pro:"লাব্‌স", bangla:"অবস্থান করা, বিলম্ব করা", english:"stayed/tarried", count:30, cat:"cat2",
  root:"ل ب ث",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"لَبِثْتُ",         pro:"লা-বিস-তু",       bangla:"আমি অবস্থান করেছি" },
      { arabic:"لَبِثْنَا",        pro:"লা-বিস-না",       bangla:"আমরা অবস্থান করেছি" },
      { arabic:"لَبِثْتَ",         pro:"লা-বিস-তা",       bangla:"তুমি অবস্থান করেছো" },
      { arabic:"لَبِثْتُمْ",       pro:"লা-বিস-তুম",      bangla:"তোমরা অবস্থান করেছো" },
      { arabic:"لَبِثَ",           pro:"লা-বি-সা",        bangla:"সে অবস্থান করেছে" },
      { arabic:"لَبِثُوا",         pro:"লা-বি-সু",        bangla:"তারা অবস্থান করেছে" },
    ],
    present: [
      { arabic:"أَلْبَثُ",         pro:"আল-বা-সু",        bangla:"আমি অবস্থান করি/করবো" },
      { arabic:"نَلْبَثُ",         pro:"নাল-বা-সু",       bangla:"আমরা অবস্থান করি/করবো" },
      { arabic:"تَلْبَثُ",         pro:"তাল-বা-সু",       bangla:"তুমি অবস্থান করো/করবে" },
      { arabic:"تَلْبَثُونَ",      pro:"তাল-বা-সূ-না",    bangla:"তোমরা অবস্থান করো/করবে" },
      { arabic:"يَلْبَثُ",         pro:"ইয়াল-বা-সু",      bangla:"সে অবস্থান করে/করবে" },
      { arabic:"يَلْبَثُونَ",      pro:"ইয়াল-বা-সূ-না",   bangla:"তারা অবস্থান করে/করবে" },
    ],
    command:[
      { arabic:"اِلْبَثْ",         pro:"ইল-বাস",          bangla:"অবস্থান করো (তুমি)" },
      { arabic:"اِلْبَثُوا",       pro:"ইল-বা-সু",        bangla:"অবস্থান করো (তোমরা)" },
    ],
    active:[
      { arabic:"لَابِث",           pro:"লা-বিস",          bangla:"যিনি অবস্থান করেন" },
    ],
    passive:[
      { arabic:"مَلْبُوث",         pro:"মাল-বূস",         bangla:"যাকে অবস্থান করানো হয়" },
    ]
  }
},

{ id:275, arabic:"تَوْلِيَة", pro:"তাও-লি-ইয়া", bangla:"ফিরে যাওয়া, মুখ ফিরিয়ে নেওয়া", english:"turned away/back", count:30, cat:"cat2",
  root:"و ل ي",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"وَلَّيْتُ",        pro:"ওয়াল-লাই-তু",     bangla:"আমি ফিরে গিয়েছি" },
      { arabic:"وَلَّيْنَا",       pro:"ওয়াল-লাই-না",     bangla:"আমরা ফিরে গিয়েছি" },
      { arabic:"وَلَّيْتَ",        pro:"ওয়াল-লাই-তা",     bangla:"তুমি ফিরে গিয়েছো" },
      { arabic:"وَلَّيْتُمْ",      pro:"ওয়াল-লাই-তুম",    bangla:"তোমরা ফিরে গিয়েছো" },
      { arabic:"وَلَّى",           pro:"ওয়াল-লা",         bangla:"সে ফিরে গিয়েছে" },
      { arabic:"وَلَّوْا",         pro:"ওয়াল-লাও",        bangla:"তারা ফিরে গিয়েছে" },
    ],
    present: [
      { arabic:"أُوَلِّي",         pro:"উ-ওয়াল-লি",       bangla:"আমি ফিরে যাই/যাবো" },
      { arabic:"نُوَلِّي",         pro:"নু-ওয়াল-লি",      bangla:"আমরা ফিরে যাই/যাবো" },
      { arabic:"تُوَلِّي",         pro:"তু-ওয়াল-লি",      bangla:"তুমি ফিরে যাও/যাবে" },
      { arabic:"تُوَلُّونَ",       pro:"তু-ওয়াল-লূ-না",   bangla:"তোমরা ফিরে যাও/যাবে" },
      { arabic:"يُوَلِّي",         pro:"ইউ-ওয়াল-লি",      bangla:"সে ফিরে যায়/যাবে" },
      { arabic:"يُوَلُّونَ",       pro:"ইউ-ওয়াল-লূ-না",   bangla:"তারা ফিরে যায়/যাবে" },
    ],
    command:[
      { arabic:"وَلِّ",            pro:"ওয়াল-লি",         bangla:"ফিরে যাও (তুমি)" },
      { arabic:"وَلُّوا",          pro:"ওয়াল-লু",         bangla:"ফিরে যাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُوَلٍّ",          pro:"মু-ওয়াল-লিন",     bangla:"যিনি ফিরে যান" },
    ],
    passive:[
      { arabic:"مُوَلًّى",         pro:"মু-ওয়াল-লান",     bangla:"যাকে ফিরিয়ে দেওয়া হয়" },
    ]
  }
},

{ id:276, arabic:"إِبْصَار", pro:"ইব-সার", bangla:"দেখা", english:"saw/perceived", count:29, cat:"cat2",
  root:"ب ص ر",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَبْصَرْتُ",       pro:"আব-সার-তু",       bangla:"আমি দেখেছি" },
      { arabic:"أَبْصَرْنَا",      pro:"আব-সার-না",       bangla:"আমরা দেখেছি" },
      { arabic:"أَبْصَرْتَ",       pro:"আব-সার-তা",       bangla:"তুমি দেখেছো" },
      { arabic:"أَبْصَرْتُمْ",     pro:"আব-সার-তুম",      bangla:"তোমরা দেখেছো" },
      { arabic:"أَبْصَرَ",         pro:"আব-সা-রা",        bangla:"সে দেখেছে" },
      { arabic:"أَبْصَرُوا",       pro:"আব-সা-রু",        bangla:"তারা দেখেছে" },
    ],
    present: [
      { arabic:"أُبْصِرُ",         pro:"উব-সি-রু",        bangla:"আমি দেখি/দেখবো" },
      { arabic:"نُبْصِرُ",         pro:"নুব-সি-রু",       bangla:"আমরা দেখি/দেখবো" },
      { arabic:"تُبْصِرُ",         pro:"তুব-সি-রু",       bangla:"তুমি দেখো/দেখবে" },
      { arabic:"تُبْصِرُونَ",      pro:"তুব-সি-রূ-না",    bangla:"তোমরা দেখো/দেখবে" },
      { arabic:"يُبْصِرُ",         pro:"ইউব-সি-রু",       bangla:"সে দেখে/দেখবে" },
      { arabic:"يُبْصِرُونَ",      pro:"ইউব-সি-রূ-না",    bangla:"তারা দেখে/দেখবে" },
    ],
    command:[
      { arabic:"أَبْصِرْ",         pro:"আব-সির",          bangla:"দেখো (তুমি)" },
      { arabic:"أَبْصِرُوا",       pro:"আব-সি-রু",        bangla:"দেখো (তোমরা)" },
    ],
    active:[
      { arabic:"مُبْصِر",          pro:"মুব-সির",         bangla:"যিনি দেখেন" },
    ],
    passive:[
      { arabic:"مُبْصَر",          pro:"মুব-সার",         bangla:"যাকে দেখানো হয়" },
    ]
  }
},

{ id:277, arabic:"اِسْتِجَابَة", pro:"ইস-তি-জা-বা", bangla:"সাড়া দেওয়া", english:"responded/answered", count:28, cat:"cat2",
  root:"ج و ب",form:"ফর্ম - X",
  forms: {
    past: [
      { arabic:"اِسْتَجَبْتُ",     pro:"ইস-তা-জাব-তু",    bangla:"আমি সাড়া দিয়েছি" },
      { arabic:"اِسْتَجَبْنَا",    pro:"ইস-তা-জাব-না",    bangla:"আমরা সাড়া দিয়েছি" },
      { arabic:"اِسْتَجَبْتَ",     pro:"ইস-তা-জাব-তা",    bangla:"তুমি সাড়া দিয়েছো" },
      { arabic:"اِسْتَجَبْتُمْ",   pro:"ইস-তা-জাব-তুম",   bangla:"তোমরা সাড়া দিয়েছো" },
      { arabic:"اِسْتَجَابَ",      pro:"ইস-তা-জা-বা",     bangla:"সে সাড়া দিয়েছে" },
      { arabic:"اِسْتَجَابُوا",    pro:"ইস-তা-জা-বু",     bangla:"তারা সাড়া দিয়েছে" },
    ],
    present: [
      { arabic:"أَسْتَجِيبُ",      pro:"আস-তা-জি-বু",     bangla:"আমি সাড়া দিই/দেবো" },
      { arabic:"نَسْتَجِيبُ",      pro:"নাস-তা-জি-বু",    bangla:"আমরা সাড়া দিই/দেবো" },
      { arabic:"تَسْتَجِيبُ",      pro:"তাস-তা-জি-বু",    bangla:"তুমি সাড়া দাও/দেবে" },
      { arabic:"تَسْتَجِيبُونَ",   pro:"তাস-তা-জি-বূ-না", bangla:"তোমরা সাড়া দাও/দেবে" },
      { arabic:"يَسْتَجِيبُ",      pro:"ইয়াস-তা-জি-বু",   bangla:"সে সাড়া দেয়/দেবে" },
      { arabic:"يَسْتَجِيبُونَ",   pro:"ইয়াস-তা-জি-বূ-না", bangla:"তারা সাড়া দেয়/দেবে" },
    ],
    command:[
      { arabic:"اِسْتَجِبْ",       pro:"ইস-তা-জিব",       bangla:"সাড়া দাও (তুমি)" },
      { arabic:"اِسْتَجِيبُوا",    pro:"ইস-তা-জি-বু",     bangla:"সাড়া দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَجِيب",       pro:"মুস-তা-জিব",      bangla:"যিনি সাড়া দেন" },
    ],
    passive:[
      { arabic:"مُسْتَجَاب",       pro:"মুস-তা-জাব",      bangla:"যাকে সাড়া দেওয়া হয়" },
    ]
  }
},

{ id:278, arabic:"رَحْمَة", pro:"রাহ-মা", bangla:"দয়া করা, অনুগ্রহ করা", english:"showed mercy", count:28, cat:"cat2",
  root:"ر ح م",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"رَحِمْتُ",         pro:"রা-হিম-তু",       bangla:"আমি দয়া করেছি" },
      { arabic:"رَحِمْنَا",        pro:"রা-হিম-না",       bangla:"আমরা দয়া করেছি" },
      { arabic:"رَحِمْتَ",         pro:"রা-হিম-তা",       bangla:"তুমি দয়া করেছো" },
      { arabic:"رَحِمْتُمْ",       pro:"রা-হিম-তুম",      bangla:"তোমরা দয়া করেছো" },
      { arabic:"رَحِمَ",           pro:"রা-হি-মা",        bangla:"সে দয়া করেছে" },
      { arabic:"رَحِمُوا",         pro:"রা-হি-মু",        bangla:"তারা দয়া করেছে" },
    ],
    present: [
      { arabic:"أَرْحَمُ",         pro:"আর-হা-মু",        bangla:"আমি দয়া করি/করবো" },
      { arabic:"نَرْحَمُ",         pro:"নার-হা-মু",       bangla:"আমরা দয়া করি/করবো" },
      { arabic:"تَرْحَمُ",         pro:"তার-হা-মু",       bangla:"তুমি দয়া করো/করবে" },
      { arabic:"تَرْحَمُونَ",      pro:"তার-হা-মূ-না",    bangla:"তোমরা দয়া করো/করবে" },
      { arabic:"يَرْحَمُ",         pro:"ইয়ার-হা-মু",      bangla:"সে দয়া করে/করবে" },
      { arabic:"يَرْحَمُونَ",      pro:"ইয়ার-হা-মূ-না",   bangla:"তারা দয়া করে/করবে" },
    ],
    command:[
      { arabic:"اِرْحَمْ",         pro:"ইর-হাম",          bangla:"দয়া করো (তুমি)" },
      { arabic:"اِرْحَمُوا",       pro:"ইর-হা-মু",        bangla:"দয়া করো (তোমরা)" },
    ],
    active:[
      { arabic:"رَاحِم",           pro:"রা-হিম",          bangla:"যিনি দয়া করেন" },
    ],
    passive:[
      { arabic:"مَرْحُوم",         pro:"মার-হূম",         bangla:"যাকে দয়া করা হয়" },
    ]
  }
},

{ id:279, arabic:"إِصْبَاح", pro:"ইস-বাহ", bangla:"সকাল হওয়া", english:"became morning", count:28, cat:"cat2",
  root:"ص ب ح",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَصْبَحْتُ",       pro:"আস-বাহ-তু",       bangla:"আমি হয়েছি" },
      { arabic:"أَصْبَحْنَا",      pro:"আস-বাহ-না",       bangla:"আমরা হয়েছি" },
      { arabic:"أَصْبَحْتَ",       pro:"আস-বাহ-তা",       bangla:"তুমি হয়েছো" },
      { arabic:"أَصْبَحْتُمْ",     pro:"আস-বাহ-তুম",      bangla:"তোমরা হয়েছো" },
      { arabic:"أَصْبَحَ",         pro:"আস-বা-হা",        bangla:"সে হয়েছে" },
      { arabic:"أَصْبَحُوا",       pro:"আস-বা-হু",        bangla:"তারা হয়েছে" },
    ],
    present: [
      { arabic:"أُصْبِحُ",         pro:"উস-বি-হু",        bangla:"আমি হই/হবো" },
      { arabic:"نُصْبِحُ",         pro:"নুস-বি-হু",       bangla:"আমরা হই/হবো" },
      { arabic:"تُصْبِحُ",         pro:"তুস-বি-হু",       bangla:"তুমি হও/হবে" },
      { arabic:"تُصْبِحُونَ",      pro:"তুস-বি-হূ-না",    bangla:"তোমরা হও/হবে" },
      { arabic:"يُصْبِحُ",         pro:"ইউস-বি-হু",       bangla:"সে হয়/হবে" },
      { arabic:"يُصْبِحُونَ",      pro:"ইউস-বি-হূ-না",    bangla:"তারা হয়/হবে" },
    ],
    command:[
      { arabic:"أَصْبِحْ",         pro:"আস-বিহ",          bangla:"হও (তুমি)" },
      { arabic:"أَصْبِحُوا",       pro:"আস-বি-হু",        bangla:"হও (তোমরা)" },
    ],
    active:[
      { arabic:"مُصْبِح",          pro:"মুস-বিহ",         bangla:"যিনি হন" },
    ],
    passive:[
      { arabic:"مُصْبَح",          pro:"মুস-বাহ",         bangla:"যার সকাল হয়" },
    ]
  }
},

{ id:280, arabic:"إِصْلَاح", pro:"ইস-লাহ", bangla:"সংশোধন করা, মীমাংসা করা", english:"reformed/reconciled", count:28, cat:"cat2",
  root:"ص ل ح",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَصْلَحْتُ",       pro:"আস-লাহ-তু",       bangla:"আমি সংশোধন করেছি" },
      { arabic:"أَصْلَحْنَا",      pro:"আস-লাহ-না",       bangla:"আমরা সংশোধন করেছি" },
      { arabic:"أَصْلَحْتَ",       pro:"আস-লাহ-তা",       bangla:"তুমি সংশোধন করেছো" },
      { arabic:"أَصْلَحْتُمْ",     pro:"আস-লাহ-তুম",      bangla:"তোমরা সংশোধন করেছো" },
      { arabic:"أَصْلَحَ",         pro:"আস-লা-হা",        bangla:"সে সংশোধন করেছে" },
      { arabic:"أَصْلَحُوا",       pro:"আস-লা-হু",        bangla:"তারা সংশোধন করেছে" },
    ],
    present: [
      { arabic:"أُصْلِحُ",         pro:"উস-লি-হু",        bangla:"আমি সংশোধন করি/করবো" },
      { arabic:"نُصْلِحُ",         pro:"নুস-লি-হু",       bangla:"আমরা সংশোধন করি/করবো" },
      { arabic:"تُصْلِحُ",         pro:"তুস-লি-হু",       bangla:"তুমি সংশোধন করো/করবে" },
      { arabic:"تُصْلِحُونَ",      pro:"তুস-লি-হূ-না",    bangla:"তোমরা সংশোধন করো/করবে" },
      { arabic:"يُصْلِحُ",         pro:"ইউস-লি-হু",       bangla:"সে সংশোধন করে/করবে" },
      { arabic:"يُصْلِحُونَ",      pro:"ইউস-লি-হূ-না",    bangla:"তারা সংশোধন করে/করবে" },
    ],
    command:[
      { arabic:"أَصْلِحْ",         pro:"আস-লিহ",          bangla:"সংশোধন করো (তুমি)" },
      { arabic:"أَصْلِحُوا",       pro:"আস-লি-হু",        bangla:"সংশোধন করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُصْلِح",          pro:"মুস-লিহ",         bangla:"যিনি সংশোধন করেন" },
    ],
    passive:[
      { arabic:"مُصْلَح",          pro:"মুস-লাহ",         bangla:"যা সংশোধন করা হয়" },
    ]
  }
},
{ id:281, arabic:"إِغْنَاء", pro:"ইগ-না", bangla:"সাচ্ছল্যে আনা, অভাবমুক্ত করা", english:"enriched/sufficed", count:28, cat:"cat2",
  root:"غ ن ي",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَغْنَيْتُ",       pro:"আগ-নাই-তু",       bangla:"আমি সাচ্ছল্যে এনেছি" },
      { arabic:"أَغْنَيْنَا",      pro:"আগ-নাই-না",       bangla:"আমরা সাচ্ছল্যে এনেছি" },
      { arabic:"أَغْنَيْتَ",       pro:"আগ-নাই-তা",       bangla:"তুমি সাচ্ছল্যে এনেছো" },
      { arabic:"أَغْنَيْتُمْ",     pro:"আগ-নাই-তুম",      bangla:"তোমরা সাচ্ছল্যে এনেছো" },
      { arabic:"أَغْنَى",          pro:"আগ-না",           bangla:"সে সাচ্ছল্যে এনেছে" },
      { arabic:"أَغْنَوْا",        pro:"আগ-নাও",          bangla:"তারা সাচ্ছল্যে এনেছে" },
    ],
    present: [
      { arabic:"أُغْنِي",          pro:"উগ-নি",           bangla:"আমি সাচ্ছল্যে আনি/আনবো" },
      { arabic:"نُغْنِي",          pro:"নুগ-নি",          bangla:"আমরা সাচ্ছল্যে আনি/আনবো" },
      { arabic:"تُغْنِي",          pro:"তুগ-নি",          bangla:"তুমি সাচ্ছল্যে আনো/আনবে" },
      { arabic:"تُغْنُونَ",        pro:"তুগ-নূ-না",       bangla:"তোমরা সাচ্ছল্যে আনো/আনবে" },
      { arabic:"يُغْنِي",          pro:"ইউগ-নি",          bangla:"সে সাচ্ছল্যে আনে/আনবে" },
      { arabic:"يُغْنُونَ",        pro:"ইউগ-নূ-না",       bangla:"তারা সাচ্ছল্যে আনে/আনবে" },
    ],
    command:[
      { arabic:"أَغْنِ",           pro:"আগ-নি",           bangla:"সাচ্ছল্যে আনো (তুমি)" },
      { arabic:"أَغْنُوا",         pro:"আগ-নু",           bangla:"সাচ্ছল্যে আনো (তোমরা)" },
    ],
    active:[
      { arabic:"مُغْنٍ",           pro:"মুগ-নিন",         bangla:"যিনি সাচ্ছল্যে আনেন" },
    ],
    passive:[
      { arabic:"مُغْنًى",          pro:"মুগ-নান",         bangla:"যাকে সাচ্ছল্যে আনা হয়" },
    ]
  }
},

{ id:282, arabic:"مُجَاهَدَة", pro:"মু-জা-হা-দা", bangla:"জিহাদ করা, চেষ্টা করা", english:"strove/struggled", count:27, cat:"cat2",
  root:"ج ه د",form:"ফর্ম - III",
  forms: {
    past: [
      { arabic:"جَاهَدْتُ",        pro:"জা-হাদ-তু",       bangla:"আমি জিহাদ করেছি" },
      { arabic:"جَاهَدْنَا",       pro:"জা-হাদ-না",       bangla:"আমরা জিহাদ করেছি" },
      { arabic:"جَاهَدْتَ",        pro:"জা-হাদ-তা",       bangla:"তুমি জিহাদ করেছো" },
      { arabic:"جَاهَدْتُمْ",      pro:"জা-হাদ-তুম",      bangla:"তোমরা জিহাদ করেছো" },
      { arabic:"جَاهَدَ",          pro:"জা-হা-দা",        bangla:"সে জিহাদ করেছে" },
      { arabic:"جَاهَدُوا",        pro:"জা-হা-দু",        bangla:"তারা জিহাদ করেছে" },
    ],
    present: [
      { arabic:"أُجَاهِدُ",        pro:"উ-জা-হি-দু",      bangla:"আমি জিহাদ করি/করবো" },
      { arabic:"نُجَاهِدُ",        pro:"নু-জা-হি-দু",     bangla:"আমরা জিহাদ করি/করবো" },
      { arabic:"تُجَاهِدُ",        pro:"তু-জা-হি-দু",     bangla:"তুমি জিহাদ করো/করবে" },
      { arabic:"تُجَاهِدُونَ",     pro:"তু-জা-হি-দূ-না",  bangla:"তোমরা জিহাদ করো/করবে" },
      { arabic:"يُجَاهِدُ",        pro:"ইউ-জা-হি-দু",     bangla:"সে জিহাদ করে/করবে" },
      { arabic:"يُجَاهِدُونَ",     pro:"ইউ-জা-হি-দূ-না",  bangla:"তারা জিহাদ করে/করবে" },
    ],
    command:[
      { arabic:"جَاهِدْ",          pro:"জা-হিদ",          bangla:"জিহাদ করো (তুমি)" },
      { arabic:"جَاهِدُوا",        pro:"জা-হি-দু",        bangla:"জিহাদ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُجَاهِد",         pro:"মু-জা-হিদ",       bangla:"যিনি জিহাদ করেন" },
    ],
    passive:[
      { arabic:"مُجَاهَد",         pro:"মু-জা-হাদ",       bangla:"যা নিয়ে জিহাদ করা হয়" },
    ]
  }
},

{ id:283, arabic:"عِصْيَان", pro:"ইস-য়ান", bangla:"অবাধ্য হওয়া, অমান্য করা", english:"disobeyed", count:27, cat:"cat2",
  root:"ع ص ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"عَصَيْتُ",         pro:"'আ-সাই-তু",       bangla:"আমি অমান্য করেছি" },
      { arabic:"عَصَيْنَا",        pro:"'আ-সাই-না",       bangla:"আমরা অমান্য করেছি" },
      { arabic:"عَصَيْتَ",         pro:"'আ-সাই-তা",       bangla:"তুমি অমান্য করেছো" },
      { arabic:"عَصَيْتُمْ",       pro:"'আ-সাই-তুম",      bangla:"তোমরা অমান্য করেছো" },
      { arabic:"عَصَى",            pro:"'আ-সা",           bangla:"সে অমান্য করেছে" },
      { arabic:"عَصَوْا",          pro:"'আ-সাও",          bangla:"তারা অমান্য করেছে" },
    ],
    present: [
      { arabic:"أَعْصِي",          pro:"আ'-সি",           bangla:"আমি অমান্য করি/করবো" },
      { arabic:"نَعْصِي",          pro:"না'-সি",          bangla:"আমরা অমান্য করি/করবো" },
      { arabic:"تَعْصِي",          pro:"তা'-সি",          bangla:"তুমি অমান্য করো/করবে" },
      { arabic:"تَعْصُونَ",        pro:"তা'-সূ-না",       bangla:"তোমরা অমান্য করো/করবে" },
      { arabic:"يَعْصِي",          pro:"ইয়া'-সি",         bangla:"সে অমান্য করে/করবে" },
      { arabic:"يَعْصُونَ",        pro:"ইয়া'-সূ-না",      bangla:"তারা অমান্য করে/করবে" },
    ],
    command:[
      { arabic:"اِعْصِ",           pro:"ই'-সি",           bangla:"অমান্য করো (তুমি)" },
      { arabic:"اِعْصُوا",         pro:"ই'-সু",           bangla:"অমান্য করো (তোমরা)" },
    ],
    active:[
      { arabic:"عَاصٍ",            pro:"'আ-সিন",          bangla:"যিনি অমান্য করেন" },
    ],
    passive:[
      { arabic:"مَعْصِيّ",         pro:"মা'-সি",          bangla:"যাকে অমান্য করা হয়" },
    ]
  }
},

{ id:284, arabic:"عَفْو", pro:"'আফ্‌ও", bangla:"ক্ষমা করা, মাফ করা", english:"forgave/pardoned", count:27, cat:"cat2",
  root:"ع ف و",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"عَفَوْتُ",         pro:"'আ-ফাও-তু",       bangla:"আমি ক্ষমা করেছি" },
      { arabic:"عَفَوْنَا",        pro:"'আ-ফাও-না",       bangla:"আমরা ক্ষমা করেছি" },
      { arabic:"عَفَوْتَ",         pro:"'আ-ফাও-তা",       bangla:"তুমি ক্ষমা করেছো" },
      { arabic:"عَفَوْتُمْ",       pro:"'আ-ফাও-তুম",      bangla:"তোমরা ক্ষমা করেছো" },
      { arabic:"عَفَا",            pro:"'আ-ফা",           bangla:"সে ক্ষমা করেছে" },
      { arabic:"عَفَوْا",          pro:"'আ-ফাও",          bangla:"তারা ক্ষমা করেছে" },
    ],
    present: [
      { arabic:"أَعْفُو",          pro:"আ'-ফূ",           bangla:"আমি ক্ষমা করি/করবো" },
      { arabic:"نَعْفُو",          pro:"না'-ফূ",          bangla:"আমরা ক্ষমা করি/করবো" },
      { arabic:"تَعْفُو",          pro:"তা'-ফূ",          bangla:"তুমি ক্ষমা করো/করবে" },
      { arabic:"تَعْفُونَ",        pro:"তা'-ফূ-না",       bangla:"তোমরা ক্ষমা করো/করবে" },
      { arabic:"يَعْفُو",          pro:"ইয়া'-ফূ",         bangla:"সে ক্ষমা করে/করবে" },
      { arabic:"يَعْفُونَ",        pro:"ইয়া'-ফূ-না",      bangla:"তারা ক্ষমা করে/করবে" },
    ],
    command:[
      { arabic:"اُعْفُ",           pro:"উ'-ফু",           bangla:"ক্ষমা করো (তুমি)" },
      { arabic:"اُعْفُوا",         pro:"উ'-ফু",           bangla:"ক্ষমা করো (তোমরা)" },
    ],
    active:[
      { arabic:"عَافٍ",            pro:"'আ-ফিন",          bangla:"যিনি ক্ষমা করেন" },
    ],
    passive:[
      { arabic:"مَعْفُوّ",         pro:"মা'-ফু",          bangla:"যাকে ক্ষমা করা হয়" },
    ]
  }
},

{ id:285, arabic:"إِفْلَاح", pro:"ইফ-লাহ", bangla:"সফল হওয়া", english:"succeeded", count:27, cat:"cat2",
  root:"ف ل ح",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَفْلَحْتُ",       pro:"আফ-লাহ-তু",       bangla:"আমি সফল হয়েছি" },
      { arabic:"أَفْلَحْنَا",      pro:"আফ-লাহ-না",       bangla:"আমরা সফল হয়েছি" },
      { arabic:"أَفْلَحْتَ",       pro:"আফ-লাহ-তা",       bangla:"তুমি সফল হয়েছো" },
      { arabic:"أَفْلَحْتُمْ",     pro:"আফ-লাহ-তুম",      bangla:"তোমরা সফল হয়েছো" },
      { arabic:"أَفْلَحَ",         pro:"আফ-লা-হা",        bangla:"সে সফল হয়েছে" },
      { arabic:"أَفْلَحُوا",       pro:"আফ-লা-হু",        bangla:"তারা সফল হয়েছে" },
    ],
    present: [
      { arabic:"أُفْلِحُ",         pro:"উফ-লি-হু",        bangla:"আমি সফল হই/হবো" },
      { arabic:"نُفْلِحُ",         pro:"নুফ-লি-হু",       bangla:"আমরা সফল হই/হবো" },
      { arabic:"تُفْلِحُ",         pro:"তুফ-লি-হু",       bangla:"তুমি সফল হও/হবে" },
      { arabic:"تُفْلِحُونَ",      pro:"তুফ-লি-হূ-না",    bangla:"তোমরা সফল হও/হবে" },
      { arabic:"يُفْلِحُ",         pro:"ইউফ-লি-হু",       bangla:"সে সফল হয়/হবে" },
      { arabic:"يُفْلِحُونَ",      pro:"ইউফ-লি-হূ-না",    bangla:"তারা সফল হয়/হবে" },
    ],
    command:[
      { arabic:"أَفْلِحْ",         pro:"আফ-লিহ",          bangla:"সফল হও (তুমি)" },
      { arabic:"أَفْلِحُوا",       pro:"আফ-লি-হু",        bangla:"সফল হও (তোমরা)" },
    ],
    active:[
      { arabic:"مُفْلِح",          pro:"মুফ-লিহ",         bangla:"যিনি সফল হন" },
    ],
    passive:[
      { arabic:"مُفْلَح",          pro:"মুফ-লাহ",         bangla:"যাকে সফল করা হয়" },
    ]
  }
},

{ id:286, arabic:"تَقْدِيم", pro:"তাক-দিম", bangla:"আগে পাঠানো, পেশ করা", english:"presented/sent forth", count:27, cat:"cat2",
  root:"ق د م",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"قَدَّمْتُ",        pro:"কাদ-দাম-তু",      bangla:"আমি পেশ করেছি" },
      { arabic:"قَدَّمْنَا",       pro:"কাদ-দাম-না",      bangla:"আমরা পেশ করেছি" },
      { arabic:"قَدَّمْتَ",        pro:"কাদ-দাম-তা",      bangla:"তুমি পেশ করেছো" },
      { arabic:"قَدَّمْتُمْ",      pro:"কাদ-দাম-তুম",     bangla:"তোমরা পেশ করেছো" },
      { arabic:"قَدَّمَ",          pro:"কাদ-দা-মা",       bangla:"সে পেশ করেছে" },
      { arabic:"قَدَّمُوا",        pro:"কাদ-দা-মু",       bangla:"তারা পেশ করেছে" },
    ],
    present: [
      { arabic:"أُقَدِّمُ",        pro:"উ-কাদ-দি-মু",     bangla:"আমি পেশ করি/করবো" },
      { arabic:"نُقَدِّمُ",        pro:"নু-কাদ-দি-মু",    bangla:"আমরা পেশ করি/করবো" },
      { arabic:"تُقَدِّمُ",        pro:"তু-কাদ-দি-মু",    bangla:"তুমি পেশ করো/করবে" },
      { arabic:"تُقَدِّمُونَ",     pro:"তু-কাদ-দি-মূ-না", bangla:"তোমরা পেশ করো/করবে" },
      { arabic:"يُقَدِّمُ",        pro:"ইউ-কাদ-দি-মু",    bangla:"সে পেশ করে/করবে" },
      { arabic:"يُقَدِّمُونَ",     pro:"ইউ-কাদ-দি-মূ-না", bangla:"তারা পেশ করে/করবে" },
    ],
    command:[
      { arabic:"قَدِّمْ",          pro:"কাদ-দিম",         bangla:"পেশ করো (তুমি)" },
      { arabic:"قَدِّمُوا",        pro:"কাদ-দি-মু",       bangla:"পেশ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُقَدِّم",         pro:"মু-কাদ-দিম",      bangla:"যিনি পেশ করেন" },
    ],
    passive:[
      { arabic:"مُقَدَّم",         pro:"মু-কাদ-দাম",      bangla:"যা পেশ করা হয়" },
    ]
  }
},

{ id:287, arabic:"تَزْيِين", pro:"তায-য়ীন", bangla:"সুশোভিত করা, মনোরম করা", english:"beautified/adorned", count:26, cat:"cat2",
  root:"ز ي ن",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"زَيَّنْتُ",        pro:"যাই-য়ান-তু",      bangla:"আমি সুশোভিত করেছি" },
      { arabic:"زَيَّنَّا",        pro:"যাই-য়ান-না",      bangla:"আমরা সুশোভিত করেছি" },
      { arabic:"زَيَّنْتَ",        pro:"যাই-য়ান-তা",      bangla:"তুমি সুশোভিত করেছো" },
      { arabic:"زَيَّنْتُمْ",      pro:"যাই-য়ান-তুম",     bangla:"তোমরা সুশোভিত করেছো" },
      { arabic:"زَيَّنَ",          pro:"যাই-য়া-না",       bangla:"সে সুশোভিত করেছে" },
      { arabic:"زَيَّنُوا",        pro:"যাই-য়া-নু",       bangla:"তারা সুশোভিত করেছে" },
    ],
    present: [
      { arabic:"أُزَيِّنُ",        pro:"উ-যাই-য়ি-নু",     bangla:"আমি সুশোভিত করি/করবো" },
      { arabic:"نُزَيِّنُ",        pro:"নু-যাই-য়ি-নু",    bangla:"আমরা সুশোভিত করি/করবো" },
      { arabic:"تُزَيِّنُ",        pro:"তু-যাই-য়ি-নু",    bangla:"তুমি সুশোভিত করো/করবে" },
      { arabic:"تُزَيِّنُونَ",     pro:"তু-যাই-য়ি-নূ-না", bangla:"তোমরা সুশোভিত করো/করবে" },
      { arabic:"يُزَيِّنُ",        pro:"ইউ-যাই-য়ি-নু",    bangla:"সে সুশোভিত করে/করবে" },
      { arabic:"يُزَيِّنُونَ",     pro:"ইউ-যাই-য়ি-নূ-না", bangla:"তারা সুশোভিত করে/করবে" },
    ],
    command:[
      { arabic:"زَيِّنْ",          pro:"যাই-য়িন",         bangla:"সুশোভিত করো (তুমি)" },
      { arabic:"زَيِّنُوا",        pro:"যাই-য়ি-নু",       bangla:"সুশোভিত করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُزَيِّن",         pro:"মু-যাই-য়িন",      bangla:"যিনি সুশোভিত করেন" },
    ],
    passive:[
      { arabic:"مُزَيَّن",         pro:"মু-যাই-য়ান",      bangla:"যা সুশোভিত করা হয়" },
    ]
  }
},
{ id:288, arabic:"بُغَاء", pro:"বু-গা", bangla:"সন্ধান করা", english:"sought", count:25, cat:"cat2",
  root:"ب غ ي", form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"بَغَيْتُ",         pro:"বা-গাই-তু",       bangla:"আমি সন্ধান করেছি" },
      { arabic:"بَغَيْنَا",        pro:"বা-গাই-না",       bangla:"আমরা সন্ধান করেছি" },
      { arabic:"بَغَيْتَ",         pro:"বা-গাই-তা",       bangla:"তুমি সন্ধান করেছো" },
      { arabic:"بَغَيْتُمْ",       pro:"বা-গাই-তুম",      bangla:"তোমরা সন্ধান করেছো" },
      { arabic:"بَغَى",            pro:"বা-গা",           bangla:"সে সন্ধান করেছে" },
      { arabic:"بَغَوْا",          pro:"বা-গাও",          bangla:"তারা সন্ধান করেছে" },
    ],
    present: [
      { arabic:"أَبْغِي",          pro:"আব-গি",           bangla:"আমি সন্ধান করি/করবো" },
      { arabic:"نَبْغِي",          pro:"নাব-গি",          bangla:"আমরা সন্ধান করি/করবো" },
      { arabic:"تَبْغِي",          pro:"তাব-গি",          bangla:"তুমি সন্ধান করো/করবে" },
      { arabic:"تَبْغُونَ",        pro:"তাব-গূ-না",       bangla:"তোমরা সন্ধান করো/করবে" },
      { arabic:"يَبْغِي",          pro:"ইয়াব-গি",         bangla:"সে সন্ধান করে/করবে" },
      { arabic:"يَبْغُونَ",        pro:"ইয়াব-গূ-না",      bangla:"তারা সন্ধান করে/করবে" },
    ],
    command:[
      { arabic:"اِبْغِ",           pro:"ইব-গি",           bangla:"সন্ধান করো (তুমি)" },
      { arabic:"اِبْغُوا",         pro:"ইব-গু",           bangla:"সন্ধান করো (তোমরা)" },
    ],
    active:[
      { arabic:"بَاغٍ",            pro:"বা-গিন",          bangla:"যিনি সন্ধান করেন" },
    ],
    passive:[
      { arabic:"مَبْغِيّ",         pro:"মাব-গি",          bangla:"যা সন্ধান করা হয়" },
    ]
  }
},

{ id:289, arabic:"مُجَادَلَة", pro:"মু-জা-দা-লা", bangla:"তর্ক করা, ঝগড়া করা", english:"argued/disputed", count:25, cat:"cat2",
  root:"ج د ل",form:"ফর্ম - III",
  forms: {
    past: [
      { arabic:"جَادَلْتُ",        pro:"জা-দাল-তু",       bangla:"আমি তর্ক করেছি" },
      { arabic:"جَادَلْنَا",       pro:"জা-দাল-না",       bangla:"আমরা তর্ক করেছি" },
      { arabic:"جَادَلْتَ",        pro:"জা-দাল-তা",       bangla:"তুমি তর্ক করেছো" },
      { arabic:"جَادَلْتُمْ",      pro:"জা-দাল-তুম",      bangla:"তোমরা তর্ক করেছো" },
      { arabic:"جَادَلَ",          pro:"জা-দা-লা",        bangla:"সে তর্ক করেছে" },
      { arabic:"جَادَلُوا",        pro:"জা-দা-লু",        bangla:"তারা তর্ক করেছে" },
    ],
    present: [
      { arabic:"أُجَادِلُ",        pro:"উ-জা-দি-লু",      bangla:"আমি তর্ক করি/করবো" },
      { arabic:"نُجَادِلُ",        pro:"নু-জা-দি-লু",     bangla:"আমরা তর্ক করি/করবো" },
      { arabic:"تُجَادِلُ",        pro:"তু-জা-দি-লু",     bangla:"তুমি তর্ক করো/করবে" },
      { arabic:"تُجَادِلُونَ",     pro:"তু-জা-দি-লূ-না",  bangla:"তোমরা তর্ক করো/করবে" },
      { arabic:"يُجَادِلُ",        pro:"ইউ-জা-দি-লু",     bangla:"সে তর্ক করে/করবে" },
      { arabic:"يُجَادِلُونَ",     pro:"ইউ-জা-দি-লূ-না",  bangla:"তারা তর্ক করে/করবে" },
    ],
    command:[
      { arabic:"جَادِلْ",          pro:"জা-দিল",          bangla:"তর্ক করো (তুমি)" },
      { arabic:"جَادِلُوا",        pro:"জা-দি-লু",        bangla:"তর্ক করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُجَادِل",         pro:"মু-জা-দিল",       bangla:"যিনি তর্ক করেন" },
    ],
    passive:[
      { arabic:"مُجَادَل",         pro:"মু-জা-দাল",       bangla:"যা নিয়ে তর্ক করা হয়" },
    ]
  }
},

{ id:290, arabic:"خُلُوّ", pro:"খু-লু", bangla:"অতীত হয়ে যাওয়া, সেকেলে হওয়া", english:"passed away/elapsed", count:25, cat:"cat2",
  root:"خ ل و",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"خَلَوْتُ",         pro:"খা-লাও-তু",       bangla:"আমি অতীত হয়েছি" },
      { arabic:"خَلَوْنَا",        pro:"খা-লাও-না",       bangla:"আমরা অতীত হয়েছি" },
      { arabic:"خَلَوْتَ",         pro:"খা-লাও-তা",       bangla:"তুমি অতীত হয়েছো" },
      { arabic:"خَلَوْتُمْ",       pro:"খা-লাও-তুম",      bangla:"তোমরা অতীত হয়েছো" },
      { arabic:"خَلَا",            pro:"খা-লা",           bangla:"সে অতীত হয়েছে" },
      { arabic:"خَلَوْا",          pro:"খা-লাও",          bangla:"তারা অতীত হয়েছে" },
    ],
    present: [
      { arabic:"أَخْلُو",          pro:"আখ-লূ",           bangla:"আমি অতীত হই/হবো" },
      { arabic:"نَخْلُو",          pro:"নাখ-লূ",          bangla:"আমরা অতীত হই/হবো" },
      { arabic:"تَخْلُو",          pro:"তাখ-লূ",          bangla:"তুমি অতীত হও/হবে" },
      { arabic:"تَخْلُونَ",        pro:"তাখ-লূ-না",       bangla:"তোমরা অতীত হও/হবে" },
      { arabic:"يَخْلُو",          pro:"ইয়াখ-লূ",         bangla:"সে অতীত হয়/হবে" },
      { arabic:"يَخْلُونَ",        pro:"ইয়াখ-লূ-না",      bangla:"তারা অতীত হয়/হবে" },
    ],
    command:[
      { arabic:"اُخْلُ",           pro:"উখ-লু",           bangla:"অতীত হও (তুমি)" },
      { arabic:"اُخْلُوا",         pro:"উখ-লু",           bangla:"অতীত হও (তোমরা)" },
    ],
    active:[
      { arabic:"خَالٍ",            pro:"খা-লিন",          bangla:"যা অতীত" },
    ],
    passive:[
      { arabic:"مَخْلُوّ",         pro:"মাখ-লু",          bangla:"যা অতীত করানো হয়" },
    ]
  }
},

{ id:291, arabic:"شُعُور", pro:"শু-'উর", bangla:"অনুভব করা", english:"perceived/felt", count:25, cat:"cat2",
  root:"ش ع ر",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"شَعَرْتُ",         pro:"শা-'আর-তু",       bangla:"আমি অনুভব করেছি" },
      { arabic:"شَعَرْنَا",        pro:"শা-'আর-না",       bangla:"আমরা অনুভব করেছি" },
      { arabic:"شَعَرْتَ",         pro:"শা-'আর-তা",       bangla:"তুমি অনুভব করেছো" },
      { arabic:"شَعَرْتُمْ",       pro:"শা-'আর-তুম",      bangla:"তোমরা অনুভব করেছো" },
      { arabic:"شَعَرَ",           pro:"শা-'আ-রা",        bangla:"সে অনুভব করেছে" },
      { arabic:"شَعَرُوا",         pro:"শা-'আ-রু",        bangla:"তারা অনুভব করেছে" },
    ],
    present: [
      { arabic:"أَشْعُرُ",         pro:"আশ-'উ-রু",        bangla:"আমি অনুভব করি/করবো" },
      { arabic:"نَشْعُرُ",         pro:"নাশ-'উ-রু",       bangla:"আমরা অনুভব করি/করবো" },
      { arabic:"تَشْعُرُ",         pro:"তাশ-'উ-রু",       bangla:"তুমি অনুভব করো/করবে" },
      { arabic:"تَشْعُرُونَ",      pro:"তাশ-'উ-রূ-না",    bangla:"তোমরা অনুভব করো/করবে" },
      { arabic:"يَشْعُرُ",         pro:"ইয়াশ-'উ-রু",      bangla:"সে অনুভব করে/করবে" },
      { arabic:"يَشْعُرُونَ",      pro:"ইয়াশ-'উ-রূ-না",   bangla:"তারা অনুভব করে/করবে" },
    ],
    command:[
      { arabic:"اُشْعُرْ",         pro:"উশ-'উর",          bangla:"অনুভব করো (তুমি)" },
      { arabic:"اُشْعُرُوا",       pro:"উশ-'উ-রু",        bangla:"অনুভব করো (তোমরা)" },
    ],
    active:[
      { arabic:"شَاعِر",           pro:"শা-'ইর",          bangla:"যিনি অনুভব করেন" },
    ],
    passive:[
      { arabic:"مَشْعُور",         pro:"মাশ-'ঊর",         bangla:"যা অনুভব করা হয়" },
    ]
  }
},

{ id:292, arabic:"قَدَر", pro:"কা-দার", bangla:"সক্ষম হওয়া, ক্ষমতা রাখা, সংকুচিত করা", english:"was able/had power", count:25, cat:"cat2",
  root:"ق د ر",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"قَدَرْتُ",         pro:"কা-দার-তু",       bangla:"আমি সক্ষম হয়েছি" },
      { arabic:"قَدَرْنَا",        pro:"কা-দার-না",       bangla:"আমরা সক্ষম হয়েছি" },
      { arabic:"قَدَرْتَ",         pro:"কা-দার-তা",       bangla:"তুমি সক্ষম হয়েছো" },
      { arabic:"قَدَرْتُمْ",       pro:"কা-দার-তুম",      bangla:"তোমরা সক্ষম হয়েছো" },
      { arabic:"قَدَرَ",           pro:"কা-দা-রা",        bangla:"সে সক্ষম হয়েছে" },
      { arabic:"قَدَرُوا",         pro:"কা-দা-রু",        bangla:"তারা সক্ষম হয়েছে" },
    ],
    present: [
      { arabic:"أَقْدِرُ",         pro:"আক-দি-রু",        bangla:"আমি সক্ষম হই/হবো" },
      { arabic:"نَقْدِرُ",         pro:"নাক-দি-রু",       bangla:"আমরা সক্ষম হই/হবো" },
      { arabic:"تَقْدِرُ",         pro:"তাক-দি-রু",       bangla:"তুমি সক্ষম হও/হবে" },
      { arabic:"تَقْدِرُونَ",      pro:"তাক-দি-রূ-না",    bangla:"তোমরা সক্ষম হও/হবে" },
      { arabic:"يَقْدِرُ",         pro:"ইয়াক-দি-রু",      bangla:"সে সক্ষম হয়/হবে" },
      { arabic:"يَقْدِرُونَ",      pro:"ইয়াক-দি-রূ-না",   bangla:"তারা সক্ষম হয়/হবে" },
    ],
    command:[
      { arabic:"اِقْدِرْ",         pro:"ইক-দির",          bangla:"সক্ষম হও (তুমি)" },
      { arabic:"اِقْدِرُوا",       pro:"ইক-দি-রু",        bangla:"সক্ষম হও (তোমরা)" },
    ],
    active:[
      { arabic:"قَادِر",           pro:"কা-দির",          bangla:"যিনি সক্ষম" },
    ],
    passive:[
      { arabic:"مَقْدُور",         pro:"মাক-দূর",         bangla:"যা সংকুচিত করা হয়" },
    ]
  }
},
{ id:293, arabic:"كَوْد", pro:"কাওদ", bangla:"প্রায় হয়ে যাওয়া, উপক্রম হওয়া", english:"almost/was about to", count:24, cat:"cat2",
  root:"ك و د",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"كِدْتُ",           pro:"কিদ-তু",          bangla:"আমি প্রায় হয়েছিলাম" },
      { arabic:"كِدْنَا",          pro:"কিদ-না",          bangla:"আমরা প্রায় হয়েছিলাম" },
      { arabic:"كِدْتَ",           pro:"কিদ-তা",          bangla:"তুমি প্রায় হয়েছিলে" },
      { arabic:"كِدْتُمْ",         pro:"কিদ-তুম",         bangla:"তোমরা প্রায় হয়েছিলে" },
      { arabic:"كَادَ",            pro:"কা-দা",           bangla:"সে প্রায় হয়েছিল" },
      { arabic:"كَادُوا",          pro:"কা-দু",           bangla:"তারা প্রায় হয়েছিল" },
    ],
    present: [
      { arabic:"أَكَادُ",          pro:"আ-কা-দু",         bangla:"আমি প্রায় হই" },
      { arabic:"نَكَادُ",          pro:"না-কা-দু",        bangla:"আমরা প্রায় হই" },
      { arabic:"تَكَادُ",          pro:"তা-কা-দু",        bangla:"তুমি প্রায় হও" },
      { arabic:"تَكَادُونَ",       pro:"তা-কা-দূ-না",     bangla:"তোমরা প্রায় হও" },
      { arabic:"يَكَادُ",          pro:"ইয়া-কা-দু",       bangla:"সে প্রায় হয়" },
      { arabic:"يَكَادُونَ",       pro:"ইয়া-কা-দূ-না",    bangla:"তারা প্রায় হয়" },
    ],
    command:[
      { arabic:"كُدْ",             pro:"কুদ",             bangla:"প্রায় হও (তুমি)" },
      { arabic:"كُودُوا",          pro:"কূ-দু",           bangla:"প্রায় হও (তোমরা)" },
    ],
    active:[
      { arabic:"كَائِد",           pro:"কা-য়িদ",          bangla:"যা প্রায় হয় এমন কিছু" },
    ],
    passive:[
      { arabic:"—",                pro:"—",               bangla:"প্রযোজ্য নয়" },
    ]
  }
},

{ id:294, arabic:"تَوَفٍّ", pro:"তা-ওয়াফ-ফি", bangla:"প্রাণ হরণ করা, মৃত্যু ঘটানো", english:"caused to die/took the soul", count:24, cat:"cat2",
  root:"و ف ي",form:"ফর্ম - V",
  forms: {
    past: [
      { arabic:"تَوَفَّيْتُ",      pro:"তা-ওয়াফ-ফাই-তু",  bangla:"আমি প্রাণ হরণ করেছি" },
      { arabic:"تَوَفَّيْنَا",     pro:"তা-ওয়াফ-ফাই-না",  bangla:"আমরা প্রাণ হরণ করেছি" },
      { arabic:"تَوَفَّيْتَ",      pro:"তা-ওয়াফ-ফাই-তা",  bangla:"তুমি প্রাণ হরণ করেছো" },
      { arabic:"تَوَفَّيْتُمْ",    pro:"তা-ওয়াফ-ফাই-তুম", bangla:"তোমরা প্রাণ হরণ করেছো" },
      { arabic:"تَوَفَّى",         pro:"তা-ওয়াফ-ফা",      bangla:"সে প্রাণ হরণ করেছে" },
      { arabic:"تَوَفَّوْا",       pro:"তা-ওয়াফ-ফাও",     bangla:"তারা প্রাণ হরণ করেছে" },
    ],
    present: [
      { arabic:"أَتَوَفَّى",       pro:"আ-তা-ওয়াফ-ফা",    bangla:"আমি প্রাণ হরণ করি/করবো" },
      { arabic:"نَتَوَفَّى",       pro:"না-তা-ওয়াফ-ফা",   bangla:"আমরা প্রাণ হরণ করি/করবো" },
      { arabic:"تَتَوَفَّى",       pro:"তা-তা-ওয়াফ-ফা",   bangla:"তুমি প্রাণ হরণ করো/করবে" },
      { arabic:"تَتَوَفَّوْنَ",    pro:"তা-তা-ওয়াফ-ফাও-না", bangla:"তোমরা প্রাণ হরণ করো/করবে" },
      { arabic:"يَتَوَفَّى",       pro:"ইয়া-তা-ওয়াফ-ফা",  bangla:"সে প্রাণ হরণ করে/করবে" },
      { arabic:"يَتَوَفَّوْنَ",    pro:"ইয়া-তা-ওয়াফ-ফাও-না", bangla:"তারা প্রাণ হরণ করে/করবে" },
    ],
    command:[
      { arabic:"تَوَفَّ",          pro:"তা-ওয়াফ-ফা",      bangla:"প্রাণ হরণ করো (তুমি)" },
      { arabic:"تَوَفَّوْا",       pro:"তা-ওয়াফ-ফাও",     bangla:"প্রাণ হরণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَوَفٍّ",        pro:"মু-তা-ওয়াফ-ফি",   bangla:"যিনি প্রাণ হরণ করেন" },
    ],
    passive:[
      { arabic:"مُتَوَفًّى",       pro:"মু-তা-ওয়াফ-ফান",  bangla:"যার প্রাণ হরণ করা হয়" },
    ]
  }
},

{ id:295, arabic:"إِذْن", pro:"ইযন", bangla:"অনুমতি দেওয়া", english:"permitted/allowed", count:23, cat:"cat2",
  root:"ا ذ ن",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"أَذِنْتُ",         pro:"আ-যিন-তু",        bangla:"আমি অনুমতি দিয়েছি" },
      { arabic:"أَذِنَّا",         pro:"আ-যিন-না",        bangla:"আমরা অনুমতি দিয়েছি" },
      { arabic:"أَذِنْتَ",         pro:"আ-যিন-তা",        bangla:"তুমি অনুমতি দিয়েছো" },
      { arabic:"أَذِنْتُمْ",       pro:"আ-যিন-তুম",       bangla:"তোমরা অনুমতি দিয়েছো" },
      { arabic:"أَذِنَ",           pro:"আ-যি-না",         bangla:"সে অনুমতি দিয়েছে" },
      { arabic:"أَذِنُوا",         pro:"আ-যি-নু",         bangla:"তারা অনুমতি দিয়েছে" },
    ],
    present: [
      { arabic:"آذَنُ",            pro:"আ-যা-নু",         bangla:"আমি অনুমতি দিই/দেবো" },
      { arabic:"نَأْذَنُ",         pro:"না'-যা-নু",       bangla:"আমরা অনুমতি দিই/দেবো" },
      { arabic:"تَأْذَنُ",         pro:"তা'-যা-নু",       bangla:"তুমি অনুমতি দাও/দেবে" },
      { arabic:"تَأْذَنُونَ",      pro:"তা'-যা-নূ-না",    bangla:"তোমরা অনুমতি দাও/দেবে" },
      { arabic:"يَأْذَنُ",         pro:"ইয়া'-যা-নু",      bangla:"সে অনুমতি দেয়/দেবে" },
      { arabic:"يَأْذَنُونَ",      pro:"ইয়া'-যা-নূ-না",   bangla:"তারা অনুমতি দেয়/দেবে" },
    ],
    command:[
      { arabic:"اِيذَنْ",          pro:"ই-যান",           bangla:"অনুমতি দাও (তুমি)" },
      { arabic:"اِيذَنُوا",        pro:"ই-যা-নু",         bangla:"অনুমতি দাও (তোমরা)" },
    ],
    active:[
      { arabic:"آذِن",             pro:"আ-যিন",           bangla:"যিনি অনুমতি দেন" },
    ],
    passive:[
      { arabic:"مَأْذُون",         pro:"মা'-যূন",         bangla:"যাকে অনুমতি দেওয়া হয়" },
    ]
  }
},

{ id:296, arabic:"تَبْدِيل", pro:"তাব-দিল", bangla:"পরিবর্তন করা", english:"changed/altered", count:23, cat:"cat2",
  root:"ب د ل",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"بَدَّلْتُ",        pro:"বাদ-দাল-তু",      bangla:"আমি পরিবর্তন করেছি" },
      { arabic:"بَدَّلْنَا",       pro:"বাদ-দাল-না",      bangla:"আমরা পরিবর্তন করেছি" },
      { arabic:"بَدَّلْتَ",        pro:"বাদ-দাল-তা",      bangla:"তুমি পরিবর্তন করেছো" },
      { arabic:"بَدَّلْتُمْ",      pro:"বাদ-দাল-তুম",     bangla:"তোমরা পরিবর্তন করেছো" },
      { arabic:"بَدَّلَ",          pro:"বাদ-দা-লা",       bangla:"সে পরিবর্তন করেছে" },
      { arabic:"بَدَّلُوا",        pro:"বাদ-দা-লু",       bangla:"তারা পরিবর্তন করেছে" },
    ],
    present: [
      { arabic:"أُبَدِّلُ",        pro:"উ-বাদ-দি-লু",     bangla:"আমি পরিবর্তন করি/করবো" },
      { arabic:"نُبَدِّلُ",        pro:"নু-বাদ-দি-লু",    bangla:"আমরা পরিবর্তন করি/করবো" },
      { arabic:"تُبَدِّلُ",        pro:"তু-বাদ-দি-লু",    bangla:"তুমি পরিবর্তন করো/করবে" },
      { arabic:"تُبَدِّلُونَ",     pro:"তু-বাদ-দি-লূ-না", bangla:"তোমরা পরিবর্তন করো/করবে" },
      { arabic:"يُبَدِّلُ",        pro:"ইউ-বাদ-দি-লু",    bangla:"সে পরিবর্তন করে/করবে" },
      { arabic:"يُبَدِّلُونَ",     pro:"ইউ-বাদ-দি-লূ-না", bangla:"তারা পরিবর্তন করে/করবে" },
    ],
    command:[
      { arabic:"بَدِّلْ",          pro:"বাদ-দিল",         bangla:"পরিবর্তন করো (তুমি)" },
      { arabic:"بَدِّلُوا",        pro:"বাদ-দি-লু",       bangla:"পরিবর্তন করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُبَدِّل",         pro:"মু-বাদ-দিল",      bangla:"যিনি পরিবর্তন করেন" },
    ],
    passive:[
      { arabic:"مُبَدَّل",         pro:"মু-বাদ-দাল",      bangla:"যা পরিবর্তন করা হয়" },
    ]
  }
},

{ id:297, arabic:"فِتْنَة", pro:"ফিত-না", bangla:"বিপদে ফেলা, পরীক্ষা করা, শাস্তি দেওয়া", english:"tested/tried", count:23, cat:"cat2",
  root:"ف ت ن",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"فَتَنْتُ",         pro:"ফা-তান-তু",       bangla:"আমি পরীক্ষা করেছি" },
      { arabic:"فَتَنَّا",         pro:"ফা-তান-না",       bangla:"আমরা পরীক্ষা করেছি" },
      { arabic:"فَتَنْتَ",         pro:"ফা-তান-তা",       bangla:"তুমি পরীক্ষা করেছো" },
      { arabic:"فَتَنْتُمْ",       pro:"ফা-তান-তুম",      bangla:"তোমরা পরীক্ষা করেছো" },
      { arabic:"فَتَنَ",           pro:"ফা-তা-না",        bangla:"সে পরীক্ষা করেছে" },
      { arabic:"فَتَنُوا",         pro:"ফা-তা-নু",        bangla:"তারা পরীক্ষা করেছে" },
    ],
    present: [
      { arabic:"أَفْتِنُ",         pro:"আফ-তি-নু",        bangla:"আমি পরীক্ষা করি/করবো" },
      { arabic:"نَفْتِنُ",         pro:"নাফ-তি-নু",       bangla:"আমরা পরীক্ষা করি/করবো" },
      { arabic:"تَفْتِنُ",         pro:"তাফ-তি-নু",       bangla:"তুমি পরীক্ষা করো/করবে" },
      { arabic:"تَفْتِنُونَ",      pro:"তাফ-তি-নূ-না",    bangla:"তোমরা পরীক্ষা করো/করবে" },
      { arabic:"يَفْتِنُ",         pro:"ইয়াফ-তি-নু",      bangla:"সে পরীক্ষা করে/করবে" },
      { arabic:"يَفْتِنُونَ",      pro:"ইয়াফ-তি-নূ-না",   bangla:"তারা পরীক্ষা করে/করবে" },
    ],
    command:[
      { arabic:"اِفْتِنْ",         pro:"ইফ-তিন",          bangla:"পরীক্ষা করো (তুমি)" },
      { arabic:"اِفْتِنُوا",       pro:"ইফ-তি-নু",        bangla:"পরীক্ষা করো (তোমরা)" },
    ],
    active:[
      { arabic:"فَاتِن",           pro:"ফা-তিন",          bangla:"যিনি পরীক্ষা করেন" },
    ],
    passive:[
      { arabic:"مَفْتُون",         pro:"মাফ-তূন",         bangla:"যাকে পরীক্ষা করা হয়" },
    ]
  }
},
{ id:298, arabic:"لَعْن", pro:"লা'ন", bangla:"অভিশাপ দেওয়া", english:"cursed", count:23, cat:"cat2",
  root:"ل ع ن", form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"لَعَنْتُ",         pro:"লা-'আন-তু",       bangla:"আমি অভিশাপ দিয়েছি" },
      { arabic:"لَعَنَّا",         pro:"লা-'আন-না",       bangla:"আমরা অভিশাপ দিয়েছি" },
      { arabic:"لَعَنْتَ",         pro:"লা-'আন-তা",       bangla:"তুমি অভিশাপ দিয়েছো" },
      { arabic:"لَعَنْتُمْ",       pro:"লা-'আন-তুম",      bangla:"তোমরা অভিশাপ দিয়েছো" },
      { arabic:"لَعَنَ",           pro:"লা-'আ-না",        bangla:"সে অভিশাপ দিয়েছে" },
      { arabic:"لَعَنُوا",         pro:"লা-'আ-নু",        bangla:"তারা অভিশাপ দিয়েছে" },
    ],
    present: [
      { arabic:"أَلْعَنُ",         pro:"আল-'আ-নু",        bangla:"আমি অভিশাপ দিই/দেবো" },
      { arabic:"نَلْعَنُ",         pro:"নাল-'আ-নু",       bangla:"আমরা অভিশাপ দিই/দেবো" },
      { arabic:"تَلْعَنُ",         pro:"তাল-'আ-নু",       bangla:"তুমি অভিশাপ দাও/দেবে" },
      { arabic:"تَلْعَنُونَ",      pro:"তাল-'আ-নূ-না",    bangla:"তোমরা অভিশাপ দাও/দেবে" },
      { arabic:"يَلْعَنُ",         pro:"ইয়াল-'আ-নু",      bangla:"সে অভিশাপ দেয়/দেবে" },
      { arabic:"يَلْعَنُونَ",      pro:"ইয়াল-'আ-নূ-না",   bangla:"তারা অভিশাপ দেয়/দেবে" },
    ],
    command:[
      { arabic:"اِلْعَنْ",         pro:"ইল-'আন",          bangla:"অভিশাপ দাও (তুমি)" },
      { arabic:"اِلْعَنُوا",       pro:"ইল-'আ-নু",        bangla:"অভিশাপ দাও (তোমরা)" },
    ],
    active:[
      { arabic:"لَاعِن",           pro:"লা-'ইন",          bangla:"যিনি অভিশাপ দেন" },
    ],
    passive:[
      { arabic:"مَلْعُون",         pro:"মাল-'ঊন",         bangla:"যাকে অভিশাপ দেওয়া হয়" },
    ]
  }
},

{ id:299, arabic:"إِنْجَاء", pro:"ইন-জা", bangla:"উদ্ধার করা, রক্ষা করা", english:"saved/rescued", count:23, cat:"cat2",
  root:"ن ج و", form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَنْجَيْتُ",       pro:"আন-জাই-তু",       bangla:"আমি উদ্ধার করেছি" },
      { arabic:"أَنْجَيْنَا",      pro:"আন-জাই-না",       bangla:"আমরা উদ্ধার করেছি" },
      { arabic:"أَنْجَيْتَ",       pro:"আন-জাই-তা",       bangla:"তুমি উদ্ধার করেছো" },
      { arabic:"أَنْجَيْتُمْ",     pro:"আন-জাই-তুম",      bangla:"তোমরা উদ্ধার করেছো" },
      { arabic:"أَنْجَى",          pro:"আন-জা",           bangla:"সে উদ্ধার করেছে" },
      { arabic:"أَنْجَوْا",        pro:"আন-জাও",          bangla:"তারা উদ্ধার করেছে" },
    ],
    present: [
      { arabic:"أُنْجِي",          pro:"উন-জি",           bangla:"আমি উদ্ধার করি/করবো" },
      { arabic:"نُنْجِي",          pro:"নুন-জি",          bangla:"আমরা উদ্ধার করি/করবো" },
      { arabic:"تُنْجِي",          pro:"তুন-জি",          bangla:"তুমি উদ্ধার করো/করবে" },
      { arabic:"تُنْجُونَ",        pro:"তুন-জূ-না",       bangla:"তোমরা উদ্ধার করো/করবে" },
      { arabic:"يُنْجِي",          pro:"ইউন-জি",          bangla:"সে উদ্ধার করে/করবে" },
      { arabic:"يُنْجُونَ",        pro:"ইউন-জূ-না",       bangla:"তারা উদ্ধার করে/করবে" },
    ],
    command:[
      { arabic:"أَنْجِ",           pro:"আন-জি",           bangla:"উদ্ধার করো (তুমি)" },
      { arabic:"أَنْجُوا",         pro:"আন-জু",           bangla:"উদ্ধার করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْجٍ",           pro:"মুন-জিন",         bangla:"যিনি উদ্ধার করেন" },
    ],
    passive:[
      { arabic:"مُنْجًى",          pro:"মুন-জান",         bangla:"যাকে উদ্ধার করা হয়" },
    ]
  }
},

{ id:300, arabic:"جَمْع", pro:"জাম'", bangla:"একত্রিত করা, জমা করা", english:"gathered/collected", count:22, cat:"cat2",
  root:"ج م ع", form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"جَمَعْتُ",         pro:"জা-মা'-তু",       bangla:"আমি একত্রিত করেছি" },
      { arabic:"جَمَعْنَا",        pro:"জা-মা'-না",       bangla:"আমরা একত্রিত করেছি" },
      { arabic:"جَمَعْتَ",         pro:"জা-মা'-তা",       bangla:"তুমি একত্রিত করেছো" },
      { arabic:"جَمَعْتُمْ",       pro:"জা-মা'-তুম",      bangla:"তোমরা একত্রিত করেছো" },
      { arabic:"جَمَعَ",           pro:"জা-মা-'আ",        bangla:"সে একত্রিত করেছে" },
      { arabic:"جَمَعُوا",         pro:"জা-মা-'উ",        bangla:"তারা একত্রিত করেছে" },
    ],
    present: [
      { arabic:"أَجْمَعُ",         pro:"আজ-মা-'উ",        bangla:"আমি একত্রিত করি/করবো" },
      { arabic:"نَجْمَعُ",         pro:"নাজ-মা-'উ",       bangla:"আমরা একত্রিত করি/করবো" },
      { arabic:"تَجْمَعُ",         pro:"তাজ-মা-'উ",       bangla:"তুমি একত্রিত করো/করবে" },
      { arabic:"تَجْمَعُونَ",      pro:"তাজ-মা-'ঊ-না",    bangla:"তোমরা একত্রিত করো/করবে" },
      { arabic:"يَجْمَعُ",         pro:"ইয়াজ-মা-'উ",      bangla:"সে একত্রিত করে/করবে" },
      { arabic:"يَجْمَعُونَ",      pro:"ইয়াজ-মা-'ঊ-না",   bangla:"তারা একত্রিত করে/করবে" },
    ],
    command:[
      { arabic:"اِجْمَعْ",         pro:"ইজ-মা'",          bangla:"একত্রিত করো (তুমি)" },
      { arabic:"اِجْمَعُوا",       pro:"ইজ-মা-'উ",        bangla:"একত্রিত করো (তোমরা)" },
    ],
    active:[
      { arabic:"جَامِع",           pro:"জা-মি'",          bangla:"যিনি একত্রিত করেন" },
    ],
    passive:[
      { arabic:"مَجْمُوع",         pro:"মাজ-মূ'",         bangla:"যাকে একত্রিত করা হয়" },
    ]
  }
},

{ id:301, arabic:"إِذَاقَة", pro:"ই-যা-কা", bangla:"আস্বাদন করানো", english:"caused to taste", count:22, cat:"cat2",
  root:"ذ و ق", form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَذَقْتُ",         pro:"আ-যাক-তু",        bangla:"আমি আস্বাদন করিয়েছি" },
      { arabic:"أَذَقْنَا",        pro:"আ-যাক-না",        bangla:"আমরা আস্বাদন করিয়েছি" },
      { arabic:"أَذَقْتَ",         pro:"আ-যাক-তা",        bangla:"তুমি আস্বাদন করিয়েছো" },
      { arabic:"أَذَقْتُمْ",       pro:"আ-যাক-তুম",       bangla:"তোমরা আস্বাদন করিয়েছো" },
      { arabic:"أَذَاقَ",          pro:"আ-যা-কা",         bangla:"সে আস্বাদন করিয়েছে" },
      { arabic:"أَذَاقُوا",        pro:"আ-যা-কু",         bangla:"তারা আস্বাদন করিয়েছে" },
    ],
    present: [
      { arabic:"أُذِيقُ",          pro:"উ-যি-কু",         bangla:"আমি আস্বাদন করাই/করাবো" },
      { arabic:"نُذِيقُ",          pro:"নু-যি-কু",        bangla:"আমরা আস্বাদন করাই/করাবো" },
      { arabic:"تُذِيقُ",          pro:"তু-যি-কু",        bangla:"তুমি আস্বাদন করাও/করাবে" },
      { arabic:"تُذِيقُونَ",       pro:"তু-যি-কূ-না",     bangla:"তোমরা আস্বাদন করাও/করাবে" },
      { arabic:"يُذِيقُ",          pro:"ইউ-যি-কু",        bangla:"সে আস্বাদন করায়/করাবে" },
      { arabic:"يُذِيقُونَ",       pro:"ইউ-যি-কূ-না",     bangla:"তারা আস্বাদন করায়/করাবে" },
    ],
    command:[
      { arabic:"أَذِقْ",           pro:"আ-যিক",           bangla:"আস্বাদন করাও (তুমি)" },
      { arabic:"أَذِيقُوا",        pro:"আ-যি-কু",         bangla:"আস্বাদন করাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُذِيق",           pro:"মু-যিক",          bangla:"যিনি আস্বাদন করান" },
    ],
    passive:[
      { arabic:"مُذَاق",           pro:"মু-যাক",          bangla:"যাকে আস্বাদন করানো হয়" },
    ]
  }
},

{ id:302, arabic:"رَجَاء", pro:"রা-জা", bangla:"আশা করা, প্রত্যাশা করা", english:"hoped/expected", count:22, cat:"cat2",
  root:"ر ج و", form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"رَجَوْتُ",         pro:"রা-জাও-তু",       bangla:"আমি আশা করেছি" },
      { arabic:"رَجَوْنَا",        pro:"রা-জাও-না",       bangla:"আমরা আশা করেছি" },
      { arabic:"رَجَوْتَ",         pro:"রা-জাও-তা",       bangla:"তুমি আশা করেছো" },
      { arabic:"رَجَوْتُمْ",       pro:"রা-জাও-তুম",      bangla:"তোমরা আশা করেছো" },
      { arabic:"رَجَا",            pro:"রা-জা",           bangla:"সে আশা করেছে" },
      { arabic:"رَجَوْا",          pro:"রা-জাও",          bangla:"তারা আশা করেছে" },
    ],
    present: [
      { arabic:"أَرْجُو",          pro:"আর-জু",           bangla:"আমি আশা করি/করবো" },
      { arabic:"نَرْجُو",          pro:"নার-জু",          bangla:"আমরা আশা করি/করবো" },
      { arabic:"تَرْجُو",          pro:"তার-জু",          bangla:"তুমি আশা করো/করবে" },
      { arabic:"تَرْجُونَ",        pro:"তার-জূ-না",       bangla:"তোমরা আশা করো/করবে" },
      { arabic:"يَرْجُو",          pro:"ইয়ার-জু",         bangla:"সে আশা করে/করবে" },
      { arabic:"يَرْجُونَ",        pro:"ইয়ার-জূ-না",      bangla:"তারা আশা করে/করবে" },
    ],
    command:[
      { arabic:"اُرْجُ",           pro:"উর-জু",           bangla:"আশা করো (তুমি)" },
      { arabic:"اُرْجُوا",         pro:"উর-জু",           bangla:"আশা করো (তোমরা)" },
    ],
    active:[
      { arabic:"رَاجٍ",            pro:"রা-জিন",          bangla:"যিনি আশা করেন" },
    ],
    passive:[
      { arabic:"مَرْجُوّ",         pro:"মার-জু",          bangla:"যার আশা করা হয়" },
    ]
  }
},
{ id:303, arabic:"رَفَعَ", pro:"রা-ফা-আ", bangla:"উঠিয়ে দেওয়া, উন্নীত করা", english:"raised/elevated", count:22, cat:"cat2",
  root:"ر ف ع",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"رَفَعْتُ",         pro:"রা-ফা'-তু",       bangla:"আমি উন্নীত করেছি" },
      { arabic:"رَفَعْنَا",        pro:"রা-ফা'-না",       bangla:"আমরা উন্নীত করেছি" },
      { arabic:"رَفَعْتَ",         pro:"রা-ফা'-তা",       bangla:"তুমি উন্নীত করেছো" },
      { arabic:"رَفَعْتُمْ",       pro:"রা-ফা'-তুম",      bangla:"তোমরা উন্নীত করেছো" },
      { arabic:"رَفَعَ",           pro:"রা-ফা-আ",         bangla:"সে উন্নীত করেছে" },
      { arabic:"رَفَعُوا",         pro:"রা-ফা-উ",         bangla:"তারা উন্নীত করেছে" },
    ],
    present: [
      { arabic:"أَرْفَعُ",         pro:"আর-ফা-উ",         bangla:"আমি উন্নীত করি/করবো" },
      { arabic:"نَرْفَعُ",         pro:"নার-ফা-উ",        bangla:"আমরা উন্নীত করি/করবো" },
      { arabic:"تَرْفَعُ",         pro:"তার-ফা-উ",        bangla:"তুমি উন্নীত করো/করবে" },
      { arabic:"تَرْفَعُونَ",      pro:"তার-ফা-উ-না",     bangla:"তোমরা উন্নীত করো/করবে" },
      { arabic:"يَرْفَعُ",         pro:"ইয়ার-ফা-উ",       bangla:"সে উন্নীত করে/করবে" },
      { arabic:"يَرْفَعُونَ",      pro:"ইয়ার-ফা-উ-না",    bangla:"তারা উন্নীত করে/করবে" },
    ],
    command:[
      { arabic:"اِرْفَعْ",         pro:"ইর-ফা",           bangla:"উন্নীত করো (তুমি)" },
      { arabic:"اِرْفَعُوا",       pro:"ইর-ফা-উ",         bangla:"উন্নীত করো (তোমরা)" },
    ],
    active:[
      { arabic:"رَافِع",           pro:"রা-ফি",           bangla:"যিনি উন্নীত করেন" },
    ],
    passive:[
      { arabic:"مَرْفُوع",         pro:"মার-ফু",          bangla:"যাকে উন্নীত করা হয়" },
    ]
  }
},

{ id:304, arabic:"سَخَّرَ", pro:"সাখ-খা-রা", bangla:"নিয়ন্ত্রণ করা, বশীভূত করা", english:"subjugated/controlled", count:22, cat:"cat2",
  root:"س خ ر",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"سَخَّرْتُ",        pro:"সাখ-খার-তু",      bangla:"আমি নিয়ন্ত্রণ করেছি" },
      { arabic:"سَخَّرْنَا",       pro:"সাখ-খার-না",      bangla:"আমরা নিয়ন্ত্রণ করেছি" },
      { arabic:"سَخَّرْتَ",        pro:"সাখ-খার-তা",      bangla:"তুমি নিয়ন্ত্রণ করেছো" },
      { arabic:"سَخَّرْتُمْ",      pro:"সাখ-খার-তুম",     bangla:"তোমরা নিয়ন্ত্রণ করেছো" },
      { arabic:"سَخَّرَ",          pro:"সাখ-খা-রা",       bangla:"সে নিয়ন্ত্রণ করেছে" },
      { arabic:"سَخَّرُوا",        pro:"সাখ-খা-রু",       bangla:"তারা নিয়ন্ত্রণ করেছে" },
    ],
    present: [
      { arabic:"أُسَخِّرُ",        pro:"উ-সাখ-খি-রু",     bangla:"আমি নিয়ন্ত্রণ করি/করবো" },
      { arabic:"نُسَخِّرُ",        pro:"নু-সাখ-খি-রু",    bangla:"আমরা নিয়ন্ত্রণ করি/করবো" },
      { arabic:"تُسَخِّرُ",        pro:"তু-সাখ-খি-রু",    bangla:"তুমি নিয়ন্ত্রণ করো/করবে" },
      { arabic:"تُسَخِّرُونَ",     pro:"তু-সাখ-খি-রু-না", bangla:"তোমরা নিয়ন্ত্রণ করো/করবে" },
      { arabic:"يُسَخِّرُ",        pro:"ইউ-সাখ-খি-রু",    bangla:"সে নিয়ন্ত্রণ করে/করবে" },
      { arabic:"يُسَخِّرُونَ",     pro:"ইউ-সাখ-খি-রু-না", bangla:"তারা নিয়ন্ত্রণ করে/করবে" },
    ],
    command:[
      { arabic:"سَخِّرْ",          pro:"সাখ-খির",         bangla:"নিয়ন্ত্রণ করো (তুমি)" },
      { arabic:"سَخِّرُوا",        pro:"সাখ-খি-রু",       bangla:"নিয়ন্ত্রণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسَخِّر",         pro:"মু-সাখ-খির",      bangla:"যিনি নিয়ন্ত্রণ করেন" },
    ],
    passive:[
      { arabic:"مُسَخَّر",         pro:"মু-সাখ-খার",      bangla:"যাকে নিয়ন্ত্রণ করা হয়" },
    ]
  }
},

{ id:305, arabic:"أَسْلَمَ", pro:"আস-লা-মা", bangla:"আত্মসমর্পণ করা, ইসলাম গ্রহণ করা", english:"submitted/embraced Islam", count:22, cat:"cat2",
  root:"س ل م",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَسْلَمْتُ",       pro:"আস-লাম-তু",       bangla:"আমি আত্মসমর্পণ করেছি" },
      { arabic:"أَسْلَمْنَا",      pro:"আস-লাম-না",       bangla:"আমরা আত্মসমর্পণ করেছি" },
      { arabic:"أَسْلَمْتَ",       pro:"আস-লাম-তা",       bangla:"তুমি আত্মসমর্পণ করেছো" },
      { arabic:"أَسْلَمْتُمْ",     pro:"আস-লাম-তুম",      bangla:"তোমরা আত্মসমর্পণ করেছো" },
      { arabic:"أَسْلَمَ",         pro:"আস-লা-মা",        bangla:"সে আত্মসমর্পণ করেছে" },
      { arabic:"أَسْلَمُوا",       pro:"আস-লা-মু",        bangla:"তারা আত্মসমর্পণ করেছে" },
    ],
    present: [
      { arabic:"أُسْلِمُ",         pro:"উস-লি-মু",        bangla:"আমি আত্মসমর্পণ করি/করবো" },
      { arabic:"نُسْلِمُ",         pro:"নুস-লি-মু",       bangla:"আমরা আত্মসমর্পণ করি/করবো" },
      { arabic:"تُسْلِمُ",         pro:"তুস-লি-মু",       bangla:"তুমি আত্মসমর্পণ করো/করবে" },
      { arabic:"تُسْلِمُونَ",      pro:"তুস-লি-মু-না",    bangla:"তোমরা আত্মসমর্পণ করো/করবে" },
      { arabic:"يُسْلِمُ",         pro:"ইউস-লি-মু",       bangla:"সে আত্মসমর্পণ করে/করবে" },
      { arabic:"يُسْلِمُونَ",      pro:"ইউস-লি-মু-না",    bangla:"তারা আত্মসমর্পণ করে/করবে" },
    ],
    command:[
      { arabic:"أَسْلِمْ",         pro:"আস-লিম",          bangla:"আত্মসমর্পণ করো (তুমি)" },
      { arabic:"أَسْلِمُوا",       pro:"আস-লি-মু",        bangla:"আত্মসমর্পণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْلِم",          pro:"মুস-লিম",         bangla:"যিনি আত্মসমর্পণ করেন" },
    ],
    passive:[
      { arabic:"مُسْلَم",          pro:"মুস-লাম",         bangla:"যাকে আত্মসমর্পণ করানো হয়" },
    ]
  }
},

{ id:306, arabic:"مَكَرَ", pro:"মা-কা-রা", bangla:"ষড়যন্ত্র করা, কৌশল করা", english:"schemed/plotted", count:22, cat:"cat2",
  root:"م ك ر",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"مَكَرْتُ",         pro:"মা-কার-তু",       bangla:"আমি কৌশল করেছি" },
      { arabic:"مَكَرْنَا",        pro:"মা-কার-না",       bangla:"আমরা কৌশল করেছি" },
      { arabic:"مَكَرْتَ",         pro:"মা-কার-তা",       bangla:"তুমি কৌশল করেছো" },
      { arabic:"مَكَرْتُمْ",       pro:"মা-কার-তুম",      bangla:"তোমরা কৌশল করেছো" },
      { arabic:"مَكَرَ",           pro:"মা-কা-রা",        bangla:"সে কৌশল করেছে" },
      { arabic:"مَكَرُوا",         pro:"মা-কা-রু",        bangla:"তারা কৌশল করেছে" },
    ],
    present: [
      { arabic:"أَمْكُرُ",         pro:"আম-কু-রু",        bangla:"আমি কৌশল করি/করবো" },
      { arabic:"نَمْكُرُ",         pro:"নাম-কু-রু",       bangla:"আমরা কৌশল করি/করবো" },
      { arabic:"تَمْكُرُ",         pro:"তাম-কু-রু",       bangla:"তুমি কৌশল করো/করবে" },
      { arabic:"تَمْكُرُونَ",      pro:"তাম-কু-রু-না",    bangla:"তোমরা কৌশল করো/করবে" },
      { arabic:"يَمْكُرُ",         pro:"ইয়াম-কু-রু",      bangla:"সে কৌশল করে/করবে" },
      { arabic:"يَمْكُرُونَ",      pro:"ইয়াম-কু-রু-না",   bangla:"তারা কৌশল করে/করবে" },
    ],
    command:[
      { arabic:"اُمْكُرْ",         pro:"উম-কুর",          bangla:"কৌশল করো (তুমি)" },
      { arabic:"اُمْكُرُوا",       pro:"উম-কু-রু",        bangla:"কৌশল করো (তোমরা)" },
    ],
    active:[
      { arabic:"مَاكِر",           pro:"মা-কির",          bangla:"যিনি কৌশল করেন" },
    ],
    passive:[
      { arabic:"مَمْكُور",         pro:"মাম-কূর",         bangla:"যার সাথে কৌশল করা হয়" },
    ]
  }
},

{ id:307, arabic:"وَهَبَ", pro:"ওয়া-হা-বা", bangla:"দান করা, নিবেদন করা", english:"granted/bestowed", count:22, cat:"cat2",
  root:"و ه ب",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"وَهَبْتُ",         pro:"ওয়া-হাব-তু",     bangla:"আমি দান করেছি" },
      { arabic:"وَهَبْنَا",        pro:"ওয়া-হাব-না",     bangla:"আমরা দান করেছি" },
      { arabic:"وَهَبْتَ",         pro:"ওয়া-হাব-তা",     bangla:"তুমি দান করেছো" },
      { arabic:"وَهَبْتُمْ",       pro:"ওয়া-হাব-তুম",    bangla:"তোমরা দান করেছো" },
      { arabic:"وَهَبَ",           pro:"ওয়া-হা-বা",      bangla:"সে দান করেছে" },
      { arabic:"وَهَبُوا",         pro:"ওয়া-হা-বু",      bangla:"তারা দান করেছে" },
    ],
    present: [
      { arabic:"أَهَبُ",           pro:"আ-হা-বু",         bangla:"আমি দান করি/করবো" },
      { arabic:"نَهَبُ",           pro:"না-হা-বু",        bangla:"আমরা দান করি/করবো" },
      { arabic:"تَهَبُ",           pro:"তা-হা-বু",        bangla:"তুমি দান করো/করবে" },
      { arabic:"تَهَبُونَ",        pro:"তা-হা-বু-না",     bangla:"তোমরা দান করো/করবে" },
      { arabic:"يَهَبُ",           pro:"ইয়া-হা-বু",       bangla:"সে দান করে/করবে" },
      { arabic:"يَهَبُونَ",        pro:"ইয়া-হা-বু-না",    bangla:"তারা দান করে/করবে" },
    ],
    command:[
      { arabic:"هَبْ",             pro:"হাব",             bangla:"দান করো (তুমি)" },
      { arabic:"هَبُوا",           pro:"হা-বু",           bangla:"দান করো (তোমরা)" },
    ],
    active:[
      { arabic:"وَاهِب",           pro:"ওয়া-হিব",        bangla:"যিনি দান করেন" },
    ],
    passive:[
      { arabic:"مَوْهُوب",         pro:"মাও-হূব",         bangla:"যাকে দান করা হয়" },
    ]
  }
},

{ id:308, arabic:"أَحْسَنَ", pro:"আহ-সা-না", bangla:"অনুগ্রহ করা, সদাচরণ করা", english:"did good/showed excellence", count:21, cat:"cat2",
  root:"ح س ن",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَحْسَنْتُ",       pro:"আহ-সান-তু",       bangla:"আমি অনুগ্রহ করেছি" },
      { arabic:"أَحْسَنَّا",       pro:"আহ-সান-না",       bangla:"আমরা অনুগ্রহ করেছি" },
      { arabic:"أَحْسَنْتَ",       pro:"আহ-সান-তা",       bangla:"তুমি অনুগ্রহ করেছো" },
      { arabic:"أَحْسَنْتُمْ",     pro:"আহ-সান-তুম",      bangla:"তোমরা অনুগ্রহ করেছো" },
      { arabic:"أَحْسَنَ",         pro:"আহ-সা-না",        bangla:"সে অনুগ্রহ করেছে" },
      { arabic:"أَحْسَنُوا",       pro:"আহ-সা-নু",        bangla:"তারা অনুগ্রহ করেছে" },
    ],
    present: [
      { arabic:"أُحْسِنُ",         pro:"উহ-সি-নু",        bangla:"আমি অনুগ্রহ করি/করবো" },
      { arabic:"نُحْسِنُ",         pro:"নুহ-সি-নু",       bangla:"আমরা অনুগ্রহ করি/করবো" },
      { arabic:"تُحْسِنُ",         pro:"তুহ-সি-নু",       bangla:"তুমি অনুগ্রহ করো/করবে" },
      { arabic:"تُحْسِنُونَ",      pro:"তুহ-সি-নু-না",    bangla:"তোমরা অনুগ্রহ করো/করবে" },
      { arabic:"يُحْسِنُ",         pro:"ইউহ-সি-নু",       bangla:"সে অনুগ্রহ করে/করবে" },
      { arabic:"يُحْسِنُونَ",      pro:"ইউহ-সি-নু-না",    bangla:"তারা অনুগ্রহ করে/করবে" },
    ],
    command:[
      { arabic:"أَحْسِنْ",         pro:"আহ-সিন",          bangla:"অনুগ্রহ করো (তুমি)" },
      { arabic:"أَحْسِنُوا",       pro:"আহ-সি-নু",        bangla:"অনুগ্রহ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحْسِن",          pro:"মুহ-সিন",         bangla:"যিনি অনুগ্রহ করেন" },
    ],
    passive:[
      { arabic:"مُحْسَن",          pro:"মুহ-সান",         bangla:"যাকে অনুগ্রহ করা হয়" },
    ]
  }
},
{ id:309, arabic:"اِشْتَرَى", pro:"ইশ-তা-রা", bangla:"ক্রয় করা, খরিদ করা", english:"bought/purchased", count:21, cat:"cat2",
  root:"ش ر ي",form:"ফর্ম - VIII",
  forms: {
    past: [
      { arabic:"اِشْتَرَيْتُ",     pro:"ইশ-তা-রাই-তু",    bangla:"আমি ক্রয় করেছি" },
      { arabic:"اِشْتَرَيْنَا",    pro:"ইশ-তা-রাই-না",    bangla:"আমরা ক্রয় করেছি" },
      { arabic:"اِشْتَرَيْتَ",     pro:"ইশ-তা-রাই-তা",    bangla:"তুমি ক্রয় করেছো" },
      { arabic:"اِشْتَرَيْتُمْ",   pro:"ইশ-তা-রাই-তুম",   bangla:"তোমরা ক্রয় করেছো" },
      { arabic:"اِشْتَرَى",        pro:"ইশ-তা-রা",        bangla:"সে ক্রয় করেছে" },
      { arabic:"اِشْتَرَوْا",      pro:"ইশ-তা-রাও",       bangla:"তারা ক্রয় করেছে" },
    ],
    present: [
      { arabic:"أَشْتَرِي",        pro:"আশ-তা-রি",        bangla:"আমি ক্রয় করি/করবো" },
      { arabic:"نَشْتَرِي",        pro:"নাশ-তা-রি",       bangla:"আমরা ক্রয় করি/করবো" },
      { arabic:"تَشْتَرِي",        pro:"তাশ-তা-রি",       bangla:"তুমি ক্রয় করো/করবে" },
      { arabic:"تَشْتَرُونَ",      pro:"তাশ-তা-রু-না",    bangla:"তোমরা ক্রয় করো/করবে" },
      { arabic:"يَشْتَرِي",        pro:"ইয়াশ-তা-রি",      bangla:"সে ক্রয় করে/করবে" },
      { arabic:"يَشْتَرُونَ",      pro:"ইয়াশ-তা-রু-না",   bangla:"তারা ক্রয় করে/করবে" },
    ],
    command:[
      { arabic:"اِشْتَرِ",         pro:"ইশ-তা-রি",        bangla:"ক্রয় করো (তুমি)" },
      { arabic:"اِشْتَرُوا",       pro:"ইশ-তা-রু",        bangla:"ক্রয় করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُشْتَرٍ",         pro:"মুশ-তা-রিন",      bangla:"যিনি ক্রয় করেন" },
    ],
    passive:[
      { arabic:"مُشْتَرًى",        pro:"মুশ-তা-রা",       bangla:"যা ক্রয় করা হয়" },
    ]
  }
},

{ id:310, arabic:"كَتَمَ", pro:"কা-তা-মা", bangla:"গোপন করা", english:"concealed/hid", count:21, cat:"cat2",
  root:"ك ت م",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"كَتَمْتُ",         pro:"কা-তাম-তু",       bangla:"আমি গোপন করেছি" },
      { arabic:"كَتَمْنَا",        pro:"কা-তাম-না",       bangla:"আমরা গোপন করেছি" },
      { arabic:"كَتَمْتَ",         pro:"কা-তাম-তা",       bangla:"তুমি গোপন করেছো" },
      { arabic:"كَتَمْتُمْ",       pro:"কা-তাম-তুম",      bangla:"তোমরা গোপন করেছো" },
      { arabic:"كَتَمَ",           pro:"কা-তা-মা",        bangla:"সে গোপন করেছে" },
      { arabic:"كَتَمُوا",         pro:"কা-তা-মু",        bangla:"তারা গোপন করেছে" },
    ],
    present: [
      { arabic:"أَكْتُمُ",         pro:"আক-তু-মু",        bangla:"আমি গোপন করি/করবো" },
      { arabic:"نَكْتُمُ",         pro:"নাক-তু-মু",       bangla:"আমরা গোপন করি/করবো" },
      { arabic:"تَكْتُمُ",         pro:"তাক-তু-মু",       bangla:"তুমি গোপন করো/করবে" },
      { arabic:"تَكْتُمُونَ",      pro:"তাক-তু-মু-না",    bangla:"তোমরা গোপন করো/করবে" },
      { arabic:"يَكْتُمُ",         pro:"ইয়াক-তু-মু",      bangla:"সে গোপন করে/করবে" },
      { arabic:"يَكْتُمُونَ",      pro:"ইয়াক-তু-মু-না",   bangla:"তারা গোপন করে/করবে" },
    ],
    command:[
      { arabic:"اُكْتُمْ",         pro:"উক-তুম",          bangla:"গোপন করো (তুমি)" },
      { arabic:"اُكْتُمُوا",       pro:"উক-তু-মু",        bangla:"গোপন করো (তোমরা)" },
    ],
    active:[
      { arabic:"كَاتِم",           pro:"কা-তিম",          bangla:"যিনি গোপন করেন" },
    ],
    passive:[
      { arabic:"مَكْتُوم",         pro:"মাক-তূম",         bangla:"যা গোপন করা হয়" },
    ]
  }
},

{ id:311, arabic:"مَشَى", pro:"মা-শা", bangla:"হাঁটা, চলা", english:"walked", count:21, cat:"cat2",
  root:"م ش ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"مَشَيْتُ",         pro:"মা-শাই-তু",       bangla:"আমি হেঁটেছি" },
      { arabic:"مَشَيْنَا",        pro:"মা-শাই-না",       bangla:"আমরা হেঁটেছি" },
      { arabic:"مَشَيْتَ",         pro:"মা-শাই-তা",       bangla:"তুমি হেঁটেছো" },
      { arabic:"مَشَيْتُمْ",       pro:"মা-শাই-তুম",      bangla:"তোমরা হেঁটেছো" },
      { arabic:"مَشَى",            pro:"মা-শা",           bangla:"সে হেঁটেছে" },
      { arabic:"مَشَوْا",          pro:"মা-শাও",          bangla:"তারা হেঁটেছে" },
    ],
    present: [
      { arabic:"أَمْشِي",          pro:"আম-শি",           bangla:"আমি হাঁটি/হাঁটবো" },
      { arabic:"نَمْشِي",          pro:"নাম-শি",          bangla:"আমরা হাঁটি/হাঁটবো" },
      { arabic:"تَمْشِي",          pro:"তাম-শি",          bangla:"তুমি হাঁটো/হাঁটবে" },
      { arabic:"تَمْشُونَ",        pro:"তাম-শু-না",       bangla:"তোমরা হাঁটো/হাঁটবে" },
      { arabic:"يَمْشِي",          pro:"ইয়াম-শি",         bangla:"সে হাঁটে/হাঁটবে" },
      { arabic:"يَمْشُونَ",        pro:"ইয়াম-শু-না",      bangla:"তারা হাঁটে/হাঁটবে" },
    ],
    command:[
      { arabic:"اِمْشِ",           pro:"ইম-শি",           bangla:"হাঁটো (তুমি)" },
      { arabic:"اِمْشُوا",         pro:"ইম-শু",           bangla:"হাঁটো (তোমরা)" },
    ],
    active:[
      { arabic:"مَاشٍ",            pro:"মা-শিন",          bangla:"যিনি হাঁটেন" },
    ],
    passive:[
      { arabic:"مَمْشِيّ",         pro:"মাম-শিয়্যু",      bangla:"যেখানে হাঁটা হয়" },
    ]
  }
},

{ id:312, arabic:"أَمَاتَ", pro:"আ-মা-তা", bangla:"মৃত্যু দান করেন, মৃত্যু ঘটান", english:"caused death", count:21, cat:"cat2",
  root:"م و ت",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَمَتُّ",          pro:"আ-মাত-তু",        bangla:"আমি মৃত্যু ঘটিয়েছি" },
      { arabic:"أَمَتْنَا",        pro:"আ-মাত-না",        bangla:"আমরা মৃত্যু ঘটিয়েছি" },
      { arabic:"أَمَتَّ",          pro:"আ-মাত-তা",        bangla:"তুমি মৃত্যু ঘটিয়েছো" },
      { arabic:"أَمَتُّمْ",        pro:"আ-মাত-তুম",       bangla:"তোমরা মৃত্যু ঘটিয়েছো" },
      { arabic:"أَمَاتَ",          pro:"আ-মা-তা",         bangla:"সে মৃত্যু ঘটিয়েছে" },
      { arabic:"أَمَاتُوا",        pro:"আ-মা-তু",         bangla:"তারা মৃত্যু ঘটিয়েছে" },
    ],
    present: [
      { arabic:"أُمِيتُ",          pro:"উ-মি-তু",         bangla:"আমি মৃত্যু ঘটাই/ঘটাবো" },
      { arabic:"نُمِيتُ",          pro:"নু-মি-তু",        bangla:"আমরা মৃত্যু ঘটাই/ঘটাবো" },
      { arabic:"تُمِيتُ",          pro:"তু-মি-তু",        bangla:"তুমি মৃত্যু ঘটাও/ঘটাবে" },
      { arabic:"تُمِيتُونَ",       pro:"তু-মি-তু-না",     bangla:"তোমরা মৃত্যু ঘটাও/ঘটাবে" },
      { arabic:"يُمِيتُ",          pro:"ইউ-মি-তু",        bangla:"সে মৃত্যু ঘটায়/ঘটাবে" },
      { arabic:"يُمِيتُونَ",       pro:"ইউ-মি-তু-না",     bangla:"তারা মৃত্যু ঘটায়/ঘটাবে" },
    ],
    command:[
      { arabic:"أَمِتْ",           pro:"আ-মিত",           bangla:"মৃত্যু ঘটাও (তুমি)" },
      { arabic:"أَمِيتُوا",        pro:"আ-মি-তু",         bangla:"মৃত্যু ঘটাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُمِيت",           pro:"মু-মিত",          bangla:"যিনি মৃত্যু ঘটান" },
    ],
    passive:[
      { arabic:"مُمَات",           pro:"মু-মাত",          bangla:"যার মৃত্যু ঘটানো হয়" },
    ]
  }
},

{ id:313, arabic:"اِسْتَهْزَأَ", pro:"ইস-তাহ-যা-আ", bangla:"উপহাস করা", english:"mocked", count:21, cat:"cat2",
  root:"ه ز ء",form:"ফর্ম - X",
  forms: {
    past: [
      { arabic:"اِسْتَهْزَأْتُ",   pro:"ইস-তাহ-যা-তু",    bangla:"আমি উপহাস করেছি" },
      { arabic:"اِسْتَهْزَأْنَا",  pro:"ইস-তাহ-যা-না",    bangla:"আমরা উপহাস করেছি" },
      { arabic:"اِسْتَهْزَأْتَ",   pro:"ইস-তাহ-যা-তা",    bangla:"তুমি উপহাস করেছো" },
      { arabic:"اِسْتَهْزَأْتُمْ", pro:"ইস-তাহ-যা-তুম",   bangla:"তোমরা উপহাস করেছো" },
      { arabic:"اِسْتَهْزَأَ",     pro:"ইস-তাহ-যা-আ",     bangla:"সে উপহাস করেছে" },
      { arabic:"اِسْتَهْزَءُوا",   pro:"ইস-তাহ-যা-উ",     bangla:"তারা উপহাস করেছে" },
    ],
    present: [
      { arabic:"أَسْتَهْزِئُ",     pro:"আস-তাহ-যি-উ",     bangla:"আমি উপহাস করি/করবো" },
      { arabic:"نَسْتَهْزِئُ",     pro:"নাস-তাহ-যি-উ",    bangla:"আমরা উপহাস করি/করবো" },
      { arabic:"تَسْتَهْزِئُ",     pro:"তাস-তাহ-যি-উ",    bangla:"তুমি উপহাস করো/করবে" },
      { arabic:"تَسْتَهْزِئُونَ",  pro:"তাস-তাহ-যি-উ-না", bangla:"তোমরা উপহাস করো/করবে" },
      { arabic:"يَسْتَهْزِئُ",     pro:"ইয়াস-তাহ-যি-উ",   bangla:"সে উপহাস করে/করবে" },
      { arabic:"يَسْتَهْزِئُونَ",  pro:"ইয়াস-তাহ-যি-উ-না",bangla:"তারা উপহাস করে/করবে" },
    ],
    command:[
      { arabic:"اِسْتَهْزِئْ",     pro:"ইস-তাহ-যি",       bangla:"উপহাস করো (তুমি)" },
      { arabic:"اِسْتَهْزِئُوا",   pro:"ইস-তাহ-যি-উ",     bangla:"উপহাস করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَهْزِئ",      pro:"মুস-তাহ-যি",      bangla:"যিনি উপহাস করেন" },
    ],
    passive:[
      { arabic:"مُسْتَهْزَأ",      pro:"মুস-তাহ-যা",      bangla:"যাকে উপহাস করা হয়" },
    ]
  }
},

{ id:314, arabic:"وَضَعَ", pro:"ওয়া-দা-আ", bangla:"রাখা, স্থাপন করা, জমা করা", english:"placed/put", count:21, cat:"cat2",
  root:"و ض ع",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"وَضَعْتُ",         pro:"ওয়া-দাআ'-তু",    bangla:"আমি রেখেছি" },
      { arabic:"وَضَعْنَا",        pro:"ওয়া-দাআ'-না",    bangla:"আমরা রেখেছি" },
      { arabic:"وَضَعْتَ",         pro:"ওয়া-দাআ'-তা",    bangla:"তুমি রেখেছো" },
      { arabic:"وَضَعْتُمْ",       pro:"ওয়া-দাআ'-তুম",   bangla:"তোমরা রেখেছো" },
      { arabic:"وَضَعَ",           pro:"ওয়া-দা-আ",       bangla:"সে রেখেছে" },
      { arabic:"وَضَعُوا",         pro:"ওয়া-দা-উ",       bangla:"তারা রেখেছে" },
    ],
    present: [
      { arabic:"أَضَعُ",           pro:"আ-দা-উ",          bangla:"আমি রাখি/রাখবো" },
      { arabic:"نَضَعُ",           pro:"না-দা-উ",         bangla:"আমরা রাখি/রাখবো" },
      { arabic:"تَضَعُ",           pro:"তা-দা-উ",         bangla:"তুমি রাখো/রাখবে" },
      { arabic:"تَضَعُونَ",        pro:"তা-দা-উ-না",      bangla:"তোমরা রাখো/রাখবে" },
      { arabic:"يَضَعُ",           pro:"ইয়া-দা-উ",        bangla:"সে রাখে/রাখবে" },
      { arabic:"يَضَعُونَ",        pro:"ইয়া-দা-উ-না",     bangla:"তারা রাখে/রাখবে" },
    ],
    command:[
      { arabic:"ضَعْ",             pro:"দা",              bangla:"রাখো (তুমি)" },
      { arabic:"ضَعُوا",           pro:"দা-উ",            bangla:"রাখো (তোমরা)" },
    ],
    active:[
      { arabic:"وَاضِع",           pro:"ওয়া-দি",          bangla:"যিনি রাখেন" },
    ],
    passive:[
      { arabic:"مَوْضُوع",         pro:"মাও-দূ",          bangla:"যা রাখা হয়" },
    ]
  }
},
{ id:315, arabic:"أَمِنَ", pro:"আ-মি-না", bangla:"নিরাপদ হওয়া, নিভৃত হওয়া", english:"felt safe/secure", count:20, cat:"cat2",
  root:"ا م ن",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"أَمِنْتُ",         pro:"আ-মিন-তু",        bangla:"আমি নিরাপদ হয়েছি" },
      { arabic:"أَمِنَّا",         pro:"আ-মিন-না",        bangla:"আমরা নিরাপদ হয়েছি" },
      { arabic:"أَمِنْتَ",         pro:"আ-মিন-তা",        bangla:"তুমি নিরাপদ হয়েছো" },
      { arabic:"أَمِنْتُمْ",       pro:"আ-মিন-তুম",       bangla:"তোমরা নিরাপদ হয়েছো" },
      { arabic:"أَمِنَ",           pro:"আ-মি-না",         bangla:"সে নিরাপদ হয়েছে" },
      { arabic:"أَمِنُوا",         pro:"আ-মি-নু",         bangla:"তারা নিরাপদ হয়েছে" },
    ],
    present: [
      { arabic:"آمَنُ",            pro:"আ-মা-নু",         bangla:"আমি নিরাপদ হই/হবো" },
      { arabic:"نَأْمَنُ",         pro:"না'-মা-নু",       bangla:"আমরা নিরাপদ হই/হবো" },
      { arabic:"تَأْمَنُ",         pro:"তা'-মা-নু",       bangla:"তুমি নিরাপদ হও/হবে" },
      { arabic:"تَأْمَنُونَ",      pro:"তা'-মা-নু-না",    bangla:"তোমরা নিরাপদ হও/হবে" },
      { arabic:"يَأْمَنُ",         pro:"ইয়া'-মা-নু",      bangla:"সে নিরাপদ হয়/হবে" },
      { arabic:"يَأْمَنُونَ",      pro:"ইয়া'-মা-নু-না",   bangla:"তারা নিরাপদ হয়/হবে" },
    ],
    command:[
      { arabic:"اِيمَنْ",          pro:"ঈ-মান",           bangla:"নিরাপদ হও (তুমি)" },
      { arabic:"اِيمَنُوا",        pro:"ঈ-মা-নু",         bangla:"নিরাপদ হও (তোমরা)" },
    ],
    active:[
      { arabic:"آمِن",             pro:"আ-মিন",           bangla:"যিনি নিরাপদ হন" },
    ],
    passive:[
      { arabic:"مَأْمُون",         pro:"মা'-মূন",         bangla:"যাকে নিরাপদ করা হয়" },
    ]
  }
},

{ id:316, arabic:"بَلَا", pro:"বা-লা", bangla:"পরীক্ষা করা", english:"tested", count:20, cat:"cat2",
  root:"ب ل و",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"بَلَوْتُ",         pro:"বা-লাও-তু",       bangla:"আমি পরীক্ষা করেছি" },
      { arabic:"بَلَوْنَا",        pro:"বা-লাও-না",       bangla:"আমরা পরীক্ষা করেছি" },
      { arabic:"بَلَوْتَ",         pro:"বা-লাও-তা",       bangla:"তুমি পরীক্ষা করেছো" },
      { arabic:"بَلَوْتُمْ",       pro:"বা-লাও-তুম",      bangla:"তোমরা পরীক্ষা করেছো" },
      { arabic:"بَلَا",            pro:"বা-লা",           bangla:"সে পরীক্ষা করেছে" },
      { arabic:"بَلَوْا",          pro:"বা-লাও",          bangla:"তারা পরীক্ষা করেছে" },
    ],
    present: [
      { arabic:"أَبْلُو",          pro:"আব-লু",           bangla:"আমি পরীক্ষা করি/করবো" },
      { arabic:"نَبْلُو",          pro:"নাব-লু",          bangla:"আমরা পরীক্ষা করি/করবো" },
      { arabic:"تَبْلُو",          pro:"তাব-লু",          bangla:"তুমি পরীক্ষা করো/করবে" },
      { arabic:"تَبْلُونَ",        pro:"তাব-লু-না",       bangla:"তোমরা পরীক্ষা করো/করবে" },
      { arabic:"يَبْلُو",          pro:"ইয়াব-লু",         bangla:"সে পরীক্ষা করে/করবে" },
      { arabic:"يَبْلُونَ",        pro:"ইয়াব-লু-না",      bangla:"তারা পরীক্ষা করে/করবে" },
    ],
    command:[
      { arabic:"اُبْلُ",           pro:"উব-লু",           bangla:"পরীক্ষা করো (তুমি)" },
      { arabic:"اُبْلُوا",         pro:"উব-লু",           bangla:"পরীক্ষা করো (তোমরা)" },
    ],
    active:[
      { arabic:"بَالٍ",            pro:"বা-লিন",          bangla:"যিনি পরীক্ষা করেন" },
    ],
    passive:[
      { arabic:"مَبْلُوّ",         pro:"মাব-লুউ",         bangla:"যাকে পরীক্ষা করা হয়" },
    ]
  }
},

{ id:317, arabic:"حَقَّ", pro:"হাক-কা", bangla:"অবধারিত হওয়া, সত্য হওয়া", english:"became true/certain", count:20, cat:"cat2",
  root:"ح ق ق",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"حَقَقْتُ",         pro:"হা-ক্বাক্ব-তু",   bangla:"আমি সত্য হয়েছি" },
      { arabic:"حَقَقْنَا",        pro:"হা-ক্বাক্ব-না",   bangla:"আমরা সত্য হয়েছি" },
      { arabic:"حَقَقْتَ",         pro:"হা-ক্বাক্ব-তা",   bangla:"তুমি সত্য হয়েছো" },
      { arabic:"حَقَقْتُمْ",       pro:"হা-ক্বাক্ব-তুম",  bangla:"তোমরা সত্য হয়েছো" },
      { arabic:"حَقَّ",            pro:"হাক-কা",          bangla:"সে সত্য হয়েছে" },
      { arabic:"حَقُّوا",          pro:"হাক-কু",          bangla:"তারা সত্য হয়েছে" },
    ],
    present: [
      { arabic:"أَحُقُّ",          pro:"আ-হুক-কু",        bangla:"আমি সত্য হই/হবো" },
      { arabic:"نَحُقُّ",          pro:"না-হুক-কু",       bangla:"আমরা সত্য হই/হবো" },
      { arabic:"تَحُقُّ",          pro:"তা-হুক-কু",       bangla:"তুমি সত্য হও/হবে" },
      { arabic:"تَحُقُّونَ",       pro:"তা-হুক-কু-না",    bangla:"তোমরা সত্য হও/হবে" },
      { arabic:"يَحُقُّ",          pro:"ইয়া-হুক-কু",      bangla:"সে সত্য হয়/হবে" },
      { arabic:"يَحُقُّونَ",       pro:"ইয়া-হুক-কু-না",   bangla:"তারা সত্য হয়/হবে" },
    ],
    command:[
      { arabic:"حُقَّ",            pro:"হুক-কা",          bangla:"সত্য হও (তুমি)" },
      { arabic:"حُقُّوا",          pro:"হুক-কু",          bangla:"সত্য হও (তোমরা)" },
    ],
    active:[
      { arabic:"حَاقّ",            pro:"হাক্ক",           bangla:"যা সত্য" },
    ],
    passive:[
      { arabic:"مَحْقُوق",         pro:"মাহ-কূক্ব",       bangla:"যা সত্যায়িত করা হয়" },
    ]
  }
},

{ id:318, arabic:"أَحَلَّ", pro:"আ-হাল-লা", bangla:"বৈধ করা", english:"made lawful", count:20, cat:"cat2",
  root:"ح ل ل",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَحْلَلْتُ",       pro:"আহ-লাল-তু",       bangla:"আমি বৈধ করেছি" },
      { arabic:"أَحْلَلْنَا",      pro:"আহ-লাল-না",       bangla:"আমরা বৈধ করেছি" },
      { arabic:"أَحْلَلْتَ",       pro:"আহ-লাল-তা",       bangla:"তুমি বৈধ করেছো" },
      { arabic:"أَحْلَلْتُمْ",     pro:"আহ-লাল-তুম",      bangla:"তোমরা বৈধ করেছো" },
      { arabic:"أَحَلَّ",          pro:"আ-হাল-লা",        bangla:"সে বৈধ করেছে" },
      { arabic:"أَحَلُّوا",        pro:"আ-হাল-লু",        bangla:"তারা বৈধ করেছে" },
    ],
    present: [
      { arabic:"أُحِلُّ",          pro:"উ-হিল-লু",        bangla:"আমি বৈধ করি/করবো" },
      { arabic:"نُحِلُّ",          pro:"নু-হিল-লু",       bangla:"আমরা বৈধ করি/করবো" },
      { arabic:"تُحِلُّ",          pro:"তু-হিল-লু",       bangla:"তুমি বৈধ করো/করবে" },
      { arabic:"تُحِلُّونَ",       pro:"তু-হিল-লু-না",    bangla:"তোমরা বৈধ করো/করবে" },
      { arabic:"يُحِلُّ",          pro:"ইউ-হিল-লু",       bangla:"সে বৈধ করে/করবে" },
      { arabic:"يُحِلُّونَ",       pro:"ইউ-হিল-লু-না",    bangla:"তারা বৈধ করে/করবে" },
    ],
    command:[
      { arabic:"أَحِلَّ",          pro:"আ-হিল-লা",        bangla:"বৈধ করো (তুমি)" },
      { arabic:"أَحِلُّوا",        pro:"আ-হিল-লু",        bangla:"বৈধ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحِلّ",           pro:"মু-হিল্ল",        bangla:"যিনি বৈধ করেন" },
    ],
    passive:[
      { arabic:"مُحَلّ",           pro:"মু-হাল্ল",        bangla:"যা বৈধ করা হয়" },
    ]
  }
},

{ id:319, arabic:"سَبَقَ", pro:"সা-বা-ক্বা", bangla:"আগেই করে ফেলা, পূর্বে নির্ধারিত হওয়া", english:"preceded", count:20, cat:"cat2",
  root:"س ب ق",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"سَبَقْتُ",         pro:"সা-বাক্ব-তু",     bangla:"আমি আগেই করে ফেলেছি" },
      { arabic:"سَبَقْنَا",        pro:"সা-বাক্ব-না",     bangla:"আমরা আগেই করে ফেলেছি" },
      { arabic:"سَبَقْتَ",         pro:"সা-বাক্ব-তা",     bangla:"তুমি আগেই করে ফেলেছো" },
      { arabic:"سَبَقْتُمْ",       pro:"সা-বাক্ব-তুম",    bangla:"তোমরা আগেই করে ফেলেছো" },
      { arabic:"سَبَقَ",           pro:"সা-বা-ক্বা",      bangla:"সে আগেই করে ফেলেছে" },
      { arabic:"سَبَقُوا",         pro:"সা-বা-ক্বু",      bangla:"তারা আগেই করে ফেলেছে" },
    ],
    present: [
      { arabic:"أَسْبِقُ",         pro:"আস-বি-ক্বু",      bangla:"আমি আগেই করে ফেলি/ফেলবো" },
      { arabic:"نَسْبِقُ",         pro:"নাস-বি-ক্বু",     bangla:"আমরা আগেই করে ফেলি/ফেলবো" },
      { arabic:"تَسْبِقُ",         pro:"তাস-বি-ক্বু",     bangla:"তুমি আগেই করে ফেলো/ফেলবে" },
      { arabic:"تَسْبِقُونَ",      pro:"তাস-বি-ক্বু-না",  bangla:"তোমরা আগেই করে ফেলো/ফেলবে" },
      { arabic:"يَسْبِقُ",         pro:"ইয়াস-বি-ক্বু",    bangla:"সে আগেই করে ফেলে/ফেলবে" },
      { arabic:"يَسْبِقُونَ",      pro:"ইয়াস-বি-ক্বু-না", bangla:"তারা আগেই করে ফেলে/ফেলবে" },
    ],
    command:[
      { arabic:"اِسْبِقْ",         pro:"ইস-বিক্ব",        bangla:"আগেই করে ফেলো (তুমি)" },
      { arabic:"اِسْبِقُوا",       pro:"ইস-বি-ক্বু",      bangla:"আগেই করে ফেলো (তোমরা)" },
    ],
    active:[
      { arabic:"سَابِق",           pro:"সা-বিক্ব",        bangla:"যিনি আগেই করে ফেলেন" },
    ],
    passive:[
      { arabic:"مَسْبُوق",         pro:"মাস-বূক্ব",       bangla:"যা আগেই করে ফেলানো হয়" },
    ]
  }
},
{ id:320, arabic:"سَعَى", pro:"সা-আ-য়া", bangla:"চেষ্টা করা, দৌড়ানো, ছুটে চলা", english:"strove/ran", count:20, cat:"cat2",
  root:"س ع ي",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"سَعَيْتُ",         pro:"সা-আই-তু",       bangla:"আমি চেষ্টা করেছি" },
      { arabic:"سَعَيْنَا",        pro:"সা-আই-না",       bangla:"আমরা চেষ্টা করেছি" },
      { arabic:"سَعَيْتَ",         pro:"সা-আই-তা",       bangla:"তুমি চেষ্টা করেছো" },
      { arabic:"سَعَيْتُمْ",       pro:"সা-আই-তুম",      bangla:"তোমরা চেষ্টা করেছো" },
      { arabic:"سَعَى",            pro:"সা-আ-য়া",        bangla:"সে চেষ্টা করেছে" },
      { arabic:"سَعَوْا",          pro:"সা-আও",          bangla:"তারা চেষ্টা করেছে" },
    ],
    present: [
      { arabic:"أَسْعَى",          pro:"আস-আ",           bangla:"আমি চেষ্টা করি/করবো" },
      { arabic:"نَسْعَى",          pro:"নাস-আ",          bangla:"আমরা চেষ্টা করি/করবো" },
      { arabic:"تَسْعَى",          pro:"তাস-আ",          bangla:"তুমি চেষ্টা করো/করবে" },
      { arabic:"تَسْعَوْنَ",       pro:"তাস-আও-না",      bangla:"তোমরা চেষ্টা করো/করবে" },
      { arabic:"يَسْعَى",          pro:"ইয়াস-আ",         bangla:"সে চেষ্টা করে/করবে" },
      { arabic:"يَسْعَوْنَ",       pro:"ইয়াস-আও-না",     bangla:"তারা চেষ্টা করে/করবে" },
    ],
    command:[
      { arabic:"اِسْعَ",           pro:"ইস-আ",           bangla:"চেষ্টা করো (তুমি)" },
      { arabic:"اِسْعَوْا",        pro:"ইস-আও",          bangla:"চেষ্টা করো (তোমরা)" },
    ],
    active:[
      { arabic:"سَاعٍ",            pro:"সা-ইন",          bangla:"যিনি চেষ্টা করেন" },
    ],
    passive:[
      { arabic:"مَسْعِيّ",         pro:"মাস-ইয়্যু",      bangla:"যার জন্য চেষ্টা করা হয়" },
    ]
  }
},

{ id:321, arabic:"أَعَدَّ", pro:"আ-আদ-দা", bangla:"প্রস্তুত রাখা", english:"prepared", count:20, cat:"cat2",
  root:"ع د د",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَعْدَدْتُ",       pro:"আ'-দাদ-তু",       bangla:"আমি প্রস্তুত রেখেছি" },
      { arabic:"أَعْدَدْنَا",      pro:"আ'-দাদ-না",       bangla:"আমরা প্রস্তুত রেখেছি" },
      { arabic:"أَعْدَدْتَ",       pro:"আ'-দাদ-তা",       bangla:"তুমি প্রস্তুত রেখেছো" },
      { arabic:"أَعْدَدْتُمْ",     pro:"আ'-দাদ-তুম",      bangla:"তোমরা প্রস্তুত রেখেছো" },
      { arabic:"أَعَدَّ",          pro:"আ-আদ-দা",         bangla:"সে প্রস্তুত রেখেছে" },
      { arabic:"أَعَدُّوا",        pro:"আ-আদ-দু",         bangla:"তারা প্রস্তুত রেখেছে" },
    ],
    present: [
      { arabic:"أُعِدُّ",          pro:"উ-ইদ-দু",         bangla:"আমি প্রস্তুত রাখি/রাখবো" },
      { arabic:"نُعِدُّ",          pro:"নু-ইদ-দু",        bangla:"আমরা প্রস্তুত রাখি/রাখবো" },
      { arabic:"تُعِدُّ",          pro:"তু-ইদ-দু",        bangla:"তুমি প্রস্তুত রাখো/রাখবে" },
      { arabic:"تُعِدُّونَ",       pro:"তু-ইদ-দু-না",     bangla:"তোমরা প্রস্তুত রাখো/রাখবে" },
      { arabic:"يُعِدُّ",          pro:"ইউ-ইদ-দু",        bangla:"সে প্রস্তুত রাখে/রাখবে" },
      { arabic:"يُعِدُّونَ",       pro:"ইউ-ইদ-দু-না",     bangla:"তারা প্রস্তুত রাখে/রাখবে" },
    ],
    command:[
      { arabic:"أَعِدَّ",          pro:"আ-ইদ-দা",         bangla:"প্রস্তুত রাখো (তুমি)" },
      { arabic:"أَعِدُّوا",        pro:"আ-ইদ-দু",         bangla:"প্রস্তুত রাখো (তোমরা)" },
    ],
    active:[
      { arabic:"مُعِدّ",           pro:"মু-ইদ্দ",         bangla:"যিনি প্রস্তুত রাখেন" },
    ],
    passive:[
      { arabic:"مُعَدّ",           pro:"মু-আদ্দ",         bangla:"যা প্রস্তুত রাখা হয়" },
    ]
  }
},

{ id:322, arabic:"عَرَفَ", pro:"আ-রা-ফা", bangla:"জানা, চেনা", english:"knew/recognized", count:20, cat:"cat2",
  root:"ع ر ف",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"عَرَفْتُ",         pro:"আ-রাফ-তু",        bangla:"আমি জেনেছি" },
      { arabic:"عَرَفْنَا",        pro:"আ-রাফ-না",        bangla:"আমরা জেনেছি" },
      { arabic:"عَرَفْتَ",         pro:"আ-রাফ-তা",        bangla:"তুমি জেনেছো" },
      { arabic:"عَرَفْتُمْ",       pro:"আ-রাফ-তুম",       bangla:"তোমরা জেনেছো" },
      { arabic:"عَرَفَ",           pro:"আ-রা-ফা",         bangla:"সে জেনেছে" },
      { arabic:"عَرَفُوا",         pro:"আ-রা-ফু",         bangla:"তারা জেনেছে" },
    ],
    present: [
      { arabic:"أَعْرِفُ",         pro:"আ'-রি-ফু",        bangla:"আমি জানি/জানবো" },
      { arabic:"نَعْرِفُ",         pro:"না'-রি-ফু",       bangla:"আমরা জানি/জানবো" },
      { arabic:"تَعْرِفُ",         pro:"তা'-রি-ফু",       bangla:"তুমি জানো/জানবে" },
      { arabic:"تَعْرِفُونَ",      pro:"তা'-রি-ফু-না",    bangla:"তোমরা জানো/জানবে" },
      { arabic:"يَعْرِفُ",         pro:"ইয়া'-রি-ফু",      bangla:"সে জানে/জানবে" },
      { arabic:"يَعْرِفُونَ",      pro:"ইয়া'-রি-ফু-না",   bangla:"তারা জানে/জানবে" },
    ],
    command:[
      { arabic:"اِعْرِفْ",         pro:"ই'-রিফ",          bangla:"জানো (তুমি)" },
      { arabic:"اِعْرِفُوا",       pro:"ই'-রি-ফু",        bangla:"জানো (তোমরা)" },
    ],
    active:[
      { arabic:"عَارِف",           pro:"আ-রিফ",           bangla:"যিনি জানেন" },
    ],
    passive:[
      { arabic:"مَعْرُوف",         pro:"মা'-রূফ",         bangla:"যা জানানো হয়" },
    ]
  }
},

{ id:323, arabic:"تَعَالَى", pro:"তা-আ-লা", bangla:"ঊর্ধ্বে ওঠা, উন্নত হওয়া", english:"exalted himself", count:20, cat:"cat2",
  root:"ع ل و",form:"ফর্ম - VI",
  forms: {
    past: [
      { arabic:"تَعَالَيْتُ",      pro:"তা-আ-লাই-তু",     bangla:"আমি ঊর্ধ্বে উঠেছি" },
      { arabic:"تَعَالَيْنَا",     pro:"তা-আ-লাই-না",     bangla:"আমরা ঊর্ধ্বে উঠেছি" },
      { arabic:"تَعَالَيْتَ",      pro:"তা-আ-লাই-তা",     bangla:"তুমি ঊর্ধ্বে উঠেছো" },
      { arabic:"تَعَالَيْتُمْ",    pro:"তা-আ-লাই-তুম",    bangla:"তোমরা ঊর্ধ্বে উঠেছো" },
      { arabic:"تَعَالَى",         pro:"তা-আ-লা",         bangla:"সে ঊর্ধ্বে উঠেছে" },
      { arabic:"تَعَالَوْا",       pro:"তা-আ-লাও",        bangla:"তারা ঊর্ধ্বে উঠেছে" },
    ],
    present: [
      { arabic:"أَتَعَالَى",       pro:"আ-তা-আ-লা",       bangla:"আমি ঊর্ধ্বে উঠি/উঠবো" },
      { arabic:"نَتَعَالَى",       pro:"না-তা-আ-লা",      bangla:"আমরা ঊর্ধ্বে উঠি/উঠবো" },
      { arabic:"تَتَعَالَى",       pro:"তা-তা-আ-লা",      bangla:"তুমি ঊর্ধ্বে উঠো/উঠবে" },
      { arabic:"تَتَعَالَوْنَ",    pro:"তা-তা-আ-লাও-না",  bangla:"তোমরা ঊর্ধ্বে উঠো/উঠবে" },
      { arabic:"يَتَعَالَى",       pro:"ইয়া-তা-আ-লা",     bangla:"সে ঊর্ধ্বে উঠে/উঠবে" },
      { arabic:"يَتَعَالَوْنَ",    pro:"ইয়া-তা-আ-লাও-না", bangla:"তারা ঊর্ধ্বে উঠে/উঠবে" },
    ],
    command:[
      { arabic:"تَعَالَ",          pro:"তা-আ-লা",         bangla:"ঊর্ধ্বে উঠো (তুমি)" },
      { arabic:"تَعَالَوْا",       pro:"তা-আ-লাও",        bangla:"ঊর্ধ্বে উঠো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَعَالٍ",        pro:"মু-তা-আ-লিন",     bangla:"যিনি ঊর্ধ্বে ওঠেন" },
    ],
    passive:[
      { arabic:"مُتَعَالًى",       pro:"মু-তা-আ-লান",     bangla:"যাকে ঊর্ধ্বে তোলা হয়" },
    ]
  }
},

{ id:324, arabic:"أَقْسَمَ", pro:"আক-সা-মা", bangla:"শপথ করা", english:"swore/took an oath", count:20, cat:"cat2",
  root:"ق س م",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَقْسَمْتُ",       pro:"আক-সাম-তু",       bangla:"আমি শপথ করেছি" },
      { arabic:"أَقْسَمْنَا",      pro:"আক-সাম-না",       bangla:"আমরা শপথ করেছি" },
      { arabic:"أَقْسَمْتَ",       pro:"আক-সাম-তা",       bangla:"তুমি শপথ করেছো" },
      { arabic:"أَقْسَمْتُمْ",     pro:"আক-সাম-তুম",      bangla:"তোমরা শপথ করেছো" },
      { arabic:"أَقْسَمَ",         pro:"আক-সা-মা",        bangla:"সে শপথ করেছে" },
      { arabic:"أَقْسَمُوا",       pro:"আক-সা-মু",        bangla:"তারা শপথ করেছে" },
    ],
    present: [
      { arabic:"أُقْسِمُ",         pro:"উক-সি-মু",        bangla:"আমি শপথ করি/করবো" },
      { arabic:"نُقْسِمُ",         pro:"নুক-সি-মু",       bangla:"আমরা শপথ করি/করবো" },
      { arabic:"تُقْسِمُ",         pro:"তুক-সি-মু",       bangla:"তুমি শপথ করো/করবে" },
      { arabic:"تُقْسِمُونَ",      pro:"তুক-সি-মু-না",    bangla:"তোমরা শপথ করো/করবে" },
      { arabic:"يُقْسِمُ",         pro:"ইউক-সি-মু",       bangla:"সে শপথ করে/করবে" },
      { arabic:"يُقْسِمُونَ",      pro:"ইউক-সি-মু-না",    bangla:"তারা শপথ করে/করবে" },
    ],
    command:[
      { arabic:"أَقْسِمْ",         pro:"আক-সিম",          bangla:"শপথ করো (তুমি)" },
      { arabic:"أَقْسِمُوا",       pro:"আক-সি-মু",        bangla:"শপথ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُقْسِم",          pro:"মুক-সিম",         bangla:"যিনি শপথ করেন" },
    ],
    passive:[
      { arabic:"مُقْسَم",          pro:"মুক-সাম",         bangla:"যার শপথ করা হয়" },
    ]
  }
},
{ id:325, arabic:"قَصَّ", pro:"কাস-সা", bangla:"বর্ণনা করা", english:"narrated/told", count:20, cat:"cat2",
  root:"ق ص ص",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"قَصَصْتُ",         pro:"কা-সাস-তু",       bangla:"আমি বর্ণনা করেছি" },
      { arabic:"قَصَصْنَا",        pro:"কা-সাস-না",       bangla:"আমরা বর্ণনা করেছি" },
      { arabic:"قَصَصْتَ",         pro:"কা-সাস-তা",       bangla:"তুমি বর্ণনা করেছো" },
      { arabic:"قَصَصْتُمْ",       pro:"কা-সাস-তুম",      bangla:"তোমরা বর্ণনা করেছো" },
      { arabic:"قَصَّ",            pro:"কাস-সা",          bangla:"সে বর্ণনা করেছে" },
      { arabic:"قَصُّوا",          pro:"কাস-সু",          bangla:"তারা বর্ণনা করেছে" },
    ],
    present: [
      { arabic:"أَقُصُّ",          pro:"আ-কুস-সু",        bangla:"আমি বর্ণনা করি/করবো" },
      { arabic:"نَقُصُّ",          pro:"না-কুস-সু",       bangla:"আমরা বর্ণনা করি/করবো" },
      { arabic:"تَقُصُّ",          pro:"তা-কুস-সু",       bangla:"তুমি বর্ণনা করো/করবে" },
      { arabic:"تَقُصُّونَ",       pro:"তা-কুস-সু-না",    bangla:"তোমরা বর্ণনা করো/করবে" },
      { arabic:"يَقُصُّ",          pro:"ইয়া-কুস-সু",      bangla:"সে বর্ণনা করে/করবে" },
      { arabic:"يَقُصُّونَ",       pro:"ইয়া-কুস-সু-না",   bangla:"তারা বর্ণনা করে/করবে" },
    ],
    command:[
      { arabic:"قُصَّ",            pro:"কুস-সা",          bangla:"বর্ণনা করো (তুমি)" },
      { arabic:"قُصُّوا",          pro:"কুস-সু",          bangla:"বর্ণনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"قَاصّ",            pro:"কাস্স",           bangla:"যিনি বর্ণনা করেন" },
    ],
    passive:[
      { arabic:"مَقْصُوص",         pro:"মাক-সূস",         bangla:"যা বর্ণনা করা হয়" },
    ]
  }
},

{ id:326, arabic:"كَلَّمَ", pro:"কাল-লা-মা", bangla:"কথা বলা", english:"spoke to", count:20, cat:"cat2",
  root:"ك ل م",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"كَلَّمْتُ",        pro:"কাল-লাম-তু",      bangla:"আমি কথা বলেছি" },
      { arabic:"كَلَّمْنَا",       pro:"কাল-লাম-না",      bangla:"আমরা কথা বলেছি" },
      { arabic:"كَلَّمْتَ",        pro:"কাল-লাম-তা",      bangla:"তুমি কথা বলেছো" },
      { arabic:"كَلَّمْتُمْ",      pro:"কাল-লাম-তুম",     bangla:"তোমরা কথা বলেছো" },
      { arabic:"كَلَّمَ",          pro:"কাল-লা-মা",       bangla:"সে কথা বলেছে" },
      { arabic:"كَلَّمُوا",        pro:"কাল-লা-মু",       bangla:"তারা কথা বলেছে" },
    ],
    present: [
      { arabic:"أُكَلِّمُ",        pro:"উ-কাল-লি-মু",     bangla:"আমি কথা বলি/বলবো" },
      { arabic:"نُكَلِّمُ",        pro:"নু-কাল-লি-মু",    bangla:"আমরা কথা বলি/বলবো" },
      { arabic:"تُكَلِّمُ",        pro:"তু-কাল-লি-মু",    bangla:"তুমি কথা বলো/বলবে" },
      { arabic:"تُكَلِّمُونَ",     pro:"তু-কাল-লি-মু-না", bangla:"তোমরা কথা বলো/বলবে" },
      { arabic:"يُكَلِّمُ",        pro:"ইউ-কাল-লি-মু",    bangla:"সে কথা বলে/বলবে" },
      { arabic:"يُكَلِّمُونَ",     pro:"ইউ-কাল-লি-মু-না", bangla:"তারা কথা বলে/বলবে" },
    ],
    command:[
      { arabic:"كَلِّمْ",          pro:"কাল-লিম",         bangla:"কথা বলো (তুমি)" },
      { arabic:"كَلِّمُوا",        pro:"কাল-লি-মু",       bangla:"কথা বলো (তোমরা)" },
    ],
    active:[
      { arabic:"مُكَلِّم",         pro:"মু-কাল-লিম",      bangla:"যিনি কথা বলেন" },
    ],
    passive:[
      { arabic:"مُكَلَّم",         pro:"মু-কাল-লাম",      bangla:"যার সাথে কথা বলা হয়" },
    ]
  }
},

{ id:327, arabic:"أَنْشَأَ", pro:"আন-শা-আ", bangla:"সৃষ্টি করা", english:"created/originated", count:20, cat:"cat2",
  root:"ن ش ا",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَنْشَأْتُ",       pro:"আন-শা'-তু",       bangla:"আমি সৃষ্টি করেছি" },
      { arabic:"أَنْشَأْنَا",      pro:"আন-শা'-না",       bangla:"আমরা সৃষ্টি করেছি" },
      { arabic:"أَنْشَأْتَ",       pro:"আন-শা'-তা",       bangla:"তুমি সৃষ্টি করেছো" },
      { arabic:"أَنْشَأْتُمْ",     pro:"আন-শা'-তুম",      bangla:"তোমরা সৃষ্টি করেছো" },
      { arabic:"أَنْشَأَ",         pro:"আন-শা-আ",         bangla:"সে সৃষ্টি করেছে" },
      { arabic:"أَنْشَأُوا",       pro:"আন-শা-উ",         bangla:"তারা সৃষ্টি করেছে" },
    ],
    present: [
      { arabic:"أُنْشِئُ",         pro:"উন-শি-উ",         bangla:"আমি সৃষ্টি করি/করবো" },
      { arabic:"نُنْشِئُ",         pro:"নুন-শি-উ",        bangla:"আমরা সৃষ্টি করি/করবো" },
      { arabic:"تُنْشِئُ",         pro:"তুন-শি-উ",        bangla:"তুমি সৃষ্টি করো/করবে" },
      { arabic:"تُنْشِئُونَ",      pro:"তুন-শি-উ-না",     bangla:"তোমরা সৃষ্টি করো/করবে" },
      { arabic:"يُنْشِئُ",         pro:"ইউন-শি-উ",        bangla:"সে সৃষ্টি করে/করবে" },
      { arabic:"يُنْشِئُونَ",      pro:"ইউন-শি-উ-না",     bangla:"তারা সৃষ্টি করে/করবে" },
    ],
    command:[
      { arabic:"أَنْشِئْ",         pro:"আন-শি",           bangla:"সৃষ্টি করো (তুমি)" },
      { arabic:"أَنْشِئُوا",       pro:"আন-শি-উ",         bangla:"সৃষ্টি করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْشِئ",          pro:"মুন-শি",          bangla:"যিনি সৃষ্টি করেন" },
    ],
    passive:[
      { arabic:"مُنْشَأ",          pro:"মুন-শা",          bangla:"যা সৃষ্টি করা হয়" },
    ]
  }
},

{ id:328, arabic:"ضَرَّ", pro:"দার-রা", bangla:"ক্ষতি করা", english:"harmed", count:19, cat:"cat2",
  root:"ض ر ر",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"ضَرَرْتُ",         pro:"দা-রার-তু",       bangla:"আমি ক্ষতি করেছি" },
      { arabic:"ضَرَرْنَا",        pro:"দা-রার-না",       bangla:"আমরা ক্ষতি করেছি" },
      { arabic:"ضَرَرْتَ",         pro:"দা-রার-তা",       bangla:"তুমি ক্ষতি করেছো" },
      { arabic:"ضَرَرْتُمْ",       pro:"দা-রার-তুম",      bangla:"তোমরা ক্ষতি করেছো" },
      { arabic:"ضَرَّ",            pro:"দার-রা",          bangla:"সে ক্ষতি করেছে" },
      { arabic:"ضَرُّوا",          pro:"দার-রু",          bangla:"তারা ক্ষতি করেছে" },
    ],
    present: [
      { arabic:"أَضُرُّ",          pro:"আ-দুর-রু",        bangla:"আমি ক্ষতি করি/করবো" },
      { arabic:"نَضُرُّ",          pro:"না-দুর-রু",       bangla:"আমরা ক্ষতি করি/করবো" },
      { arabic:"تَضُرُّ",          pro:"তা-দুর-রু",       bangla:"তুমি ক্ষতি করো/করবে" },
      { arabic:"تَضُرُّونَ",       pro:"তা-দুর-রু-না",    bangla:"তোমরা ক্ষতি করো/করবে" },
      { arabic:"يَضُرُّ",          pro:"ইয়া-দুর-রু",      bangla:"সে ক্ষতি করে/করবে" },
      { arabic:"يَضُرُّونَ",       pro:"ইয়া-দুর-রু-না",   bangla:"তারা ক্ষতি করে/করবে" },
    ],
    command:[
      { arabic:"ضُرَّ",            pro:"দুর-রা",          bangla:"ক্ষতি করো (তুমি)" },
      { arabic:"ضُرُّوا",          pro:"দুর-রু",          bangla:"ক্ষতি করো (তোমরা)" },
    ],
    active:[
      { arabic:"ضَارّ",            pro:"দার্র",           bangla:"যিনি ক্ষতি করেন" },
    ],
    passive:[
      { arabic:"مَضْرُور",         pro:"মাদ-রূর",         bangla:"যার ক্ষতি করা হয়" },
    ]
  }
},

{ id:329, arabic:"اِسْتَعْجَلَ", pro:"ইস-তা'-জা-লা", bangla:"তাড়াহুড়া করা", english:"hastened", count:19, cat:"cat2",
  root:"ع ج ل",form:"ফর্ম - X",
  forms: {
    past: [
      { arabic:"اِسْتَعْجَلْتُ",   pro:"ইস-তা'-জাল-তু",   bangla:"আমি তাড়াহুড়া করেছি" },
      { arabic:"اِسْتَعْجَلْنَا",  pro:"ইস-তা'-জাল-না",   bangla:"আমরা তাড়াহুড়া করেছি" },
      { arabic:"اِسْتَعْجَلْتَ",   pro:"ইস-তা'-জাল-তা",   bangla:"তুমি তাড়াহুড়া করেছো" },
      { arabic:"اِسْتَعْجَلْتُمْ", pro:"ইস-তা'-জাল-তুম",  bangla:"তোমরা তাড়াহুড়া করেছো" },
      { arabic:"اِسْتَعْجَلَ",     pro:"ইস-তা'-জা-লা",    bangla:"সে তাড়াহুড়া করেছে" },
      { arabic:"اِسْتَعْجَلُوا",   pro:"ইস-তা'-জা-লু",    bangla:"তারা তাড়াহুড়া করেছে" },
    ],
    present: [
      { arabic:"أَسْتَعْجِلُ",     pro:"আস-তা'-জি-লু",    bangla:"আমি তাড়াহুড়া করি/করবো" },
      { arabic:"نَسْتَعْجِلُ",     pro:"নাস-তা'-জি-লু",   bangla:"আমরা তাড়াহুড়া করি/করবো" },
      { arabic:"تَسْتَعْجِلُ",     pro:"তাস-তা'-জি-লু",   bangla:"তুমি তাড়াহুড়া করো/করবে" },
      { arabic:"تَسْتَعْجِلُونَ",  pro:"তাস-তা'-জি-লু-না",bangla:"তোমরা তাড়াহুড়া করো/করবে" },
      { arabic:"يَسْتَعْجِلُ",     pro:"ইয়াস-তা'-জি-লু",  bangla:"সে তাড়াহুড়া করে/করবে" },
      { arabic:"يَسْتَعْجِلُونَ",  pro:"ইয়াস-তা'-জি-লু-না",bangla:"তারা তাড়াহুড়া করে/করবে" },
    ],
    command:[
      { arabic:"اِسْتَعْجِلْ",     pro:"ইস-তা'-জিল",      bangla:"তাড়াহুড়া করো (তুমি)" },
      { arabic:"اِسْتَعْجِلُوا",   pro:"ইস-তা'-জি-লু",    bangla:"তাড়াহুড়া করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسْتَعْجِل",      pro:"মুস-তা'-জিল",     bangla:"যিনি তাড়াহুড়া করেন" },
    ],
    passive:[
      { arabic:"مُسْتَعْجَل",      pro:"মুস-তা'-জাল",     bangla:"যার জন্য তাড়াহুড়া করা হয়" },
    ]
  }
},
{ id:330, arabic:"فَقِهَ", pro:"ফা-কি-হা", bangla:"বোঝা", english:"understood", count:19, cat:"cat2",
  root:"ف ق ه",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"فَقِهْتُ",         pro:"ফা-কিহ-তু",       bangla:"আমি বুঝেছি" },
      { arabic:"فَقِهْنَا",        pro:"ফা-কিহ-না",       bangla:"আমরা বুঝেছি" },
      { arabic:"فَقِهْتَ",         pro:"ফা-কিহ-তা",       bangla:"তুমি বুঝেছো" },
      { arabic:"فَقِهْتُمْ",       pro:"ফা-কিহ-তুম",      bangla:"তোমরা বুঝেছো" },
      { arabic:"فَقِهَ",           pro:"ফা-কি-হা",        bangla:"সে বুঝেছে" },
      { arabic:"فَقِهُوا",         pro:"ফা-কি-হু",        bangla:"তারা বুঝেছে" },
    ],
    present: [
      { arabic:"أَفْقَهُ",         pro:"আফ-কা-হু",        bangla:"আমি বুঝি/বুঝবো" },
      { arabic:"نَفْقَهُ",         pro:"নাফ-কা-হু",       bangla:"আমরা বুঝি/বুঝবো" },
      { arabic:"تَفْقَهُ",         pro:"তাফ-কা-হু",       bangla:"তুমি বোঝো/বুঝবে" },
      { arabic:"تَفْقَهُونَ",      pro:"তাফ-কা-হু-না",    bangla:"তোমরা বোঝো/বুঝবে" },
      { arabic:"يَفْقَهُ",         pro:"ইয়াফ-কা-হু",      bangla:"সে বোঝে/বুঝবে" },
      { arabic:"يَفْقَهُونَ",      pro:"ইয়াফ-কা-হু-না",   bangla:"তারা বোঝে/বুঝবে" },
    ],
    command:[
      { arabic:"اِفْقَهْ",         pro:"ইফ-কাহ",          bangla:"বোঝো (তুমি)" },
      { arabic:"اِفْقَهُوا",       pro:"ইফ-কা-হু",        bangla:"বোঝো (তোমরা)" },
    ],
    active:[
      { arabic:"فَاقِه",           pro:"ফা-কিহ",          bangla:"যিনি বোঝেন" },
    ],
    passive:[
      { arabic:"مَفْقُوه",         pro:"মাফ-কূহ",         bangla:"যা বুঝানো হয়" },
    ]
  }
},

{ id:331, arabic:"نَفَخَ", pro:"না-ফা-খা", bangla:"ফুঁ দেওয়া", english:"blew", count:19, cat:"cat2",
  root:"ن ف خ",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"نَفَخْتُ",         pro:"না-ফাখ-তু",       bangla:"আমি ফুঁ দিয়েছি" },
      { arabic:"نَفَخْنَا",        pro:"না-ফাখ-না",       bangla:"আমরা ফুঁ দিয়েছি" },
      { arabic:"نَفَخْتَ",         pro:"না-ফাখ-তা",       bangla:"তুমি ফুঁ দিয়েছো" },
      { arabic:"نَفَخْتُمْ",       pro:"না-ফাখ-তুম",      bangla:"তোমরা ফুঁ দিয়েছো" },
      { arabic:"نَفَخَ",           pro:"না-ফা-খা",        bangla:"সে ফুঁ দিয়েছে" },
      { arabic:"نَفَخُوا",         pro:"না-ফা-খু",        bangla:"তারা ফুঁ দিয়েছে" },
    ],
    present: [
      { arabic:"أَنْفُخُ",         pro:"আন-ফু-খু",        bangla:"আমি ফুঁ দিই/দেবো" },
      { arabic:"نَنْفُخُ",         pro:"নান-ফু-খু",       bangla:"আমরা ফুঁ দিই/দেবো" },
      { arabic:"تَنْفُخُ",         pro:"তান-ফু-খু",       bangla:"তুমি ফুঁ দাও/দেবে" },
      { arabic:"تَنْفُخُونَ",      pro:"তান-ফু-খু-না",    bangla:"তোমরা ফুঁ দাও/দেবে" },
      { arabic:"يَنْفُخُ",         pro:"ইয়ান-ফু-খু",      bangla:"সে ফুঁ দেয়/দেবে" },
      { arabic:"يَنْفُخُونَ",      pro:"ইয়ান-ফু-খু-না",   bangla:"তারা ফুঁ দেয়/দেবে" },
    ],
    command:[
      { arabic:"اُنْفُخْ",         pro:"উন-ফুখ",          bangla:"ফুঁ দাও (তুমি)" },
      { arabic:"اُنْفُخُوا",       pro:"উন-ফু-খু",        bangla:"ফুঁ দাও (তোমরা)" },
    ],
    active:[
      { arabic:"نَافِخ",           pro:"না-ফিখ",          bangla:"যিনি ফুঁ দেন" },
    ],
    passive:[
      { arabic:"مَنْفُوخ",         pro:"মান-ফূখ",         bangla:"যাতে ফুঁ দেওয়া হয়" },
    ]
  }
},

{ id:332, arabic:"تَبَيَّنَ", pro:"তা-বাই-য়া-না", bangla:"স্পষ্ট হওয়া", english:"became clear", count:18, cat:"cat2",
  root:"ب ي ن",form:"ফর্ম - V",
  forms: {
    past: [
      { arabic:"تَبَيَّنْتُ",      pro:"তা-বাই-য়ান-তু",   bangla:"আমি স্পষ্ট হয়েছি" },
      { arabic:"تَبَيَّنَّا",      pro:"তা-বাই-য়ান-না",   bangla:"আমরা স্পষ্ট হয়েছি" },
      { arabic:"تَبَيَّنْتَ",      pro:"তা-বাই-য়ান-তা",   bangla:"তুমি স্পষ্ট হয়েছো" },
      { arabic:"تَبَيَّنْتُمْ",    pro:"তা-বাই-য়ান-তুম",  bangla:"তোমরা স্পষ্ট হয়েছো" },
      { arabic:"تَبَيَّنَ",        pro:"তা-বাই-য়া-না",    bangla:"সে স্পষ্ট হয়েছে" },
      { arabic:"تَبَيَّنُوا",      pro:"তা-বাই-য়া-নু",    bangla:"তারা স্পষ্ট হয়েছে" },
    ],
    present: [
      { arabic:"أَتَبَيَّنُ",      pro:"আ-তা-বাই-য়া-নু",  bangla:"আমি স্পষ্ট হই/হবো" },
      { arabic:"نَتَبَيَّنُ",      pro:"না-তা-বাই-য়া-নু", bangla:"আমরা স্পষ্ট হই/হবো" },
      { arabic:"تَتَبَيَّنُ",      pro:"তা-তা-বাই-য়া-নু", bangla:"তুমি স্পষ্ট হও/হবে" },
      { arabic:"تَتَبَيَّنُونَ",   pro:"তা-তা-বাই-য়া-নু-না",bangla:"তোমরা স্পষ্ট হও/হবে" },
      { arabic:"يَتَبَيَّنُ",      pro:"ইয়া-তা-বাই-য়া-নু",bangla:"সে স্পষ্ট হয়/হবে" },
      { arabic:"يَتَبَيَّنُونَ",   pro:"ইয়া-তা-বাই-য়া-নু-না",bangla:"তারা স্পষ্ট হয়/হবে" },
    ],
    command:[
      { arabic:"تَبَيَّنْ",        pro:"তা-বাই-য়ান",      bangla:"স্পষ্ট হও (তুমি)" },
      { arabic:"تَبَيَّنُوا",      pro:"তা-বাই-য়া-নু",    bangla:"স্পষ্ট হও (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَبَيِّن",       pro:"মু-তা-বাই-য়িন",   bangla:"যা স্পষ্ট হয়" },
    ],
    passive:[
      { arabic:"مُتَبَيَّن",       pro:"মু-তা-বাই-য়ান",   bangla:"যা স্পষ্ট করা হয়" },
    ]
  }
},

{ id:333, arabic:"أَخْفَى", pro:"আখ-ফা", bangla:"গোপন করা", english:"concealed/hid", count:18, cat:"cat2",
  root:"خ ف ي",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَخْفَيْتُ",       pro:"আখ-ফাই-তু",       bangla:"আমি গোপন করেছি" },
      { arabic:"أَخْفَيْنَا",      pro:"আখ-ফাই-না",       bangla:"আমরা গোপন করেছি" },
      { arabic:"أَخْفَيْتَ",       pro:"আখ-ফাই-তা",       bangla:"তুমি গোপন করেছো" },
      { arabic:"أَخْفَيْتُمْ",     pro:"আখ-ফাই-তুম",      bangla:"তোমরা গোপন করেছো" },
      { arabic:"أَخْفَى",          pro:"আখ-ফা",           bangla:"সে গোপন করেছে" },
      { arabic:"أَخْفَوْا",        pro:"আখ-ফাও",          bangla:"তারা গোপন করেছে" },
    ],
    present: [
      { arabic:"أُخْفِي",          pro:"উখ-ফি",           bangla:"আমি গোপন করি/করবো" },
      { arabic:"نُخْفِي",          pro:"নুখ-ফি",          bangla:"আমরা গোপন করি/করবো" },
      { arabic:"تُخْفِي",          pro:"তুখ-ফি",          bangla:"তুমি গোপন করো/করবে" },
      { arabic:"تُخْفُونَ",        pro:"তুখ-ফু-না",       bangla:"তোমরা গোপন করো/করবে" },
      { arabic:"يُخْفِي",          pro:"ইউখ-ফি",          bangla:"সে গোপন করে/করবে" },
      { arabic:"يُخْفُونَ",        pro:"ইউখ-ফু-না",       bangla:"তারা গোপন করে/করবে" },
    ],
    command:[
      { arabic:"أَخْفِ",           pro:"আখ-ফি",           bangla:"গোপন করো (তুমি)" },
      { arabic:"أَخْفُوا",         pro:"আখ-ফু",           bangla:"গোপন করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُخْفٍ",           pro:"মুখ-ফিন",         bangla:"যিনি গোপন করেন" },
    ],
    passive:[
      { arabic:"مُخْفًى",          pro:"মুখ-ফান",         bangla:"যা গোপন করা হয়" },
    ]
  }
},

{ id:334, arabic:"ذَكَّرَ", pro:"যাক-কা-রা", bangla:"উপদেশ দেওয়া, স্মরণ করানো", english:"reminded", count:18, cat:"cat2",
  root:"ذ ك ر",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"ذَكَّرْتُ",        pro:"যাক-কার-তু",      bangla:"আমি উপদেশ দিয়েছি" },
      { arabic:"ذَكَّرْنَا",       pro:"যাক-কার-না",      bangla:"আমরা উপদেশ দিয়েছি" },
      { arabic:"ذَكَّرْتَ",        pro:"যাক-কার-তা",      bangla:"তুমি উপদেশ দিয়েছো" },
      { arabic:"ذَكَّرْتُمْ",      pro:"যাক-কার-তুম",     bangla:"তোমরা উপদেশ দিয়েছো" },
      { arabic:"ذَكَّرَ",          pro:"যাক-কা-রা",       bangla:"সে উপদেশ দিয়েছে" },
      { arabic:"ذَكَّرُوا",        pro:"যাক-কা-রু",       bangla:"তারা উপদেশ দিয়েছে" },
    ],
    present: [
      { arabic:"أُذَكِّرُ",        pro:"উ-যাক-কি-রু",     bangla:"আমি উপদেশ দিই/দেবো" },
      { arabic:"نُذَكِّرُ",        pro:"নু-যাক-কি-রু",    bangla:"আমরা উপদেশ দিই/দেবো" },
      { arabic:"تُذَكِّرُ",        pro:"তু-যাক-কি-রু",    bangla:"তুমি উপদেশ দাও/দেবে" },
      { arabic:"تُذَكِّرُونَ",     pro:"তু-যাক-কি-রু-না", bangla:"তোমরা উপদেশ দাও/দেবে" },
      { arabic:"يُذَكِّرُ",        pro:"ইউ-যাক-কি-রু",    bangla:"সে উপদেশ দেয়/দেবে" },
      { arabic:"يُذَكِّرُونَ",     pro:"ইউ-যাক-কি-রু-না", bangla:"তারা উপদেশ দেয়/দেবে" },
    ],
    command:[
      { arabic:"ذَكِّرْ",          pro:"যাক-কির",         bangla:"উপদেশ দাও (তুমি)" },
      { arabic:"ذَكِّرُوا",        pro:"যাক-কি-রু",       bangla:"উপদেশ দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُذَكِّر",         pro:"মু-যাক-কির",      bangla:"যিনি উপদেশ দেন" },
    ],
    passive:[
      { arabic:"مُذَكَّر",         pro:"মু-যাক-কার",      bangla:"যাকে উপদেশ দেয়া হয়" },
    ]
  }
},
{ id:335, arabic:"أَسَرَّ", pro:"আ-সার-রা", bangla:"গোপন করা", english:"concealed/kept secret", count:18, cat:"cat2",
  root:"س ر ر",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَسْرَرْتُ",       pro:"আস-রার-তু",       bangla:"আমি গোপন করেছি" },
      { arabic:"أَسْرَرْنَا",      pro:"আস-রার-না",       bangla:"আমরা গোপন করেছি" },
      { arabic:"أَسْرَرْتَ",       pro:"আস-রার-তা",       bangla:"তুমি গোপন করেছো" },
      { arabic:"أَسْرَرْتُمْ",     pro:"আস-রার-তুম",      bangla:"তোমরা গোপন করেছো" },
      { arabic:"أَسَرَّ",          pro:"আ-সার-রা",        bangla:"সে গোপন করেছে" },
      { arabic:"أَسَرُّوا",        pro:"আ-সার-রু",        bangla:"তারা গোপন করেছে" },
    ],
    present: [
      { arabic:"أُسِرُّ",          pro:"উ-সির-রু",        bangla:"আমি গোপন করি/করবো" },
      { arabic:"نُسِرُّ",          pro:"নু-সির-রু",       bangla:"আমরা গোপন করি/করবো" },
      { arabic:"تُسِرُّ",          pro:"তু-সির-রু",       bangla:"তুমি গোপন করো/করবে" },
      { arabic:"تُسِرُّونَ",       pro:"তু-সির-রু-না",    bangla:"তোমরা গোপন করো/করবে" },
      { arabic:"يُسِرُّ",          pro:"ইউ-সির-রু",       bangla:"সে গোপন করে/করবে" },
      { arabic:"يُسِرُّونَ",       pro:"ইউ-সির-রু-না",    bangla:"তারা গোপন করে/করবে" },
    ],
    command:[
      { arabic:"أَسِرَّ",          pro:"আ-সির-রা",        bangla:"গোপন করো (তুমি)" },
      { arabic:"أَسِرُّوا",        pro:"আ-সির-রু",        bangla:"গোপন করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُسِرّ",           pro:"মু-সির্র",        bangla:"যিনি গোপন করেন" },
    ],
    passive:[
      { arabic:"مُسَرّ",           pro:"মু-সার্র",        bangla:"যা গোপন করা হয়" },
    ]
  }
},

{ id:336, arabic:"عَادَ", pro:"আ-দা", bangla:"পুনরাবৃত্তি করা, ফিরে আসা", english:"returned/repeated", count:18, cat:"cat2",
  root:"ع و د",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"عُدْتُ",           pro:"উদ-তু",           bangla:"আমি পুনরাবৃত্তি করেছি" },
      { arabic:"عُدْنَا",          pro:"উদ-না",           bangla:"আমরা পুনরাবৃত্তি করেছি" },
      { arabic:"عُدْتَ",           pro:"উদ-তা",           bangla:"তুমি পুনরাবৃত্তি করেছো" },
      { arabic:"عُدْتُمْ",         pro:"উদ-তুম",          bangla:"তোমরা পুনরাবৃত্তি করেছো" },
      { arabic:"عَادَ",            pro:"আ-দা",            bangla:"সে পুনরাবৃত্তি করেছে" },
      { arabic:"عَادُوا",          pro:"আ-দু",            bangla:"তারা পুনরাবৃত্তি করেছে" },
    ],
    present: [
      { arabic:"أَعُودُ",          pro:"আ-উ-দু",          bangla:"আমি পুনরাবৃত্তি করি/করবো" },
      { arabic:"نَعُودُ",          pro:"না-উ-দু",         bangla:"আমরা পুনরাবৃত্তি করি/করবো" },
      { arabic:"تَعُودُ",          pro:"তা-উ-দু",         bangla:"তুমি পুনরাবৃত্তি করো/করবে" },
      { arabic:"تَعُودُونَ",       pro:"তা-উ-দু-না",      bangla:"তোমরা পুনরাবৃত্তি করো/করবে" },
      { arabic:"يَعُودُ",          pro:"ইয়া-উ-দু",        bangla:"সে পুনরাবৃত্তি করে/করবে" },
      { arabic:"يَعُودُونَ",       pro:"ইয়া-উ-দু-না",     bangla:"তারা পুনরাবৃত্তি করে/করবে" },
    ],
    command:[
      { arabic:"عُدْ",             pro:"উদ",              bangla:"পুনরাবৃত্তি করো (তুমি)" },
      { arabic:"عُودُوا",          pro:"উ-দু",            bangla:"পুনরাবৃত্তি করো (তোমরা)" },
    ],
    active:[
      { arabic:"عَائِد",           pro:"আ-ইদ",            bangla:"যিনি পুনরাবৃত্তি করেন" },
    ],
    passive:[
      { arabic:"مَعُود",           pro:"মা-উদ",           bangla:"যা পুনরাবৃত্তি করা হয়" },
    ]
  }
},

{ id:337, arabic:"أَعَادَ", pro:"আ-আ-দা", bangla:"পুনরাবৃত্তি ঘটানো, ফিরিয়ে আনা", english:"repeated/restored", count:18, cat:"cat2",
  root:"ع و د",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَعَدْتُ",         pro:"আ-আদ-তু",         bangla:"আমি পুনরাবৃত্তি ঘটিয়েছি" },
      { arabic:"أَعَدْنَا",        pro:"আ-আদ-না",         bangla:"আমরা পুনরাবৃত্তি ঘটিয়েছি" },
      { arabic:"أَعَدْتَ",         pro:"আ-আদ-তা",         bangla:"তুমি পুনরাবৃত্তি ঘটিয়েছো" },
      { arabic:"أَعَدْتُمْ",       pro:"আ-আদ-তুম",        bangla:"তোমরা পুনরাবৃত্তি ঘটিয়েছো" },
      { arabic:"أَعَادَ",          pro:"আ-আ-দা",          bangla:"সে পুনরাবৃত্তি ঘটিয়েছে" },
      { arabic:"أَعَادُوا",        pro:"আ-আ-দু",          bangla:"তারা পুনরাবৃত্তি ঘটিয়েছে" },
    ],
    present: [
      { arabic:"أُعِيدُ",          pro:"উ-ঈ-দু",          bangla:"আমি পুনরাবৃত্তি ঘটাই/ঘটাবো" },
      { arabic:"نُعِيدُ",          pro:"নু-ঈ-দু",         bangla:"আমরা পুনরাবৃত্তি ঘটাই/ঘটাবো" },
      { arabic:"تُعِيدُ",          pro:"তু-ঈ-দু",         bangla:"তুমি পুনরাবৃত্তি ঘটাও/ঘটাবে" },
      { arabic:"تُعِيدُونَ",       pro:"তু-ঈ-দু-না",      bangla:"তোমরা পুনরাবৃত্তি ঘটাও/ঘটাবে" },
      { arabic:"يُعِيدُ",          pro:"ইউ-ঈ-দু",         bangla:"সে পুনরাবৃত্তি ঘটায়/ঘটাবে" },
      { arabic:"يُعِيدُونَ",       pro:"ইউ-ঈ-দু-না",      bangla:"তারা পুনরাবৃত্তি ঘটায়/ঘটাবে" },
    ],
    command:[
      { arabic:"أَعِدْ",           pro:"আ-ঈদ",            bangla:"পুনরাবৃত্তি ঘটাও (তুমি)" },
      { arabic:"أَعِيدُوا",        pro:"আ-ঈ-দু",          bangla:"পুনরাবৃত্তি ঘটাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُعِيد",           pro:"মু-ঈদ",           bangla:"যিনি পুনরাবৃত্তি ঘটান" },
    ],
    passive:[
      { arabic:"مُعَاد",           pro:"মু-আদ",           bangla:"যা পুনরাবৃত্তি ঘটানো হয়" },
    ]
  }
},

{ id:338, arabic:"مَتَّعَ", pro:"মাত-তা-আ", bangla:"উপভোগ করতে দেওয়া", english:"gave enjoyment", count:18, cat:"cat2",
  root:"م ت ع",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"مَتَّعْتُ",        pro:"মাত-তা'-তু",      bangla:"আমি উপভোগ করতে দিয়েছি" },
      { arabic:"مَتَّعْنَا",       pro:"মাত-তা'-না",      bangla:"আমরা উপভোগ করতে দিয়েছি" },
      { arabic:"مَتَّعْتَ",        pro:"মাত-তা'-তা",      bangla:"তুমি উপভোগ করতে দিয়েছো" },
      { arabic:"مَتَّعْتُمْ",      pro:"মাত-তা'-তুম",     bangla:"তোমরা উপভোগ করতে দিয়েছো" },
      { arabic:"مَتَّعَ",          pro:"মাত-তা-আ",        bangla:"সে উপভোগ করতে দিয়েছে" },
      { arabic:"مَتَّعُوا",        pro:"মাত-তা-উ",        bangla:"তারা উপভোগ করতে দিয়েছে" },
    ],
    present: [
      { arabic:"أُمَتِّعُ",        pro:"উ-মাত-তি-উ",      bangla:"আমি উপভোগ করতে দিই/দেবো" },
      { arabic:"نُمَتِّعُ",        pro:"নু-মাত-তি-উ",     bangla:"আমরা উপভোগ করতে দিই/দেবো" },
      { arabic:"تُمَتِّعُ",        pro:"তু-মাত-তি-উ",     bangla:"তুমি উপভোগ করতে দাও/দেবে" },
      { arabic:"تُمَتِّعُونَ",     pro:"তু-মাত-তি-উ-না",  bangla:"তোমরা উপভোগ করতে দাও/দেবে" },
      { arabic:"يُمَتِّعُ",        pro:"ইউ-মাত-তি-উ",     bangla:"সে উপভোগ করতে দেয়/দেবে" },
      { arabic:"يُمَتِّعُونَ",     pro:"ইউ-মাত-তি-উ-না",  bangla:"তারা উপভোগ করতে দেয়/দেবে" },
    ],
    command:[
      { arabic:"مَتِّعْ",          pro:"মাত-তি",          bangla:"উপভোগ করতে দাও (তুমি)" },
      { arabic:"مَتِّعُوا",        pro:"মাত-তি-উ",        bangla:"উপভোগ করতে দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُمَتِّع",         pro:"মু-মাত-তি",       bangla:"যিনি উপভোগ করতে দেন" },
    ],
    passive:[
      { arabic:"مُمَتَّع",         pro:"মু-মাত-তা",       bangla:"যাকে উপভোগ করতে দেয়া হয়" },
    ]
  }
},

{ id:339, arabic:"أَمْسَكَ", pro:"আম-সা-কা", bangla:"আটকে রাখা, ধরে রাখা", english:"held/withheld", count:18, cat:"cat2",
  root:"م س ك",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَمْسَكْتُ",       pro:"আম-সাক-তু",       bangla:"আমি ধরে রেখেছি" },
      { arabic:"أَمْسَكْنَا",      pro:"আম-সাক-না",       bangla:"আমরা ধরে রেখেছি" },
      { arabic:"أَمْسَكْتَ",       pro:"আম-সাক-তা",       bangla:"তুমি ধরে রেখেছো" },
      { arabic:"أَمْسَكْتُمْ",     pro:"আম-সাক-তুম",      bangla:"তোমরা ধরে রেখেছো" },
      { arabic:"أَمْسَكَ",         pro:"আম-সা-কা",        bangla:"সে ধরে রেখেছে" },
      { arabic:"أَمْسَكُوا",       pro:"আম-সা-কু",        bangla:"তারা ধরে রেখেছে" },
    ],
    present: [
      { arabic:"أُمْسِكُ",         pro:"উম-সি-কু",        bangla:"আমি ধরে রাখি/রাখবো" },
      { arabic:"نُمْسِكُ",         pro:"নুম-সি-কু",       bangla:"আমরা ধরে রাখি/রাখবো" },
      { arabic:"تُمْسِكُ",         pro:"তুম-সি-কু",       bangla:"তুমি ধরে রাখো/রাখবে" },
      { arabic:"تُمْسِكُونَ",      pro:"তুম-সি-কু-না",    bangla:"তোমরা ধরে রাখো/রাখবে" },
      { arabic:"يُمْسِكُ",         pro:"ইউম-সি-কু",       bangla:"সে ধরে রাখে/রাখবে" },
      { arabic:"يُمْسِكُونَ",      pro:"ইউম-সি-কু-না",    bangla:"তারা ধরে রাখে/রাখবে" },
    ],
    command:[
      { arabic:"أَمْسِكْ",         pro:"আম-সিক",          bangla:"ধরে রাখো (তুমি)" },
      { arabic:"أَمْسِكُوا",       pro:"আম-সি-কু",        bangla:"ধরে রাখো (তোমরা)" },
    ],
    active:[
      { arabic:"مُمْسِك",          pro:"মুম-সিক",         bangla:"যিনি ধরে রাখেন" },
    ],
    passive:[
      { arabic:"مُمْسَك",          pro:"মুম-সাক",         bangla:"যা ধরে রাখা হয়" },
    ]
  }
},
{ id:340, arabic:"نِعْمَ", pro:"নি'-মা", bangla:"উত্তম, চমৎকার", english:"how excellent!", count:18, cat:"cat2",
  root:"ن ع م",form:"—",
  note:"এই ক্রিয়াপদের রূপান্তর হয় না",
  forms: {}
},
{ id:341, arabic:"وَفَّى", pro:"ওয়াফ-ফা", bangla:"পূর্ণমাত্রায় দেওয়া", english:"gave in full", count:18, cat:"cat2",
  root:"و ف ي",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"وَفَّيْتُ",        pro:"ওয়াফ-ফাই-তু",     bangla:"আমি পূর্ণমাত্রায় দিয়েছি" },
      { arabic:"وَفَّيْنَا",       pro:"ওয়াফ-ফাই-না",     bangla:"আমরা পূর্ণমাত্রায় দিয়েছি" },
      { arabic:"وَفَّيْتَ",        pro:"ওয়াফ-ফাই-তা",     bangla:"তুমি পূর্ণমাত্রায় দিয়েছো" },
      { arabic:"وَفَّيْتُمْ",      pro:"ওয়াফ-ফাই-তুম",    bangla:"তোমরা পূর্ণমাত্রায় দিয়েছো" },
      { arabic:"وَفَّى",           pro:"ওয়াফ-ফা",         bangla:"সে পূর্ণমাত্রায় দিয়েছে" },
      { arabic:"وَفَّوْا",         pro:"ওয়াফ-ফাও",        bangla:"তারা পূর্ণমাত্রায় দিয়েছে" },
    ],
    present: [
      { arabic:"أُوَفِّي",         pro:"উ-ওয়াফ-ফি",       bangla:"আমি পূর্ণমাত্রায় দিই/দেবো" },
      { arabic:"نُوَفِّي",         pro:"নু-ওয়াফ-ফি",      bangla:"আমরা পূর্ণমাত্রায় দিই/দেবো" },
      { arabic:"تُوَفِّي",         pro:"তু-ওয়াফ-ফি",      bangla:"তুমি পূর্ণমাত্রায় দাও/দেবে" },
      { arabic:"تُوَفُّونَ",       pro:"তু-ওয়াফ-ফু-না",   bangla:"তোমরা পূর্ণমাত্রায় দাও/দেবে" },
      { arabic:"يُوَفِّي",         pro:"ইউ-ওয়াফ-ফি",      bangla:"সে পূর্ণমাত্রায় দেয়/দেবে" },
      { arabic:"يُوَفُّونَ",       pro:"ইউ-ওয়াফ-ফু-না",   bangla:"তারা পূর্ণমাত্রায় দেয়/দেবে" },
    ],
    command:[
      { arabic:"وَفِّ",            pro:"ওয়াফ-ফি",         bangla:"পূর্ণমাত্রায় দাও (তুমি)" },
      { arabic:"وَفُّوا",          pro:"ওয়াফ-ফু",         bangla:"পূর্ণমাত্রায় দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُوَفٍّ",          pro:"মু-ওয়াফ-ফিন",     bangla:"যিনি পূর্ণমাত্রায় দেন" },
    ],
    passive:[
      { arabic:"مُوَفًّى",         pro:"মু-ওয়াফ-ফান",     bangla:"যাকে পূর্ণমাত্রায় দেওয়া হয়" },
    ]
  }
},

{ id:342, arabic:"أَوْفَى", pro:"আও-ফা", bangla:"পূর্ণরূপে দেওয়া", english:"fulfilled", count:18, cat:"cat2",
  root:"و ف ي",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَوْفَيْتُ",       pro:"আও-ফাই-তু",       bangla:"আমি পূর্ণ করেছি" },
      { arabic:"أَوْفَيْنَا",      pro:"আও-ফাই-না",       bangla:"আমরা পূর্ণ করেছি" },
      { arabic:"أَوْفَيْتَ",       pro:"আও-ফাই-তা",       bangla:"তুমি পূর্ণ করেছো" },
      { arabic:"أَوْفَيْتُمْ",     pro:"আও-ফাই-তুম",      bangla:"তোমরা পূর্ণ করেছো" },
      { arabic:"أَوْفَى",          pro:"আও-ফা",           bangla:"সে পূর্ণ করেছে" },
      { arabic:"أَوْفَوْا",        pro:"আও-ফাও",          bangla:"তারা পূর্ণ করেছে" },
    ],
    present: [
      { arabic:"أُوفِي",           pro:"উ-ফি",            bangla:"আমি পূর্ণ করি/করবো" },
      { arabic:"نُوفِي",           pro:"নু-ফি",           bangla:"আমরা পূর্ণ করি/করবো" },
      { arabic:"تُوفِي",           pro:"তু-ফি",           bangla:"তুমি পূর্ণ করো/করবে" },
      { arabic:"تُوفُونَ",         pro:"তু-ফু-না",        bangla:"তোমরা পূর্ণ করো/করবে" },
      { arabic:"يُوفِي",           pro:"ইউ-ফি",           bangla:"সে পূর্ণ করে/করবে" },
      { arabic:"يُوفُونَ",         pro:"ইউ-ফু-না",        bangla:"তারা পূর্ণ করে/করবে" },
    ],
    command:[
      { arabic:"أَوْفِ",           pro:"আও-ফি",           bangla:"পূর্ণ করো (তুমি)" },
      { arabic:"أَوْفُوا",         pro:"আও-ফু",           bangla:"পূর্ণ করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُوفٍ",            pro:"মু-ফিন",          bangla:"যিনি পূর্ণ করেন" },
    ],
    passive:[
      { arabic:"مُوفًى",           pro:"মু-ফান",          bangla:"যা পূর্ণ করা হয়" },
    ]
  }
},

{ id:343, arabic:"أَحَاطَ", pro:"আ-হা-তা", bangla:"ঘিরে রাখা, আয়ত্তে রাখা", english:"encompassed", count:17, cat:"cat2",
  root:"ح و ط",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَحَطْتُ",         pro:"আ-হাত-তু",        bangla:"আমি ঘিরে রেখেছি" },
      { arabic:"أَحَطْنَا",        pro:"আ-হাত-না",        bangla:"আমরা ঘিরে রেখেছি" },
      { arabic:"أَحَطْتَ",         pro:"আ-হাত-তা",        bangla:"তুমি ঘিরে রেখেছো" },
      { arabic:"أَحَطْتُمْ",       pro:"আ-হাত-তুম",       bangla:"তোমরা ঘিরে রেখেছো" },
      { arabic:"أَحَاطَ",          pro:"আ-হা-তা",         bangla:"সে ঘিরে রেখেছে" },
      { arabic:"أَحَاطُوا",        pro:"আ-হা-তু",         bangla:"তারা ঘিরে রেখেছে" },
    ],
    present: [
      { arabic:"أُحِيطُ",          pro:"উ-হি-তু",         bangla:"আমি ঘিরে রাখি/রাখবো" },
      { arabic:"نُحِيطُ",          pro:"নু-হি-তু",        bangla:"আমরা ঘিরে রাখি/রাখবো" },
      { arabic:"تُحِيطُ",          pro:"তু-হি-তু",        bangla:"তুমি ঘিরে রাখো/রাখবে" },
      { arabic:"تُحِيطُونَ",       pro:"তু-হি-তু-না",     bangla:"তোমরা ঘিরে রাখো/রাখবে" },
      { arabic:"يُحِيطُ",          pro:"ইউ-হি-তু",        bangla:"সে ঘিরে রাখে/রাখবে" },
      { arabic:"يُحِيطُونَ",       pro:"ইউ-হি-তু-না",     bangla:"তারা ঘিরে রাখে/রাখবে" },
    ],
    command:[
      { arabic:"أَحِطْ",           pro:"আ-হিত",           bangla:"ঘিরে রাখো (তুমি)" },
      { arabic:"أَحِيطُوا",        pro:"আ-হি-তু",         bangla:"ঘিরে রাখো (তোমরা)" },
    ],
    active:[
      { arabic:"مُحِيط",           pro:"মু-হিত",          bangla:"যিনি ঘিরে রাখেন" },
    ],
    passive:[
      { arabic:"مُحَاط",           pro:"মু-হাত",          bangla:"যা ঘিরে রাখা হয়" },
    ]
  }
},

{ id:344, arabic:"أَدْرَى", pro:"আদ-রা", bangla:"জানানো", english:"informed", count:17, cat:"cat2",
  root:"د ر ي",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَدْرَيْتُ",       pro:"আদ-রাই-তু",       bangla:"আমি জানিয়েছি" },
      { arabic:"أَدْرَيْنَا",      pro:"আদ-রাই-না",       bangla:"আমরা জানিয়েছি" },
      { arabic:"أَدْرَيْتَ",       pro:"আদ-রাই-তা",       bangla:"তুমি জানিয়েছো" },
      { arabic:"أَدْرَيْتُمْ",     pro:"আদ-রাই-তুম",      bangla:"তোমরা জানিয়েছো" },
      { arabic:"أَدْرَى",          pro:"আদ-রা",           bangla:"সে জানিয়েছে" },
      { arabic:"أَدْرَوْا",        pro:"আদ-রাও",          bangla:"তারা জানিয়েছে" },
    ],
    present: [
      { arabic:"أُدْرِي",          pro:"উদ-রি",           bangla:"আমি জানাই/জানাবো" },
      { arabic:"نُدْرِي",          pro:"নুদ-রি",          bangla:"আমরা জানাই/জানাবো" },
      { arabic:"تُدْرِي",          pro:"তুদ-রি",          bangla:"তুমি জানাও/জানাবে" },
      { arabic:"تُدْرُونَ",        pro:"তুদ-রু-না",       bangla:"তোমরা জানাও/জানাবে" },
      { arabic:"يُدْرِي",          pro:"ইউদ-রি",          bangla:"সে জানায়/জানাবে" },
      { arabic:"يُدْرُونَ",        pro:"ইউদ-রু-না",       bangla:"তারা জানায়/জানাবে" },
    ],
    command:[
      { arabic:"أَدْرِ",           pro:"আদ-রি",           bangla:"জানাও (তুমি)" },
      { arabic:"أَدْرُوا",         pro:"আদ-রু",           bangla:"জানাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُدْرٍ",           pro:"মুদ-রিন",         bangla:"যিনি জানান" },
    ],
    passive:[
      { arabic:"مُدْرًى",          pro:"মুদ-রান",         bangla:"যা জানানো হয়" },
    ]
  }
},

{ id:345, arabic:"أَغْرَقَ", pro:"আগ-রা-ক্বা", bangla:"ডুবিয়ে দেওয়া", english:"drowned", count:17, cat:"cat2",
  root:"غ ر ق",form:"ফর্ম - IV",
  forms: {
    past: [
      { arabic:"أَغْرَقْتُ",       pro:"আগ-রাক্ব-তু",     bangla:"আমি ডুবিয়ে দিয়েছি" },
      { arabic:"أَغْرَقْنَا",      pro:"আগ-রাক্ব-না",     bangla:"আমরা ডুবিয়ে দিয়েছি" },
      { arabic:"أَغْرَقْتَ",       pro:"আগ-রাক্ব-তা",     bangla:"তুমি ডুবিয়ে দিয়েছো" },
      { arabic:"أَغْرَقْتُمْ",     pro:"আগ-রাক্ব-তুম",    bangla:"তোমরা ডুবিয়ে দিয়েছো" },
      { arabic:"أَغْرَقَ",         pro:"আগ-রা-ক্বা",      bangla:"সে ডুবিয়ে দিয়েছে" },
      { arabic:"أَغْرَقُوا",       pro:"আগ-রা-ক্বু",      bangla:"তারা ডুবিয়ে দিয়েছে" },
    ],
    present: [
      { arabic:"أُغْرِقُ",         pro:"উগ-রি-ক্বু",      bangla:"আমি ডুবিয়ে দিই/দেবো" },
      { arabic:"نُغْرِقُ",         pro:"নুগ-রি-ক্বু",     bangla:"আমরা ডুবিয়ে দিই/দেবো" },
      { arabic:"تُغْرِقُ",         pro:"তুগ-রি-ক্বু",     bangla:"তুমি ডুবিয়ে দাও/দেবে" },
      { arabic:"تُغْرِقُونَ",      pro:"তুগ-রি-ক্বু-না",  bangla:"তোমরা ডুবিয়ে দাও/দেবে" },
      { arabic:"يُغْرِقُ",         pro:"ইউগ-রি-ক্বু",     bangla:"সে ডুবিয়ে দেয়/দেবে" },
      { arabic:"يُغْرِقُونَ",      pro:"ইউগ-রি-ক্বু-না",  bangla:"তারা ডুবিয়ে দেয়/দেবে" },
    ],
    command:[
      { arabic:"أَغْرِقْ",         pro:"আগ-রিক্ব",        bangla:"ডুবিয়ে দাও (তুমি)" },
      { arabic:"أَغْرِقُوا",       pro:"আগ-রি-ক্বু",      bangla:"ডুবিয়ে দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُغْرِق",          pro:"মুগ-রিক্ব",       bangla:"যিনি ডুবিয়ে দেন" },
    ],
    passive:[
      { arabic:"مُغْرَق",          pro:"মুগ-রাক্ব",       bangla:"যাকে ডুবিয়ে দেওয়া হয়" },
    ]
  }
},
{ id:346, arabic:"فَصَّلَ", pro:"ফাস-সা-লা", bangla:"বিস্তারিত বর্ণনা করা", english:"detailed/elaborated", count:17, cat:"cat2",
  root:"ف ص ل",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"فَصَّلْتُ",        pro:"ফাস-সাল-তু",      bangla:"আমি বিস্তারিত বর্ণনা করেছি" },
      { arabic:"فَصَّلْنَا",       pro:"ফাস-সাল-না",      bangla:"আমরা বিস্তারিত বর্ণনা করেছি" },
      { arabic:"فَصَّلْتَ",        pro:"ফাস-সাল-তা",      bangla:"তুমি বিস্তারিত বর্ণনা করেছো" },
      { arabic:"فَصَّلْتُمْ",      pro:"ফাস-সাল-তুম",     bangla:"তোমরা বিস্তারিত বর্ণনা করেছো" },
      { arabic:"فَصَّلَ",          pro:"ফাস-সা-লা",       bangla:"সে বিস্তারিত বর্ণনা করেছে" },
      { arabic:"فَصَّلُوا",        pro:"ফাস-সা-লু",       bangla:"তারা বিস্তারিত বর্ণনা করেছে" },
    ],
    present: [
      { arabic:"أُفَصِّلُ",        pro:"উ-ফাস-সি-লু",     bangla:"আমি বিস্তারিত বর্ণনা করি/করবো" },
      { arabic:"نُفَصِّلُ",        pro:"নু-ফাস-সি-লু",    bangla:"আমরা বিস্তারিত বর্ণনা করি/করবো" },
      { arabic:"تُفَصِّلُ",        pro:"তু-ফাস-সি-লু",    bangla:"তুমি বিস্তারিত বর্ণনা করো/করবে" },
      { arabic:"تُفَصِّلُونَ",     pro:"তু-ফাস-সি-লু-না", bangla:"তোমরা বিস্তারিত বর্ণনা করো/করবে" },
      { arabic:"يُفَصِّلُ",        pro:"ইউ-ফাস-সি-লু",    bangla:"সে বিস্তারিত বর্ণনা করে/করবে" },
      { arabic:"يُفَصِّلُونَ",     pro:"ইউ-ফাস-সি-লু-না", bangla:"তারা বিস্তারিত বর্ণনা করে/করবে" },
    ],
    command:[
      { arabic:"فَصِّلْ",          pro:"ফাস-সিল",         bangla:"বিস্তারিত বর্ণনা করো (তুমি)" },
      { arabic:"فَصِّلُوا",        pro:"ফাস-সি-লু",       bangla:"বিস্তারিত বর্ণনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُفَصِّل",         pro:"মু-ফাস-সিল",      bangla:"যিনি বিস্তারিত বর্ণনা করেন" },
    ],
    passive:[
      { arabic:"مُفَصَّل",         pro:"মু-ফাস-সাল",      bangla:"যা বিস্তারিতভাবে বর্ণনা করা হয়" },
    ]
  }
},

{ id:347, arabic:"فَضَّلَ", pro:"ফাদ-দা-লা", bangla:"শ্রেষ্ঠত্ব দেওয়া", english:"favored/preferred", count:17, cat:"cat2",
  root:"ف ض ل",form:"ফর্ম - II",
  forms: {
    past: [
      { arabic:"فَضَّلْتُ",        pro:"ফাদ-দাল-তু",      bangla:"আমি শ্রেষ্ঠত্ব দিয়েছি" },
      { arabic:"فَضَّلْنَا",       pro:"ফাদ-দাল-না",      bangla:"আমরা শ্রেষ্ঠত্ব দিয়েছি" },
      { arabic:"فَضَّلْتَ",        pro:"ফাদ-দাল-তা",      bangla:"তুমি শ্রেষ্ঠত্ব দিয়েছো" },
      { arabic:"فَضَّلْتُمْ",      pro:"ফাদ-দাল-তুম",     bangla:"তোমরা শ্রেষ্ঠত্ব দিয়েছো" },
      { arabic:"فَضَّلَ",          pro:"ফাদ-দা-লা",       bangla:"সে শ্রেষ্ঠত্ব দিয়েছে" },
      { arabic:"فَضَّلُوا",        pro:"ফাদ-দা-লু",       bangla:"তারা শ্রেষ্ঠত্ব দিয়েছে" },
    ],
    present: [
      { arabic:"أُفَضِّلُ",        pro:"উ-ফাদ-দি-লু",     bangla:"আমি শ্রেষ্ঠত্ব দিই/দেবো" },
      { arabic:"نُفَضِّلُ",        pro:"নু-ফাদ-দি-লু",    bangla:"আমরা শ্রেষ্ঠত্ব দিই/দেবো" },
      { arabic:"تُفَضِّلُ",        pro:"তু-ফাদ-দি-লু",    bangla:"তুমি শ্রেষ্ঠত্ব দাও/দেবে" },
      { arabic:"تُفَضِّلُونَ",     pro:"তু-ফাদ-দি-লু-না", bangla:"তোমরা শ্রেষ্ঠত্ব দাও/দেবে" },
      { arabic:"يُفَضِّلُ",        pro:"ইউ-ফাদ-দি-লু",    bangla:"সে শ্রেষ্ঠত্ব দেয়/দেবে" },
      { arabic:"يُفَضِّلُونَ",     pro:"ইউ-ফাদ-দি-লু-না", bangla:"তারা শ্রেষ্ঠত্ব দেয়/দেবে" },
    ],
    command:[
      { arabic:"فَضِّلْ",          pro:"ফাদ-দিল",         bangla:"শ্রেষ্ঠত্ব দাও (তুমি)" },
      { arabic:"فَضِّلُوا",        pro:"ফাদ-দি-লু",       bangla:"শ্রেষ্ঠত্ব দাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُفَضِّل",         pro:"মু-ফাদ-দিল",      bangla:"যিনি শ্রেষ্ঠত্ব দেন" },
    ],
    passive:[
      { arabic:"مُفَضَّل",         pro:"মু-ফাদ-দাল",      bangla:"যাকে শ্রেষ্ঠত্ব দেওয়া হয়" },
    ]
  }
},

{ id:348, arabic:"تَفَكَّرَ", pro:"তা-ফাক-কা-রা", bangla:"চিন্তা-ভাবনা করা", english:"reflected/pondered", count:17, cat:"cat2",
  root:"ف ك ر",form:"ফর্ম - V",
  forms: {
    past: [
      { arabic:"تَفَكَّرْتُ",      pro:"তা-ফাক-কার-তু",   bangla:"আমি চিন্তা-ভাবনা করেছি" },
      { arabic:"تَفَكَّرْنَا",     pro:"তা-ফাক-কার-না",   bangla:"আমরা চিন্তা-ভাবনা করেছি" },
      { arabic:"تَفَكَّرْتَ",      pro:"তা-ফাক-কার-তা",   bangla:"তুমি চিন্তা-ভাবনা করেছো" },
      { arabic:"تَفَكَّرْتُمْ",    pro:"তা-ফাক-কার-তুম",  bangla:"তোমরা চিন্তা-ভাবনা করেছো" },
      { arabic:"تَفَكَّرَ",        pro:"তা-ফাক-কা-রা",    bangla:"সে চিন্তা-ভাবনা করেছে" },
      { arabic:"تَفَكَّرُوا",      pro:"তা-ফাক-কা-রু",    bangla:"তারা চিন্তা-ভাবনা করেছে" },
    ],
    present: [
      { arabic:"أَتَفَكَّرُ",      pro:"আ-তা-ফাক-কা-রু",  bangla:"আমি চিন্তা-ভাবনা করি/করবো" },
      { arabic:"نَتَفَكَّرُ",      pro:"না-তা-ফাক-কা-রু", bangla:"আমরা চিন্তা-ভাবনা করি/করবো" },
      { arabic:"تَتَفَكَّرُ",      pro:"তা-তা-ফাক-কা-রু", bangla:"তুমি চিন্তা-ভাবনা করো/করবে" },
      { arabic:"تَتَفَكَّرُونَ",   pro:"তা-তা-ফাক-কা-রু-না",bangla:"তোমরা চিন্তা-ভাবনা করো/করবে" },
      { arabic:"يَتَفَكَّرُ",      pro:"ইয়া-তা-ফাক-কা-রু",bangla:"সে চিন্তা-ভাবনা করে/করবে" },
      { arabic:"يَتَفَكَّرُونَ",   pro:"ইয়া-তা-ফাক-কা-রু-না",bangla:"তারা চিন্তা-ভাবনা করে/করবে" },
    ],
    command:[
      { arabic:"تَفَكَّرْ",        pro:"তা-ফাক-কার",      bangla:"চিন্তা-ভাবনা করো (তুমি)" },
      { arabic:"تَفَكَّرُوا",      pro:"তা-ফাক-কা-রু",    bangla:"চিন্তা-ভাবনা করো (তোমরা)" },
    ],
    active:[
      { arabic:"مُتَفَكِّر",       pro:"মু-তা-ফাক-কির",   bangla:"যিনি চিন্তা-ভাবনা করেন" },
    ],
    passive:[
      { arabic:"مُتَفَكَّر",       pro:"মু-তা-ফাক-কার",   bangla:"যা নিয়ে চিন্তা-ভাবনা করা হয়" },
    ]
  }
},

{ id:349, arabic:"اِنْقَلَبَ", pro:"ইন-কা-লা-বা", bangla:"ফিরে যাওয়া", english:"turned back/overturned", count:17, cat:"cat2",
  root:"ق ل ب",form:"ফর্ম - VII",
  forms: {
    past: [
      { arabic:"اِنْقَلَبْتُ",     pro:"ইন-কা-লাব-তু",    bangla:"আমি ফিরে গিয়েছি" },
      { arabic:"اِنْقَلَبْنَا",    pro:"ইন-কা-লাব-না",    bangla:"আমরা ফিরে গিয়েছি" },
      { arabic:"اِنْقَلَبْتَ",     pro:"ইন-কা-লাব-তা",    bangla:"তুমি ফিরে গিয়েছো" },
      { arabic:"اِنْقَلَبْتُمْ",   pro:"ইন-কা-লাব-তুম",   bangla:"তোমরা ফিরে গিয়েছো" },
      { arabic:"اِنْقَلَبَ",       pro:"ইন-কা-লা-বা",     bangla:"সে ফিরে গিয়েছে" },
      { arabic:"اِنْقَلَبُوا",     pro:"ইন-কা-লা-বু",     bangla:"তারা ফিরে গিয়েছে" },
    ],
    present: [
      { arabic:"أَنْقَلِبُ",       pro:"আন-কা-লি-বু",     bangla:"আমি ফিরে যাই/যাবো" },
      { arabic:"نَنْقَلِبُ",       pro:"নান-কা-লি-বু",    bangla:"আমরা ফিরে যাই/যাবো" },
      { arabic:"تَنْقَلِبُ",       pro:"তান-কা-লি-বু",    bangla:"তুমি ফিরে যাও/যাবে" },
      { arabic:"تَنْقَلِبُونَ",    pro:"তান-কা-লি-বু-না", bangla:"তোমরা ফিরে যাও/যাবে" },
      { arabic:"يَنْقَلِبُ",       pro:"ইয়ান-কা-লি-বু",   bangla:"সে ফিরে যায়/যাবে" },
      { arabic:"يَنْقَلِبُونَ",    pro:"ইয়ান-কা-লি-বু-না",bangla:"তারা ফিরে যায়/যাবে" },
    ],
    command:[
      { arabic:"اِنْقَلِبْ",       pro:"ইন-কা-লিব",       bangla:"ফিরে যাও (তুমি)" },
      { arabic:"اِنْقَلِبُوا",     pro:"ইন-কা-লি-বু",     bangla:"ফিরে যাও (তোমরা)" },
    ],
    active:[
      { arabic:"مُنْقَلِب",        pro:"মুন-কা-লিব",      bangla:"যিনি ফিরে যান" },
    ],
    passive:[
      { arabic:"مُنْقَلَب",        pro:"মুন-কা-লাব",      bangla:"যেখানে ফিরিয়ে দেওয়া হয়" },
    ]
  }
},

{ id:350, arabic:"كَرِهَ", pro:"কা-রি-হা", bangla:"অপছন্দ করা", english:"disliked", count:17, cat:"cat2",
  root:"ك ر ه",form:"ফর্ম - I",
  forms: {
    past: [
      { arabic:"كَرِهْتُ",         pro:"কা-রিহ-তু",       bangla:"আমি অপছন্দ করেছি" },
      { arabic:"كَرِهْنَا",        pro:"কা-রিহ-না",       bangla:"আমরা অপছন্দ করেছি" },
      { arabic:"كَرِهْتَ",         pro:"কা-রিহ-তা",       bangla:"তুমি অপছন্দ করেছো" },
      { arabic:"كَرِهْتُمْ",       pro:"কা-রিহ-তুম",      bangla:"তোমরা অপছন্দ করেছো" },
      { arabic:"كَرِهَ",           pro:"কা-রি-হা",        bangla:"সে অপছন্দ করেছে" },
      { arabic:"كَرِهُوا",         pro:"কা-রি-হু",        bangla:"তারা অপছন্দ করেছে" },
    ],
    present: [
      { arabic:"أَكْرَهُ",         pro:"আক-রা-হু",        bangla:"আমি অপছন্দ করি/করবো" },
      { arabic:"نَكْرَهُ",         pro:"নাক-রা-হু",       bangla:"আমরা অপছন্দ করি/করবো" },
      { arabic:"تَكْرَهُ",         pro:"তাক-রা-হু",       bangla:"তুমি অপছন্দ করো/করবে" },
      { arabic:"تَكْرَهُونَ",      pro:"তাক-রা-হু-না",    bangla:"তোমরা অপছন্দ করো/করবে" },
      { arabic:"يَكْرَهُ",         pro:"ইয়াক-রা-হু",      bangla:"সে অপছন্দ করে/করবে" },
      { arabic:"يَكْرَهُونَ",      pro:"ইয়াক-রা-হু-না",   bangla:"তারা অপছন্দ করে/করবে" },
    ],
    command:[
      { arabic:"اِكْرَهْ",         pro:"ইক-রাহ",          bangla:"অপছন্দ করো (তুমি)" },
      { arabic:"اِكْرَهُوا",       pro:"ইক-রা-হু",        bangla:"অপছন্দ করো (তোমরা)" },
    ],
    active:[
      { arabic:"كَارِه",           pro:"কা-রিহ",          bangla:"যিনি অপছন্দ করেন" },
    ],
    passive:[
      { arabic:"مَكْرُوه",         pro:"মাক-রূহ",         bangla:"যা অপছন্দ করা হয়" },
    ]
  }
},
  // ==========================================
  // CAT2 — কুরআনের ৪০০টি অ-ক্রিয়াপদ
  // ======================================
  { id: 351, arabic: "مِنْ", pro: "মিন্", bangla: "থেকে, অন্তর্ভুক্ত, এর", english: "from, of, among", count: 3226, cat: "cat5" },
  { id: 352, arabic: "اللَّهُ", pro: "আল্লাহ", bangla: "আল্লাহ", english: "Allah", count: 2699, cat: "cat5" },
  { id: 353, arabic: "فِيْ", pro: "ফী", bangla: "মধ্যে", english: "in, inside", count: 1701, cat: "cat5" },
  { id: 354, arabic: "إِنَّ", pro: "ইন্না", bangla: "নিশ্চয়, কেবল", english: "indeed, only", count: 1682, cat: "cat5" },
  { id: 355, arabic: "عَلَىٰ", pro: "আলা", bangla: "উপরে", english: "on, upon, above", count: 1445, cat: "cat5" },
  { id: 356, arabic: "الَّذِيْ / الَّذِيْنَ", pro: "আল্লাযী / আল্লাযীনা", bangla: "যে / যারা", english: "who, which / those who", count: 1442, cat: "cat5" },
  { id: 357, arabic: "لَا", pro: "লা", bangla: "না", english: "no, not", count: 1364, cat: "cat5" },
  { id: 358, arabic: "مَا", pro: "মা", bangla: "যা, না, কি, পার্থক্যকারী মা", english: "what, that which, not", count: 1266, cat: "cat5" },
  { id: 359, arabic: "رَبُّ", pro: "রব্‌", bangla: "প্রভু", english: "Lord, Sustainer", count: 975, cat: "cat5" },
  { id: 360, arabic: "إِلَىٰ", pro: "ইলা", bangla: "দিকে", english: "to, towards", count: 742, cat: "cat5" },
  { id:361, arabic:"مَنْ", pro:"মান", bangla:"যে, কে", english:"who, whom", count:606, cat:"cat5" },
  { id:362, arabic:"إِنْ", pro:"ইন", bangla:"যদি", english:"if", count:578, cat:"cat5" },
  { id:363, arabic:"أَنْ", pro:"আন", bangla:"তে, যে", english:"that", count:578, cat:"cat5" },
  { id:364, arabic:"إِلَّا", pro:"ইল্লা", bangla:"ব্যতীত", english:"except", count:558, cat:"cat5" },
  { id:365, arabic:"ذَٰلِكَ", pro:"যা-লিকা", bangla:"ঐ", english:"that", count:520, cat:"cat5" },
  { id:366, arabic:"عَنْ", pro:"আন্", bangla:"থেকে, সম্পর্কে", english:"about, from", count:465, cat:"cat5" },
  { id:367, arabic:"أَرْضٍ", pro:"আর্দি", bangla:"পৃথিবী", english:"earth", count:461, cat:"cat5" },
  { id:368, arabic:"قَدْ", pro:"কদ্", bangla:"নিশ্চয়", english:"indeed", count:406, cat:"cat5" },
  { id:369, arabic:"إِذَا", pro:"ইযা", bangla:"যখন", english:"when", count:405, cat:"cat5" },
  { id:370, arabic:"قَوْمٌ", pro:"কওমুন", bangla:"জাতি", english:"people, nation", count:383, cat:"cat5" },
  { id:371, arabic:"آيَةٌ / آيَاتٍ", pro:"আ-ইয়াহ্ / আ-ইয়া-ত", bangla:"আয়াত", english:"verse, sign", count:382, cat:"cat5" },
  { id:372, arabic:"أَنَّ", pro:"আন্না", bangla:"ঐ", english:"that", count:362, cat:"cat5" },
  { id:373, arabic:"كُلٌّ", pro:"কুল্লি", bangla:"প্রত্যেক", english:"every, all", count:358, cat:"cat5" },
  { id:374, arabic:"لَمْ", pro:"লাম্", bangla:"না", english:"did not", count:353, cat:"cat5" },
  { id:375, arabic:"ثُمَّ", pro:"ছুম্মা", bangla:"অতঃপর", english:"then", count:338, cat:"cat5" },
  { id:376, arabic:"رَسُولٌ", pro:"রসু-ল", bangla:"রাসূল", english:"messenger", count:332, cat:"cat5" },
  { id:377, arabic:"يَوْمٌ / أَيَّامٍ", pro:"ইয়াওমুন/ আইয়াম", bangla:"দিন", english:"day", count:325, cat:"cat5" },
  { id:378, arabic:"عَذَابٌ", pro:"আযা-ব্", bangla:"শাস্তি", english:"punishment", count:322, cat:"cat5" },
  { id:379, arabic:"هَٰذَا", pro:"হা-যা", bangla:"এটি", english:"this", count:317, cat:"cat5" },
  { id:380, arabic:"سَمَاءٍ / سَمَاوَاتٍ", pro:"সামা-ই / সামা-ওয়া-তু", bangla:"আকাশ", english:"heaven, sky", count:310, cat:"cat5" },
  { id:381, arabic:"نَفْسٌ / أَنْفُسٌ", pro:"নাফছুন / আনফুছা", bangla:"আত্মা, নিজ", english:"soul, self", count:295, cat:"cat5" },
  { id:382, arabic:"شَىْءٍ", pro:"শাই ইন", bangla:"কিছু", english:"thing", count:283, cat:"cat5" },
  { id:383, arabic:"أَوْ", pro:"আও", bangla:"অথবা", english:"or", count:280, cat:"cat5" },
  { id:384, arabic:"كِتَابٌ", pro:"কিতা-বু", bangla:"বই", english:"book", count:260, cat:"cat5" },
  { id:385, arabic:"بَيْنَ", pro:"বাইনা", bangla:"মধ্যে, সামনে", english:"between", count:243, cat:"cat5" },
  { id:386, arabic:"حَقٌّ", pro:"হাক্কু", bangla:"সত্য", english:"truth", count:242, cat:"cat5" },
  { id:387, arabic:"نَاسٍ", pro:"না-ছ্", bangla:"মানুষ", english:"people", count:241, cat:"cat5" },
  { id:388, arabic:"إِذْ", pro:"ইয্", bangla:"যখন", english:"when", count:239, cat:"cat5" },
  { id:389, arabic:"أُولَٰئِكَ", pro:"উলা-ইকা", bangla:"ওরা", english:"those", count:204, cat:"cat5" },
  { id:390, arabic:"قَبْلُ", pro:"কবলু", bangla:"পূর্বে", english:"before", count:197, cat:"cat5" },
  { id:391, arabic:"مُؤْمِنٌ / مُؤْمِنَةٌ", pro:"মু'মিন / মু'মিনাহ্", bangla:"বিশ্বাসী পুরুষ / বিশ্বাসী নারী", english:"believer (m/f)", count:195, cat:"cat5" },
  { id:392, arabic:"لَوْ", pro:"লাও", bangla:"যদি", english:"if", count:184, cat:"cat5" },
  { id:393, arabic:"سَبِيلٍ", pro:"ছাবীল", bangla:"পথ", english:"way, path", count:176, cat:"cat5" },
  { id:394, arabic:"أَمْرٍ / أُمُورٍ", pro:"আমরি / উমু-রি", bangla:"বিষয়, আদেশ", english:"matter, command", count:166, cat:"cat5" },
  { id:395, arabic:"عِندَ", pro:"ইন্দা", bangla:"নিকটে, কাছে", english:"near, with", count:160, cat:"cat5" },
  { id:396, arabic:"مَعَ", pro:"মাআ", bangla:"সাথে", english:"with", count:159, cat:"cat5" },
  { id:397, arabic:"بَعْضُ", pro:"বা' দু", bangla:"কিছু", english:"some", count:157, cat:"cat5" },
  { id:398, arabic:"لَمَّا", pro:"লাম্মা", bangla:"যখন", english:"when", count:156, cat:"cat5" },
  { id:399, arabic:"أَيُّهَا", pro:"আইয়ুহা", bangla:"ও, হে", english:"O", count:153, cat:"cat5" },
  { id:400, arabic:"خَيْرٌ", pro:"খইরুনু", bangla:"ভালো, উত্তম", english:"good, better", count:148, cat:"cat5" },
  { id: 401, arabic: "إِلَٰهٌ / آلِهَةٌ", pro: "ইলা-হ্ / আ-লিহাহ্", bangla: "প্রভু", english: "god, deity", count: 147, cat: "cat5" },
  { id: 402, arabic: "نَارٌ", pro: "না-র", bangla: "আগুন", english: "fire", count: 145, cat: "cat5" },
  { id: 403, arabic: "غَيْرَ", pro: "গই়্‌রা", bangla: "ব্যতীত, ছাড়া", english: "other than, except", count: 144, cat: "cat5" },
  { id: 404, arabic: "أَمْ", pro: "আম", bangla: "অথবা", english: "or", count: 137, cat: "cat5" },
  { id: 405, arabic: "مُوسَىٰ", pro: "মূসা", bangla: "মুসা", english: "Musa (Moses)", count: 136, cat: "cat5" },
  { id: 406, arabic: "دُونِ", pro: "দূ-নি", bangla: "ছাড়া", english: "besides, other than", count: 135, cat: "cat5" },
  { id: 407, arabic: "آخِرَةٌ", pro: "আ-খিরহ্", bangla: "শেষ, আখিরাত", english: "the Hereafter", count: 133, cat: "cat5" },
  { id: 408, arabic: "بَعْدِ", pro: "বা'দি", bangla: "পরে", english: "after", count: 133, cat: "cat5" },
  { id: 409, arabic: "قَلْبٌ / قُلُوبٌ", pro: "কল্বু / কুলূ-ব", bangla: "হৃদয়", english: "heart", count: 132, cat: "cat5" },
  { id: 410, arabic: "عَبْدٌ / عِبَادٌ", pro: "'আব্দু / ইবা-দি", bangla: "দাস", english: "servant, slave", count: 131, cat: "cat5" },
  { id: 411, arabic: "أَهْلُ", pro: "আহ্‌লু", bangla: "পরিবার", english: "family", count: 127, cat: "cat5" },
  { id: 412, arabic: "لَعَلَّ", pro: "লা'আল্লা", bangla: "সম্ভবত", english: "perhaps", count: 123, cat: "cat5" },
  { id: 413, arabic: "بَلْ", pro: "বাল্", bangla: "বরং", english: "rather", count: 122, cat: "cat5" },
  { id: 414, arabic: "يَدٌ / أَيْدِي", pro: "ইয়াদি / আইদী", bangla: "হাত", english: "hand", count: 120, cat: "cat5" },
  { id: 415, arabic: "كَافِرِينَ", pro: "কা-ফিরীন", bangla: "অবিশ্বাসীগণ", english: "disbelievers", count: 119, cat: "cat5" },
  { id: 416, arabic: "رَحْمَةٌ", pro: "রহ্‌মাহ্", bangla: "দয়া", english: "mercy", count: 114, cat: "cat5" },
  { id: 417, arabic: "رَحِيمٌ", pro: "রহীম", bangla: "করুণাময়", english: "Merciful", count: 112, cat: "cat5" },
  { id: 418, arabic: "أَجْرٌ", pro: "আজ্‌রুন", bangla: "পুরস্কার", english: "reward", count: 105, cat: "cat5" },
  { id: 419, arabic: "عِلْمٌ", pro: "'ইল্‌ম", bangla: "জ্ঞান", english: "knowledge", count: 105, cat: "cat5" },
  { id: 420, arabic: "ظَالِمٌ / ظَالِمِينَ", pro: "যা-লিম্ / যা-লিমী", bangla: "অত্যাচারী, সীমালংঘনকারী", english: "wrongdoer", count: 105, cat: "cat5" },
  { id: 421, arabic: "عَظِيمٌ", pro: "আযী-ম", bangla: "বিরাট, মহা, কঠিন", english: "great, mighty", count: 104, cat: "cat5" },
  { id: 422, arabic: "لَنْ", pro: "লান্", bangla: "কখনো না", english: "never", count: 104, cat: "cat5" },
  { id: 423, arabic: "عَلِيمٌ", pro: "'আলী-ম", bangla: "সর্বজ্ঞানী", english: "All-Knowing", count: 101, cat: "cat5" },
  { id: 424, arabic: "جَنَّةٌ / جَنَّاتٍ", pro: "জান্নাহ্ / জান্না-ত", bangla: "বাগান", english: "garden", count: 96, cat: "cat5" },
  { id: 425, arabic: "حَتَّىٰ", pro: "হাত্তা", bangla: "যতক্ষণ", english: "until", count: 95, cat: "cat5" },
  { id: 426, arabic: "هَلْ", pro: "হাল্", bangla: "কি", english: "is/are (question particle)", count: 93, cat: "cat5" },
  { id: 427, arabic: "دِينٌ", pro: "দীন", bangla: "বিচার, ধর্ম", english: "religion, judgment", count: 92, cat: "cat5" },
  { id: 428, arabic: "قَوْلٌ", pro: "কও্‌লুন", bangla: "কথা", english: "saying, word", count: 92, cat: "cat5" },
  { id: 429, arabic: "ذُو", pro: "যূ", bangla: "অধিকারী", english: "possessor of", count: 90, cat: "cat5" },
  { id: 430, arabic: "مَلَكٌ / مَلَائِكَةٌ", pro: "মালাক্ / মালা-ইকাহ্", bangla: "ফেরেশতা", english: "angel", count: 88, cat: "cat5" },
  { id: 431, arabic: "مَثَلٌ / أَمْثَالٌ", pro: "মাছাল্ / আম্‌ছা-ল", bangla: "উদাহরণ, উপমা, প্রবাদ", english: "example, parable", count: 87, cat: "cat5" },
  { id: 432, arabic: "مَالٌ / أَمْوَالٌ", pro: "মা-ল্ / আম্‌ওয়া-ল্", bangla: "সম্পদ", english: "wealth", count: 86, cat: "cat5" },
  { id: 433, arabic: "وَلِيٌّ / أَوْلِيَاءُ", pro: "ওয়া লিই়্‌য়ু / আও লি ইয়া-য়ু", bangla: "অভিভাবক", english: "guardian, protector", count: 86, cat: "cat5" },
  { id: 434, arabic: "هُدًى", pro: "হুদান্", bangla: "নির্দেশনা", english: "guidance", count: 85, cat: "cat5" },
  { id: 435, arabic: "فَضْلٌ", pro: "ফাদ্‌লু", bangla: "অনুগ্রহ", english: "grace, favor", count: 84, cat: "cat5" },
  { id: 436, arabic: "حَكِيمٌ", pro: "হাকী-ম", bangla: "সর্বজ্ঞানী", english: "Wise", count: 84, cat: "cat5" },
  { id: 437, arabic: "صَلَاةٌ / صَلَوَاتٌ", pro: "সলা-ত / সলা ওয়া-ত", bangla: "নামাজ", english: "prayer", count: 83, cat: "cat5" },
  { id: 438, arabic: "لَيْلٌ", pro: "লাই়্‌লা", bangla: "রাত", english: "night", count: 82, cat: "cat5" },
  { id: 439, arabic: "شَيْطَانٌ", pro: "শাই়্‌ত-ন্", bangla: "শয়তান", english: "Satan", count: 80, cat: "cat5" },
  { id: 440, arabic: "بُنَيَّ / بَنِي", pro: "বুনাইয়্যা / বানী", bangla: "সন্তান", english: "son, children", count: 80, cat: "cat5" },
  { id: 441, arabic: "كَيْفَ", pro: "কাই়্‌ফা", bangla: "কীভাবে", english: "how", count: 80, cat: "cat5" },
  { id: 442, arabic: "أَكْثَرُ", pro: "আক্‌ছার্", bangla: "অধিকাংশ", english: "most, majority", count: 78, cat: "cat5" },
  { id: 443, arabic: "أَصْحَابُ", pro: "আস্‌হা-ব্", bangla: "সঙ্গী", english: "companions", count: 78, cat: "cat5" },
  { id: 444, arabic: "جَهَنَّمُ", pro: "জাহান্নাম", bangla: "জাহান্নাম", english: "Hell", count: 77, cat: "cat5" },
  { id: 445, arabic: "ذِكْرٌ / ذِكْرَىٰ", pro: "যিক্‌রুন্ / যিক্‌রা", bangla: "উপদেশ, স্মরণ", english: "remembrance, reminder", count: 76, cat: "cat5" },
  { id: 446, arabic: "حَيَاةٌ", pro: "হায়া-ত", bangla: "জীবন", english: "life", count: 76, cat: "cat5" },
  { id: 447, arabic: "زَوْجٌ / أَزْوَاجٌ", pro: "যাওজু / আয্‌ ওয়া-জ", bangla: "স্বামী বা স্ত্রী", english: "spouse", count: 76, cat: "cat5" },
  { id: 448, arabic: "أَخٌ / إِخْوَانٌ", pro: "আখু / ইখ্ ওয়া-ন্", bangla: "ভাই", english: "brother", count: 75, cat: "cat5" },
  { id: 449, arabic: "مِثْلُ", pro: "মিছ্‌লু", bangla: "মতো", english: "like, similar", count: 75, cat: "cat5" },
  { id: 450, arabic: "نَبِيٌّ / أَنْبِيَاءُ", pro: "নাবিইয়ু / আম্‌বিয়া-আ", bangla: "নবি", english: "prophet", count: 75, cat: "cat5" },
  { id: 451, arabic: "أَحَدٌ", pro: "আহাদ", bangla: "এক, যে কেউ", english: "one, anyone", count: 74, cat: "cat5" },
  { id: 452, arabic: "دُنْيَا", pro: "দুনইয়া", bangla: "পৃথিবী", english: "worldly life", count: 74, cat: "cat5" },
  { id: 453, arabic: "فِرْعَوْنُ", pro: "ফির্‌আওন্", bangla: "ফিরাউন", english: "Pharaoh", count: 74, cat: "cat5" },
  { id: 454, arabic: "خَالِدٌ / خَالِدُونَ", pro: "খ-লিদ্ / খ-লিদূন্", bangla: "চিরস্থায়ী", english: "abiding forever", count: 74, cat: "cat5" },
  { id: 455, arabic: "عَالَمِينَ", pro: "আ-লামীন্", bangla: "বিশ্বজগত", english: "worlds", count: 73, cat: "cat5" },
  { id: 456, arabic: "أَلِيمٌ", pro: "আলীম", bangla: "বেদনাদায়ক", english: "painful", count: 72, cat: "cat5" },
  { id: 457, arabic: "مُبِينٌ", pro: "মুবীন্", bangla: "স্পষ্ট", english: "clear, manifest", count: 72, cat: "cat5" },
  { id: 458, arabic: "إِنْسَانٌ / أُنَاسٌ", pro: "ইন্‌সান্ / উনা-সিন্", bangla: "মানুষ", english: "human being", count: 71, cat: "cat5" },
  { id: 459, arabic: "عَمَلٌ / أَعْمَالٌ", pro: "আমাল্ / আ'মা-ল্", bangla: "কাজ", english: "deed, work", count: 71, cat: "cat5" },
  { id: 460, arabic: "وَجْهٌ / وُجُوهٌ", pro: "ওয়াজ্‌হু / উজূ-হ্", bangla: "মুখ", english: "face", count: 71, cat: "cat5" },
  { id: 461, arabic: "قِيَامَةٍ", pro: "কিয়া-মাহ্", bangla: "পুনরুত্থান, কিয়ামত", english: "resurrection", count: 70, cat: "cat5" },
  { id: 462, arabic: "يَوْمَئِذٍ", pro: "ইয়াওমা ইযিন্", bangla: "সে দিন", english: "that day", count: 70, cat: "cat5" },
  { id: 463, arabic: "إِبْرَاهِيمُ", pro: "ইব্‌রাহীম", bangla: "ইব্রাহিম (আ.)", english: "Ibrahim (Abraham)", count: 69, cat: "cat5" },
  { id: 464, arabic: "قُرْآنٌ", pro: "কুরআ-ন্", bangla: "কুরআন", english: "Quran", count: 68, cat: "cat5" },
  { id: 465, arabic: "بَيْتٌ / بُيُوتٍ", pro: "বাইতুন্ / বুয়ূ-ত", bangla: "ঘর", english: "house", count: 65, cat: "cat5" },
  { id: 466, arabic: "لَكِنْ", pro: "লা-কিন্", bangla: "কিন্তু", english: "but", count: 65, cat: "cat5" },
  { id: 467, arabic: "يَمِينٌ / أَيْمَانٌ", pro: "ইয়ামীন্ / আই়্‌মা-ন্", bangla: "শপথ, ডান হাত", english: "oath, right hand", count: 65, cat: "cat5" },
  { id: 468, arabic: "أُمَّةٌ / أُمَمٌ", pro: "উম্মাহ্ / উমাম্", bangla: "জাতি", english: "nation, community", count: 64, cat: "cat5" },
  { id: 469, arabic: "آبَاءُ", pro: "আ-বা-উ", bangla: "পূর্বপুরুষ", english: "forefathers", count: 64, cat: "cat5" },
  { id: 470, arabic: "ابْنٌ / أَبْنَاءُ", pro: "ইব্‌নু / আব্‌না-উ", bangla: "সন্তান", english: "son", count: 63, cat: "cat5" },
  { id: 471, arabic: "عَزِيزٌ", pro: "আযী-য", bangla: "সর্বশক্তিমান", english: "Almighty, Mighty", count: 63, cat: "cat5" },
  { id: 472, arabic: "مَاءً", pro: "মা'-আন্", bangla: "পানি", english: "water", count: 63, cat: "cat5" },
  { id: 473, arabic: "غَفُورٌ", pro: "গফূ-র", bangla: "ক্ষমাশীল", english: "Forgiving", count: 62, cat: "cat5" },
  { id: 474, arabic: "صَالِحَاتِ", pro: "স-লিহা-ত", bangla: "সৎ কাজ", english: "righteous deeds", count: 62, cat: "cat5" },
  { id: 475, arabic: "أَوَّلُ / أُولَىٰ", pro: "আউ ওয়ালু / উ-লা", bangla: "প্রথম, পূর্ববর্তী", english: "first, former", count: 61, cat: "cat5" },
  { id: 476, arabic: "صَالِحٌ", pro: "স-লিহ্", bangla: "সৎকর্মশীল", english: "righteous", count: 60, cat: "cat5" },
  { id: 477, arabic: "نِسَاءَ", pro: "নিছা'-আ", bangla: "নারী", english: "women", count: 59, cat: "cat5" },
  { id: 478, arabic: "صَادِقِينَ / صَادِقَاتُ", pro: "স-দিকীন্ / স-দিকা-ত", bangla: "সত্যবাদী পুরুষ / সত্যবাদী নারী", english: "truthful men/women", count: 59, cat: "cat5" },
  { id: 479, arabic: "نَذِيرٌ", pro: "নাযীর্", bangla: "সতর্ককারী", english: "warner", count: 58, cat: "cat5" },
  { id: 480, arabic: "عَيْنٌ / عُيُونٍ / عَيْنٌ / أَعْيُنٌ / عِينٌ", pro: "আইনু / উ য়ুন / আইনু / আ'ই য়ুন / ঈন", bangla: "ঝর্ণা; চোখ; সুন্দর চোখ", english: "spring; eye; beautiful eyes", count: 57, cat: "cat5" },
  { id: 481, arabic: "قَرْيَةٌ / قُرَىٰ", pro: "কর্‌ ইয়াহ্ / কুরা", bangla: "গ্রাম, শহর", english: "town, village", count: 57, cat: "cat5" },
  { id: 482, arabic: "نَهَارَ", pro: "নাহা-র", bangla: "দিন", english: "day(time)", count: 56, cat: "cat5" },
  { id: 483, arabic: "وَلَدٌ / أَوْلَادٌ", pro: "ওয়া লাদ্ / আও লা-দ্", bangla: "সন্তান", english: "child, offspring", count: 56, cat: "cat5" },
  { id: 484, arabic: "بَيِّنَةٌ / بَيِّنَاتٌ", pro: "বাই়্‌য়িনাহ্ / বাই়্‌য়িনা-ত", bangla: "সুস্পষ্ট প্রমাণ, সুস্পষ্ট নিদর্শন", english: "clear proof, clear sign", count: 55, cat: "cat5" },
  { id: 485, arabic: "رِزْقٌ", pro: "রিয্‌ক", bangla: "জীবিকা", english: "provision, sustenance", count: 55, cat: "cat5" },
  { id: 486, arabic: "نَهَرٍ / أَنْهَارُ", pro: "নাহার্ / আন্‌হা-র", bangla: "নদী", english: "river", count: 54, cat: "cat5" },
  { id: 487, arabic: "جَمِيعًا", pro: "জামী'আন্", bangla: "সকল, একত্রিত", english: "all together", count: 53, cat: "cat5" },
  { id: 488, arabic: "أَجَلٌ", pro: "আজাল্", bangla: "মেয়াদ, নির্দিষ্টকাল, সময়", english: "appointed term", count: 52, cat: "cat5" },
  { id: 489, arabic: "خَلْقُ", pro: "খল্‌কু", bangla: "সৃষ্টি", english: "creation", count: 52, cat: "cat5" },
  { id: 490, arabic: "مَوْتٌ / مَوْتَتْ", pro: "মাওতু / মাওতাত্", bangla: "মৃত্যু", english: "death", count: 50, cat: "cat5" },
  { id: 491, arabic: "نِعْمَةٌ", pro: "নি'মাহ্", bangla: "অনুগ্রহ, নিয়ামত", english: "favor, blessing", count: 50, cat: "cat5" },
  { id: 492, arabic: "سُوءٌ", pro: "সূ'-উ", bangla: "নিকৃষ্ট, মন্দ", english: "evil, harm", count: 50, cat: "cat5" },
  { id: 493, arabic: "عَدُوٌّ / أَعْدَاءُ", pro: "আদুও়্‌উ / আ'দা-উ", bangla: "শত্রু", english: "enemy", count: 49, cat: "cat5" },
  { id: 494, arabic: "عَدْوًا / عَدَاوَةَ", pro: "আদ্‌ওয়ান্ / 'আদা-ওয়াহ্", bangla: "শত্রুতাবশত / শত্রুতা", english: "enmity", count: 49, cat: "cat5" },
  { id: 495, arabic: "غَيْبٌ", pro: "গই়্‌বু", bangla: "অদৃশ্য", english: "unseen", count: 49, cat: "cat5" },
  { id: 496, arabic: "مُتَّقِينَ", pro: "মুত্তাক্বীন্", bangla: "আল্লাহভীরু", english: "God-fearing", count: 49, cat: "cat5" },
  { id: 497, arabic: "وَعْدُ", pro: "ওয়া'দু", bangla: "ওয়াদা, প্রতিশ্রুতি", english: "promise", count: 49, cat: "cat5" },
  { id: 498, arabic: "بَصَرٌ / أَبْصَارُ", pro: "বা ছর্ / আব্‌ ছ-র্", bangla: "দৃষ্টি", english: "sight", count: 48, cat: "cat5" },
  { id: 499, arabic: "دَارٌ / دِيَارٍ", pro: "দা-র্ / দিয়া-র্", bangla: "বাড়ি", english: "house, home", count: 48, cat: "cat5" },
  { id: 500, arabic: "مُلْكُ", pro: "মুল্‌কু", bangla: "রাজত্ব, রাজ্য", english: "dominion, kingdom", count: 48, cat: "cat5" },
  { id: 501, arabic: "تَحْتَ", pro: "তাহ্‌তা", bangla: "নিচে", english: "under, beneath", count: 48, cat: "cat5" },
  { id: 502, arabic: "سَاعَةٌ", pro: "ছা-'আহ্", bangla: "কিয়ামত, মুহূর্ত, সময়", english: "the Hour, moment, time", count: 47, cat: "cat5" },
  { id: 503, arabic: "أَبٌّ / أَبَتِ", pro: "আবুন্ / আবাতি", bangla: "বাবা", english: "father", count: 46, cat: "cat5" },
  { id: 504, arabic: "إِيمَانٌ", pro: "ঈমা-ন্", bangla: "বিশ্বাস", english: "faith, belief", count: 45, cat: "cat5" },
  { id: 505, arabic: "أُولِي", pro: "ঊ-লী", bangla: "অধিকারী", english: "possessors of", count: 45, cat: "cat5" },
  { id: 506, arabic: "رَحْمَٰنُ", pro: "রহ্‌মা-ন্", bangla: "পরম করুণাময়", english: "the Most Merciful", count: 45, cat: "cat5" },
  { id: 507, arabic: "صِرَاطُ", pro: "সি র-ত", bangla: "পথ", english: "path", count: 45, cat: "cat5" },
  { id: 508, arabic: "أَمَّا", pro: "আম্মা", bangla: "অতঃপর, পক্ষান্তরে, ব্যাপার", english: "as for, then", count: 44, cat: "cat5" },
  { id: 509, arabic: "آخَرُ / أُخْرَىٰ", pro: "আ-খার্ / উখ্‌রা", bangla: "অন্য, অন্যান্য, আরও", english: "other, another", count: 44, cat: "cat5" },
  { id: 510, arabic: "مُشْرِكٌ / مُشْرِكُونَ", pro: "মুশ্‌রিক্ / মুশ্‌রিকূন্", bangla: "মুশরিক পুরুষ", english: "polytheist man/men", count: 44, cat: "cat5" },
  { id: 511, arabic: "مُشْرِكَةٌ / مُشْرِكَاتٌ", pro: "মুশ্‌রিকাহ্ / মুশ্‌রিকাত্", bangla: "মুশরিক নারী", english: "polytheist woman/women", count: 44, cat: "cat5" },
  { id: 512, arabic: "مُجْرِمٌ / مُجْرِمُونَ", pro: "মুজ্‌রিম্ / মুজ্‌রিমূন্", bangla: "অপরাধী", english: "criminal, sinner", count: 88, cat: "cat5" },
  { id: 513, arabic: "قَدِيرٌ", pro: "কদীর্", bangla: "সর্বশক্তিমান", english: "All-Powerful", count: 88, cat: "cat5" },
  { id: 514, arabic: "صَدْرٌ / صُدُورٌ", pro: "ছদ্‌রু / ছুদূর্", bangla: "বুক, অন্তর, হৃদয়", english: "chest, breast", count: 88, cat: "cat5" },
  { id: 515, arabic: "إِسْرَائِيلُ", pro: "ইছ্‌র-ঈল্", bangla: "ইসরাইল", english: "Israel", count: 43, cat: "cat5" },
  { id: 516, arabic: "حَمْدُ", pro: "হাম্‌দু", bangla: "প্রশংসা", english: "praise", count: 43, cat: "cat5" },
  { id: 517, arabic: "نُوحٌ", pro: "নূহ্", bangla: "নুহ (আ.)", english: "Nuh (Noah)", count: 43, cat: "cat5" },
  { id: 518, arabic: "نُورٌ", pro: "নূর্", bangla: "আলো", english: "light", count: 43, cat: "cat5" },
  { id: 519, arabic: "قَلِيلٌ / قَلِيلَةٌ", pro: "কলীল্ / কলী-লাহ্", bangla: "সামান্য, অল্প", english: "little, few", count: 43, cat: "cat5" },
  { id: 520, arabic: "جَزَاءُ", pro: "জাযা-'উ", bangla: "প্রতিদান, পুরস্কার, শাস্তি", english: "recompense", count: 42, cat: "cat5" },
  { id: 521, arabic: "كَثِيرٌ / كَثِيرَةٌ / كَثْرَةٌ", pro: "কাছীর্ / কাছীরাহ্ / কাছ্‌রহ্", bangla: "অনেক, অধিক; সংখ্যাধিক্য", english: "much, many; abundance", count: 42, cat: "cat5" },
  { id: 522, arabic: "سَوْفَ", pro: "ছাওফা", bangla: "শীঘ্রই", english: "soon (future particle)", count: 42, cat: "cat5" },
  { id: 523, arabic: "بَحْرٌ / بِحَارٌ / أَبْحُرٌ", pro: "বাহ্‌রু / বিহা-র্ / আব্‌হুর্", bangla: "সাগর", english: "sea", count: 41, cat: "cat5" },
  { id: 524, arabic: "سَلَامٌ", pro: "ছালা-ম", bangla: "শান্তি", english: "peace", count: 41, cat: "cat5" },
  { id: 525, arabic: "سُبْحَانَ", pro: "ছুব্‌হা-না", bangla: "পবিত্র মহান", english: "glory be to", count: 41, cat: "cat5" },
  { id: 526, arabic: "شَهِيدٌ / شُهَدَاءُ", pro: "শাহীদ্ / শুহাদা-উ", bangla: "সাক্ষী, উপস্থিত", english: "witness, martyr", count: 40, cat: "cat5" },
  { id: 527, arabic: "شَرِيكٌ / شُرَكَاءُ", pro: "শারীক্ / শুরাকা-উ", bangla: "অংশীদার", english: "partner", count: 40, cat: "cat5" },
  { id: 528, arabic: "لَوْلَا", pro: "লাও লা", bangla: "যদি না, কেন না", english: "if not, why not", count: 40, cat: "cat5" },
  { id: 529, arabic: "وَيْلٌ / وَيْلَتَىٰ", pro: "ওয়াই়্‌লুন্ / ওয়াই়্‌লাতা", bangla: "দুর্ভোগ, ধ্বংস, আফসোস", english: "woe", count: 40, cat: "cat5" },
  { id: 530, arabic: "اسْمٌ / أَسْمَاءُ", pro: "ইস্‌মু / আছ্‌মা-উ", bangla: "নাম", english: "name", count: 39, cat: "cat5" },
  { id: 531, arabic: "إِذْنِ", pro: "ইয্‌নি", bangla: "অনুমতি, হুকুম", english: "permission", count: 39, cat: "cat5" },
  { id: 532, arabic: "أَلَا", pro: "আলা", bangla: "সাবধান, জেনে রাখো", english: "beware, indeed", count: 39, cat: "cat5" },
  { id: 533, arabic: "جَبَلٌ / جِبَالٌ", pro: "জাবাল্ / জিবা-ল্", bangla: "পাহাড়, পর্বত", english: "mountain", count: 39, cat: "cat5" },
  { id: 534, arabic: "سَمِيعٌ", pro: "ছামী'উন্", bangla: "সব শুনেন, সর্বশ্রোতা", english: "All-Hearing", count: 39, cat: "cat5" },
  { id: 535, arabic: "ضَلَالٌ / ضَلَالَةٌ", pro: "দলা-ল্ / দলা-লাহ্", bangla: "বিভ্রান্তি, পথভ্রষ্ট", english: "misguidance, error", count: 38, cat: "cat5" },
  { id: 536, arabic: "حِسَابٍ", pro: "হিছা-ব্", bangla: "হিসাব, বিচার, পরিমিত, যথেষ্ট", english: "account, reckoning", count: 38, cat: "cat5" },
  { id: 537, arabic: "مُحْسِنٌ / مُحْسِنِينَ", pro: "মুহ্‌ছিন্ / মুহ্‌-ছিনীন্", bangla: "সৎকর্মশীল পুরুষ", english: "doer of good (man/men)", count: 38, cat: "cat5" },
  { id: 538, arabic: "مُحْسِنَاتٌ", pro: "মুহ্‌ছিনা-ত্", bangla: "সৎকর্মশীল নারীরা", english: "doers of good (women)", count: 38, cat: "cat5" },
  { id: 539, arabic: "ذَنْبٌ / ذُنُوبٍ", pro: "যাম্‌বুন্ / যুনূব্", bangla: "পাপ", english: "sin", count: 37, cat: "cat5" },
  { id: 540, arabic: "بَشَرٌ", pro: "বাশার্", bangla: "মানুষ", english: "human, mankind", count: 37, cat: "cat5" },
  { id: 541, arabic: "كُفْرٌ", pro: "কুফ্‌রুন্", bangla: "অবিশ্বাস", english: "disbelief", count: 37, cat: "cat5" },
  { id: 542, arabic: "سُلْطَانٌ", pro: "ছুল্‌ত-ন্", bangla: "প্রমাণ, কর্তৃত্ব, অধিকার", english: "authority, proof", count: 37, cat: "cat5" },
  { id: 543, arabic: "شَدِيدٌ", pro: "শাদীদ্", bangla: "কঠোর, কঠিন, প্রবল", english: "severe, strong", count: 36, cat: "cat5" },
  { id: 544, arabic: "سَيِّئَةٌ / سَيِّئَاتٌ", pro: "ছাই়্‌য়িআহ্ / ছাই়্‌য়িআ-ত্", bangla: "পাপ, মন্দ কাজ", english: "sin, evil deed", count: 36, cat: "cat5" },
  { id: 545, arabic: "إِثْمٌ", pro: "ইছ্‌মুন্", bangla: "পাপ, গুনাহ", english: "sin", count: 35, cat: "cat5" },
  { id: 546, arabic: "أَحْسَنُ", pro: "আহ্‌ছান্", bangla: "উত্তম, বেশি, সর্বোত্তম", english: "better, best", count: 35, cat: "cat5" },
  { id: 547, arabic: "أَيُّ", pro: "আই়্‌য়ু", bangla: "কোনটি", english: "which, whichever", count: 35, cat: "cat5" },
  { id: 548, arabic: "مَتَاعٌ", pro: "মাতা-'উন্", bangla: "ভোগসামগ্রী, ভরণপোষণ, সুখ-সম্ভোগ", english: "enjoyment, provision", count: 35, cat: "cat5" },
  { id: 549, arabic: "أُمٌّ", pro: "উম্মুন্", bangla: "মা, মূল", english: "mother, origin", count: 34, cat: "cat5" },
  { id: 550, arabic: "آلَاءِ", pro: "আ-লা-ই", bangla: "অনুগ্রহসমূহ", english: "favors, blessings", count: 34, cat: "cat5" },
  { id: 551, arabic: "فِتْنَةٌ", pro: "ফিত্‌নাহ্", bangla: "পরীক্ষা, বিপর্যয়", english: "trial, temptation", count: 34, cat: "cat5" },
  { id: 552, arabic: "مَعْرُوفٌ / مَعْرُوفَةٌ", pro: "মা'রূফ্ / মা'রূফাহ্", bangla: "সৎকাজ, ন্যায়, যথাবিধি", english: "good, kindness, fair", count: 34, cat: "cat5" },
  { id: 553, arabic: "مَيِّتٌ / أَمْوَاتٌ / مَوْتَىٰ", pro: "মাইয়্যিত্ / আম্‌ওয়া-ত্ / মাওতা", bangla: "মৃত, নির্জীব", english: "dead", count: 34, cat: "cat5" },
  { id: 554, arabic: "مَيْتَةٌ / مَيْتًا", pro: "মাইতাহ্ / মাইতা", bangla: "মৃত, নির্জীব", english: "carrion, dead (fem.)", count: 34, cat: "cat5" },
  { id: 555, arabic: "مُرْسَلٌ / مُرْسَلِينَ", pro: "মুরছাল্ / মুরছালীন্", bangla: "রাসূল, প্রেরিত, দূত", english: "messenger, sent", count: 34, cat: "cat5" },
  { id: 556, arabic: "مُرْسَلَاتٌ", pro: "মুরছালা-ত্", bangla: "রাসূল, প্রেরিত, দূত", english: "messengers (sent ones)", count: 34, cat: "cat5" },
  { id: 557, arabic: "مَرْيَمُ", pro: "মার্‌ইয়াম", bangla: "মারইয়াম (আ.)", english: "Maryam (Mary)", count: 34, cat: "cat5" },
  { id: 558, arabic: "نَصِيرٍ / أَنْصَارُ / أَنْصَارِي", pro: "নাছীর্ / আন্‌ছা-র্ / আন্‌ছা-রী", bangla: "সাহায্যকারী", english: "helper", count: 34, cat: "cat5" },
  { id: 559, arabic: "أَعْلَمُ", pro: "আ'লাম", bangla: "খুব জানেন, অধিক জ্ঞাত", english: "knows best", count: 33, cat: "cat5" },
  { id: 560, arabic: "شَمْسَ", pro: "শাম্‌ছ", bangla: "সূর্য", english: "sun", count: 33, cat: "cat5" },
  { id: 561, arabic: "فَرِيقٌ", pro: "ফারীক্", bangla: "একদল", english: "a group, party", count: 33, cat: "cat5" },
  { id: 562, arabic: "كَذِبَ", pro: "কাযিব্", bangla: "মিথ্যা", english: "lie, falsehood", count: 33, cat: "cat5" },
  { id: 563, arabic: "كَلَّا", pro: "কাল্লা", bangla: "কখনো না, সাবধান", english: "nay, never", count: 33, cat: "cat5" },
  { id: 564, arabic: "نَعَمْ / أَنْعَامٌ", pro: "না'আম / আন্‌আ-ম্", bangla: "গবাদি পশু, গৃহপালিত", english: "cattle, livestock", count: 33, cat: "cat5" },
  { id: 565, arabic: "عَاقِبَةُ", pro: "আ-কিবাহ্", bangla: "পরিণাম", english: "consequence, end", count: 32, cat: "cat5" },
  { id: 566, arabic: "كَبِيرٌ / كَبِيرَةٌ", pro: "কাবীর / কাবীরাহ্", bangla: "বড়, মহান", english: "great, big", count: 32, cat: "cat5" },
  { id: 567, arabic: "خَاسِرٌ / خَاسِرُونَ", pro: "খ-ছির্ / খ-ছিরূন্", bangla: "ক্ষতিগ্রস্ত", english: "loser", count: 32, cat: "cat5" },
  { id: 568, arabic: "زَكَاةَ", pro: "যাকা-ত", bangla: "যাকাত, পবিত্রতা", english: "zakat, purity", count: 32, cat: "cat5" },
  { id: 569, arabic: "بَصِيرٌ", pro: "বাছীর", bangla: "সর্বদ্রষ্টা, সব দেখেন", english: "All-Seeing", count: 31, cat: "cat5" },
  { id: 570, arabic: "حِينٍ", pro: "হীন", bangla: "নির্দিষ্ট সময়, যখন", english: "a time, period", count: 31, cat: "cat5" },
  { id: 571, arabic: "كَاذِبٌ / كَاذِبُونَ", pro: "কা-যিব্ / কা-যিবূন্", bangla: "মিথ্যাবাদী", english: "liar", count: 31, cat: "cat5" },
  { id: 572, arabic: "شَرٌّ", pro: "শার্‌রুন্", bangla: "খারাপ, অনিষ্ট, মন্দ, অকল্যাণ", english: "evil, harm", count: 30, cat: "cat5" },
  { id: 573, arabic: "حُكْمُ", pro: "হুক্‌মু", bangla: "নির্দেশ, বিধান, প্রজ্ঞা", english: "judgment, wisdom", count: 30, cat: "cat5" },
  { id: 574, arabic: "مَلَأٌ", pro: "মালা 'উ", bangla: "পরিষদবর্গ, প্রধান ব্যক্তিরা", english: "chiefs, council", count: 30, cat: "cat5" },
  { id: 575, arabic: "قُوَّةً", pro: "কুওয়াহ্", bangla: "শক্তি", english: "strength, power", count: 30, cat: "cat5" },
  { id: 576, arabic: "عَهْدُ", pro: "আহ্‌দু", bangla: "প্রতিশ্রুতি, চুক্তি, অঙ্গীকার", english: "covenant, promise", count: 29, cat: "cat5" },
  { id: 577, arabic: "عَرْشٌ / عُرُوشٍ", pro: "আর্‌শু / উরূশ", bangla: "আরশ, সিংহাসন, ছাদ", english: "throne, roof", count: 29, cat: "cat5" },
  { id: 578, arabic: "جُنْدٌ / جُنُودٌ", pro: "জুন্দুন্ / জুনূদ", bangla: "সৈন্যবাহিনী, দলবল", english: "army, forces", count: 29, cat: "cat5" },
  { id: 579, arabic: "كَأَنَّ", pro: "কাআন্না", bangla: "যেন", english: "as if", count: 29, cat: "cat5" },
  { id: 580, arabic: "نَبَأٌ / أَنْبَاءُ", pro: "নাবা 'উ / আম্‌বা-উ", bangla: "সংবাদ", english: "news, tidings", count: 29, cat: "cat5" },
  { id: 581, arabic: "رَجُلٌ", pro: "রজুল", bangla: "ব্যক্তি, পুরুষ", english: "man", count: 29, cat: "cat5" },
  { id: 582, arabic: "رِيحٌ", pro: "রীহ", bangla: "বাতাস, ঘ্রাণ", english: "wind, scent", count: 29, cat: "cat5" },
  { id: 583, arabic: "ذُرِّيَّةٌ / ذُرِّيَّاتٌ", pro: "যুর্‌রিই়্যাহ্ / যুর্‌রিই়্যা-ত", bangla: "সন্তান-সন্তুতি, বংশধর", english: "offspring, progeny", count: 28, cat: "cat5" },
  { id: 584, arabic: "أَشَدُّ", pro: "আশাদ্দু", bangla: "কঠোরতর, অধিকতর", english: "more severe", count: 28, cat: "cat5" },
  { id: 585, arabic: "أَبَدًا", pro: "আবাদান্", bangla: "চিরকাল, কখনও", english: "forever", count: 28, cat: "cat5" },
  { id: 586, arabic: "حَدِيثٌ / أَحَادِيثَ", pro: "হাদীছ / আহা-দীছ", bangla: "কথা, স্বপ্ন, সংবাদ, বৃত্তান্ত, কাহিনী, বাণী", english: "narration, hadith", count: 28, cat: "cat5" },
  { id: 587, arabic: "كَلِمَةٌ / كَلِمَاتٌ", pro: "কালিমাহ্ / কালিমা-ত", bangla: "কথা, বাণী", english: "word, statement", count: 28, cat: "cat5" },
  { id: 588, arabic: "كَرِيمٌ", pro: "কারীম", bangla: "সম্মানিত, মহান", english: "noble, generous", count: 28, cat: "cat5" },
  { id: 589, arabic: "مَغْفِرَةٌ", pro: "মাগ্‌ফিরাহ্", bangla: "ক্ষমা, মাফ", english: "forgiveness", count: 28, cat: "cat5" },
  { id: 590, arabic: "مَصِيرُ", pro: "মাছীর", bangla: "গন্তব্যস্থল, প্রত্যাবর্তন স্থল", english: "destination, return", count: 28, cat: "cat5" },
  { id: 591, arabic: "مَسْجِدٌ / مَسَاجِدُ", pro: "মাছ্‌জিদ্ / মাছা-জিদ্", bangla: "মসজিদ", english: "mosque", count: 28, cat: "cat5" },
  { id: 592, arabic: "رِجَالٌ", pro: "রিজা-ল", bangla: "পুরুষ, ব্যক্তি, পায়ে হাঁটা ব্যক্তি", english: "men", count: 28, cat: "cat5" },
  { id: 593, arabic: "سِحْرُ", pro: "ছিহ্‌রুন্", bangla: "জাদু", english: "magic", count: 28, cat: "cat5" },
  { id: 594, arabic: "أَنَّىٰ", pro: "আন্না", bangla: "কোথায়, কীভাবে, যেভাবে, যখন", english: "where, how", count: 27, cat: "cat5" },
  { id: 595, arabic: "بَابٌ / أَبْوَابُ", pro: "বা-ব্ / আব্‌ ওয়া-ব্", bangla: "দরজা", english: "door, gate", count: 27, cat: "cat5" },
  { id: 596, arabic: "غَافِلٍ / غَافِلَاتٍ", pro: "গ-ফিল্ / গ-ফিলা-ত্", bangla: "উদাসীন, অমনোযোগী", english: "heedless", count: 27, cat: "cat5" },
  { id: 597, arabic: "لُوطٌ", pro: "লূত", bangla: "লুত (আ.)", english: "Lut (Lot)", count: 27, cat: "cat5" },
  { id: 598, arabic: "مُنَافِقُونَ / مُنَافِقَاتٌ", pro: "মুনা-ফিকূন্ / মুনা-ফিকা-ত্", bangla: "মুনাফিক", english: "hypocrites", count: 27, cat: "cat5" },
  { id: 599, arabic: "قَمَرُ", pro: "কমার", bangla: "চাঁদ", english: "moon", count: 27, cat: "cat5" },
  { id: 600, arabic: "يُوسُفُ", pro: "ইঊছুফ", bangla: "ইউসুফ (আ.)", english: "Yusuf (Joseph)", count: 27, cat: "cat5" },
  { id: 601, arabic: "امْرَأَةٌ / امْرَأَتُ", pro: "ইম্‌র আহ্ / ইম্‌র আত্", bangla: "স্ত্রী, নারী", english: "wife, woman", count: 26, cat: "cat5" },
  { id: 602, arabic: "أَجْمَعِينَ", pro: "আজ্‌মা'ঈন্", bangla: "সকলে, একত্রে", english: "all together", count: 26, cat: "cat5" },
  { id: 603, arabic: "آلُ", pro: "আ-লু", bangla: "সম্প্রদায়, বংশধর, পরিবার", english: "family, followers", count: 26, cat: "cat5" },
  { id: 604, arabic: "بَاطِلُ", pro: "বা-তিল্", bangla: "অর্থহীন, অন্যায়, মিথ্যা", english: "falsehood, vain", count: 26, cat: "cat5" },
  { id: 605, arabic: "جَحِيمٌ", pro: "জাহীম", bangla: "জাহান্নাম", english: "Hellfire", count: 26, cat: "cat5" },
  { id: 606, arabic: "كَيْدَ", pro: "কাইদা", bangla: "কৌশল, ষড়যন্ত্র, চক্রান্ত", english: "plot, scheme", count: 26, cat: "cat5" },
  { id: 607, arabic: "مَاذَا", pro: "মা-যা", bangla: "কী", english: "what", count: 26, cat: "cat5" },
  { id: 608, arabic: "سَوَاءٌ", pro: "ছা ওয়া-উন্", bangla: "সমান, সরল", english: "equal, alike", count: 26, cat: "cat5" },
  { id: 609, arabic: "ثَمُودُ", pro: "ছামূদ", bangla: "সামুদ", english: "Thamud", count: 26, cat: "cat5" },
  { id: 610, arabic: "خَوْفٌ", pro: "খওফুন্", bangla: "ভয়", english: "fear", count: 26, cat: "cat5" },
  { id: 611, arabic: "آدَمُ", pro: "আ-দাম", bangla: "আদম (আ.)", english: "Adam", count: 25, cat: "cat5" },
  { id: 612, arabic: "بَأْسٌ", pro: "বা'ছুন্", bangla: "শাস্তি, শক্তি, যুদ্ধ, সংগ্রাম", english: "might, punishment, war", count: 25, cat: "cat5" },
  { id: 613, arabic: "عِيسَى", pro: "ঈছা", bangla: "ঈসা (আ.)", english: "Isa (Jesus)", count: 25, cat: "cat5" },
  { id: 614, arabic: "فَوْقَ", pro: "ফাওকা", bangla: "ওপরে", english: "above, over", count: 25, cat: "cat5" },
  { id: 615, arabic: "حَسَنَةٌ", pro: "হাছানাহ্", bangla: "কল্যাণ, ভালো", english: "good deed, blessing", count: 25, cat: "cat5" },
  { id: 616, arabic: "جُنَاحٌ", pro: "জুনাহ্", bangla: "পাপ, গুনাহ", english: "sin, blame", count: 25, cat: "cat5" },
  { id: 617, arabic: "لِسَانُ / أَلْسِنَتُ", pro: "লিছা-নু / আল্‌ছিনাত্", bangla: "ভাষা, জিহ্বা", english: "tongue, language", count: 25, cat: "cat5" },
  { id: 618, arabic: "مَكَانٍ", pro: "মাকা-ন্", bangla: "স্থান, মর্যাদা, অবস্থান", english: "place, position", count: 25, cat: "cat5" },
  { id: 619, arabic: "مِيثَاقٌ", pro: "মীছা-ক্", bangla: "প্রতিশ্রুতি, অঙ্গীকার, চুক্তি", english: "covenant, pact", count: 25, cat: "cat5" },
  { id: 620, arabic: "إِيَّا", pro: "ইইয়া", bangla: "কেবল, শুধু", english: "only", count: 24, cat: "cat5" },
  { id: 621, arabic: "أُنْثَىٰ", pro: "উন্‌ছা", bangla: "নারী, স্ত্রী, কন্যা", english: "female", count: 24, cat: "cat5" },
  { id: 622, arabic: "عَادٌ", pro: "আদ", bangla: "আদ", english: "Aad (tribe)", count: 24, cat: "cat5" },
  { id: 623, arabic: "فَاسِقٌ / فَاسِقُونَ", pro: "ফা-ছিক্ / ফা-ছিকূন্", bangla: "সত্যত্যাগী", english: "defiantly disobedient", count: 24, cat: "cat5" },
  { id: 624, arabic: "لِقَاءَ", pro: "লিকা-আ", bangla: "সাক্ষাৎ", english: "meeting", count: 24, cat: "cat5" },
  { id: 625, arabic: "مُسْلِمٌ / مُسْلِمُونَ", pro: "মুছ্‌লিম / মুছ্‌লিমূন্", bangla: "আত্মসমর্পণকারী পুরুষ", english: "Muslim (man/men)", count: 24, cat: "cat5" },
  { id: 626, arabic: "مُسْلِمَةٌ / مُسْلِمَاتٌ", pro: "মুছ্‌লিমাহ্ / মুছ্‌লিমাত্", bangla: "আত্মসমর্পণকারী নারী", english: "Muslim (woman/women)", count: 24, cat: "cat5" },
  { id: 627, arabic: "طَعَامٌ / طُعْمُ", pro: "ত'আ-ম / ত'মু", bangla: "খাদ্য", english: "food", count: 24, cat: "cat5" },
  { id: 628, arabic: "وَاحِدٌ / وَاحِدَةٌ", pro: "ওয়া-হিদ্ / ওয়া-হিদাহ্", bangla: "এক, প্রত্যেক", english: "one, single", count: 24, cat: "cat5" },
  { id: 629, arabic: "وَكِيلٌ", pro: "ওয়াকীল", bangla: "অভিভাবক, ভরসার স্থল, কর্মবিধায়ক", english: "trustee, disposer of affairs", count: 24, cat: "cat5" },
  { id: 630, arabic: "ذِكْرَىٰ", pro: "যিক্‌রা", bangla: "উপদেশ, স্মরণ", english: "reminder", count: 23, cat: "cat5" },
  { id: 631, arabic: "شَهَادَةٌ / شَهَادَاتٌ", pro: "শাহা-দাহ্ / শাহা-দাত্", bangla: "সাক্ষ্য, প্রকাশ্য", english: "testimony, witness", count: 23, cat: "cat5" },
  { id: 632, arabic: "فُلْكٌ", pro: "ফুল্‌কা", bangla: "নৌকা", english: "ship, ark", count: 23, cat: "cat5" },
  { id: 633, arabic: "حَيٌّ / أَحْيَاءُ", pro: "হাই়্‌উ / আহ্ ইয়া-উন্", bangla: "জীবন্ত, চিরঞ্জীব", english: "living", count: 23, cat: "cat5" },
  { id: 634, arabic: "مُسْتَقِيمٌ", pro: "মুছ্‌তাক্বীম", bangla: "সরল সঠিক", english: "straight", count: 23, cat: "cat5" },
  { id: 635, arabic: "قَرْنٍ / قُرُونَ", pro: "কর্‌নিন্ / কুরূন্", bangla: "মানবগোষ্ঠী, জাতি", english: "generation", count: 23, cat: "cat5" },
  { id: 636, arabic: "طَائِفَةٌ", pro: "ত-ইফাহ্", bangla: "দল", english: "group, party", count: 23, cat: "cat5" },
  { id: 637, arabic: "خَبِيرٌ", pro: "খবীর", bangla: "সর্বজ্ঞ, খুব অভিহিত", english: "All-Aware", count: 23, cat: "cat5" },
  { id: 638, arabic: "إِمَّا", pro: "ইম্মা", bangla: "হয়, না হয়, যদি", english: "either, if", count: 22, cat: "cat5" },
  { id: 639, arabic: "بَلَىٰ", pro: "বালা", bangla: "হাঁ, অবশ্যই", english: "yes, certainly", count: 22, cat: "cat5" },
  { id: 640, arabic: "دُعَاءُ", pro: "দু'আ", bangla: "দুআ, আহ্বান, প্রার্থনা", english: "supplication, prayer", count: 22, cat: "cat5" },
  { id: 641, arabic: "جِنُّ", pro: "জিন্নু", bangla: "জিন সম্প্রদায়", english: "jinn", count: 22, cat: "cat5" },
  { id: 642, arabic: "مَأْوَىٰ", pro: "মা'ওয়া", bangla: "বাসস্থান, ঠিকানা", english: "abode, refuge", count: 22, cat: "cat5" },
  { id: 643, arabic: "مِسْكِينٌ / مَسَاكِينُ", pro: "মিছ্‌কীন্ / মাছা-কীন্", bangla: "অভাবী, নিঃস্ব, দরিদ্র", english: "poor, needy", count: 22, cat: "cat5" },
  { id: 644, arabic: "نَصْرُ", pro: "নাছ্‌রু", bangla: "সাহায্য, বিজয়", english: "help, victory", count: 22, cat: "cat5" },
  { id: 645, arabic: "سَاحِرٌ / سَحَرَةٌ", pro: "ছা-হির্ / ছাহা রহ্", bangla: "জাদুকর", english: "magician", count: 22, cat: "cat5" },
  { id: 646, arabic: "سَبْعٌ / سَبْعَةٌ", pro: "ছাব্'উন্ / ছাব্'আহ্", bangla: "সাত", english: "seven", count: 22, cat: "cat5" },
  { id: 647, arabic: "سَمْعَ", pro: "ছাম্'আ", bangla: "কান, শ্রবণশক্তি", english: "hearing", count: 22, cat: "cat5" },
  { id: 648, arabic: "ظُلُمَاتٍ", pro: "যুলুমা-ত্", bangla: "অন্ধকারসমূহ", english: "darknesses", count: 22, cat: "cat5" },
  { id: 649, arabic: "شَهْرٌ / أَشْهُرُ", pro: "শাহ্‌রুন্ / আশ্‌হুর্", bangla: "মাস", english: "month", count: 21, cat: "cat5" },
  { id: 650, arabic: "بَرٌّ", pro: "বার্‌রু", bangla: "স্থলভাগ, অনুগ্রহকারী", english: "land, righteous", count: 21, cat: "cat5" },
  { id: 651, arabic: "أَبْرَارَ", pro: "আব্‌রা-র্", bangla: "অনুগ্রহকারী", english: "the righteous", count: 21, cat: "cat5" },
  { id: 652, arabic: "مُكَذِّبٌ / مُكَذِّبِينَ", pro: "মুকায্‌যিব্ / মুকায্‌যিবীন্", bangla: "মিথ্যারোপকারী, সত্য অমান্যকারী", english: "denier", count: 21, cat: "cat5" },
  { id: 653, arabic: "مُفْسِدٌ / مُفْسِدُونَ", pro: "মুফ্‌ছিদ্ / মুফ্‌ছিদূন্", bangla: "বিপর্যয় সৃষ্টিকারী", english: "corrupter", count: 21, cat: "cat5" },
  { id: 654, arabic: "نَصِيبٌ", pro: "নাছীব", bangla: "অংশ", english: "share, portion", count: 21, cat: "cat5" },
  { id: 655, arabic: "رُوحُ", pro: "রূহ", bangla: "রুহ, আত্মা", english: "spirit, soul", count: 21, cat: "cat5" },
  { id: 656, arabic: "طَيِّبَةٌ / طَيِّبَاتٍ", pro: "তইয়্যিবাহ্ / তইয়্যিবা-ত্", bangla: "পবিত্র, উত্তম", english: "good, pure", count: 21, cat: "cat5" },
  { id: 657, arabic: "طَيِّبٌ", pro: "তাইয়্যিব", bangla: "পবিত্র, উত্তম", english: "good, pure", count: 21, cat: "cat5" },
  { id: 658, arabic: "يَتِيمَ / يَتَامَىٰ", pro: "ইয়াতীম / ইয়াতা-মা", bangla: "পিতৃহীন, ইয়াতীম", english: "orphan", count: 21, cat: "cat5" },
  { id: 659, arabic: "ظَنُّ", pro: "যন্নু", bangla: "অনুমান, ধারণা", english: "assumption, suspicion", count: 21, cat: "cat5" },
  { id: 660, arabic: "بَعِيدٌ", pro: "বা'ঈদ", bangla: "সুদূর, দূরবর্তী", english: "far, distant", count: 20, cat: "cat5" },
  { id: 661, arabic: "عِقَابِ", pro: "ই ক্ব-ব", bangla: "শাস্তিদান", english: "punishment", count: 20, cat: "cat5" },
  { id: 662, arabic: "غَنِيٌّ / أَغْنِيَاءُ", pro: "গনিইয়ুন্ / আগ্‌নিয়া-উ", bangla: "অভাবমুক্ত, ধনী", english: "rich, self-sufficient", count: 20, cat: "cat5" },
  { id: 663, arabic: "هَارُونُ", pro: "হা-রূন্", bangla: "হারূন (আ.)", english: "Harun (Aaron)", count: 20, cat: "cat5" },
  { id: 664, arabic: "حَسَنٍ / حِسَانٌ", pro: "হাছান্ / হিছা-ন্", bangla: "উত্তম, উৎকৃষ্ট", english: "good, excellent", count: 20, cat: "cat5" },
  { id: 665, arabic: "حِكْمَةٌ", pro: "হিক্‌মাহ্", bangla: "প্রজ্ঞা", english: "wisdom", count: 20, cat: "cat5" },
  { id: 666, arabic: "حِزْبُ / أَحْزَابُ", pro: "হিয্‌বু / আহ্‌যা-ব্", bangla: "দল", english: "party, group", count: 20, cat: "cat5" },
  { id: 667, arabic: "كَمْ", pro: "কাম", bangla: "কত", english: "how much/many", count: 20, cat: "cat5" },
  { id: 668, arabic: "لَدَىٰ", pro: "লাদাই়", bangla: "কাছে", english: "with, near", count: 20, cat: "cat5" },
  { id: 669, arabic: "ظُلْمٍ / ظَلُومٍ", pro: "যুল্‌ম্ / যলূম", bangla: "অন্যায়, অত্যাচার, সীমালঙ্ঘন", english: "injustice, wrongdoing", count: 20, cat: "cat5" },
  { id: 670, arabic: "شَاهِدٌ / شُهُودٌ / أَشْهَادُ", pro: "শা-হিদ্ / শুহূদ্ / আশ্‌হা-দ্", bangla: "সাক্ষী, প্রত্যক্ষদর্শী", english: "witness", count: 19, cat: "cat5" },
  { id: 671, arabic: "شَاهِدِينَ", pro: "শা-হিদীন্", bangla: "সাক্ষী, প্রত্যক্ষদর্শী", english: "witnesses", count: 19, cat: "cat5" },
  { id: 672, arabic: "شَجَرٌ / شَجَرَةٌ", pro: "শাজারুন্ / শাজারহ্", bangla: "গাছ", english: "tree", count: 19, cat: "cat5" },
  { id: 673, arabic: "ضُرٌّ", pro: "দুর্‌রুন্", bangla: "দুঃখ-কষ্ট, বিপদ", english: "harm, adversity", count: 19, cat: "cat5" },
  { id: 674, arabic: "فَوْزُ", pro: "ফাওযু", bangla: "সাফল্য", english: "success, triumph", count: 19, cat: "cat5" },
  { id: 675, arabic: "مُعْرِضُونَ", pro: "মু'রিদূন্", bangla: "বিমুখ, উপেক্ষাকারী", english: "turning away", count: 19, cat: "cat5" },
  { id: 676, arabic: "مَكْرُ", pro: "মাক্‌রুন্", bangla: "ষড়যন্ত্র, কৌশল, পরিকল্পনা", english: "plot, scheme", count: 19, cat: "cat5" },
  { id: 677, arabic: "مَرَّةٍ", pro: "মার্‌রাহ্", bangla: "একবার", english: "one time", count: 19, cat: "cat5" },
  { id: 678, arabic: "صَابِرِينَ / صَابِرَاتٌ", pro: "স-বিরীন্ / স-বি র-ত্", bangla: "ধৈর্যশীল", english: "patient", count: 19, cat: "cat5" },
  { id: 679, arabic: "طَيْرُ", pro: "তইরু", bangla: "পাখি", english: "bird", count: 19, cat: "cat5" },
  { id: 680, arabic: "زِينَةٌ", pro: "যীনাহ্", bangla: "শোভা, সৌন্দর্য, চাকচিক্য", english: "adornment, beauty", count: 19, cat: "cat5" },
  { id: 681, arabic: "ذَا", pro: "যা", bangla: "অধিকারী, সম্পন্ন, বিশিষ্ট", english: "possessor of", count: 18, cat: "cat5" },
  { id: 682, arabic: "ذَكَرَ / ذُكُورَ / ذُكْرَانَ", pro: "যাকার / যুকূর / যুক্‌রা-ন্", bangla: "পুরুষ, ছেলে", english: "male", count: 18, cat: "cat5" },
  { id: 683, arabic: "إِذًا", pro: "ইযান্", bangla: "যখন, তখন, তাহলে, অতঃপর", english: "then, in that case", count: 18, cat: "cat5" },
  { id: 684, arabic: "إِنْسُ", pro: "ইন্‌ছু", bangla: "মানুষ", english: "mankind", count: 18, cat: "cat5" },
  { id: 685, arabic: "أَعْمَىٰ / عُمْيٌ", pro: "আ'মা / উম্‌য়ুন্", bangla: "অন্ধ", english: "blind", count: 18, cat: "cat5" },
  { id: 686, arabic: "أُذُنٌ / آذَانٌ", pro: "উযুন্ / আযা-ন্", bangla: "কান", english: "ear", count: 18, cat: "cat5" },
  { id: 687, arabic: "دَابَّةٌ / دَوَابِّ", pro: "দাব্বাহ্ / দা ওয়া-ব্বি", bangla: "প্রাণী, বিচরণশীল জীব", english: "creature, beast", count: 18, cat: "cat5" },
  { id: 688, arabic: "دَرَجَةٌ / دَرَجَاتٌ", pro: "দার্‌জাহ্ / দার্‌জা-ত্", bangla: "মর্যাদা", english: "rank, degree", count: 18, cat: "cat5" },
  { id: 689, arabic: "دُبُرٍ / أَدْبَارَ", pro: "দুবুর্ / আদ্‌বা-র্", bangla: "পেছন দিক, পিঠ", english: "back, rear", count: 18, cat: "cat5" },
  { id: 690, arabic: "عَالِمُ", pro: "'আ-লিম্", bangla: "জ্ঞানী, খুব অভিহিত", english: "knower", count: 18, cat: "cat5" },
  { id: 691, arabic: "مُؤْمِنَاتٍ", pro: "মু'মিনা-ত্", bangla: "মু'মিন নারী", english: "believing women", count: 18, cat: "cat5" },
  { id: 692, arabic: "مَوْلَىٰ", pro: "মাওলা", bangla: "অভিভাবক, বন্ধু, মালিক", english: "protector, master", count: 18, cat: "cat5" },
  { id: 693, arabic: "مُنْكَرَ", pro: "মুন্‌কার", bangla: "মন্দ কাজ, অন্যায় কাজ, অপরিচিত কাজ", english: "wrong, evil deed", count: 18, cat: "cat5" },
  { id: 694, arabic: "رَأْسُ", pro: "র'ছুন্", bangla: "মাথা", english: "head", count: 18, cat: "cat5" },
  { id: 695, arabic: "رَيْبَ", pro: "রইবা", bangla: "সন্দেহ", english: "doubt", count: 18, cat: "cat5" },
  { id: 696, arabic: "سَاجِدٌ / سَاجِدِينَ", pro: "ছা-জিদ্ / ছা-জিদীন্", bangla: "সিজদাকারী", english: "prostrating", count: 18, cat: "cat5" },
  { id: 697, arabic: "تَوْرَاةُ", pro: "তাওরা-হ্", bangla: "তাওরাত", english: "the Torah", count: 18, cat: "cat5" },
  { id: 698, arabic: "إِسْحَاقَ", pro: "ইছ্‌হা-ক্", bangla: "ইসহাক (আ.)", english: "Ishaq (Isaac)", count: 17, cat: "cat5" },
  { id: 699, arabic: "أَهْوَاءَ", pro: "আহ্ ওয়া-আ", bangla: "খেয়ালখুশি", english: "desires, whims", count: 17, cat: "cat5" },
  { id: 700, arabic: "أَقْرَبُ / أَقْرَبُونَ", pro: "আক্‌রব্ / আক্‌র বূন্", bangla: "আত্মীয়-স্বজন, নিকটতর", english: "closer relatives, nearer", count: 17, cat: "cat5" },
  { id: 701, arabic: "بَنَاتُ", pro: "বানা-ত্", bangla: "কন্যা", english: "daughters", count: 17, cat: "cat5" },
  { id: 702, arabic: "بَطْنٍ / بُطُونِ", pro: "বাত্‌নি / বুতূনি", bangla: "পেট", english: "belly, womb", count: 17, cat: "cat5" },
  { id: 703, arabic: "فَاحِشَةٌ / فَوَاحِشُ", pro: "ফা-হিশাহ্ / ফা ওয়া-হিশ", bangla: "অশ্লীলতা, ব্যভিচার", english: "indecency, immorality", count: 17, cat: "cat5" },
  { id: 704, arabic: "حَرَامٌ / حُرُمٌ", pro: "হা র-ম্ / হুরুম্", bangla: "নিষিদ্ধ, পবিত্র, সম্মানিত", english: "forbidden, sacred", count: 17, cat: "cat5" },
  { id: 705, arabic: "لَدُنْ", pro: "লাদুন্", bangla: "নিকটে, পক্ষ থেকে", english: "from (Him), near", count: 17, cat: "cat5" },
  { id: 706, arabic: "مُهْتَدِ / مُهْتَدُونَ", pro: "মুহ্‌তাদী / মুহ্‌তাদূন্", bangla: "সৎপথ প্রাপ্ত", english: "rightly guided", count: 17, cat: "cat5" },
  { id: 707, arabic: "نَعِيمٌ", pro: "না'ঈম", bangla: "সুখকর, আনন্দ, স্বাচ্ছন্দ্য", english: "bliss, delight", count: 19, cat: "cat5" },
  { id: 708, arabic: "قَائِمٌ / قَائِمُونَ", pro: "ক-ইম্ / ক-ইমূন্", bangla: "দণ্ডায়মান, দাঁড়ানো অবস্থা", english: "standing", count: 19, cat: "cat5" },
  { id: 709, arabic: "قَائِمَةٌ", pro: "ক-ইমাহ্", bangla: "দণ্ডায়মান, দাঁড়ানো অবস্থা", english: "standing (fem.)", count: 1, cat: "cat5" },
  { id: 710, arabic: "سُلَيْمَانُ", pro: "ছুলাইমা-ন্", bangla: "সুলাইমান (আ.)", english: "Sulaiman (Solomon)", count: 17, cat: "cat5" },
  { id: 711, arabic: "تَأْوِيلُ", pro: "তা'উইল", bangla: "ব্যাখ্যা, পরিণাম, তাৎপর্য", english: "interpretation, outcome", count: 17, cat: "cat5" },
  { id: 712, arabic: "تَقْوَىٰ", pro: "তাক্বওয়া", bangla: "তাকওয়া, আল্লাহভীরু", english: "God-consciousness, piety", count: 17, cat: "cat5" },
  { id: 713, arabic: "تُرَابُ", pro: "তুরা-ব্", bangla: "মাটি", english: "dust, soil", count: 17, cat: "cat5" },
  { id: 714, arabic: "خَلْفُ", pro: "খল্‌ফুন্", bangla: "পেছনে, পরে", english: "behind, after", count: 17, cat: "cat5" },
  { id: 715, arabic: "أَلْبَابِ", pro: "আল্‌বাব", bangla: "বোধশক্তি, বিবেক, জ্ঞান-বুদ্ধি", english: "understanding, intellect", count: 16, cat: "cat5" },
  { id: 716, arabic: "أَظْلَمُ", pro: "আজ্‌লামু", bangla: "বড় সীমালঙ্ঘনকারী", english: "greater wrongdoer", count: 16, cat: "cat5" },
  { id: 717, arabic: "دَاوُودُ", pro: "দা-ঊদ", bangla: "দাউদ (আ.)", english: "Dawud (David)", count: 16, cat: "cat5" },
  { id: 718, arabic: "فُؤَادُ", pro: "ফুআ-দ", bangla: "অন্তর, হৃদয়", english: "heart", count: 16, cat: "cat5" },
  { id: 719, arabic: "حَمِيدٌ", pro: "হামীদ", bangla: "প্রশংসিত", english: "Praiseworthy", count: 16, cat: "cat5" },
  { id: 720, arabic: "حَيْثُ", pro: "হাইছু", bangla: "যেখানে", english: "where, wherever", count: 16, cat: "cat5" },
  { id: 721, arabic: "مُسَمًّى", pro: "মুছাম্মা", bangla: "নির্দিষ্ট, নির্ধারিত", english: "specified, appointed", count: 16, cat: "cat5" },
  { id: 722, arabic: "مَرْجِعُ", pro: "মার্‌জি'উ", bangla: "প্রত্যাবর্তন", english: "return", count: 16, cat: "cat5" },
  { id: 723, arabic: "مِيزَانَ / مَوَازِينُ", pro: "মীযা-ন্ / মা ওয়া-যী-ন্", bangla: "পাল্লা, মানদণ্ড", english: "scale, balance", count: 16, cat: "cat5" },
  { id: 724, arabic: "قُرْبَىٰ", pro: "কুরবা", bangla: "আত্মীয়, নৈকট্য", english: "kinship, nearness", count: 16, cat: "cat5" },
  { id: 725, arabic: "سَعِيرِ", pro: "ছা'ঈর", bangla: "জ্বলন্ত আগুন, জাহান্নাম", english: "blazing fire", count: 16, cat: "cat5" },
  { id: 726, arabic: "سُنَّةُ / سُنَنَ", pro: "ছুন্নাহ্ / ছুনান্", bangla: "রীতিনীতি, বিধান", english: "way, practice", count: 16, cat: "cat5" },
  { id: 727, arabic: "ثَمَرَاتُ", pro: "ছামা র-ত্", bangla: "ফলমূল", english: "fruits", count: 16, cat: "cat5" },
  { id: 728, arabic: "يَعْقُوبُ", pro: "ইয়া'কূব", bangla: "ইয়াকুব (আ.)", english: "Ya'qub (Jacob)", count: 16, cat: "cat5" },
  { id: 729, arabic: "شَاكٍّ", pro: "শাক্কিন্", bangla: "সন্দেহ", english: "doubt", count: 15, cat: "cat5" },
  { id: 730, arabic: "بَلَاغٌ", pro: "বালা-গ্", bangla: "বার্তা, পৌঁছান, প্রচার", english: "message, conveyance", count: 15, cat: "cat5" },
  { id: 731, arabic: "بُشْرَىٰ", pro: "বুশরা", bangla: "সুসংবাদ", english: "glad tidings", count: 15, cat: "cat5" },
  { id: 732, arabic: "كُلَّمَا", pro: "কুল্লামা", bangla: "যখনই", english: "whenever", count: 15, cat: "cat5" },
  { id: 733, arabic: "مِلَّةَ", pro: "মিল্লাহ্", bangla: "দীন, ধর্ম, আদর্শ, জাতি", english: "religion, creed", count: 15, cat: "cat5" },
  { id: 734, arabic: "مُنْذِرٌ / مُنْذِرِينَ", pro: "মুন্‌যির্ / মুন্‌যিরীন্", bangla: "সতর্ককারী", english: "warner", count: 15, cat: "cat5" },
  { id: 735, arabic: "مُصَدِّقٌ / مُصَدِّقِينَ", pro: "মু ছদ্দিক্ / মু ছদ্দিকীন্", bangla: "সত্যায়নকারী, সমর্থনকারী", english: "confirmer", count: 15, cat: "cat5" },
  { id: 736, arabic: "نَصَارَىٰ", pro: "না ছ-রা", bangla: "খ্রিষ্টান", english: "Christians", count: 15, cat: "cat5" },
  { id: 737, arabic: "قَرِيبٌ", pro: "করীব", bangla: "নিকটে, আসন্ন", english: "near", count: 15, cat: "cat5" },
  { id: 738, arabic: "قِسْطِ", pro: "কিছ্‌তি", bangla: "ন্যায়নীতি", english: "justice, equity", count: 15, cat: "cat5" },
  { id: 739, arabic: "رِجْلِ / أَرْجُلِ", pro: "রিজ্‌লি / আর্‌জুল", bangla: "পা", english: "foot, leg", count: 15, cat: "cat5" },
  { id: 740, arabic: "صَبْرُ", pro: "সব্‌র", bangla: "ধৈর্য", english: "patience", count: 15, cat: "cat5" },
  { id: 741, arabic: "تَنْزِيلُ", pro: "তান্‌যীল", bangla: "অবতরণ", english: "revelation, sending down", count: 15, cat: "cat5" },
  { id: 742, arabic: "ظَهْرَ / ظُهُورُ", pro: "জহ্‌রা / জুহুর্", bangla: "পিঠ", english: "back", count: 15, cat: "cat5" },
  { id: 743, arabic: "ابْتِغَاءَ", pro: "ইব্‌তি গ-আ", bangla: "সন্ধানে, উদ্দেশ্যে", english: "seeking", count: 14, cat: "cat5" },
  { id: 744, arabic: "أَلْفٌ / أُلُوفٌ", pro: "আল্‌ফুন্ / উলূ-ফুন্", bangla: "হাজার", english: "thousand", count: 14, cat: "cat5" },
  { id: 745, arabic: "أَمِينٌ", pro: "আমীন", bangla: "বিশ্বস্ত, নিরাপদ", english: "trustworthy, safe", count: 14, cat: "cat5" },
  { id: 746, arabic: "أَثَرٍ / آثَارِ", pro: "আছার্ / আ-ছা-র্", bangla: "প্রভাব, পদচিহ্ন", english: "trace, effect", count: 14, cat: "cat5" },
  { id: 747, arabic: "أُخْتُ / أَخَوَاتِ", pro: "উখ্‌তুন্ / আখ্ ওয়া-ত্", bangla: "বোন", english: "sister", count: 14, cat: "cat5" },
  { id: 748, arabic: "شَاكِرٌ / شَاكِرِينَ", pro: "শা-কির্ / শা-কিরীন্", bangla: "কৃতজ্ঞ", english: "grateful", count: 14, cat: "cat5" },
  { id: 749, arabic: "بَلَدُ / بِلَادِ", pro: "বালাদ্ / বিলা-দ্", bangla: "নগর, দেশ, ভূখণ্ড", english: "town, land", count: 14, cat: "cat5" },
  { id: 750, arabic: "عَدْلٌ", pro: "আদ্‌লুন্", bangla: "ন্যায্য, বিনিময়, সমতুল্য", english: "justice, equivalent", count: 14, cat: "cat5" },
  { id: 751, arabic: "غَضَبٌ / غَضْبَانَ", pro: "গ দব্ / গদ্‌বা-ন্", bangla: "অভিশাপ, রাগ", english: "wrath, anger", count: 14, cat: "cat5" },
  { id: 752, arabic: "حَمِيمٌ", pro: "হামীম", bangla: "ফুটন্ত পানি, অন্তরঙ্গ বন্ধু", english: "boiling water, close friend", count: 14, cat: "cat5" },
  { id: 753, arabic: "حَرَجٌ", pro: "হা রজ্", bangla: "অপরাধ, দোষ, সংকীর্ণ", english: "distress, blame", count: 14, cat: "cat5" },
  { id: 754, arabic: "حُدُودُ", pro: "হুদূদ", bangla: "সীমারেখা", english: "limits, boundaries", count: 14, cat: "cat5" },
  { id: 755, arabic: "كَلِمَاتُ", pro: "কালিমা-ত্", bangla: "বাণী, বাক্য", english: "words", count: 14, cat: "cat5" },
  { id: 756, arabic: "لَعْنَةُ / لَعْنًا", pro: "লা'নাহ্ / লা'নান্", bangla: "অভিশাপ", english: "curse", count: 14, cat: "cat5" },
  { id: 757, arabic: "لَيْتَ", pro: "লাইতা", bangla: "হায় আফসোস", english: "would that, if only", count: 14, cat: "cat5" },

//--------------//

  { id: 758, arabic: "أَنْعَمَ", pro: "আন্‌'আমা", bangla: "নিয়ামত দেওয়া", english: "to bestow favor", count: 17, cat: "cat6" },
  { id: 759, arabic: "وَدَّ", pro: "ওয়াদ্দা", bangla: "চাওয়া, কামনা করা", english: "to wish, desire", count: 17, cat: "cat6" },
  { id: 760, arabic: "أَفَكَ", pro: "আফাকা", bangla: "ভুল পথে ফিরে যাওয়া, মিথ্যা সৃষ্টি করা", english: "to turn away (from truth), to fabricate falsehood", count: 16, cat: "cat6" },
  { id: 761, arabic: "بَسَطَ", pro: "বাছাতা", bangla: "প্রশস্ত করা, সম্প্রসারিত করা", english: "to extend, to spread out", count: 16, cat: "cat6" },
  { id: 762, arabic: "أَتَمَّ", pro: "আতাম্মা", bangla: "পূর্ণ করা", english: "to complete, perfect", count: 16, cat: "cat6" },
  { id: 763, arabic: "خَسِرَ", pro: "খছিরা", bangla: "ক্ষতিগ্রস্ত হওয়া/করা", english: "to lose, to cause loss", count: 16, cat: "cat6" },
  { id: 764, arabic: "اِسْتَمَعَ", pro: "ইছ্‌তামা'আ", bangla: "শোনা", english: "to listen", count: 16, cat: "cat6" },
  { id: 765, arabic: "سَارَ", pro: "ছারা", bangla: "ভ্রমণ করা, চলা", english: "to travel, to move", count: 16, cat: "cat6" },
  { id: 766, arabic: "فَتَحَ", pro: "ফাতাহা", bangla: "প্রকাশ করা, মীমাংসা করা, বিজয় দেওয়া", english: "to open, to judge, to grant victory", count: 16, cat: "cat6" },
  { id: 767, arabic: "فَرِحَ", pro: "ফারিহা", bangla: "খুশি হওয়া, আনন্দ করা, উৎফুল্ল হওয়া", english: "to be happy, to rejoice", count: 16, cat: "cat6" },
  { id: 768, arabic: "قَدَّرَ", pro: "ক্বদ্দারা", bangla: "নির্ধারণ করা, সিদ্ধান্ত নেওয়া", english: "to determine, decree", count: 16, cat: "cat6" },
  { id: 769, arabic: "قَرَأَ", pro: "ক্বরআ", bangla: "পাঠ করা, পড়া", english: "to read, recite", count: 16, cat: "cat6" },
  { id: 770, arabic: "مَنَّ", pro: "মান্না", bangla: "অনুগ্রহ করা", english: "to bestow favor", count: 16, cat: "cat6" },
  { id: 771, arabic: "أَنْۢبَتَ", pro: "আম্বাতা", bangla: "উৎপন্ন করা, উদ্‌গত করা", english: "to cause to grow, sprout", count: 16, cat: "cat6" },
  { id: 772, arabic: "اِنْتَهَىٰ", pro: "ইন্তাহা", bangla: "বিরত হওয়া/থাকা", english: "to desist, refrain", count: 16, cat: "cat6" },
  { id: 773, arabic: "هَاجَرَ", pro: "হাজারা", bangla: "হিজরত করা", english: "to migrate", count: 16, cat: "cat6" },
  { id: 774, arabic: "وَقَىٰ", pro: "ওয়াক্বা", bangla: "রক্ষা করা", english: "to protect, guard", count: 16, cat: "cat6" },
  { id: 775, arabic: "أَخَّرَ", pro: "আখ্খরা", bangla: "অবকাশ দেওয়া, স্থগিত করা", english: "to delay, postpone", count: 15, cat: "cat6" },
  { id: 776, arabic: "آذَىٰ", pro: "আযা", bangla: "কষ্ট দেওয়া", english: "to harm, hurt", count: 15, cat: "cat6" },
  { id: 777, arabic: "أَبْدَىٰ", pro: "আব্দা", bangla: "প্রকাশ করা", english: "to disclose, reveal", count: 15, cat: "cat6" },
  { id: 778, arabic: "أَتْبَعَ", pro: "আত্বা'আ", bangla: "পিছু নেওয়া, অনুসরণ করা", english: "to follow, pursue", count: 15, cat: "cat6" },
  { id: 779, arabic: "سَكَنَ", pro: "ছাকানা", bangla: "বসবাস করা, বিশ্রাম নেওয়া", english: "to dwell, rest", count: 15, cat: "cat6" },
  { id: 780, arabic: "شَرِبَ", pro: "শারিবা", bangla: "পান করা", english: "to drink", count: 15, cat: "cat6" },
  { id: 781, arabic: "صَدَقَ", pro: "সদাক্বা", bangla: "সত্য বলা", english: "to speak truth", count: 15, cat: "cat6" },
  { id: 782, arabic: "صَنَعَ", pro: "সনা'আ", bangla: "বানানো, নির্মাণ করা", english: "to make, construct", count: 15, cat: "cat6" },
  { id: 783, arabic: "اِعْتَدَىٰ", pro: "ই'তাদা", bangla: "সীমালঙ্ঘন করা", english: "to transgress", count: 15, cat: "cat6" },
  { id: 784, arabic: "غَرَّ", pro: "গর্‌রা", bangla: "ধোঁকা দেওয়া", english: "to deceive", count: 15, cat: "cat6" },
  { id: 785, arabic: "غَلَبَ", pro: "গলাবা", bangla: "বিজয়ী হওয়া", english: "to overcome, prevail", count: 15, cat: "cat6" },
  { id: 786, arabic: "غَنَىٰ", pro: "গনা", bangla: "উপকারে আসা, অভাবমুক্ত করা, কাজে আসা", english: "to avail, benefit", count: 15, cat: "cat6" },
  { id: 787, arabic: "أَفْسَدَ", pro: "আফ্‌ছাদা", bangla: "বিপর্যয় সৃষ্টি করা", english: "to cause corruption", count: 15, cat: "cat6" },
  { id: 788, arabic: "وَعَظَ", pro: "ওয়া'আযা", bangla: "উপদেশ দেওয়া", english: "to admonish, advise", count: 15, cat: "cat6" },
  { id: 789, arabic: "حَلَّ", pro: "হাল্লা", bangla: "বৈধ হবে, অবধারিত হবে, আপতিত হবে", english: "to be lawful, to befall", count: 14, cat: "cat6" },
  { id: 790, arabic: "أَخْلَفَ", pro: "আখ্‌লাফা", bangla: "ভঙ্গ করা", english: "to break (a promise)", count: 14, cat: "cat6" },
  { id: 791, arabic: "صَرَفَ", pro: "সরফা", bangla: "ফিরিয়ে দেওয়া, দূর করা, অন্যদিকে সরানো", english: "to turn away, avert", count: 14, cat: "cat6" },
  { id: 792, arabic: "أَعْتَدَ", pro: "আ'তাদা", bangla: "প্রস্তুত করে রাখা", english: "to prepare", count: 14, cat: "cat6" },
  { id: 793, arabic: "عَدَلَ", pro: "আদালা", bangla: "ন্যায়বিচার করা, সমতুল্য করা", english: "to do justice, equate", count: 14, cat: "cat6" },
  { id: 794, arabic: "كَشَفَ", pro: "কাশাফা", bangla: "সরিয়ে দেওয়া, দূর করা, কাপড় উঠানো", english: "to remove, uncover", count: 14, cat: "cat6" },
  { id: 795, arabic: "كَفَّرَ", pro: "কাফ্‌ফারা", bangla: "পাপ মোচন, দূর করা", english: "to expiate, atone", count: 14, cat: "cat6" },
  { id: 796, arabic: "لَقِيَ", pro: "লাকিয়া", bangla: "দেখা পাওয়া, মিলিত হওয়া", english: "to meet, encounter", count: 14, cat: "cat6" },
  { id: 797, arabic: "نَكَحَ", pro: "নাকাহা", bangla: "বিয়ে করা", english: "to marry", count: 14, cat: "cat6" },
  { id: 798, arabic: "أَبَىٰ", pro: "আবা", bangla: "অস্বীকার করা, অমান্য করা", english: "to refuse, deny", count: 13, cat: "cat6" },
  { id: 799, arabic: "تَرَبَّصَ", pro: "তারব্বাসা", bangla: "অপেক্ষা করা", english: "to wait, watch", count: 13, cat: "cat6" },
  { id: 800, arabic: "زَعَمَ", pro: "যা'আমা", bangla: "ধারণা করা, দাবি করা", english: "to claim, assert", count: 13, cat: "cat6" },
  { id: 801, arabic: "أَسْمَعَ", pro: "আছমা'আ", bangla: "শোনানো", english: "to make hear", count: 13, cat: "cat6" },
  { id: 802, arabic: "سَوَّىٰ", pro: "ছাওওয়া", bangla: "সুঠাম করা, সুবিন্যস্ত করা", english: "to fashion, proportion", count: 13, cat: "cat6" },
  { id: 803, arabic: "صَلِيَ", pro: "সলিয়া", bangla: "পোড়া, আগুনে জ্বলা", english: "to burn (in fire)", count: 13, cat: "cat6" },
  { id: 804, arabic: "أَطْعَمَ", pro: "আত্'আমা", bangla: "খাওয়ানো", english: "to feed", count: 13, cat: "cat6" },
  { id: 805, arabic: "غَشِيَ", pro: "গশিয়া", bangla: "আচ্ছন্ন করা, ঢেকে ফেলা", english: "to cover, overwhelm", count: 13, cat: "cat6" },
  { id: 806, arabic: "مَدَّ", pro: "মাদ্দা", bangla: "সম্প্রসারিত করা, লম্বা করা, বৃদ্ধি করা, বিস্তৃত করা", english: "to extend, prolong", count: 13, cat: "cat6" },
  { id: 807, arabic: "مَكَّنَ", pro: "মাক্কানা", bangla: "প্রতিষ্ঠিত করা, ক্ষমতা দেওয়া", english: "to establish, empower", count: 13, cat: "cat6" },
  { id: 808, arabic: "وَرِثَ", pro: "ওয়ারিছা", bangla: "উত্তরাধিকারী হওয়া", english: "to inherit", count: 13, cat: "cat6" },
  { id: 809, arabic: "وَصَفَ", pro: "ওয়াসফা", bangla: "রচনা করা, আরোপ করা, বর্ণনা করা", english: "to describe, attribute", count: 13, cat: "cat6" },
  { id: 810, arabic: "اِسْتَأْذَنَ", pro: "ইছ্‌তা'যানা", bangla: "অনুমতি চাওয়া, অব্যাহতি চাওয়া", english: "to seek permission", count: 12, cat: "cat6" },
  { id: 811, arabic: "بَدَأَ", pro: "বাদাআ", bangla: "সূচনা করা, প্রথম সৃষ্টি করা", english: "to begin, originate", count: 12, cat: "cat6" },
  { id: 812, arabic: "جَحَدَ", pro: "জাহাদা", bangla: "অস্বীকার করা", english: "to deny, reject", count: 12, cat: "cat6" },
  { id: 813, arabic: "حَبِطَ", pro: "হাবিতা", bangla: "নষ্ট হয়ে যাওয়া", english: "to be nullified, wasted", count: 12, cat: "cat6" },
  { id: 814, arabic: "حَآجَّ", pro: "হাজ্জা", bangla: "বিতর্ক করা", english: "to argue, dispute", count: 12, cat: "cat6" },
  { id: 815, arabic: "حَذِرَ", pro: "হাযিরা", bangla: "সতর্ক থাকা, ভয় করা, বর্জন করা", english: "to beware, fear", count: 12, cat: "cat6" },
  { id: 816, arabic: "حَلَفَ", pro: "হালাফা", bangla: "শপথ করা", english: "to swear", count: 12, cat: "cat6" },
  { id: 817, arabic: "خَرَّ", pro: "খর্‌রা", bangla: "লুটিয়ে পড়া", english: "to fall down", count: 12, cat: "cat6" },
  { id: 818, arabic: "أَخْزَىٰ", pro: "আখ্‌যা", bangla: "লাঞ্ছিত করা, অপমান করা", english: "to disgrace, humiliate", count: 12, cat: "cat6" },
  { id: 819, arabic: "دَرَىٰ", pro: "দারা", bangla: "জানা", english: "to know", count: 12, cat: "cat6" },
  { id: 820, arabic: "زَكَّىٰ", pro: "যাক্কা", bangla: "পরিশুদ্ধ করা, পবিত্র করা", english: "to purify", count: 12, cat: "cat6" },
  { id: 821, arabic: "سَقَىٰ", pro: "ছাক্বা", bangla: "পানি পান করানো, সেচ দেওয়া", english: "to give to drink, irrigate", count: 12, cat: "cat6" },
  { id: 822, arabic: "سَلَكَ", pro: "ছালাকা", bangla: "প্রবেশ করানো, প্রবাহিত করা, বেঁধে ফেলা", english: "to cause to enter, thread through", count: 12, cat: "cat6" },
  { id: 823, arabic: "اِصْطَفَىٰ", pro: "ইস্‌তফা", bangla: "মনোনীত করা, পছন্দ করা", english: "to choose, select", count: 12, cat: "cat6" },
  { id: 824, arabic: "صَلَّىٰ", pro: "সল্লা", bangla: "সালাত পড়া, দুআ করা", english: "to pray", count: 12, cat: "cat6" },
  { id: 825, arabic: "طَغَىٰ", pro: "তগা", bangla: "সীমালঙ্ঘন করা", english: "to transgress", count: 12, cat: "cat6" },
  { id: 826, arabic: "أَعْلَنَ", pro: "আ'লানা", bangla: "প্রকাশ করা", english: "to proclaim, announce", count: 12, cat: "cat6" },
  { id: 827, arabic: "قَطَعَ", pro: "ক্বাত'আ", bangla: "কাটা, ছিন্ন করা, উচ্ছেদ করা", english: "to cut off, sever", count: 12, cat: "cat6" },
  { id: 828, arabic: "قَطَّعَ", pro: "ক্বাত্ত'আ", bangla: "কেটে ফেলা, ছিন্নবিচ্ছিন্ন করা", english: "to cut to pieces", count: 12, cat: "cat6" },
  { id: 829, arabic: "قَعَدَ", pro: "ক্ব'আদা", bangla: "বসা", english: "to sit", count: 12, cat: "cat6" },
  { id: 830, arabic: "مَنَعَ", pro: "মানা'আ", bangla: "বাধা দেওয়া, নিষেধ করা", english: "to prevent, forbid", count: 12, cat: "cat6" },
  { id: 831, arabic: "أَنْظَرَ", pro: "আন্‌যরা", bangla: "অবকাশ দেওয়া", english: "to grant respite", count: 12, cat: "cat6" },
  { id: 832, arabic: "أَوْرَثَ", pro: "আওরছা", bangla: "উত্তরাধিকারী করা", english: "to bequeath, cause to inherit", count: 12, cat: "cat6" },
  { id: 833, arabic: "وَقَعَ", pro: "ওয়াক্ব'আ", bangla: "ঘটা, পড়ে যাওয়া, দায়িত্ব পড়া, সংঘটিত হওয়া", english: "to occur, befall", count: 12, cat: "cat6" },
  { id: 834, arabic: "أَيْقَنَ", pro: "আইক্বনা", bangla: "দৃঢ় বিশ্বাস করা, সত্যিকারের বিশ্বাস করা", english: "to be certain, convinced", count: 12, cat: "cat6" },
  { id: 835, arabic: "بَدَا", pro: "বাদা", bangla: "প্রকাশ হওয়া", english: "to appear, become evident", count: 11, cat: "cat6" },
  { id: 836, arabic: "بَنَىٰ", pro: "বানা", bangla: "তৈরি করা, বানানো, নির্মাণ করা", english: "to build, construct", count: 11, cat: "cat6" },
  { id: 837, arabic: "أَذْهَبَ", pro: "আয্‌হাবা", bangla: "দূর করা, অপসারিত করা", english: "to remove, take away", count: 11, cat: "cat6" },
  { id: 838, arabic: "سَخِرَ", pro: "ছাখিরা", bangla: "ঠাট্টা করা, উপহাস করা", english: "to mock, ridicule", count: 11, cat: "cat6" },
  { id: 839, arabic: "طَبَعَ", pro: "তবা'আ", bangla: "সিল মারা, মোহর মারা", english: "to seal, stamp", count: 11, cat: "cat6" },
  { id: 840, arabic: "أَعْجَبَ", pro: "আ'জাবা", bangla: "মুগ্ধ করা, বিস্মিত করা, উৎফুল্ল করা", english: "to amaze, please", count: 11, cat: "cat6" },
  { id: 841, arabic: "عَرَضَ", pro: "'আরদা", bangla: "উপস্থাপন করা", english: "to present, display", count: 11, cat: "cat6" },
  { id: 842, arabic: "عَاهَدَ", pro: "'আহাদা", bangla: "চুক্তি করা, অঙ্গিকার করা", english: "to make a covenant", count: 11, cat: "cat6" },
  { id: 843, arabic: "قَرِبَ", pro: "ক্বরিবা", bangla: "কাছে যাওয়া, নিকটে যাওয়া", english: "to approach, draw near", count: 11, cat: "cat6" },
  { id: 844, arabic: "كَذَبَ", pro: "কাযাবা", bangla: "মিথ্যা বলা", english: "to lie", count: 11, cat: "cat6" },
  { id: 845, arabic: "لَبَسَ", pro: "লাবাছা", bangla: "মিশিয়ে ফেলা, পরিধান করা, দুর্বোধ্য করা, বিভ্রমে ফেলা", english: "to mix up, confuse", count: 11, cat: "cat6" },
  { id: 846, arabic: "تَمَتَّعَ", pro: "তামত্তা'আ", bangla: "ভোগ করা, লাভবান হওয়া", english: "to enjoy, benefit", count: 11, cat: "cat6" },
  { id: 847, arabic: "أَنَابَ", pro: "আনাবা", bangla: "মুখ ফেরানো, অভিমুখী হওয়া, অনুরাগী হওয়া", english: "to turn (in repentance)", count: 11, cat: "cat6" },
  { id: 848, arabic: "نَالَ", pro: "নালা", bangla: "পৌঁছা, নাগালে আসা", english: "to attain, reach", count: 11, cat: "cat6" },
  { id: 849, arabic: "هَادَ", pro: "হাদা", bangla: "ইহুদি হওয়া", english: "to become Jewish", count: 11, cat: "cat6" },
  { id: 850, arabic: "وَصَّىٰ", pro: "ওয়াস্‌সা", bangla: "নির্দেশ দেওয়া", english: "to enjoin, instruct", count: 11, cat: "cat6" },
  { id: 851, arabic: "يَسَّرَ", pro: "ইয়াছ্‌ছারা", bangla: "সহজ করা", english: "to make easy", count: 11, cat: "cat6" },
  { id: 852, arabic: "بَخِلَ", pro: "বাখিলা", bangla: "কৃপণতা করা", english: "to be miserly", count: 10, cat: "cat6" },
  { id: 853, arabic: "ثَبَّتَ", pro: "ছাব্বাতা", bangla: "দৃঢ় করা, স্থির করা, অবিচল রাখা, প্রতিষ্ঠিত করা", english: "to strengthen, establish", count: 10, cat: "cat6" },
  { id: 854, arabic: "اِجْتَبَىٰ", pro: "ইজ্‌তাবা", bangla: "মনোনীত করা, বাছাই করা", english: "to select, choose", count: 10, cat: "cat6" },
  { id: 855, arabic: "أَحْصَىٰ", pro: "আহ্‌সা", bangla: "গণনা করা, হিসাব করা, ঘিরে রাখা, সংরক্ষণ করা", english: "to count, enumerate", count: 10, cat: "cat6" },
  { id: 856, arabic: "حَاقَ", pro: "হাক্বা", bangla: "ঘিরে ফেলা", english: "to encompass, befall", count: 10, cat: "cat6" },
  { id: 857, arabic: "صَدَّقَ", pro: "সদ্দাক্বা", bangla: "সত্যতা স্বীকার করা, সাক্ষ্য দেওয়া", english: "to affirm, verify", count: 10, cat: "cat6" },
  { id: 858, arabic: "صَرَّفَ", pro: "সর্‌রফা", bangla: "বিশদভাবে বর্ণনা করা", english: "to explain in detail", count: 10, cat: "cat6" },
  { id: 859, arabic: "أَضَاعَ", pro: "আদা'আ", bangla: "নষ্ট করা", english: "to waste, destroy", count: 10, cat: "cat6" },
  { id: 860, arabic: "طَلَّقَ", pro: "তল্লাক্বা", bangla: "তালাক দেওয়া", english: "to divorce", count: 10, cat: "cat6" },
  { id: 861, arabic: "ظَهَرَ", pro: "যাহারা", bangla: "প্রকাশ হওয়া, বিজয়ী হওয়া, টের পাওয়া", english: "to appear, prevail", count: 10, cat: "cat6" },
  { id: 862, arabic: "عَاذَ", pro: "আযা", bangla: "আশ্রয় চাওয়া", english: "to seek refuge", count: 10, cat: "cat6" },
  { id: 863, arabic: "فَسَقَ", pro: "ফাছাক্বা", bangla: "সত্য ত্যাগ করা, পাপাচার করা, অবাধ্যতা করা", english: "to act wickedly, disobey", count: 10, cat: "cat6" },
  { id: 864, arabic: "فَطَرَ", pro: "ফাতরা", bangla: "সৃষ্টি করা, বিদীর্ণ হওয়া, ভেঙে পড়া", english: "to create, split", count: 10, cat: "cat6" },
  { id: 865, arabic: "تَقَبَّلَ", pro: "তাক্বব্বালা", bangla: "গ্রহণ করা, কবুল করা", english: "to accept", count: 10, cat: "cat6" },
  { id: 866, arabic: "اِسْتَقَامَ", pro: "ইছ্‌তাক্বমা", bangla: "অবিচল থাকা, স্থির থাকা", english: "to remain steadfast", count: 10, cat: "cat6" },
  { id: 867, arabic: "أَمَدَّ", pro: "আমাদ্দা", bangla: "সাহায্য করা", english: "to aid, help", count: 10, cat: "cat6" },
  { id: 868, arabic: "مَرَّ", pro: "মার্‌রা", bangla: "অতিক্রম করা, চলা", english: "to pass by", count: 10, cat: "cat6" },
  { id: 869, arabic: "نَبَذَ", pro: "নাবাযা", bangla: "নিক্ষেপ করা, ফেলে দেওয়া", english: "to cast away, discard", count: 10, cat: "cat6" },
  { id: 870, arabic: "نَزَعَ", pro: "নাযা'আ", bangla: "ছিনিয়ে নেওয়া, কেড়ে নেওয়া, দূর করে দেওয়া", english: "to snatch away, remove", count: 10, cat: "cat6" },
  { id: 871, arabic: "وَصَلَ", pro: "ওয়াসলা", bangla: "পৌঁছা, মিলিত হওয়া, জুড়ে দেওয়া, যুক্ত হওয়া", english: "to arrive, join", count: 10, cat: "cat6" },
  { id: 872, arabic: "أَوْلَجَ", pro: "আওলাজা", bangla: "প্রবেশ করানো", english: "to cause to enter", count: 10, cat: "cat6" },
  { id: 873, arabic: "آخَذَ", pro: "আখাযা", bangla: "ধরা, পাকড়াও করা", english: "to seize, take", count: 9, cat: "cat6" },
  { id: 874, arabic: "ءَاوَىٰ", pro: "আওয়া", bangla: "আশ্রয় দেওয়া", english: "to give refuge", count: 9, cat: "cat6" },
  { id: 875, arabic: "أَيَّدَ", pro: "আইয়াদা", bangla: "শক্তিশালী করা, সাহায্য করা", english: "to strengthen, support", count: 9, cat: "cat6" },
  { id: 876, arabic: "تَبَارَكَ", pro: "তাবারকা", bangla: "বরকতময় হওয়া", english: "to be blessed", count: 9, cat: "cat6" },
  { id: 877, arabic: "تَبِعَ", pro: "তাবি'আ", bangla: "অনুসরণ করা", english: "to follow", count: 9, cat: "cat6" },
  { id: 878, arabic: "اِجْتَنَبَ", pro: "ইজ্‌তানাবা", bangla: "বিরত থাকা, দূরে থাকা", english: "to avoid, keep away", count: 9, cat: "cat6" },
  { id: 879, arabic: "اِسْتَحْيَا", pro: "ইছ্‌তাহ্‌ইয়া", bangla: "জীবিত রাখা, লজ্জা পাওয়া", english: "to spare life, feel shy", count: 9, cat: "cat6" },
  { id: 880, arabic: "خَاضَ", pro: "খদা", bangla: "আলাপ-আলোচনা করা, নিরর্থক কথা বলা", english: "to engage in vain talk", count: 9, cat: "cat6" },
  { id: 881, arabic: "رَكِبَ", pro: "রকিবা", bangla: "আরোহণ করা, চড়া", english: "to ride, mount", count: 9, cat: "cat6" },
  { id: 882, arabic: "رَمَىٰ", pro: "রমা", bangla: "নিক্ষেপ করা, অপবাদ দেওয়া", english: "to throw, accuse", count: 9, cat: "cat6" },
  { id: 883, arabic: "اِرْتَابَ", pro: "ইর্‌তাবা", bangla: "সন্দেহ করা", english: "to doubt", count: 9, cat: "cat6" },
  { id: 884, arabic: "تَسَاءَلَ", pro: "তাছাআলা", bangla: "পরস্পরকে জিজ্ঞাসা করা, খোঁজখবর রাখা", english: "to ask one another", count: 9, cat: "cat6" },
  { id: 885, arabic: "سَارَعَ", pro: "ছার'আ", bangla: "প্রতিযোগিতা করা, তাড়াতাড়ি করা, তৎপর হওয়া", english: "to hasten, compete", count: 9, cat: "cat6" },
  { id: 886, arabic: "ضَاعَفَ", pro: "দ'আফা", bangla: "দ্বিগুণ করা, বৃদ্ধি করা", english: "to double, multiply", count: 9, cat: "cat6" },
  { id: 887, arabic: "اِنْطَلَقَ", pro: "ইন্‌তলাক্বা", bangla: "চলা, অগ্রসর হওয়া, সরে পড়া", english: "to proceed, depart", count: 9, cat: "cat6" },
  { id: 888, arabic: "اِطْمَأَنَّ", pro: "ইত্মাআন্না", bangla: "প্রশান্তি লাভ করা, নিশ্চিত হওয়া, নিরাপদ হওয়া", english: "to find tranquility, be assured", count: 9, cat: "cat6" },
  { id: 889, arabic: "طَهَّرَ", pro: "তহ্‌হারা", bangla: "পবিত্র করা", english: "to purify", count: 9, cat: "cat6" },
  { id: 890, arabic: "ظَلَّ", pro: "যাল্লা", bangla: "চালিয়ে যাওয়া, থাকা, হওয়া", english: "to continue, remain", count: 9, cat: "cat6" },
  { id: 891, arabic: "فَرَضَ", pro: "ফারদা", bangla: "ফরজ করা, নির্দিষ্ট করা, ধার্য করা", english: "to ordain, prescribe", count: 9, cat: "cat6" },
  { id: 892, arabic: "فَرَّقَ", pro: "ফার্‌রক্বা", bangla: "পার্থক্য করা, বিভেদ সৃষ্টি করা, বিচ্ছেদ ঘটানো", english: "to separate, divide", count: 9, cat: "cat6" },
  { id: 893, arabic: "قَبِلَ", pro: "ক্ববিলা", bangla: "গ্রহণ করা", english: "to accept", count: 9, cat: "cat6" },
  { id: 894, arabic: "أَقْبَلَ", pro: "আক্বাবালা", bangla: "সামনাসামনি হওয়া, সামনে আসা, এগিয়ে আসা", english: "to advance, approach", count: 9, cat: "cat6" },
  { id: 895, arabic: "قَذَفَ", pro: "ক্বযাফা", bangla: "ছুঁড়ে ফেলা, সঞ্চার করা", english: "to cast, hurl", count: 9, cat: "cat6" },
  { id: 896, arabic: "لَعِبَ", pro: "লা'ইবা", bangla: "খেলায় মেতে থাকা, কৌতুক করা", english: "to play, jest", count: 9, cat: "cat6" },
  { id: 897, arabic: "أَمْلَىٰ", pro: "আম্‌লা", bangla: "অবকাশ দেওয়া, ঢিল দেওয়া, মিথ্যা আশা দেওয়া", english: "to grant respite, dictate", count: 9, cat: "cat6" },
  { id: 898, arabic: "نَطَقَ", pro: "নাতক্বা", bangla: "কথা বলা", english: "to speak", count: 9, cat: "cat6" },
  { id: 899, arabic: "وَلَدَ", pro: "ওয়ালাদা", bangla: "জন্ম দেওয়া", english: "to give birth", count: 9, cat: "cat6" },
  { id: 900, arabic: "بَارَكَ", pro: "বারাকা", bangla: "কল্যাণ দেওয়া", english: "to bless", count: 8, cat: "cat6" },
  { id: 901, arabic: "اِبْتَلَىٰ", pro: "ইব্‌তালা", bangla: "পরীক্ষা করা", english: "to test, try", count: 8, cat: "cat6" },
  { id: 902, arabic: "أَجَابَ", pro: "আজাবা", bangla: "সাড়া দেওয়া, জবাব দেওয়া", english: "to respond, answer", count: 8, cat: "cat6" },
  { id: 903, arabic: "خَسَفَ", pro: "খছাফা", bangla: "ধসিয়ে দেওয়া", english: "to cause to sink/collapse", count: 8, cat: "cat6" },
  { id: 904, arabic: "اِخْتَصَمَ", pro: "ইখ্‌তাসমা", bangla: "ঝগড়া করা, তর্কাতর্কি করা", english: "to dispute, contend", count: 8, cat: "cat6" },
  { id: 905, arabic: "خَفَّفَ", pro: "খফ্‌ফাফা", bangla: "হালকা করা, কমিয়ে দেওয়া", english: "to lighten, reduce", count: 8, cat: "cat6" },
  { id: 906, arabic: "دَمَّرَ", pro: "দাম্মারা", bangla: "ধ্বংস করা", english: "to destroy", count: 8, cat: "cat6" },
  { id: 907, arabic: "اِرْتَدَّ", pro: "ইর্‌তাদ্দা", bangla: "ফিরে যাওয়া", english: "to turn back, revert", count: 8, cat: "cat6" },
  { id: 908, arabic: "رَاوَدَ", pro: "রাওয়াদা", bangla: "ফুসলানো", english: "to entice, seduce", count: 8, cat: "cat6" },
  { id: 909, arabic: "تَزَكَّىٰ", pro: "তাযাক্কা", bangla: "পবিত্র করা, পরিশুদ্ধ করা", english: "to purify oneself", count: 8, cat: "cat6" },
  { id: 910, arabic: "اِزْدَادَ", pro: "ইয্‌দাদা", bangla: "বৃদ্ধি করা, বাড়ানো", english: "to increase", count: 8, cat: "cat6" },
  { id: 911, arabic: "زَالَ", pro: "যালা", bangla: "থামা, আলাদা হওয়া, বিরত থাকা, শেষ হওয়া", english: "to cease, depart", count: 8, cat: "cat6" },
  { id: 912, arabic: "أَسْقَىٰ", pro: "আছ্‌ক্বা", bangla: "পান করানো", english: "to give to drink", count: 8, cat: "cat6" },
  { id: 913, arabic: "سَمَّىٰ", pro: "ছাম্মা", bangla: "নাম রাখা", english: "to name", count: 8, cat: "cat6" },
  { id: 914, arabic: "اِشْتَهَىٰ", pro: "ইশ্‌তাহা", bangla: "কামনা করা, চাওয়া, পছন্দ করা", english: "to desire, wish", count: 8, cat: "cat6" },
  { id: 915, arabic: "اِسْتَضْعَفَ", pro: "ইছ্‌তাদ্'আফা", bangla: "দুর্বল করে রাখা", english: "to oppress, weaken", count: 8, cat: "cat6" },
  { id: 916, arabic: "طَمِعَ", pro: "তমি'আ", bangla: "আশা করা, লালসা করা", english: "to covet, hope for", count: 8, cat: "cat6" },
  { id: 917, arabic: "طَافَ", pro: "তফা", bangla: "চারদিকে ঘুরা, পরিবেশন করা", english: "to circle around, serve", count: 8, cat: "cat6" },
  { id: 918, arabic: "أَظْهَرَ", pro: "আয্‌হারা", bangla: "বিজয় লাভ করা, প্রকাশ করা, দুপরে উপনীত হওয়া", english: "to prevail, manifest, reach midday", count: 8, cat: "cat6" },
  { id: 919, arabic: "عَجِبَ", pro: "আজিবা", bangla: "অবাক হওয়া", english: "to be amazed", count: 8, cat: "cat6" },
  { id: 920, arabic: "أَعْطَىٰ", pro: "আ'তা", bangla: "দেওয়া", english: "to give", count: 8, cat: "cat6" },
  { id: 921, arabic: "تَعَالَ", pro: "তা'আলা", bangla: "আসা", english: "to come", count: 8, cat: "cat6" },
  { id: 922, arabic: "أَغْوَىٰ", pro: "আগ্‌ওয়া", bangla: "পথভ্রষ্ট করা", english: "to lead astray", count: 8, cat: "cat6" },
  { id: 923, arabic: "تَفَرَّقَ", pro: "তাফার্‌রক্বা", bangla: "বিচ্ছিন্ন হওয়া, মতবিরোধ করা", english: "to become divided", count: 8, cat: "cat6" },
  { id: 924, arabic: "كَبُرَ", pro: "কাবুরা", bangla: "কঠিন হওয়া, বড় চাপ তৈরি হওয়া", english: "to become great/hard", count: 8, cat: "cat6" },
  { id: 925, arabic: "كَفَّ", pro: "কাফ্‌ফা", bangla: "বিরত রাখা, খর্ব করা", english: "to restrain, withhold", count: 8, cat: "cat6" },
  { id: 926, arabic: "كَادَ", pro: "কাদা", bangla: "ষড়যন্ত্র করা, কৌশল করা", english: "to plot, scheme", count: 8, cat: "cat6" },
  { id: 927, arabic: "اِنْتَظَرَ", pro: "ইন্‌তাযরা", bangla: "অপেক্ষা করা", english: "to wait", count: 8, cat: "cat6" },
  { id: 928, arabic: "نَفَرَ", pro: "নাফারা", bangla: "বের হওয়া, অভিযানে বের হওয়া", english: "to go forth", count: 8, cat: "cat6" },
  { id: 929, arabic: "هَبَطَ", pro: "হাবাতা", bangla: "নেমে যাওয়া", english: "to descend, go down", count: 8, cat: "cat6" },
  { id: 930, arabic: "هَمَّ", pro: "হাম্মা", bangla: "সংকল্প করা, মনস্থ করা", english: "to intend, resolve", count: 8, cat: "cat6" },
  { id: 931, arabic: "هَوَىٰ", pro: "হাওয়া", bangla: "উড়িয়ে দেওয়া, ধ্বংস হওয়া, অস্তমিত হওয়া", english: "to fall, perish, set", count: 8, cat: "cat6" },
  { id: 932, arabic: "يَئِسَ", pro: "ইয়া'ইছা", bangla: "নিরাশ হওয়া", english: "to despair", count: 8, cat: "cat6" },
  { id: 933, arabic: "اِسْتَبْشَرَ", pro: "ইছ্‌তাবশারা", bangla: "আনন্দিত হওয়া", english: "to rejoice", count: 7, cat: "cat6" },
  { id: 934, arabic: "حَضَرَ", pro: "হাদরা", bangla: "উপস্থিত হওয়া", english: "to be present", count: 7, cat: "cat6" },
  { id: 935, arabic: "حَفِظَ", pro: "হাফিযা", bangla: "সংরক্ষণ করা", english: "to guard, preserve", count: 7, cat: "cat6" },
  { id: 936, arabic: "حَيَّ", pro: "হাইয়া", bangla: "বাঁচা, জীবিত থাকা", english: "to live", count: 7, cat: "cat6" },
  { id: 937, arabic: "دَلَّ", pro: "দাল্লা", bangla: "সন্ধান দেওয়া, বলে দেওয়া, অধঃপতিত করা", english: "to guide, indicate", count: 7, cat: "cat6" },
  { id: 938, arabic: "دَامَ", pro: "দামা", bangla: "বিদ্যমান থাকা", english: "to continue, remain", count: 7, cat: "cat6" },
  { id: 939, arabic: "سَاقَ", pro: "ছাক্বা", bangla: "চালিত করা, প্রবাহিত করা, তাড়িয়ে নেওয়া", english: "to drive, urge on", count: 7, cat: "cat6" },
  { id: 940, arabic: "شَآقَّ", pro: "শাক্কা", bangla: "তর্ক করা, বিরোধিতা করা", english: "to oppose, dispute", count: 7, cat: "cat6" },
  { id: 941, arabic: "أَشْهَدَ", pro: "আশ্‌হাদা", bangla: "সাক্ষী করা, সাক্ষী রাখা", english: "to make witness", count: 7, cat: "cat6" },
  { id: 942, arabic: "ضَحِكَ", pro: "দহিকা", bangla: "হাসা, ঠাট্টা করা", english: "to laugh", count: 7, cat: "cat6" },
  { id: 943, arabic: "اِضْطَرَّ", pro: "ইদ্‌তর্‌রা", bangla: "নিরুপায় হওয়া, বাধ্য করা", english: "to compel, be forced", count: 7, cat: "cat6" },
  { id: 944, arabic: "ضَاقَ", pro: "দাক্বা", bangla: "সংকীর্ণ হওয়া, সংকুচিত হওয়া", english: "to become narrow", count: 7, cat: "cat6" },
  { id: 945, arabic: "اِطَّلَعَ", pro: "ইত্তালা'আ", bangla: "দেখা, অবগত হওয়া, পৌঁছা", english: "to see, become aware", count: 7, cat: "cat6" },
  { id: 946, arabic: "عَدَّ", pro: "আদ্দা", bangla: "গণনা করা", english: "to count", count: 7, cat: "cat6" },
  { id: 947, arabic: "اِعْتَزَلَ", pro: "ই'তাযালা", bangla: "সরে যাওয়া, পৃথক হওয়া", english: "to withdraw, separate", count: 7, cat: "cat6" },
  { id: 948, arabic: "عَمِهَ", pro: "আমিহা", bangla: "উদভ্রান্ত হয়ে ঘোরা", english: "to wander blindly", count: 7, cat: "cat6" },
  { id: 949, arabic: "عَمِيَ", pro: "আমিইয়া", bangla: "অন্ধ হওয়া, বিলুপ্ত হওয়া", english: "to become blind", count: 7, cat: "cat6" },
  { id: 950, arabic: "اِفْتَدَىٰ", pro: "ইফ্‌তাদা", bangla: "মুক্তিপণ দেওয়া, বিনিময় দেওয়া", english: "to ransom oneself", count: 7, cat: "cat6" },
  { id: 951, arabic: "أَفَاضَ", pro: "আফাদা", bangla: "প্রত্যাবর্তন করা, জড়িয়ে পড়া, ঢেলে দেওয়া", english: "to pour forth, return", count: 7, cat: "cat6" },
  { id: 952, arabic: "كَلَّفَ", pro: "কাল্লাফা", bangla: "দায়িত্ব দেওয়া, ভার অর্পণ করা, দায়ী করা", english: "to burden, charge with duty", count: 7, cat: "cat6" },
  { id: 953, arabic: "اِلْتَقَىٰ", pro: "ইল্‌তাক্বা", bangla: "মিলিত হওয়া, মুখোমুখি হওয়া", english: "to meet, encounter", count: 7, cat: "cat6" },
  { id: 954, arabic: "أَمْطَرَ", pro: "আম্‌তরা", bangla: "বৃষ্টি বর্ষণ করা", english: "to rain down", count: 7, cat: "cat6" },
  { id: 955, arabic: "تَنَازَعَ", pro: "তানাযা'আ", bangla: "বিতর্ক করা, মতবিরোধ করা, বিবাদ করা", english: "to dispute among themselves", count: 7, cat: "cat6" },
  { id: 956, arabic: "تَنَزَّلَ", pro: "তানায্‌যালা", bangla: "নাজিল হওয়া, অবতরণ করা", english: "to descend gradually", count: 7, cat: "cat6" },
  { id: 957, arabic: "أَنسَىٰ", pro: "আন্‌ছা", bangla: "ভুলিয়ে দেওয়া", english: "to cause to forget", count: 7, cat: "cat6" },
  { id: 958, arabic: "اِنْتَصَرَ", pro: "ইন্‌তাসরা", bangla: "প্রতিশোধ নেওয়া, প্রতিরোধ করা, আত্মরক্ষা করা", english: "to avenge, defend oneself", count: 7, cat: "cat6" },
  { id: 959, arabic: "نَقَصَ", pro: "নাক্বসা", bangla: "সংকুচিত করা, কমিয়ে দেওয়া, ক্ষয় করা", english: "to diminish, decrease", count: 7, cat: "cat6" },
  { id: 960, arabic: "وَزَرَ", pro: "ওয়াযারা", bangla: "বহন করা", english: "to bear (a burden)", count: 7, cat: "cat6" },
  { id: 961, arabic: "اِسْتَأْخَرَ", pro: "ইছ্‌তা'খরা", bangla: "দেরি করতে পারা, পিছাতে পারা", english: "to delay, remain behind", count: 6, cat: "cat6" },
  { id: 962, arabic: "يَنۢبَغِي", pro: "ইয়াম্বাগী", bangla: "শোভনীয় হওয়া, উচিত হওয়া", english: "to be fitting, proper", count: 6, cat: "cat6" },
  { id: 963, arabic: "بَلَّغَ", pro: "বাল্লাগা", bangla: "প্রচার করা, পৌঁছিয়ে দেওয়া", english: "to convey, deliver", count: 6, cat: "cat6" },
  { id: 964, arabic: "بَآءَ", pro: "বাআ", bangla: "পরিবেষ্টিত হওয়া, ঘেরা পড়া", english: "to incur, return with", count: 6, cat: "cat6" },
  { id: 965, arabic: "بَوَّأَ", pro: "বাওওয়াআ", bangla: "জায়গা দেওয়া, বসবাস করানো, প্রতিষ্ঠা করা", english: "to settle, establish", count: 6, cat: "cat6" },
  { id: 966, arabic: "بَايَعَ", pro: "বায়া'আ", bangla: "শপথ নেওয়া, প্রতিশ্রুতি দেওয়া", english: "to pledge allegiance", count: 6, cat: "cat6" },
  { id: 967, arabic: "ثَقِفَ", pro: "ছাক্বিফা", bangla: "পাওয়া, আয়ত্তে আনা, কাবু করা", english: "to find, overpower", count: 6, cat: "cat6" },
  { id: 968, arabic: "أَجَارَ", pro: "আজারা", bangla: "আশ্রয় দেওয়া, রক্ষা করা", english: "to grant refuge, protect", count: 6, cat: "cat6" },
  { id: 969, arabic: "خَفِيَ", pro: "খফিয়া", bangla: "গোপন থাকা, আড়াল করা", english: "to be hidden, conceal", count: 6, cat: "cat6" },
  { id: 970, arabic: "أَدْرَكَ", pro: "আদ্‌রকা", bangla: "পাওয়া, নাগাল পাওয়া, অধিকার করা", english: "to attain, overtake", count: 6, cat: "cat6" },
  { id: 971, arabic: "ذَرَأَ", pro: "যারআ", bangla: "সৃষ্টি করা, বংশ বিস্তার করা, দ্বিগুণ করা", english: "to create, multiply", count: 6, cat: "cat6" },
  { id: 972, arabic: "زَاغَ", pro: "যাগা", bangla: "সরে যাওয়া, ভুল করা, বিভ্রম হওয়া", english: "to deviate, swerve", count: 6, cat: "cat6" },
  { id: 973, arabic: "أَسْرَفَ", pro: "আছরফা", bangla: "সীমালঙ্ঘন করা, অপচয় করা, বাড়াবাড়ি করা", english: "to transgress, waste excessively", count: 6, cat: "cat6" },
  { id: 974, arabic: "أَسْرَىٰ", pro: "আছরা", bangla: "ভ্রমণ করানো", english: "to cause to travel by night", count: 6, cat: "cat6" },
  { id: 975, arabic: "سَلَّمَ", pro: "ছাল্লামা", bangla: "সালাম দেওয়া, আত্মসমর্পণ করা, নিরাপদ করা", english: "to greet, submit, deliver safely", count: 6, cat: "cat6" },
  { id: 976, arabic: "شَدَّ", pro: "শাদ্দা", bangla: "শক্ত করা, সুদৃঢ় করা", english: "to strengthen, tighten", count: 6, cat: "cat6" },
  { id: 977, arabic: "تَصَدَّقَ", pro: "তাসদ্দাক্বা", bangla: "সাদকা করা, ক্ষমা করা", english: "to give charity", count: 6, cat: "cat6" },
  { id: 978, arabic: "صَفَحَ", pro: "সফাহা", bangla: "উপেক্ষা করা, দোষ-ত্রুটি ক্ষমা করা", english: "to overlook, forgive", count: 6, cat: "cat6" },
  { id: 979, arabic: "ظَاهَرَ", pro: "যাহারা", bangla: "সাহায্য করা, জিহার করা", english: "to help, support", count: 6, cat: "cat6" },
  { id: 980, arabic: "عَاقَبَ", pro: "আক্বাবা", bangla: "প্রতিশোধ নেওয়া, কষ্ট দেওয়া", english: "to retaliate, punish", count: 6, cat: "cat6" },
  { id: 981, arabic: "عَهِدَ", pro: "আহিদা", bangla: "আদেশ দেওয়া, অঙ্গীকার করা", english: "to command, covenant", count: 6, cat: "cat6" },
  { id: 982, arabic: "غَضِبَ", pro: "গদিবা", bangla: "রাগ হওয়া, অভিশাপ দেওয়া", english: "to become angry", count: 6, cat: "cat6" },
  { id: 983, arabic: "اِسْتَفْتَىٰ", pro: "ইছ্‌তাফ্‌তা", bangla: "সমাধান চাওয়া, জানতে চাওয়া", english: "to seek a ruling/verdict", count: 6, cat: "cat6" },
  { id: 984, arabic: "فَجَّرَ", pro: "ফাজ্জারা", bangla: "প্রবাহিত করা, উথলে ওঠা", english: "to cause to gush forth", count: 6, cat: "cat6" },
  { id: 985, arabic: "فَرَّ", pro: "ফার্‌রা", bangla: "পালানো, দৌড়ানো", english: "to flee", count: 6, cat: "cat6" },
  { id: 986, arabic: "أَقْرَضَ", pro: "আক্বরদা", bangla: "ঋণ দেওয়া", english: "to lend", count: 6, cat: "cat6" },
  { id: 987, arabic: "قَلَّبَ", pro: "ক্বল্লাবা", bangla: "উল্টানো, বদলে ফেলা, ফিরিয়ে দেওয়া", english: "to overturn, change", count: 6, cat: "cat6" },
  { id: 988, arabic: "لَقَّىٰ", pro: "লাক্কা", bangla: "লাভ করা, দান পাওয়া", english: "to bestow, grant", count: 6, cat: "cat6" },
  { id: 989, arabic: "اِسْتَمْتَعَ", pro: "ইছ্‌তামত্তা'আ", bangla: "ভোগ করা, সম্ভোগ করা", english: "to enjoy oneself", count: 6, cat: "cat6" },
  { id: 990, arabic: "مَلَأَ", pro: "মালাআ", bangla: "পূর্ণ করা, সঞ্চার করা", english: "to fill", count: 6, cat: "cat6" },
  { id: 991, arabic: "تَمَنَّىٰ", pro: "তামান্না", bangla: "কামনা করা, লোভ করা", english: "to wish, desire", count: 6, cat: "cat6" },
  { id: 992, arabic: "نَزَلَ", pro: "নাযালা", bangla: "অবতীর্ণ হওয়া, নামা, অবতীর্ণ করা", english: "to descend, come down", count: 6, cat: "cat6" },
  { id: 993, arabic: "نَقَضَ", pro: "নাক্বদা", bangla: "ভঙ্গ করা", english: "to break, violate", count: 6, cat: "cat6" },
  { id: 994, arabic: "اِنْتَقَمَ", pro: "ইন্‌তাক্বমা", bangla: "প্রতিশোধ নেওয়া", english: "to take revenge", count: 6, cat: "cat6" },
  { id: 995, arabic: "نَكَثَ", pro: "নাকাছা", bangla: "ভঙ্গ করা", english: "to break (a promise)", count: 6, cat: "cat6" },
  { id: 996, arabic: "وَسِعَ", pro: "ওয়াছি'আ", bangla: "পরিব্যাপ্ত করা, ঘিরে রাখা", english: "to encompass", count: 6, cat: "cat6" },
  { id: 997, arabic: "آثَرَ", pro: "আছারা", bangla: "প্রাধান্য দেওয়া", english: "to prefer", count: 5, cat: "cat6" },
  { id: 998, arabic: "أَدَّىٰ", pro: "আদ্দা", bangla: "ফিরিয়ে দেওয়া, সমর্পণ করা", english: "to deliver, render", count: 5, cat: "cat6" },
  { id: 999, arabic: "أَلَّفَ", pro: "আল্লাফা", bangla: "মিলিয়ে দেওয়া, সম্প্রীতি স্থাপন করা", english: "to unite, reconcile", count: 5, cat: "cat6" },
  { id: 1000, arabic: "ءَانَسَ", pro: "আনাছা", bangla: "দেখা", english: "to perceive, discern", count: 5, cat: "cat6" },
  { id: 1001, arabic: "أَوَىٰ", pro: "আওয়া", bangla: "আশ্রয় নেওয়া", english: "to take refuge", count: 5, cat: "cat6" },
  { id: 1002, arabic: "بَثَّ", pro: "বাছ্‌ছা", bangla: "ছড়িয়ে দেওয়া, বিস্তার ঘটানো", english: "to disperse, spread", count: 5, cat: "cat6" },
  { id: 1003, arabic: "بَخَسَ", pro: "বাখছা", bangla: "কম দেওয়া, কম করা", english: "to diminish, cheat", count: 5, cat: "cat6" },
  { id: 1004, arabic: "تَبَرَّأَ", pro: "তাবার্‌রআ", bangla: "সম্পর্ক ছিন্ন করা, দায়মুক্ত হওয়া", english: "to disown, disassociate", count: 5, cat: "cat6" },
  { id: 1005, arabic: "بَرَزَ", pro: "বারযা", bangla: "উপস্থিত হওয়া, বের হওয়া, উন্মোচিত হওয়া", english: "to appear, come forth", count: 5, cat: "cat6" },
  { id: 1006, arabic: "بَطَشَ", pro: "বাতশা", bangla: "আঘাত করা, শাস্তি দেওয়া", english: "to seize violently, strike", count: 5, cat: "cat6" },
  { id: 1007, arabic: "بَكَىٰ", pro: "বাকা", bangla: "কাঁদা", english: "to weep", count: 5, cat: "cat6" },
  { id: 1008, arabic: "أَبْلَغَ", pro: "আব্‌লাগা", bangla: "পৌঁছিয়ে দেওয়া", english: "to convey, deliver", count: 5, cat: "cat6" },
  { id: 1009, arabic: "أَثَارَ", pro: "আছারা", bangla: "চাষ করা, সঞ্চালন করা", english: "to till, stir up", count: 5, cat: "cat6" },
  { id: 1010, arabic: "أَجْرَمَ", pro: "আজরমা", bangla: "অপরাধ করা", english: "to commit sin", count: 5, cat: "cat6" },
  { id: 1011, arabic: "جَهَرَ", pro: "জাহারা", bangla: "প্রকাশ করা, উঁচু স্বরে বলা", english: "to speak aloud, declare openly", count: 5, cat: "cat6" },
  { id: 1012, arabic: "جَهِلَ", pro: "জাহিলা", bangla: "মূর্খতা করা", english: "to act ignorantly", count: 5, cat: "cat6" },
  { id: 1013, arabic: "أَحْصَنَ", pro: "আহ্‌সনা", bangla: "রক্ষা করা, বাঁচিয়ে রাখা, বিয়ে করা", english: "to protect, marry", count: 5, cat: "cat6" },
  { id: 1014, arabic: "حَمَّلَ", pro: "হাম্মালা", bangla: "ভার নেওয়া", english: "to burden, load", count: 5, cat: "cat6" },
  { id: 1015, arabic: "خَتَمَ", pro: "খতামা", bangla: "সিল মারা", english: "to seal", count: 5, cat: "cat6" },
  { id: 1016, arabic: "خَلَفَ", pro: "খলাফা", bangla: "প্রতিনিধিত্ব করা, স্থলাভিষিক্ত হওয়া", english: "to succeed, take the place of", count: 5, cat: "cat6" },
  { id: 1017, arabic: "اِسْتَخْلَفَ", pro: "ইছ্‌তাখ্‌লাফা", bangla: "প্রতিনিধি বানানো, স্থলাভিষিক্ত করা", english: "to appoint as successor", count: 5, cat: "cat6" },
  { id: 1018, arabic: "خَانَ", pro: "খানা", bangla: "বিশ্বাসভঙ্গ করা", english: "to betray", count: 5, cat: "cat6" },
  { id: 1019, arabic: "دَرَسَ", pro: "দারছা", bangla: "পড়া, অধ্যয়ন করা", english: "to study", count: 5, cat: "cat6" },
  { id: 1020, arabic: "دَفَعَ", pro: "দাফা'আ", bangla: "প্রতিহত করা, সমর্পণ করা", english: "to repel, hand over", count: 5, cat: "cat6" },
  { id: 1021, arabic: "ذَبَحَ", pro: "যাবাহা", bangla: "জবাই করা", english: "to slaughter", count: 5, cat: "cat6" },
  { id: 1022, arabic: "رَجَمَ", pro: "রজামা", bangla: "পাথর মেরে হত্যা করা", english: "to stone to death", count: 5, cat: "cat6" },
  { id: 1023, arabic: "أَرْضَعَ", pro: "আর্‌দ'আ", bangla: "দুধপান করানো", english: "to suckle, nurse", count: 5, cat: "cat6" },
  { id: 1024, arabic: "رَكَعَ", pro: "রকা'আ", bangla: "রুকু করা", english: "to bow (in prayer)", count: 5, cat: "cat6" },
  { id: 1025, arabic: "رَهِقَ", pro: "রহিক্বা", bangla: "আচ্ছন্ন করা", english: "to overwhelm, cover", count: 5, cat: "cat6" },
  { id: 1026, arabic: "زَوَّجَ", pro: "যাওওয়াজা", bangla: "বিয়ে দেওয়া, মিলিয়ে দেওয়া", english: "to marry off, pair", count: 5, cat: "cat6" },
  { id: 1027, arabic: "اِسْتَبَقَ", pro: "ইছ্‌তাবাক্বা", bangla: "প্রতিযোগিতা করা, দৌড়া, চলা", english: "to race, compete", count: 5, cat: "cat6" },
  { id: 1028, arabic: "أَسْكَنَ", pro: "আছ্‌কানা", bangla: "বসবাস করতে দেওয়া, সংরক্ষণ করা", english: "to settle, house", count: 5, cat: "cat6" },
  { id: 1029, arabic: "سَلَفَ", pro: "ছালাফা", bangla: "অতীত হওয়া", english: "to pass by (in the past)", count: 5, cat: "cat6" },
  { id: 1030, arabic: "أَسَاءَ", pro: "আছাআ", bangla: "মন্দ কাজ করা", english: "to do evil", count: 5, cat: "cat6" },
  { id: 1031, arabic: "سَيَّرَ", pro: "ছাইয়ারা", bangla: "ভ্রমণ করানো, চালানো, গতিশীল করানো", english: "to set in motion, cause to move", count: 5, cat: "cat6" },
  { id: 1032, arabic: "شَرَحَ", pro: "শারহা", bangla: "উন্মুক্ত করা, প্রশস্ত করা", english: "to open up, expand", count: 5, cat: "cat6" },
  { id: 1033, arabic: "شَفَعَ", pro: "শাফা'আ", bangla: "সুপারিশ করা", english: "to intercede", count: 5, cat: "cat6" },
  { id: 1034, arabic: "اِنْشَقَّ", pro: "ইন্‌শাক্কা", bangla: "বিদীর্ণ হওয়া, ফেটে পড়া", english: "to split, cleave", count: 5, cat: "cat6" },
  { id: 1035, arabic: "طَعِمَ", pro: "ত'ইমা", bangla: "খাওয়া", english: "to eat, taste", count: 5, cat: "cat6" },
  { id: 1036, arabic: "طَمَسَ", pro: "তমাছা", bangla: "নষ্ট করা, বিকৃত করা, ম্লান করা", english: "to obliterate, deface", count: 5, cat: "cat6" },
  { id: 1037, arabic: "تَطَهَّرَ", pro: "তাতহ্‌হারা", bangla: "পবিত্র থাকা, পবিত্র হওয়া", english: "to purify oneself", count: 5, cat: "cat6" },
  { id: 1038, arabic: "عَتَا", pro: "আতা", bangla: "অমান্য করা, অবাধ্য হওয়া", english: "to rebel, transgress", count: 5, cat: "cat6" },
  { id: 1039, arabic: "عَثَا", pro: "আছা", bangla: "বিপর্যয় সৃষ্টি করা, বাড়াবাড়ি করা", english: "to spread corruption", count: 5, cat: "cat6" },
  { id: 1040, arabic: "عَجِلَ", pro: "আজিলা", bangla: "তাড়াহুড়া করা", english: "to hasten", count: 5, cat: "cat6" },
  { id: 1041, arabic: "عَجَّلَ", pro: "আজ্জালা", bangla: "তাড়াতাড়ি করা", english: "to hasten, expedite", count: 5, cat: "cat6" },
  { id: 1042, arabic: "اِعْتَذَرَ", pro: "ই'তাযারা", bangla: "অজুহাত পেশ করা", english: "to make excuse", count: 5, cat: "cat6" },
  { id: 1043, arabic: "عَرَجَ", pro: "আরজা", bangla: "ওঠা, চড়া, উত্থিত হওয়া", english: "to ascend", count: 5, cat: "cat6" },
  { id: 1044, arabic: "اِعْتَصَمَ", pro: "ই'তাসমা", bangla: "দৃঢ়ভাবে ধারণ করা", english: "to hold firmly", count: 5, cat: "cat6" },
  { id: 1045, arabic: "عَقَرَ", pro: "আক্বরা", bangla: "হত্যা করা, পায়ের রগ কাটা", english: "to hamstring, slay", count: 5, cat: "cat6" },
  { id: 1046, arabic: "عَمَّرَ", pro: "আম্মারা", bangla: "আয়ু বৃদ্ধি করা", english: "to grant long life", count: 5, cat: "cat6" },
  { id: 1047, arabic: "غَلَّ", pro: "গল্লা", bangla: "খিয়ানত করা, অবরুদ্ধ করা, শিকল পরানো", english: "to defraud, shackle", count: 5, cat: "cat6" },
  { id: 1048, arabic: "أَفْتَىٰ", pro: "আফ্‌তা", bangla: "অভিমত দেওয়া, সমাধান দেওয়া", english: "to give a legal ruling", count: 5, cat: "cat6" },
  { id: 1049, arabic: "فَرَّطَ", pro: "ফার্‌রতা", bangla: "অবহেলা করা, ভুল করা, অন্যায় করা", english: "to neglect, fall short", count: 5, cat: "cat6" },
  { id: 1050, arabic: "فَرَقَ", pro: "ফারক্বা", bangla: "বিভক্ত করা, স্থির করা", english: "to divide, distinguish", count: 5, cat: "cat6" },
  { id: 1051, arabic: "فَصَلَ", pro: "ফাসলা", bangla: "মীমাংসা করা, বেরিয়ে পড়া", english: "to decide, separate", count: 5, cat: "cat6" },
  { id: 1052, arabic: "قَبَضَ", pro: "ক্ববদা", bangla: "গুটিয়ে নেওয়া, সংকুচিত করা", english: "to grasp, contract", count: 5, cat: "cat6" },
  { id: 1053, arabic: "قَرَّبَ", pro: "ক্বর্‌রবা", bangla: "কাছে আনা, নিকটবর্তী করা, পেশ করা", english: "to bring near, present", count: 5, cat: "cat6" },
  { id: 1054, arabic: "اِقْتَرَبَ", pro: "ইক্‌তারবা", bangla: "নিকটবর্তী হওয়া", english: "to draw near", count: 5, cat: "cat6" },
  { id: 1055, arabic: "قَرَّ", pro: "ক্বর্‌রা", bangla: "চোখ জুড়ানো, শান্ত হওয়া, অবস্থান করা", english: "to be cooled/settled", count: 5, cat: "cat6" },
  { id: 1056, arabic: "تَقَطَّعَ", pro: "তাক্বত্ত'আ", bangla: "বিচ্ছিন্ন করা, বিভক্ত করা", english: "to be cut off, severed", count: 5, cat: "cat6" },
  { id: 1057, arabic: "أَكْرَهَ", pro: "আক্‌রহা", bangla: "বাধ্য করা", english: "to compel", count: 5, cat: "cat6" },

//---------------//

{ id: 1058, arabic: "مَقَام / مُقَام", pro: "মাক্বাম / মুক্বাম", bangla: "মর্যাদা, দাঁড়ানোর জায়গা, বাসস্থান", english: "station, standing place, dwelling", count: 14, cat: "cat8" },
{ id: 1059, arabic: "وَالِد / وَالِدَيْ", pro: "ওয়ালিদ / ওয়ালিদাই", bangla: "পিতা / পিতা-মাতা", english: "father / parents", count: 14, cat: "cat8" },
{ id: 1060, arabic: "وَالِدَة / وَالِدَات", pro: "ওয়ালিদাহ / ওয়ালিদাত", bangla: "মা / মায়েরা", english: "mother / mothers", count: 14, cat: "cat8" },
{ id: 1061, arabic: "أَكْبَرُ / أَكَابِرَ", pro: "আক্বার / আকা-বির", bangla: "মহান, বৃহত্তর, সর্বশ্রেষ্ঠ", english: "greater, greatest, elders", count: 13, cat: "cat8" },
{ id: 1062, arabic: "اثْنَا / اثْنَانِ / اثْنَيْنِ / اِثْنَتَيْنِ", pro: "ইছনা / ইছনান / ইছনাইন / ইছনাতাইন", bangla: "দুই", english: "two", count: 13, cat: "cat8" },
{ id: 1063, arabic: "بَغْتَةً", pro: "বাগ্‌তাহ", bangla: "হঠাৎ", english: "suddenly", count: 13, cat: "cat8" },
{ id: 1064, arabic: "ثَوَابٌ", pro: "ছাওয়াব", bangla: "পুরস্কার", english: "reward", count: 13, cat: "cat8" },
{ id: 1065, arabic: "جَمْعٌ / جَمْعَانِ", pro: "জাম্‌'উ / জাম্‌ আ-ন", bangla: "দল, সমাবেশ, একত্রকরণ", english: "group, gathering, collection", count: 13, cat: "cat8" },
{ id: 1066, arabic: "حَافِظٌ / حَافِظُونَ / حَافِظِينَ", pro: "হা-ফিয / হা-ফিজূন / হা-ফিজীন", bangla: "সংরক্ষণকারী, তত্ত্বাবধায়ক", english: "guardian, protector, keeper", count: 13, cat: "cat8" },
{ id: 1067, arabic: "حَرْثٌ", pro: "হারছ", bangla: "শস্যক্ষেত, ফসল", english: "tillage, crop, field", count: 13, cat: "cat8" },
{ id: 1068, arabic: "حُسْنٌ", pro: "হুছনু", bangla: "সুন্দর, উত্তম, ভালো কাজ", english: "good, excellent, good deed", count: 13, cat: "cat8" },
{ id: 1069, arabic: "حَوْلَ", pro: "হাওলা", bangla: "চারপাশ", english: "around", count: 13, cat: "cat8" },
{ id: 1070, arabic: "رِضْوَانٌ", pro: "রিদ্‌ওয়ান", bangla: "সন্তুষ্টি", english: "pleasure, good will", count: 13, cat: "cat8" },
{ id: 1071, arabic: "شَفَاعَةٌ", pro: "শাফা'আহ", bangla: "সুপারিশ", english: "intercession", count: 13, cat: "cat8" },
{ id: 1072, arabic: "صَيْحَةُ", pro: "ছইহাহ", bangla: "প্রচণ্ড গর্জন", english: "loud cry, blast", count: 13, cat: "cat8" },
{ id: 1073, arabic: "غَالِبٌ / غَالِبُونَ / غَالِبِينَ", pro: "গ-লিব / গ-লিবূন / গ-লিবীন", bangla: "বিজয়ী", english: "victorious", count: 13, cat: "cat8" },
{ id: 1074, arabic: "غُلَامٌ / غُلَامَيْنِ / غِلْمَانٌ", pro: "গুলা-মুন / গুলামাইন / গিলমা-ন", bangla: "ছেলে", english: "boy, young man", count: 13, cat: "cat8" },
{ id: 1075, arabic: "قِتَالٌ", pro: "কিতা-ল", bangla: "যুদ্ধ", english: "fighting, war", count: 13, cat: "cat8" },
{ id: 1076, arabic: "مَثْوَى", pro: "মাছওয়া", bangla: "বাসস্থান", english: "abode, dwelling", count: 13, cat: "cat8" },
{ id: 1077, arabic: "مَرَضٌ", pro: "মা'রদ", bangla: "রোগ", english: "disease, sickness", count: 13, cat: "cat8" },
{ id: 1078, arabic: "مُفْلِحُونَ / مُفْلِحِينَ", pro: "মুফলিহুন / মুফলিহীন", bangla: "সফলকাম", english: "successful ones", count: 13, cat: "cat8" },
{ id: 1079, arabic: "مَلِكٌ / مُلُوكَ", pro: "মালিক / মুলূক", bangla: "অধিপতি, রাজা", english: "king, ruler", count: 13, cat: "cat8" },
{ id: 1080, arabic: "نَجْمٌ / نُجُومَ", pro: "নাজ্‌ম / নুজূম", bangla: "তারকা, নক্ষত্র", english: "star", count: 13, cat: "cat8" },
{ id: 1081, arabic: "أَرْحَامُ", pro: "আরহা-ম", bangla: "গর্ভ, আত্মীয়তার বন্ধন", english: "wombs, kinship ties", count: 12, cat: "cat8" },
{ id: 1082, arabic: "أَفْوَاهٍ", pro: "আফওয়াহ", bangla: "মুখ", english: "mouths", count: 12, cat: "cat8" },
{ id: 1083, arabic: "أَيْنَ", pro: "আইনা", bangla: "যেখানে, কোথায়", english: "where", count: 12, cat: "cat8" },
{ id: 1084, arabic: "إِحْسَانٌ", pro: "ইহছা-ন", bangla: "সদ্ব্যবহার, কল্যাণ, উত্তম", english: "kindness, excellence, good treatment", count: 12, cat: "cat8" },
{ id: 1085, arabic: "إِسْمَاعِيلُ", pro: "ইছমা'ঈল", bangla: "ইসমাঈল (আ.)", english: "Ismail (AS)", count: 12, cat: "cat8" },
{ id: 1086, arabic: "إِمَامٌ / أَئِمَّةَ", pro: "ইমাম / আ ইম্মাহ", bangla: "নেতা, পথপ্রদর্শক", english: "leader, guide", count: 12, cat: "cat8" },
{ id: 1087, arabic: "إِنجِيلُ", pro: "ইনজীল", bangla: "ইঞ্জিল শরিফ", english: "the Gospel", count: 12, cat: "cat8" },
{ id: 1088, arabic: "ثَلَاثَةٌ", pro: "ছালা-ছাহ", bangla: "তিন", english: "three", count: 12, cat: "cat8" },
{ id: 1089, arabic: "حَنِيفٌ / حُنَفَاءَ", pro: "হানীফ / হুনাফা-আ", bangla: "খাঁটি মন, একনিষ্ঠ", english: "upright, devoted sincerely", count: 12, cat: "cat8" },
{ id: 1090, arabic: "صُمٌّ", pro: "ছুম্মুন", bangla: "বধির", english: "deaf", count: 12, cat: "cat8" },
{ id: 1091, arabic: "طِينٍ", pro: "তীন", bangla: "কাদামাটি", english: "clay", count: 12, cat: "cat8" },
{ id: 1092, arabic: "عَامِلٌ / عَامِلِينَ / عَامِلُونَ", pro: "'আমিল / আমিলীন / আমিলূন", bangla: "আমলকারী, কর্মসম্পাদনকারী", english: "worker, doer", count: 12, cat: "cat8" },
{ id: 1093, arabic: "عَامِلَةٌ", pro: "আমিলাহ", bangla: "কর্মসম্পাদনকারীনী", english: "female worker, laboring", count: 12, cat: "cat8" },
{ id: 1094, arabic: "فَتْحٌ / فَتَّاحٌ", pro: "ফাতহুন / ফাত্তাহ", bangla: "বিজয়, মীমাংসা", english: "victory, judge/opener", count: 12, cat: "cat8" },
{ id: 1095, arabic: "لَحْمٌ", pro: "লাহ্‌মু", bangla: "গোশ্‌ত", english: "meat, flesh", count: 12, cat: "cat8" },
{ id: 1096, arabic: "مُسْرِفٌ / مُسْرِفُونَ / مُسْرِفِينَ", pro: "মুছরিফ / মুছরিফূন / মুছরিফীন", bangla: "সীমালঙ্ঘনকারী, অপব্যয়কারী", english: "transgressor, extravagant one", count: 12, cat: "cat8" },
{ id: 1097, arabic: "مَسْكَنٌ / مَسْكَنَةٌ / مَسَاكِنُ", pro: "মাছকান / মাছকানাহ / মাছা-কিন", bangla: "বাসস্থান", english: "dwelling, residence", count: 12, cat: "cat8" },
{ id: 1098, arabic: "مُعْجِزٌ / مُعْجِزِينَ", pro: "মু'জিয / মু'জিযীন", bangla: "অক্ষমকারী", english: "one who frustrates/escapes", count: 12, cat: "cat8" },
{ id: 1099, arabic: "مَوْعِدٌ / مَوْعِدَةٌ", pro: "মাও'ইদ / মাও'ইদাহ", bangla: "ওয়াদা, নির্ধারিত সময়", english: "promise, appointed time", count: 12, cat: "cat8" },
{ id: 1100, arabic: "نُطْفَةٍ", pro: "নুতফাহ", bangla: "শুক্রবিন্দু", english: "sperm-drop", count: 12, cat: "cat8" },
{ id: 1101, arabic: "وَرَاءَ", pro: "ওয়া রা-আ", bangla: "ব্যতীত, পেছনে, আড়ালে", english: "besides, behind", count: 12, cat: "cat8" },
{ id: 1102, arabic: "وِزْرٌ / أَوْزَارَ", pro: "উইযরা / আওযা-র", bangla: "বোঝা, ভার", english: "burden, load", count: 12, cat: "cat8" },
{ id: 1103, arabic: "إِبْلِيسُ", pro: "ইবলীছ", bangla: "ইবলিশ (শয়তান)", english: "Iblis (Satan)", count: 11, cat: "cat8" },
{ id: 1104, arabic: "إِحْدَى", pro: "ইহদা", bangla: "কাউকে, যেকোনো একটি", english: "one of, someone", count: 11, cat: "cat8" },
{ id: 1105, arabic: "بَرِیءٌ / بَرِیئُونَ", pro: "বারী'উন / বারীঊনা", bangla: "মুক্ত, সম্পর্কহীন, দায়িত্বমুক্ত", english: "free of, innocent, disassociated", count: 11, cat: "cat8" },
{ id: 1106, arabic: "بَغْیَ", pro: "বাগ্‌ইয়া", bangla: "জিদ, বাড়াবাড়ি, সীমালঙ্ঘন", english: "transgression, rebellion", count: 11, cat: "cat8" },
{ id: 1107, arabic: "تَوَّابٌ / تَوَّابِينَ", pro: "তাওওয়াব / তাওওয়া-বীন", bangla: "ক্ষমাশীল, তওবা গ্রহণকারী", english: "oft-relenting, accepting repentance", count: 11, cat: "cat8" },
{ id: 1108, arabic: "ثَمَنٍ", pro: "ছামান", bangla: "মূল্য, স্বার্থ", english: "price, worth", count: 11, cat: "cat8" },
{ id: 1109, arabic: "حَسْبُ", pro: "হাছবু", bangla: "যথেষ্ট", english: "sufficient, enough", count: 11, cat: "cat8" },
{ id: 1110, arabic: "حَلِيمٌ", pro: "হালীম", bangla: "ধীরস্থির, ধৈর্যশীল", english: "forbearing, patient", count: 11, cat: "cat8" },
{ id: 1111, arabic: "خَالِقٌ / خَالِقِينَ / خَالِقُونَ", pro: "খ-লিক / খ-লিকীন / খ-লিকূন", bangla: "সৃষ্টিকর্তা", english: "creator", count: 11, cat: "cat8" },
{ id: 1112, arabic: "خِزْیٌ", pro: "খিয্‌উন", bangla: "অপমান", english: "disgrace, humiliation", count: 11, cat: "cat8" },
{ id: 1113, arabic: "سِرَّ", pro: "ছির্‌", bangla: "গোপন কথা, রহস্য", english: "secret", count: 11, cat: "cat8" },
{ id: 1114, arabic: "سَنَةً / سِنِينَ", pro: "ছানাহ / ছিনীন", bangla: "বছর", english: "year, years", count: 11, cat: "cat8" },
{ id: 1115, arabic: "شَرَابٌ", pro: "শা র-ব", bangla: "সুপেয় পানীয়", english: "drink, beverage", count: 11, cat: "cat8" },
{ id: 1116, arabic: "شُعَيْبٌ", pro: "শু'আইব", bangla: "শুয়াইব (আ.)", english: "Shu'aib (AS)", count: 11, cat: "cat8" },
{ id: 1117, arabic: "شِيعَةٌ / شِيَعًا / أَشْيَاعَ", pro: "শী'আহ / শীআ'আন / আশ্‌ইয়া-আ", bangla: "দল, জাতি", english: "sect, faction, group", count: 11, cat: "cat8" },
{ id: 1118, arabic: "ضَالًّا / ضَالِّينَ / ضَالُّونَ", pro: "দ-ল্লান / দ-ল্লীন / দ-ল্লূন", bangla: "পথভ্রষ্টতা, বিভ্রান্তি", english: "astray, misguided one(s)", count: 11, cat: "cat8" },
{ id: 1119, arabic: "عَدْنٍ", pro: "'আদনিন", bangla: "চিরস্থায়ী", english: "eternal, everlasting (Eden)", count: 11, cat: "cat8" },
{ id: 1120, arabic: "عِدَّةٌ", pro: "'ইদ্দাহ", bangla: "সংখ্যা, ইদ্দত", english: "number, waiting period", count: 11, cat: "cat8" },
{ id: 1121, arabic: "عِزَّةٌ", pro: "ইয্‌যাহ", bangla: "সম্মান, ঔদ্ধত্য", english: "honor, might, arrogance", count: 11, cat: "cat8" },
{ id: 1122, arabic: "عِنَبٍ / أَعْنَابٍ", pro: "'ইনাব / আ'না-ব", bangla: "আঙুর", english: "grape(s)", count: 11, cat: "cat8" },
{ id: 1123, arabic: "فَاكِهَةٌ", pro: "ফা-কিহাহ", bangla: "ফলমূল", english: "fruit", count: 11, cat: "cat8" },
{ id: 1124, arabic: "فَسَادٌ", pro: "ফাছা-দ", bangla: "বিপর্যয়, অশান্তি", english: "corruption, mischief", count: 11, cat: "cat8" },
{ id: 1125, arabic: "قَدَرٌ", pro: "ক্বদার", bangla: "সুনির্ধারিত, সামর্থ্য, পরিমাণ", english: "measure, decree, capability", count: 11, cat: "cat8" },
{ id: 1126, arabic: "كَثِيرَة", pro: "কাছীরাহ", bangla: "অধিকাংশ, অনেক", english: "much, many", count: 11, cat: "cat8" },
{ id: 1127, arabic: "مَجْنُونٌ", pro: "মায্‌নূন", bangla: "পাগল", english: "insane, possessed", count: 11, cat: "cat8" },
{ id: 1128, arabic: "مُخْلِص / مُخْلِصُونَ / مُخْلِصِينَ", pro: "মুখলিস / মুখলিসূন / মুখলিসীন", bangla: "একনিষ্ঠ, বিশুদ্ধচিত্ত", english: "sincere, devoted one(s)", count: 11, cat: "cat8" },
{ id: 1129, arabic: "مُخْلَص / مُخْلَصِينَ", pro: "মুখলাস / মুখলাসীন", bangla: "নির্বাচিত, বাছাইকৃত", english: "chosen one(s)", count: 11, cat: "cat8" },
{ id: 1130, arabic: "مَسِيحٌ", pro: "মাছীহ", bangla: "ঈসা আ., যা মোছা হয়", english: "the Messiah (Isa AS)", count: 11, cat: "cat8" },
{ id: 1131, arabic: "مَشْرِقٌ / مَشْرِقَيْنِ / مَشَارِقَ", pro: "মাশরিক / মাশরিকীন / মাশারিক", bangla: "পূর্ব", english: "east", count: 11, cat: "cat8" },
{ id: 1132, arabic: "نَاصِرَ / نَاصِرِينَ", pro: "না-ছির / না-ছিরীন", bangla: "সাহায্যকারী", english: "helper(s)", count: 11, cat: "cat8" },
{ id: 1133, arabic: "نَجْوَىٰ", pro: "নাজওয়া", bangla: "গোপন পরামর্শ, একান্ত কথা", english: "secret counsel, private talk", count: 11, cat: "cat8" },
{ id: 1134, arabic: "نَخْلٌ", pro: "নাখল", bangla: "খেজুর, খেজুরগাছ", english: "date-palm", count: 11, cat: "cat8" },
{ id: 1135, arabic: "نَفْعٌ", pro: "নাফ্‌ই", bangla: "উপকার, কল্যাণ", english: "benefit, profit", count: 11, cat: "cat8" },
{ id: 1136, arabic: "هُزُوًا", pro: "হুযুওয়ান", bangla: "ঠাট্টা-বিদ্রুপ", english: "mockery, ridicule", count: 11, cat: "cat8" },
{ id: 1137, arabic: "هَوَىٰ / هَوَاءٌ", pro: "হাওয়া' / হাওয়াউন", bangla: "প্রবৃত্তির তাড়না, খারাপ কামনা", english: "desire, whim, evil inclination", count: 11, cat: "cat8" },
{ id: 1138, arabic: "ءَامِنِينَ", pro: "আমিনীন", bangla: "নিরাপদ, বিশ্বস্ত", english: "secure, safe ones", count: 10, cat: "cat8" },
{ id: 1139, arabic: "أَدْنَىٰ", pro: "আদনা", bangla: "নগণ্য, নিকটবর্তী", english: "meager, nearer", count: 10, cat: "cat8" },
{ id: 1140, arabic: "أَعْرَابٌ", pro: "আ'রাব", bangla: "বেদুইন, মরুবাসী", english: "bedouins, desert dwellers", count: 10, cat: "cat8" },
{ id: 1141, arabic: "جَاهِلٌ / جَاهِلِينَ / جَاهِلُونَ", pro: "জাহিল / জাহিলীন / জাহিলূন", bangla: "মূর্খ, অজ্ঞ", english: "ignorant one(s)", count: 10, cat: "cat8" },
{ id: 1142, arabic: "جِنَّةٌ", pro: "জিন্নাহ", bangla: "জিন", english: "jinn", count: 10, cat: "cat8" },
{ id: 1143, arabic: "حِجَارَةٌ", pro: "হিজারাহ", bangla: "পাথর", english: "stone(s)", count: 10, cat: "cat8" },
{ id: 1144, arabic: "حُسْنَىٰ", pro: "হুছনা", bangla: "কল্যাণ, উত্তম, সুন্দর", english: "the best, most excellent", count: 10, cat: "cat8" },
{ id: 1145, arabic: "خَيْرَاتٍ", pro: "খইর-ত", bangla: "কল্যাণ, ভালো, সচ্চরিত্র", english: "good deeds, virtues", count: 10, cat: "cat8" },
{ id: 1146, arabic: "دَمٌ / دِمَاءَ", pro: "দাম / দিমা-আ", bangla: "রক্ত", english: "blood", count: 10, cat: "cat8" },
{ id: 1147, arabic: "رَءُوفٌ", pro: "রঊফ", bangla: "দয়ালু, করুণাময়, স্নেহশীল", english: "kind, compassionate", count: 10, cat: "cat8" },
{ id: 1148, arabic: "رِجْسٌ", pro: "রিজ্‌ছ", bangla: "শাস্তি, অপবিত্র, কলুষতা", english: "punishment, impurity, filth", count: 10, cat: "cat8" },
{ id: 1149, arabic: "رَوَاسِیَ / رَاسِيَاتٍ", pro: "র ওয়াছিয়া / র-ছি আ-ত", bangla: "সুদৃঢ় পর্বত, পর্বতমালা", english: "firm mountains, mountain ranges", count: 10, cat: "cat8" },
{ id: 1150, arabic: "زَرْعٌ / زُرُوعٍ", pro: "যার'উন / যুরূ'ইন", bangla: "শস্য, ফসল, চাষাবাদ", english: "crop, cultivation", count: 10, cat: "cat8" },
{ id: 1151, arabic: "سَعْيٌ", pro: "ছা'য়ু", bangla: "দৌড়, কর্মপ্রচেষ্টা", english: "effort, striving", count: 10, cat: "cat8" },
{ id: 1152, arabic: "سُورَةٌ / سُوَرٍ", pro: "ছূরাহ / ছুওয়ারিন", bangla: "সূরা", english: "surah, chapter", count: 10, cat: "cat8" },
{ id: 1153, arabic: "صَاحِبٌ / صَاحِبَةٌ", pro: "ছ-হিব / ছ-হিবাহ", bangla: "সাথি", english: "companion", count: 10, cat: "cat8" },
{ id: 1154, arabic: "صُورٍ", pro: "ছূর", bangla: "শিঙা", english: "trumpet, horn", count: 10, cat: "cat8" },
{ id: 1155, arabic: "ضَرُّ", pro: "দর্‌রু", bangla: "ক্ষতি", english: "harm, adversity", count: 10, cat: "cat8" },
{ id: 1156, arabic: "طُورَ", pro: "তূর", bangla: "তুর পর্বত", english: "Mount Tur (Sinai)", count: 10, cat: "cat8" },
{ id: 1157, arabic: "عَابِدٌ / عَابِدُونَ / عَابِدِينَ", pro: "'আ-বিদ / আ-বিদূন / আ-বিদীন", bangla: "ইবাদতকারী, দাস", english: "worshipper(s), servant(s)", count: 10, cat: "cat8" },
{ id: 1158, arabic: "عِجْلَ", pro: "'ইজলা", bangla: "গো-বাছুর", english: "calf", count: 10, cat: "cat8" },
{ id: 1159, arabic: "عَرَبِیٌّ", pro: "আরাবী", bangla: "আরবি ভাষা", english: "Arabic (language)", count: 10, cat: "cat8" },
{ id: 1160, arabic: "عَصَا", pro: "'আছা", bangla: "লাঠি", english: "staff, stick", count: 10, cat: "cat8" },
{ id: 1161, arabic: "فِئَةٌ / فِئَتَيْنِ / فِئَتَانِ", pro: "ফিআহ / ফিআতাইন / ফিআতা-ন", bangla: "দল", english: "group, party", count: 10, cat: "cat8" },
{ id: 1162, arabic: "فَقِير / فُقَرَاءُ", pro: "ফাক্বীর / ফুকারা-উ", bangla: "দরিদ্র, মুখাপেক্ষী", english: "poor, needy", count: 10, cat: "cat8" },
{ id: 1163, arabic: "فَقْر", pro: "ফাক্‌র", bangla: "দারিদ্র্য", english: "poverty", count: 10, cat: "cat8" },
{ id: 1164, arabic: "قَتْلُ", pro: "কত্‌লু", bangla: "হত্যা", english: "killing", count: 10, cat: "cat8" },
{ id: 1165, arabic: "كَيْل", pro: "কাইল", bangla: "পরিমাপ, বরাদ্দ", english: "measure, allotment", count: 10, cat: "cat8" },
{ id: 1166, arabic: "لِبَاسٌ", pro: "লিবাছ", bangla: "পোশাক, আচ্ছাদন", english: "clothing, covering", count: 10, cat: "cat8" },
{ id: 1167, arabic: "لَهْوٌ", pro: "লাহ্‌উন", bangla: "খেলা-তামাশা, কৌতুক", english: "amusement, diversion", count: 10, cat: "cat8" },
{ id: 1168, arabic: "مِائَةٌ / مِائَتَيْنِ", pro: "মিআহ / মিআতাইন", bangla: "শত", english: "hundred", count: 10, cat: "cat8" },
{ id: 1169, arabic: "مُحْضَرٌ / مُحْضَرِينَ / مُحْضَرُونَ", pro: "মুহদর / মুহদরীন / মুহদরূন", bangla: "উপস্থিত, বিদ্যমান", english: "present, brought forth", count: 10, cat: "cat8" },
{ id: 1170, arabic: "مُخْتَلِفٌ / مُخْتَلِفُونَ / مُخْتَلِفِينَ", pro: "মুখতালিফ / মুখতালিফূন / মুখতালিফীন", bangla: "মতবিরোধকারী, বিভিন্ন, বিচিত্র", english: "differing, various", count: 10, cat: "cat8" },
{ id: 1171, arabic: "مَدْيَنَ", pro: "মাদ্‌ইয়ান", bangla: "মাদইয়ান", english: "Madyan (Midian)", count: 10, cat: "cat8" },
{ id: 1172, arabic: "مَدِينَةٌ", pro: "মাদীনাহ", bangla: "মদিনা, শহর", english: "city, Madinah", count: 10, cat: "cat8" },
{ id: 1173, arabic: "مَرِيضٌ / مَرْضَىٰ", pro: "মারীদ / মার্‌দ", bangla: "অসুস্থ, রোগী", english: "sick, ill person", count: 10, cat: "cat8" },
{ id: 1174, arabic: "مُسْتَقَرٌّ", pro: "মুছতাকর্‌রুন", bangla: "অবস্থান, সময়, বাসস্থান", english: "settled place, resting time", count: 10, cat: "cat8" },
{ id: 1175, arabic: "مُصِيبَةٌ", pro: "মুছীবাহ", bangla: "মুসিবত, বিপদ", english: "calamity, affliction", count: 10, cat: "cat8" },
{ id: 1176, arabic: "مَغْرِبٌ / مَغْرِبَيْنِ", pro: "মাগ্‌রিব / মাগরিবীন", bangla: "পশ্চিম, অস্তাচল", english: "west, place of sunset", count: 10, cat: "cat8" },
{ id: 1177, arabic: "وَالِدَيْ", pro: "ওয়ালিদাই", bangla: "পিতা-মাতা", english: "parents", count: 10, cat: "cat8" },
{ id: 1178, arabic: "يَسِيرٌ", pro: "ইয়াছীর", bangla: "সহজ, ধীরভাবে", english: "easy, simple", count: 10, cat: "cat8" },
{ id: 1179, arabic: "آتٍ / آتِيَةٌ", pro: "আতী / আতিয়াহ", bangla: "আসা", english: "coming, that which comes", count: 9, cat: "cat8" },
{ id: 1180, arabic: "أَذًى", pro: "আযা", bangla: "কষ্ট, নির্যাতন", english: "harm, injury", count: 9, cat: "cat8" },
{ id: 1181, arabic: "أَرْبَعَةٌ", pro: "আরবা'আহ", bangla: "চার", english: "four", count: 9, cat: "cat8" },
{ id: 1182, arabic: "أَسَاطِيرُ", pro: "আছা-তীর", bangla: "উপকথা, গল্পকাহিনি", english: "fables, legends", count: 9, cat: "cat8" },
{ id: 1183, arabic: "أَضَلُّ", pro: "আদল্লু", bangla: "বিভ্রান্ত, পথভ্রষ্ট", english: "more astray", count: 9, cat: "cat8" },
{ id: 1184, arabic: "أَوْلَىٰ", pro: "আওলা", bangla: "যোগ্য, ঘনিষ্ঠ, দুর্ভোগ", english: "more worthy, closer, woe", count: 9, cat: "cat8" },
{ id: 1185, arabic: "إِفْكٌ", pro: "ইফ্‌ক", bangla: "মিথ্যা অপবাদ", english: "falsehood, slander", count: 9, cat: "cat8" },
{ id: 1186, arabic: "تِجَارَةٌ", pro: "তিজারহ", bangla: "ব্যবসা-বাণিজ্য", english: "trade, commerce", count: 9, cat: "cat8" },
{ id: 1187, arabic: "تَذْكِرَةٌ", pro: "তায্‌কিরা", bangla: "শিক্ষা, উপদেশ", english: "reminder, admonition", count: 9, cat: "cat8" },
{ id: 1188, arabic: "جُلُودٌ", pro: "জুলূদ", bangla: "দেহ, চামড়া, ত্বক", english: "skins, hides", count: 9, cat: "cat8" },
{ id: 1189, arabic: "حُبٌّ", pro: "হুব্ব", bangla: "ভালোবাসা", english: "love", count: 9, cat: "cat8" },
{ id: 1190, arabic: "حَجٌّ", pro: "হাজ্জ", bangla: "হজ", english: "pilgrimage (Hajj)", count: 9, cat: "cat8" },
{ id: 1191, arabic: "خَبِيثٌ / خَبِيثِينَ / خَبِيثُونَ", pro: "খবীছ / খবীছীন / খবীছুন", bangla: "নিকৃষ্ট, দুশ্চরিত্র, অপবিত্র", english: "vile, wicked one(s)", count: 9, cat: "cat8" },
{ id: 1192, arabic: "خَلِيفَةٌ / خَلَائِفَ / خُلَفَاءُ", pro: "খলীফাহ / খলা-ইফ / খুলাফা-আ", bangla: "প্রতিনিধি, স্থলাভিষিক্ত", english: "successor, vicegerent", count: 9, cat: "cat8" },
{ id: 1193, arabic: "رِجْزٌ / رُجْزٌ", pro: "রিজ্‌যা / রুজ্‌যা", bangla: "শাস্তি, অপবিত্রতা", english: "punishment, filth", count: 9, cat: "cat8" },
{ id: 1194, arabic: "رَقَبَةٌ / رِقَابٍ", pro: "রক্বাবাহ / রিকা-ব", bangla: "দাস, ঘাড়", english: "slave, neck", count: 9, cat: "cat8" },
{ id: 1195, arabic: "سَبَبٌ / أَسْبَابٍ", pro: "ছাবাব / আছবা-ব", bangla: "কারণ, সম্পর্ক, পথনির্দেশ, সিঁড়ি", english: "cause, means, way", count: 9, cat: "cat8" },
{ id: 1196, arabic: "سَحَابٌ", pro: "ছাহা-ব", bangla: "মেঘ/ মেঘমালা", english: "cloud(s)", count: 9, cat: "cat8" },
{ id: 1197, arabic: "سَوْءٍ", pro: "ছাওয়্‌ইন", bangla: "খারাপ, নিকৃষ্ট", english: "evil, bad", count: 9, cat: "cat8" },
{ id: 1198, arabic: "شَفِيعٌ / شُفَعَاءُ", pro: "শাফী' / শুফাআ-উ", bangla: "সুপারিশকারী", english: "intercessor(s)", count: 9, cat: "cat8" },
{ id: 1199, arabic: "شَكُورٌ", pro: "শাকূর", bangla: "কৃতজ্ঞ, গুণগ্রাহী", english: "grateful, appreciative", count: 9, cat: "cat8" },
{ id: 1200, arabic: "صِيَامٌ / صَوْمُ", pro: "ছিয়াম / ছওমু", bangla: "রোজা", english: "fasting", count: 9, cat: "cat8" },
{ id: 1201, arabic: "ضَرَّاءُ", pro: "দর্‌রা-উ", bangla: "রোগ-ব্যাধি, দুঃখকষ্ট, বিপদ", english: "hardship, adversity", count: 9, cat: "cat8" },
{ id: 1202, arabic: "ضَلَالَةٌ", pro: "দলালাহ", bangla: "বিভ্রান্তি, পথভ্রষ্টতা", english: "misguidance, error", count: 9, cat: "cat8" },
{ id: 1203, arabic: "طُغْيَانٌ", pro: "তুগ্‌ইয়ান", bangla: "অবাধ্যতা, সীমালঙ্ঘন", english: "transgression, rebellion", count: 9, cat: "cat8" },
{ id: 1204, arabic: "عَامٌ / عَامَيْنِ", pro: "আ-ম / আ-মাইন", bangla: "বছর", english: "year(s)", count: 9, cat: "cat8" },
{ id: 1205, arabic: "عِبَادَةٌ", pro: "ইবাদাহ", bangla: "ইবাদত, উপাসনা", english: "worship", count: 9, cat: "cat8" },
{ id: 1206, arabic: "عُنُقٌ / أَعْنَاقٌ", pro: "'উনুক / আ'না-ক", bangla: "ঘাড়, গলা", english: "neck(s)", count: 9, cat: "cat8" },
{ id: 1207, arabic: "عِوَجًا", pro: "ইওয়াজা", bangla: "দোষ, বক্রতা", english: "crookedness", count: 9, cat: "cat8" },
{ id: 1208, arabic: "غُرُورٌ", pro: "গুরূর", bangla: "ছলনা, ধোঁকা, প্রতারণা", english: "delusion, deception", count: 9, cat: "cat8" },
{ id: 1209, arabic: "غِلٌّ / أَغْلَالٌ", pro: "গিল্ / আগলাল", bangla: "শিকল, বেড়ী, হিংসা", english: "shackle(s), rancor", count: 9, cat: "cat8" },
{ id: 1210, arabic: "فَاعِلٌ / فَاعِلُونَ / فَاعِلِينَ", pro: "ফা'ইল / ফাইলূন / ফাইলীন", bangla: "সক্রিয়, কার্য সম্পাদনকারী", english: "doer(s), one(s) who does", count: 9, cat: "cat8" },
{ id: 1211, arabic: "قَرَارٌ", pro: "করার", bangla: "স্থিতি, আশ্রয়, বাসস্থান", english: "resting place, settlement", count: 9, cat: "cat8" },
{ id: 1212, arabic: "قَوِيٌّ", pro: "ক্বউইয়ুন", bangla: "শক্তিশালী", english: "strong, powerful", count: 9, cat: "cat8" },
{ id: 1213, arabic: "لَغْوٌ", pro: "লাগ্‌উন", bangla: "অর্থহীন শপথ, নিরর্থক কথা", english: "vain talk, idle speech", count: 9, cat: "cat8" },
{ id: 1214, arabic: "لَوْنٌ", pro: "লাওন", bangla: "রং", english: "color", count: 9, cat: "cat8" },
{ id: 1215, arabic: "مَآبٍ", pro: "মাআ-ব", bangla: "পরিণাম, গন্তব্যস্থল, প্রত্যাবর্তন", english: "return, final destination", count: 9, cat: "cat8" },
{ id: 1216, arabic: "مُبَشِّرٌ / مُبَشِّرَاتٌ / مُبَشِّرِينَ", pro: "মুবাশশির / মুবাশশিরাত / মুবাশশিরীন", bangla: "সুসংবাদদাতা", english: "bearer(s) of good news", count: 9, cat: "cat8" },
{ id: 1217, arabic: "مَبْعُوثُونَ / مَبْعُوثِينَ", pro: "মাব'ঊছূন / মাব'ঊছীন", bangla: "উত্থিত", english: "raised up, resurrected", count: 9, cat: "cat8" },
{ id: 1218, arabic: "مَتَىٰ", pro: "মাতা", bangla: "কখন", english: "when", count: 9, cat: "cat8" },
{ id: 1219, arabic: "مُحِيطٌ", pro: "মুহীত", bangla: "পরিবেষ্টনকারী, আয়ত্তকারী", english: "encompassing", count: 9, cat: "cat8" },
{ id: 1220, arabic: "مَعْلُومٌ", pro: "মা'লূম", bangla: "নির্দিষ্ট, অবগত", english: "known, specified", count: 9, cat: "cat8" },
{ id: 1221, arabic: "مَوْعِظَةٌ", pro: "মাওগ্‌'ইযাহ", bangla: "উপদেশ", english: "admonition, exhortation", count: 9, cat: "cat8" },
{ id: 1222, arabic: "نَبَاتٌ", pro: "নাবা-ত", bangla: "গড়ে তোলা, উদ্ভিদ", english: "plant, growth", count: 9, cat: "cat8" },
{ id: 1223, arabic: "وَاسِعٌ", pro: "ওয়া-ছি'উন", bangla: "ব্যাপক, বিশাল, সর্বব্যাপী", english: "vast, all-encompassing", count: 9, cat: "cat8" },
{ id: 1224, arabic: "يَهُودُ", pro: "ইয়াহূদ", bangla: "ইহুদি", english: "Jews", count: 9, cat: "cat8" },
{ id: 1225, arabic: "آنَ", pro: "আনা", bangla: "এখন", english: "now", count: 8, cat: "cat8" },
{ id: 1226, arabic: "أَشُدَّ", pro: "আশুদ্দা", bangla: "যৌবন, প্রাপ্তবয়স", english: "full strength, maturity", count: 8, cat: "cat8" },
{ id: 1227, arabic: "بِرٌّ", pro: "বির্‌রু", bangla: "সৎকাজ, পুণ্য", english: "righteousness", count: 8, cat: "cat8" },
{ id: 1228, arabic: "بُرْهَانٌ", pro: "বুরহান", bangla: "প্রমাণ, দলিল, নিদর্শন", english: "proof, evidence", count: 8, cat: "cat8" },
{ id: 1229, arabic: "ثِيَابٌ", pro: "ছিয়াব", bangla: "কাপড়, পোশাক", english: "garments", count: 8, cat: "cat8" },
{ id: 1230, arabic: "جَانِبٍ", pro: "জা-নিব", bangla: "দিক, পাশ", english: "side", count: 8, cat: "cat8" },
{ id: 1231, arabic: "جَدِيدٍ", pro: "জাদীদ", bangla: "নতুন", english: "new", count: 8, cat: "cat8" },
{ id: 1232, arabic: "جَنْبٍ / جُنُوبٌ", pro: "জান্‌ব / জুনূব", bangla: "পাশ (দিক)", english: "side, flank", count: 8, cat: "cat8" },
{ id: 1233, arabic: "خَزَائِنُ", pro: "খযা-ইন", bangla: "ধনভান্ডার", english: "treasuries", count: 8, cat: "cat8" },
{ id: 1234, arabic: "خَشْيَةَ", pro: "খশ্‌ইয়াহ", bangla: "ভয়", english: "fear, awe", count: 8, cat: "cat8" },
{ id: 1235, arabic: "خَطِيئَةً", pro: "খতীআহ", bangla: "পাপ, অপরাধ", english: "sin, offense", count: 8, cat: "cat8" },
{ id: 1236, arabic: "خِلَالِ", pro: "খিলাল", bangla: "ভেতরে, ফাঁকে ফাঁকে, বন্ধুত্ব", english: "amidst, friendship", count: 8, cat: "cat8" },
{ id: 1237, arabic: "ذَهَبٍ", pro: "যাহাব", bangla: "স্বর্ণ", english: "gold", count: 8, cat: "cat8" },
{ id: 1238, arabic: "رَاكِعٌ / رَاكِعِينَ / رَاكِعُونَ / رُكَّعٍ", pro: "র'কি' / র'কি'ঈন / র'কি'ঊন / রুক্কা'ই", bangla: "রুকুকারী", english: "one who bows", count: 8, cat: "cat8" },
{ id: 1239, arabic: "سَرِيعُ", pro: "ছারী'উ", bangla: "দ্রুত, তৎপর", english: "swift", count: 8, cat: "cat8" },
{ id: 1240, arabic: "شِمَالٍ / شَمَائِلِ", pro: "শিমাল / শামা-ইল", bangla: "বামদিক", english: "left side", count: 8, cat: "cat8" },
{ id: 1241, arabic: "صَاعِقَةُ / صَوَاعِقِ", pro: "ছ'ইকাহ / ছওয়া-ইক", bangla: "বজ্রধ্বনি, বজ্রাঘাত", english: "thunderbolt", count: 8, cat: "cat8" },
{ id: 1242, arabic: "صُحُفٌ", pro: "ছুহুফ", bangla: "সহিফা, কিতাব, গ্রন্থ", english: "scriptures, scrolls", count: 8, cat: "cat8" },
{ id: 1243, arabic: "صَدَقَاتِ", pro: "ছদাক্বত", bangla: "দান, সাদকা", english: "charity", count: 8, cat: "cat8" },
{ id: 1244, arabic: "صَوْتُ / أَصْوَاتُ", pro: "ছওতু / আছওয়াত", bangla: "কণ্ঠস্বর, আওয়াজ", english: "voice, sound", count: 8, cat: "cat8" },
{ id: 1245, arabic: "طَاغُوتُ", pro: "ত্বাগূত", bangla: "তাগুত, অসত্য দেবতা", english: "false deity", count: 8, cat: "cat8" },
{ id: 1246, arabic: "طَيِّبٍ", pro: "তইয়িব", bangla: "পবিত্র, উৎকৃষ্ট, সচ্চরিত্র", english: "pure, good", count: 8, cat: "cat8" },
{ id: 1247, arabic: "ظَاهِرٌ / ظَاهِرِينَ / ظَاهِرَةً", pro: "যাহির / যাহিরীন / যাহিরাহ", bangla: "প্রকাশ্য, বাহ্যিক", english: "apparent, outward", count: 8, cat: "cat8" },
{ id: 1248, arabic: "عُدْوَانَ", pro: "উদওয়ান", bangla: "সীমালঙ্ঘন, বাড়াবাড়ি", english: "transgression", count: 8, cat: "cat8" },
{ id: 1249, arabic: "عَشِيَّ / عَشِيَّةً", pro: "'আশিইয়্যি / 'আশিয়্যাহ", bangla: "সন্ধ্যা, বিকেল", english: "evening", count: 8, cat: "cat8" },
{ id: 1250, arabic: "عَقِبَ / أَعْقَابِ", pro: "'আকিব / আ'কা-ব", bangla: "পায়ের গোড়ালি, পরবর্তী", english: "heel, aftermath", count: 8, cat: "cat8" },
{ id: 1251, arabic: "عَلِيٌّ", pro: "'আলিইয়্যু", bangla: "সর্বোচ্চ, বিজয়ী, ঊর্ধ্ব", english: "most high", count: 8, cat: "cat8" },
{ id: 1252, arabic: "غَلِيظٍ / غِلَاظٌ", pro: "গালীয্ / গিলায্", bangla: "পাষাণ, দৃঢ়, কঠিন", english: "harsh, severe", count: 8, cat: "cat8" },
{ id: 1253, arabic: "فَرْجٍ / فُرُوجَ", pro: "ফার্জ / ফুরূজ", bangla: "লজ্জাস্থান, ফাটল", english: "private part, gap", count: 8, cat: "cat8" },
{ id: 1254, arabic: "فَصْلِ", pro: "ফাছলি", bangla: "মীমাংসা/ফয়সালা, বিচার", english: "judgment, decision", count: 8, cat: "cat8" },
{ id: 1255, arabic: "قَانِتٌ / قَانِتِينَ / قَانِتُونَ / قَانِتَاتٍ", pro: "ক্বানিত / ক্বানিতীন / ক্বানিতূন / ক্বানিতা-ত", bangla: "বিনীত, অনুগত", english: "obedient, devout", count: 8, cat: "cat8" },
{ id: 1256, arabic: "قَدَمٍ / أَقْدَامَ", pro: "ক্বদাম / আক্বদা-ম", bangla: "পা, পদক্ষেপ, মর্যাদা", english: "foot, footstep", count: 8, cat: "cat8" },
{ id: 1257, arabic: "قَرِينٌ / قُرَنَاءُ", pro: "করীন / কুরানা-উ", bangla: "সঙ্গী", english: "companion", count: 8, cat: "cat8" },
{ id: 1258, arabic: "لَعِبٌ", pro: "লা'ইব", bangla: "ক্রীড়া, খেলা", english: "play, game", count: 8, cat: "cat8" },
{ id: 1259, arabic: "مُتَّكِئِينَ / مُتَّكِئُونَ", pro: "মুত্তাকিঈন / মুত্তাকিঊন", bangla: "হেলান দিয়ে বসা ব্যক্তি", english: "those reclining", count: 8, cat: "cat8" },
{ id: 1260, arabic: "مِثْقَالُ", pro: "মিছক্বাল", bangla: "পরিমাণ", english: "weight, measure", count: 8, cat: "cat8" },
{ id: 1261, arabic: "مُحْصَنَاتُ", pro: "মুহ্‌ছনা-ত", bangla: "সচ্চরিত্র নারী, অন্যের স্ত্রী", english: "chaste women", count: 8, cat: "cat8" },
{ id: 1262, arabic: "مُخْلَصٌ", pro: "মুখ্‌লাস", bangla: "একনিষ্ঠ, বিশুদ্ধচিত্ত", english: "sincere, pure", count: 8, cat: "cat8" },
{ id: 1263, arabic: "مُدْبِرٌ / مُدْبِرِينَ", pro: "মুদ্‌বির / মুদ্‌বিরীন", bangla: "পেছনে ফেরা, পিঠ প্রদর্শনকারী", english: "one who turns back", count: 8, cat: "cat8" },
{ id: 1264, arabic: "مُشْفِقُونَ / مُشْفِقِينَ", pro: "মুশ্‌ফিকূন / মুশ্‌ফিকীন", bangla: "শঙ্কিত, ভীত", english: "fearful, apprehensive", count: 8, cat: "cat8" },
{ id: 1265, arabic: "مُقِيمٌ / مُقِيمِينَ", pro: "মুক্বীম / মুক্বীমীন", bangla: "স্থায়ী, অবস্থিত", english: "established, residing", count: 8, cat: "cat8" },
{ id: 1266, arabic: "مَنَافِعُ", pro: "মানা-ফি'উ", bangla: "উপকার", english: "benefits", count: 8, cat: "cat8" },
{ id: 1267, arabic: "مَوَدَّةٌ", pro: "মাওয়াদ্দাহ", bangla: "বন্ধুত্ব, সম্প্রীতি, ভালোবাসা", english: "affection, love", count: 8, cat: "cat8" },
{ id: 1268, arabic: "مِيقَاتُ / مَوَاقِيتُ", pro: "মীক্বাত / মাওয়া-কীত", bangla: "নির্দিষ্ট, নির্ধারিত সময়", english: "appointed time", count: 8, cat: "cat8" },
{ id: 1269, arabic: "نُزُلٌ", pro: "নুযুল", bangla: "আপ্যায়ন, মেহমানদারি", english: "hospitality, provision", count: 8, cat: "cat8" },
{ id: 1270, arabic: "هُنَالِكَ", pro: "হুনা-লিকা", bangla: "সেখানে, তখনই", english: "there, then", count: 8, cat: "cat8" },
{ id: 1271, arabic: "وَصِيَّةٌ", pro: "ওয়াসিইয়্যাহ", bangla: "ওসিয়ত, নির্দেশ", english: "bequest, instruction", count: 8, cat: "cat8" },
{ id: 1272, arabic: "يَمٌّ", pro: "ইয়াম্মু", bangla: "সাগর, নদী", english: "sea, river", count: 8, cat: "cat8" },
{ id: 1273, arabic: "أَبْقَىٰ", pro: "আব্‌ক্বা", bangla: "অধিক স্থায়ী", english: "more lasting", count: 7, cat: "cat8" },
{ id: 1274, arabic: "أَبَوَانِ", pro: "আব্‌ওয়ান", bangla: "বাবা-মা, পিতৃপুরুষ", english: "parents", count: 7, cat: "cat8" },
{ id: 1275, arabic: "أَثِيمٌ", pro: "আছীম", bangla: "পাপী", english: "sinful", count: 7, cat: "cat8" },
{ id: 1276, arabic: "أُكُلٍ", pro: "উকুল", bangla: "সুবাদ, ফলমূল", english: "fruit, produce", count: 7, cat: "cat8" },
{ id: 1277, arabic: "أَهْدَىٰ", pro: "আহ্‌দা", bangla: "অধিক সৎপথপ্রাপ্ত", english: "more rightly guided", count: 7, cat: "cat8" },
{ id: 1278, arabic: "إِخْوَةَ", pro: "ইখ্‌ওয়াহ", bangla: "ভাইবোন, ভাই", english: "brothers, siblings", count: 7, cat: "cat8" },
{ id: 1279, arabic: "إِصْلَاحٌ", pro: "ইছ্‌লাহ", bangla: "সংশোধন, মীমাংসা, সংস্কার", english: "reconciliation, reform", count: 7, cat: "cat8" },
{ id: 1280, arabic: "اِثْنَتَيْنِ", pro: "ইছ্‌নাতাইন", bangla: "দুই", english: "two", count: 7, cat: "cat8" },
{ id: 1281, arabic: "اخْتِلَافُ", pro: "ইখ্‌তিলাফ", bangla: "পরিবর্তন, অসংগতি, বৈচিত্র্য", english: "variation, difference", count: 7, cat: "cat8" },
{ id: 1282, arabic: "بَشِيرٌ", pro: "বাশীর", bangla: "সুসংবাদাতা", english: "bearer of good news", count: 7, cat: "cat8" },
{ id: 1283, arabic: "بَصِيرَةٌ / بَصَائِرُ", pro: "বাছীরাহ / বাছা-ইর", bangla: "সম্যক দ্রষ্টা", english: "insight, clear proof", count: 7, cat: "cat8" },
{ id: 1284, arabic: "بُعْدَ", pro: "বু'দা", bangla: "দূর, দূরত্ব", english: "distance", count: 7, cat: "cat8" },
{ id: 1285, arabic: "بُنْيَانٌ", pro: "বুন্‌ইয়ান", bangla: "সৌধ, প্রাচীর", english: "structure, edifice", count: 7, cat: "cat8" },
{ id: 1286, arabic: "بَيْعٌ", pro: "বাই'উন", bangla: "কেনাবেচা, ব্যবসা", english: "trade, buying-selling", count: 7, cat: "cat8" },
{ id: 1287, arabic: "تَبْدِيلَ", pro: "তাব্‌দীল", bangla: "পরিবর্তন", english: "alteration", count: 7, cat: "cat8" },
{ id: 1288, arabic: "تَوْبَةُ", pro: "তাওবাহ", bangla: "তওবা", english: "repentance", count: 7, cat: "cat8" },
{ id: 1289, arabic: "ثَلَاثٌ / ثُلَاثَ", pro: "ছালা-ছ / ছুলা-ছ", bangla: "তিন", english: "three", count: 7, cat: "cat8" },
{ id: 1290, arabic: "ثَلَاثُونَ / ثَلَاثِينَ", pro: "ছালা-ছূন / ছালা-ছীন", bangla: "তিরিশ", english: "thirty", count: 7, cat: "cat8" },
{ id: 1291, arabic: "جَآنٌّ", pro: "জান্ন", bangla: "জিন, সাপ", english: "jinn, serpent", count: 7, cat: "cat8" },
{ id: 1292, arabic: "جَمِيلٌ", pro: "জামীল", bangla: "উত্তম, সৌজন্য", english: "good, gracious", count: 7, cat: "cat8" },
{ id: 1293, arabic: "جَنَاحَ / أَجْنِحَةٍ", pro: "জানাহ / আজ্‌নিহাহ", bangla: "ডানা, বাহু, হাত", english: "wing, arm", count: 7, cat: "cat8" },
{ id: 1294, arabic: "جَهْرَ", pro: "জাহরা", bangla: "প্রকাশ্য", english: "openly", count: 7, cat: "cat8" },
{ id: 1295, arabic: "حَبٌّ", pro: "হাব্বু", bangla: "শস্যদানা", english: "grain, seed", count: 7, cat: "cat8" },
{ id: 1296, arabic: "حَبْلٌ / حِبَالَ", pro: "হাব্‌লুন / হিবা-ল", bangla: "দড়ি, শিরা", english: "rope, vein", count: 7, cat: "cat8" },
{ id: 1297, arabic: "حِجَابٌ", pro: "হিজাব", bangla: "পর্দা, আড়াল", english: "veil, barrier", count: 7, cat: "cat8" },
{ id: 1298, arabic: "حُجَّةٌ", pro: "হুজ্জাহ", bangla: "যুক্তি, প্রমাণ", english: "argument, proof", count: 7, cat: "cat8" },
{ id: 1299, arabic: "حَسْرَةٌ / حَسَرَاتٍ", pro: "হাছরাহ / হাছারা-ত", bangla: "পরিতাপ, আক্ষেপ", english: "regret, sorrow", count: 7, cat: "cat8" },
{ id: 1300, arabic: "حَظٍّ", pro: "হায্‌", bangla: "অংশ, ভাগ্য", english: "share, portion", count: 7, cat: "cat8" },
{ id: 1301, arabic: "حَفِيظٌ", pro: "হাফীয্‌", bangla: "সংরক্ষক, হিফাজতকারী", english: "guardian, protector", count: 7, cat: "cat8" },
{ id: 1302, arabic: "حَمْلٍ / حِمْلٍ", pro: "হাম্‌ল / হিম্‌ল", bangla: "গর্ভ / বোঝা", english: "pregnancy / burden", count: 7, cat: "cat8" },
{ id: 1303, arabic: "ذِلَّةٌ", pro: "যিল্লাহ", bangla: "অপমান, লাঞ্ছনা", english: "humiliation, disgrace", count: 7, cat: "cat8" },
{ id: 1304, arabic: "رُؤْيَا", pro: "রু'ইয়া", bangla: "স্বপ্ন, দৃশ্য", english: "dream, vision", count: 7, cat: "cat8" },
{ id: 1305, arabic: "رِبَا", pro: "রিবা", bangla: "সুদ, বৃদ্ধি পাওয়া", english: "usury, interest", count: 7, cat: "cat8" },
{ id: 1306, arabic: "زُبُرٍ", pro: "যুবুর", bangla: "ধর্মগ্রন্থ, উপদল", english: "scriptures, groups", count: 7, cat: "cat8" },
{ id: 1307, arabic: "زَكَرِيَّا", pro: "যাকারিইয়্যা", bangla: "জাকারিয়া (আ.)", english: "Zakariyya (AS)", count: 7, cat: "cat8" },
{ id: 1308, arabic: "سَائِلٍ / سَائِلِينَ", pro: "ছা-ইল / ছা-ইলীন", bangla: "প্রশ্নকারী, প্রার্থী", english: "one who asks", count: 7, cat: "cat8" },
{ id: 1309, arabic: "سَابِقٌ / سَابِقُونَ / سَابِقِينَ / سَابِقَاتِ", pro: "ছা-বিক / ছা-বিকূন / ছা-বিকীন / ছা-বিকা-ত", bangla: "অগ্রবর্তী", english: "foremost", count: 7, cat: "cat8" },
{ id: 1310, arabic: "سِتَّةِ", pro: "ছিত্তাহ", bangla: "ছয়", english: "six", count: 7, cat: "cat8" },
{ id: 1311, arabic: "سَفَرٍ", pro: "ছাফার", bangla: "ভ্রমণ, সফর", english: "journey", count: 7, cat: "cat8" },
{ id: 1312, arabic: "سَفِيهٌ / سُفَهَاءُ", pro: "ছাফীহ / ছুফাহা-উ", bangla: "বোকা, নির্বোধ", english: "foolish", count: 7, cat: "cat8" },
{ id: 1313, arabic: "سَنَةَ", pro: "ছানাহ", bangla: "বছর", english: "year", count: 7, cat: "cat8" },
{ id: 1314, arabic: "شَجَرٍ", pro: "শাজার", bangla: "গাছপালা", english: "trees, plants", count: 7, cat: "cat8" },
{ id: 1315, arabic: "شِقَاقِ", pro: "শিক্বাক্ব", bangla: "বিরোধিতা, সম্পর্কচ্ছেদ", english: "dissension, split", count: 7, cat: "cat8" },
{ id: 1316, arabic: "صَفًّا", pro: "ছফ্‌ফান", bangla: "সারিবদ্ধ", english: "in rows, ranks", count: 7, cat: "cat8" },
{ id: 1317, arabic: "ضِعْفٌ / ضِعْفَيْنِ / أَضْعَافٌ", pro: "দি'ফুন / দি'ফাইন / আদ'আফ", bangla: "বহুগুন, দ্বিগুণ", english: "manifold, double", count: 7, cat: "cat8" },
{ id: 1318, arabic: "ضَعِيفٌ / ضُعَفَاءِ / ضِعَافٌ", pro: "দ'ঈফ / দুআফা-ইন / দিয়া-ফ", bangla: "দুর্বল, অসহায়", english: "weak", count: 7, cat: "cat8" },
{ id: 1319, arabic: "ضَعْفٍ / أَضْعَفَ", pro: "দা'ফিন / আদ'আফ", bangla: "দুর্বল/অধিক দুর্বল", english: "weakness/weaker", count: 7, cat: "cat8" },
{ id: 1320, arabic: "عَاكِفٌ / عَاكِفُونَ / عَاكِفِينَ", pro: "'আ-কিফ / 'আ-কিফূন / 'আ-কিফীন", bangla: "ইতিকাফকারী, স্থানীয় বাসিন্দা", english: "one devoted, resident", count: 7, cat: "cat8" },
{ id: 1321, arabic: "عُمُرٌ", pro: "উমুর", bangla: "বয়স, আয়ু", english: "age, life span", count: 7, cat: "cat8" },
{ id: 1322, arabic: "غَابِرِينَ", pro: "গাবিরীন", bangla: "পেছনে পড়ে থাকা ব্যক্তি", english: "those who remained behind", count: 7, cat: "cat8" },
{ id: 1323, arabic: "فَحْشَاءِ", pro: "ফাহ্‌শা-ই", bangla: "অশ্লীলতা", english: "indecency", count: 7, cat: "cat8" },
{ id: 1324, arabic: "فُرْقَانَ", pro: "ফুরক্বান", bangla: "মীমাংসা, ন্যায়-অন্যায়ের মাপকাঠি", english: "criterion", count: 7, cat: "cat8" },
{ id: 1325, arabic: "قَاعِدٌ / قَاعِدُونَ / قَاعِدِينَ", pro: "ক্ব-'ইদ / ক্ব-ইদূন / ক্ব-ইদীন", bangla: "বসে থাকা", english: "one who sits", count: 7, cat: "cat8" },
{ id: 1326, arabic: "قِبْلَةَ", pro: "ক্বিব্‌লাহ", bangla: "কিবলা", english: "qiblah, direction of prayer", count: 7, cat: "cat8" },
{ id: 1327, arabic: "قَدْرٍ", pro: "কদ্‌রি", bangla: "সম্মান, মর্যাদা, নির্ধারিত পরিমাণ", english: "honor, measure", count: 7, cat: "cat8" },
{ id: 1328, arabic: "كَأَيِّن", pro: "কাআইয়িন", bangla: "কত, এমন অনেক", english: "how many", count: 7, cat: "cat8" },
{ id: 1329, arabic: "كَارِهٌ", pro: "কারিহ", bangla: "ঘৃণা, অপছন্দ", english: "averse, disliking", count: 7, cat: "cat8" },
{ id: 1330, arabic: "كَبِيرَةً", pro: "কাবীরাহ", bangla: "বড়, মহা, বিরাট", english: "great, major", count: 7, cat: "cat8" },
{ id: 1331, arabic: "كَيْ", pro: "কাই", bangla: "যেন, এজন্য", english: "so that", count: 7, cat: "cat8" },
{ id: 1332, arabic: "لَيْلَةَ", pro: "লাইলাহ", bangla: "সন্ধ্যা, রাত", english: "night", count: 7, cat: "cat8" },
{ id: 1333, arabic: "مُرِيبٌ", pro: "মুরীব", bangla: "বিভ্রান্তিকর, সন্দেহকারী", english: "doubtful, disquieting", count: 7, cat: "cat8" },
{ id: 1334, arabic: "مَطَرٍ", pro: "মাতর", bangla: "বৃষ্টি", english: "rain", count: 7, cat: "cat8" },
{ id: 1335, arabic: "مَفْعُولٌ", pro: "মাফ্‌ঊল", bangla: "কার্যকর, বাস্তবায়ন", english: "done, effected", count: 7, cat: "cat8" },
{ id: 1336, arabic: "مُقَرَّبٌ", pro: "মুক্বররব", bangla: "ঘনিষ্ঠ, নৈকট্য, সান্নিধ্য", english: "one brought near", count: 7, cat: "cat8" },
{ id: 1337, arabic: "مِهَادٌ", pro: "মিহাদ", bangla: "বাসস্থান, বিশ্রাম, শয্যা", english: "resting place, bed", count: 7, cat: "cat8" },
{ id: 1338, arabic: "مُهِينٌ", pro: "মুহীন", bangla: "অপমান, লাঞ্ছনা", english: "humiliating", count: 7, cat: "cat8" },
{ id: 1339, arabic: "نَاقَةَ", pro: "না-ক্বহ", bangla: "মাদী উট/উটনী", english: "she-camel", count: 7, cat: "cat8" },
{ id: 1340, arabic: "نَخِيلٍ", pro: "নাখীল", bangla: "খেজুর, খেজুরগাছ", english: "date palm", count: 7, cat: "cat8" },
{ id: 1341, arabic: "هَادٍ", pro: "হাদ", bangla: "পথপ্রদর্শক", english: "guide", count: 7, cat: "cat8" },
{ id: 1342, arabic: "هَدْيَ", pro: "হাদ্‌ই", bangla: "কুরবানির পশু", english: "sacrificial animal", count: 7, cat: "cat8" },
{ id: 1343, arabic: "هُودٍ", pro: "হূদ", bangla: "হুদ (আ.)", english: "Hud (AS)", count: 7, cat: "cat8" },
{ id: 1344, arabic: "وَادٍ", pro: "ওয়াদ", bangla: "উপত্যকা", english: "valley", count: 7, cat: "cat8" },
{ id: 1345, arabic: "وَارِثٍ", pro: "ওয়ারিছ", bangla: "উত্তরাধিকারী", english: "heir", count: 7, cat: "cat8" },
{ id: 1346, arabic: "وِلْدَانٌ", pro: "উইল্‌দান", bangla: "শিশু, কিশোর, বালক", english: "boys, youths", count: 7, cat: "cat8" },
{ id: 1347, arabic: "يُسْرٍ", pro: "ইউছ্‌র", bangla: "সহজতা, স্বস্তি", english: "ease", count: 7, cat: "cat8" },
{ id: 1348, arabic: "أَبْكَمُ", pro: "আব্‌কাম", bangla: "বোবা", english: "mute", count: 6, cat: "cat8" },
{ id: 1349, arabic: "أَثْقَالٌ", pro: "আছ্‌ক্বাল", bangla: "ভার, বোঝা", english: "burdens, weights", count: 6, cat: "cat8" },
{ id: 1350, arabic: "أَخْذٍ", pro: "আখ্‌য", bangla: "ধরা, পাকড়াও, গ্রহণ", english: "seizing, taking", count: 6, cat: "cat8" },
{ id: 1351, arabic: "أَرْبَعِ", pro: "আর্‌বা'", bangla: "চার", english: "four", count: 6, cat: "cat8" },
{ id: 1352, arabic: "أَعْلَىٰ", pro: "আ'লা", bangla: "ঊর্ধ্ব, সর্বোচ্চ, সর্বোত্তম", english: "highest, most exalted", count: 6, cat: "cat8" },
{ id: 1353, arabic: "أُمْنِيَّتَ", pro: "উম্‌নিয়্যাহ", bangla: "আশা, আকাঙ্ক্ষা", english: "wish, desire", count: 6, cat: "cat8" },
{ id: 1354, arabic: "أُنْثَيَيْنِ", pro: "উন্‌ছাইয়াইন", bangla: "মহিলা, কন্যা, নারী", english: "two females", count: 6, cat: "cat8" },
{ id: 1355, arabic: "أَنْدَادًا", pro: "আন্‌দাদ", bangla: "সমতুল্য, সমকক্ষ", english: "equals, rivals", count: 6, cat: "cat8" },
{ id: 1356, arabic: "إِخْرَاجِ", pro: "ইখ্‌রাজ", bangla: "বহিষ্কার, তাড়ানো", english: "expulsion, driving out", count: 6, cat: "cat8" },
{ id: 1357, arabic: "إِسْلَامُ", pro: "ইছ্‌লাম", bangla: "ইসলাম", english: "Islam, submission", count: 6, cat: "cat8" },
{ id: 1358, arabic: "بَالِغَ", pro: "বালিগ", bangla: "পৌঁছানো, অর্জন", english: "reaching, attaining", count: 6, cat: "cat8" },
{ id: 1359, arabic: "بَعْلُ", pro: "বা'ল", bangla: "স্বামী", english: "husband", count: 6, cat: "cat8" },
{ id: 1360, arabic: "بُكْرَةً", pro: "বুকরাহ", bangla: "ভোর, সকাল", english: "morning, dawn", count: 6, cat: "cat8" },
{ id: 1361, arabic: "بَلَاءٌ", pro: "বালা", bangla: "পরীক্ষা", english: "trial, test", count: 6, cat: "cat8" },
{ id: 1362, arabic: "بُهْتَانًا", pro: "বুহতান", bangla: "দোষারোপ, অপবাদ", english: "false accusation, slander", count: 6, cat: "cat8" },
{ id: 1363, arabic: "تَحِيَّةٍ", pro: "তাহিয়্যাহ", bangla: "অভিবাদন, সম্মান", english: "greeting, salutation", count: 6, cat: "cat8" },
{ id: 1364, arabic: "جَاعِلٌ", pro: "জা'ইল", bangla: "সৃষ্টিকারী, নিয়োগকারী", english: "one who makes/appoints", count: 6, cat: "cat8" },
{ id: 1365, arabic: "حَدِيدٍ", pro: "হাদীদ", bangla: "লোহা, প্রখর", english: "iron, sharp", count: 6, cat: "cat8" },
{ id: 1366, arabic: "حَلَالٌ", pro: "হালাল", bangla: "হালাল, বৈধ", english: "lawful", count: 6, cat: "cat8" },
{ id: 1367, arabic: "حُلُمٌ", pro: "হুলুম", bangla: "স্বপ্ন, প্রাপ্তবয়স, বিবেকবুদ্ধি", english: "dream, puberty, reason", count: 6, cat: "cat8" },
{ id: 1368, arabic: "خِلَافَ", pro: "খিলাফ", bangla: "বিপরীত দিক", english: "opposite side", count: 6, cat: "cat8" },
{ id: 1369, arabic: "خَلَاقٍ", pro: "খলাক্ব", bangla: "অংশ", english: "share, portion", count: 6, cat: "cat8" },
{ id: 1370, arabic: "خُلْدٍ", pro: "খুল্‌দ", bangla: "স্থায়ী, চিরন্তন", english: "eternal", count: 6, cat: "cat8" },
{ id: 1371, arabic: "خَمْرٍ", pro: "খম্‌র", bangla: "মদ, সুধা", english: "wine, intoxicant", count: 6, cat: "cat8" },
{ id: 1372, arabic: "خِيفَةً", pro: "খীফাহ", bangla: "ভয়", english: "fear", count: 6, cat: "cat8" },
{ id: 1373, arabic: "دَعْوَةَ", pro: "দা'ওয়াহ", bangla: "ডাক, আহ্বান", english: "call, invocation", count: 6, cat: "cat8" },
{ id: 1374, arabic: "ذَرَّةٍ", pro: "যাররহ", bangla: "অণু (ক্ষুদ্রাতিক্ষুদ্র)", english: "atom, tiny particle", count: 6, cat: "cat8" },
{ id: 1375, arabic: "رَاحِمِينَ", pro: "রহিমীন", bangla: "অসীম দয়ালু, মেহেরবান", english: "most merciful", count: 6, cat: "cat8" },
{ id: 1376, arabic: "رَازِقِينَ", pro: "রযিকীন", bangla: "রিজিকদাতা", english: "providers of sustenance", count: 6, cat: "cat8" },
{ id: 1377, arabic: "رِسَالَاتِ", pro: "রিছালাত", bangla: "রিসালাত, পয়গাম, বাণী", english: "messages, prophethood", count: 6, cat: "cat8" },
{ id: 1378, arabic: "رُشْدٍ", pro: "রুশ্‌দ", bangla: "সৎপথের জ্ঞান, বিচারের জ্ঞান, সঠিক", english: "right guidance", count: 6, cat: "cat8" },
{ id: 1379, arabic: "سَبْتِ", pro: "ছাব্‌ত", bangla: "শনিবার", english: "Sabbath, Saturday", count: 6, cat: "cat8" },
{ id: 1380, arabic: "سِجْنٍ", pro: "ছিজ্‌ন", bangla: "কারাগার", english: "prison", count: 6, cat: "cat8" },
{ id: 1381, arabic: "سُرُرٍ", pro: "ছুরুর", bangla: "আসন, পালঙ্ক", english: "couches, thrones", count: 6, cat: "cat8" },
{ id: 1382, arabic: "سَعَةَ", pro: "ছা'আহ", bangla: "প্রাচুর্য, সচ্ছলতা", english: "abundance, means", count: 6, cat: "cat8" },
{ id: 1383, arabic: "سَكِينَةٌ", pro: "ছাকীনাহ", bangla: "প্রশান্তি", english: "tranquility", count: 6, cat: "cat8" },
{ id: 1384, arabic: "سِيمَا", pro: "ছীমা", bangla: "লক্ষণ, চিহ্ন", english: "mark, sign", count: 6, cat: "cat8" },
{ id: 1385, arabic: "طَرْفٍ", pro: "তর্‌ফ", bangla: "চোখের পলক, দৃষ্টি", english: "glance, sight", count: 6, cat: "cat8" },
{ id: 1386, arabic: "ظُلَّةٍ", pro: "যুল্লাহ", bangla: "আচ্ছাদন, ছায়া", english: "shade, canopy", count: 6, cat: "cat8" },
{ id: 1387, arabic: "عَادٍ", pro: "আদ", bangla: "সীমালঙ্ঘন", english: "transgressor (also: 'Aad people)", count: 6, cat: "cat8" },
{ id: 1388, arabic: "عِبْرَةٌ", pro: "ইব্‌রাহ", bangla: "শিক্ষা", english: "lesson", count: 6, cat: "cat8" },
{ id: 1389, arabic: "عَدَاوَةَ", pro: "আদাওয়াহ", bangla: "শত্রুতা", english: "enmity", count: 6, cat: "cat8" },
{ id: 1390, arabic: "عَرَضَ", pro: "আরদ", bangla: "সম্পদ, স্বার্থ, জীবনসামগ্রী", english: "worldly goods, gain", count: 6, cat: "cat8" },
{ id: 1391, arabic: "عُقْبَىٰ", pro: "উক্‌বা", bangla: "পরিণাম, পরকাল", english: "outcome, hereafter", count: 6, cat: "cat8" },
{ id: 1392, arabic: "غَاوِينَ", pro: "গ-উইন", bangla: "বিভ্রান্ত, পথভ্রষ্ট", english: "misguided", count: 6, cat: "cat8" },
{ id: 1393, arabic: "غَمٌّ", pro: "গম্‌", bangla: "দুঃখ, মানসিক যন্ত্রণা, দুশ্চিন্তা", english: "grief, distress", count: 6, cat: "cat8" },
{ id: 1394, arabic: "غَيْظٌ", pro: "গইয্‌", bangla: "আক্রোশ, রাগ, ক্ষোভ", english: "rage, fury", count: 6, cat: "cat8" },
{ id: 1395, arabic: "فَاطِرِ", pro: "ফাতির", bangla: "সৃষ্টিকর্তা", english: "originator, creator", count: 6, cat: "cat8" },
{ id: 1396, arabic: "فَجْرِ", pro: "ফাজ্‌র", bangla: "ফজর, ঊষা", english: "dawn", count: 6, cat: "cat8" },
{ id: 1397, arabic: "فَرِحٌ", pro: "ফারিহ", bangla: "খুশিতে আত্মহারা", english: "exultant, joyful", count: 6, cat: "cat8" },
{ id: 1398, arabic: "فَرِيضَةً", pro: "ফারীদাহ", bangla: "ফরজ, নির্ধারিত", english: "obligatory duty", count: 6, cat: "cat8" },
{ id: 1399, arabic: "فِضَّةٍ", pro: "ফিদ্দাহ", bangla: "রুপা", english: "silver", count: 6, cat: "cat8" },
{ id: 1400, arabic: "قَبْرٌ", pro: "ক্বব্‌র", bangla: "কবর", english: "grave", count: 6, cat: "cat8" },
{ id: 1401, arabic: "قَرْضٍ", pro: "ক্বর্‌দ", bangla: "কর্জ, ঋণ", english: "loan", count: 6, cat: "cat8" },
{ id: 1402, arabic: "قَصَصِ", pro: "ক্বসাস", bangla: "বৃত্তান্ত, কাহিনী", english: "narrative, story", count: 6, cat: "cat8" },
{ id: 1403, arabic: "قَمِيصِ", pro: "ক্বমীস", bangla: "জামা", english: "shirt", count: 6, cat: "cat8" },
{ id: 1404, arabic: "قَهَّارِ", pro: "ক্বহ্‌হার", bangla: "মহাপরাক্রমশালী", english: "the All-Compelling", count: 6, cat: "cat8" },
{ id: 1405, arabic: "كَأْسٍ", pro: "কা'ছ", bangla: "পানপাত্র, পেয়ালা", english: "cup, goblet", count: 6, cat: "cat8" },
{ id: 1406, arabic: "كِبَرٍ", pro: "কিবার", bangla: "বার্ধক্য", english: "old age", count: 6, cat: "cat8" },
{ id: 1407, arabic: "كُبْرَىٰ", pro: "কুব্‌রা", bangla: "বড়, কঠিন", english: "greater, great", count: 6, cat: "cat8" },
{ id: 1408, arabic: "كَرَّةً", pro: "কার্‌রাহ", bangla: "প্রত্যাবর্তন, ফিরে যাওয়া", english: "return", count: 6, cat: "cat8" },
{ id: 1409, arabic: "كَفُورٍ", pro: "কাফূর", bangla: "কাফির, অকৃতজ্ঞ", english: "ungrateful", count: 6, cat: "cat8" },
{ id: 1410, arabic: "كَنْزٍ", pro: "কান্‌য্", bangla: "ধনভান্ডার, গুপ্তধন", english: "treasure", count: 6, cat: "cat8" },
{ id: 1411, arabic: "كَهْفِ", pro: "কাহ্‌ফ", bangla: "গুহা", english: "cave", count: 6, cat: "cat8" },
{ id: 1412, arabic: "لُؤْلُؤٌ", pro: "লু'লু'", bangla: "মণি, মুক্তা", english: "pearl", count: 6, cat: "cat8" },
{ id: 1413, arabic: "لَعَلِّ", pro: "লা'আল্লি", bangla: "যাতে, আশা করা যায়", english: "so that, perhaps", count: 6, cat: "cat8" },
{ id: 1414, arabic: "مُبَارَكٌ", pro: "মুবারক", bangla: "বরকতময়, কল্যাণময়", english: "blessed", count: 6, cat: "cat8" },
{ id: 1415, arabic: "مُتَكَبِّرٌ", pro: "মুতাকাব্বির", bangla: "অহংকারী", english: "arrogant, proud", count: 6, cat: "cat8" },
{ id: 1416, arabic: "مُدَّكِرٌ", pro: "মুদ্দাকির", bangla: "উপদেশ গ্রহণকারী", english: "one who takes heed", count: 6, cat: "cat8" },
{ id: 1417, arabic: "مَرَدٌّ", pro: "মারদ্দ", bangla: "প্রতিদান, প্রতিরোধ, প্রত্যাবর্তন", english: "return, recourse", count: 6, cat: "cat8" },
{ id: 1418, arabic: "مُسْتَكْبِرٌ", pro: "মুছতাক্‌বির", bangla: "অহংকারী", english: "arrogant, haughty", count: 6, cat: "cat8" },
{ id: 1419, arabic: "مُعْتَدِينَ", pro: "মু'তাদীন", bangla: "সীমালঙ্ঘনকারী", english: "transgressors", count: 6, cat: "cat8" },
{ id: 1420, arabic: "مَقْتٌ", pro: "মাক্বত", bangla: "ক্রোধ, ঘৃণা, ক্ষোভ", english: "wrath, hatred", count: 6, cat: "cat8" },
{ id: 1421, arabic: "مَنٌّ", pro: "মান্ন", bangla: "দান, অনুগ্রহ, মান্না (খাদ্য)", english: "favor, manna", count: 6, cat: "cat8" },
{ id: 1422, arabic: "مُنتَظِرُونَ", pro: "মুনতাযিরূন", bangla: "অপেক্ষাকারী", english: "those who wait", count: 6, cat: "cat8" },
{ id: 1423, arabic: "مُنظَرُونَ", pro: "মুনযরূন", bangla: "অবকাশপ্রাপ্ত", english: "given respite", count: 6, cat: "cat8" },
{ id: 1424, arabic: "مُنِيبٌ", pro: "মুনীব", bangla: "অনুরাগী, অভিমুখী", english: "one who turns to Allah", count: 6, cat: "cat8" },
{ id: 1425, arabic: "مُهَاجِرٌ", pro: "মুহাজির", bangla: "হিজরতকারী, মুহাজির", english: "emigrant", count: 6, cat: "cat8" },
{ id: 1426, arabic: "مَوْجٌ", pro: "মাওজ", bangla: "ঢেউ", english: "wave", count: 6, cat: "cat8" },
{ id: 1427, arabic: "مِيعَادٌ", pro: "মী'আদ", bangla: "প্রতিশ্রুতি, ওয়াদা, নির্দিষ্ট সময়", english: "appointment, promise", count: 6, cat: "cat8" },
{ id: 1428, arabic: "نَاصِحٌ", pro: "নাসিহ", bangla: "শুভাকাঙ্ক্ষী, কল্যাণকামী", english: "sincere adviser", count: 6, cat: "cat8" },
{ id: 1429, arabic: "نِصْفٌ", pro: "নিসফ", bangla: "অর্ধেক", english: "half", count: 6, cat: "cat8" },
{ id: 1430, arabic: "هَامَانَ", pro: "হামান", bangla: "হামান (ফিরাউনের মন্ত্রী)", english: "Haman", count: 6, cat: "cat8" },
{ id: 1431, arabic: "وَحْدَ", pro: "ওয়াহদ", bangla: "একার, একত্ব", english: "alone", count: 6, cat: "cat8" },
{ id: 1432, arabic: "وَحْيٌ", pro: "ওয়াহ্‌য়ুন", bangla: "ওহি", english: "revelation", count: 6, cat: "cat8" },
{ id: 1433, arabic: "وَعِيدٌ", pro: "ওয়া'ঈদ", bangla: "শাস্তি, সতর্কবাণী", english: "warning, threat", count: 6, cat: "cat8" },
{ id: 1434, arabic: "وَقْرٌ", pro: "ওয়াক্‌র", bangla: "বধির", english: "deafness", count: 6, cat: "cat8" },
{ id: 1435, arabic: "يَقِينٌ", pro: "ইয়াক্বীন", bangla: "সুনিশ্চিত, দৃঢ় বিশ্বাস", english: "certainty", count: 6, cat: "cat8" },
{ id: 1436, arabic: "أَبْيَضَ", pro: "আব্‌ইয়াদ্ব", bangla: "সাদা, উজ্জ্বল", english: "white", count: 5, cat: "cat8" },
{ id: 1437, arabic: "أَحَقُّ", pro: "আহাক্ব", bangla: "অধিক সত্য, অধিক যোগ্য", english: "more deserving, truer", count: 5, cat: "cat8" },
{ id: 1438, arabic: "أَرَآئِكِ", pro: "আরা-ইক", bangla: "সিংহাসন সুসজ্জিত আসন", english: "adorned couches", count: 5, cat: "cat8" },
{ id: 1439, arabic: "أَسَاوِرَ", pro: "আছা-উইর", bangla: "স্বর্ণের কঙ্কণ, বালা", english: "bracelets", count: 5, cat: "cat8" },
{ id: 1440, arabic: "أَسْبَاطًا", pro: "আছবাত", bangla: "গোত্র, বংশধর", english: "tribes", count: 5, cat: "cat8" },
{ id: 1441, arabic: "أَصْنَامَ", pro: "আসনাম", bangla: "মূর্তি, প্রতিমা", english: "idols", count: 5, cat: "cat8" },
{ id: 1442, arabic: "أَمْنٌ", pro: "আম্‌ন", bangla: "শান্তি, নিরাপত্তা", english: "security, safety", count: 5, cat: "cat8" },
{ id: 1443, arabic: "أَوَّابٌ", pro: "আওওয়াব", bangla: "অভিমুখী, প্রত্যাবর্তনকারী", english: "one who turns often to God", count: 5, cat: "cat8" },
{ id: 1444, arabic: "أَيَّانَ", pro: "আইয়ানা", bangla: "কখন, কবে", english: "when", count: 5, cat: "cat8" },
{ id: 1445, arabic: "اَللَّهُمَّ", pro: "আল্লাহুম্মা", bangla: "হে আল্লাহ!", english: "O Allah!", count: 5, cat: "cat8" },
{ id: 1446, arabic: "اِمْرِئٍ", pro: "ইমরিয়িন", bangla: "ব্যক্তি", english: "person, man", count: 5, cat: "cat8" },
{ id: 1447, arabic: "بَرْقٌ", pro: "বার্ক্ব", bangla: "বিদ্যুৎচমক", english: "lightning", count: 5, cat: "cat8" },
{ id: 1448, arabic: "بِضَاعَةٌ", pro: "বিদা'আহ", bangla: "পণ্যদ্রব্য", english: "merchandise", count: 5, cat: "cat8" },
{ id: 1449, arabic: "بَغْضَاءَ", pro: "বাগ্‌দা'", bangla: "বিদ্বেষ, ঘৃণা", english: "hatred, malice", count: 5, cat: "cat8" },
{ id: 1450, arabic: "بَلْدَةٌ", pro: "বাল্‌দাহ", bangla: "নগর, দেশ", english: "town, land", count: 5, cat: "cat8" },
{ id: 1451, arabic: "تَحْرِيرُ", pro: "তাহ্‌রীর", bangla: "মুক্তিদান", english: "setting free, freeing", count: 5, cat: "cat8" },
{ id: 1452, arabic: "تِسْعَ", pro: "তিছ্‌'আহ", bangla: "নয়", english: "nine", count: 5, cat: "cat8" },
{ id: 1453, arabic: "تَفْصِيلَ", pro: "তাফ্‌সীল", bangla: "বিস্তারিত ব্যাখ্যা, বিশদ বিবরণ", english: "detailed explanation", count: 5, cat: "cat8" },
{ id: 1454, arabic: "تَقْدِيرَ", pro: "তাক্বদীর", bangla: "নির্ধারণ, পরিমাণ, ব্যবস্থাপনা", english: "determination, decree", count: 5, cat: "cat8" },
{ id: 1455, arabic: "تَقَلُّبَ", pro: "তাক্বল্লুব", bangla: "চলাফেরা, গতিবিধি", english: "movement, turning about", count: 5, cat: "cat8" },
{ id: 1456, arabic: "ثُلُثُ", pro: "ছুলুছ", bangla: "এক তৃতীয়াংশ", english: "one-third", count: 5, cat: "cat8" },
{ id: 1457, arabic: "ثَمَرَ", pro: "ছামার", bangla: "ফলমূল", english: "fruit", count: 5, cat: "cat8" },
{ id: 1458, arabic: "جَاثِمِينَ", pro: "জাছিমীন", bangla: "উপুড় হয়ে, নতজানু", english: "fallen prostrate", count: 5, cat: "cat8" },
{ id: 1459, arabic: "جَبَّارٍ", pro: "জাব্বার", bangla: "স্বেচ্ছাচারী, প্রবল, উদ্ধত", english: "tyrant, oppressor", count: 5, cat: "cat8" },
{ id: 1460, arabic: "جَرَمَ", pro: "জারম", bangla: "সন্দেহ", english: "doubt", count: 5, cat: "cat8" },
{ id: 1461, arabic: "جَهْدَ", pro: "জাহ্‌দ", bangla: "দৃঢ়ভাবে, কঠিন", english: "utmost effort", count: 5, cat: "cat8" },
{ id: 1462, arabic: "حَاكِمِينَ", pro: "হাকিমীন", bangla: "বিচারক, মীমাংসাকারী", english: "judges", count: 5, cat: "cat8" },
{ id: 1463, arabic: "حَبَّةٍ", pro: "হাব্বাহ", bangla: "শস্যদানা, বীজ", english: "grain, seed", count: 5, cat: "cat8" },
{ id: 1464, arabic: "حَرِيقٍ", pro: "হারীক", bangla: "আগুন, জ্বালানো", english: "burning fire", count: 5, cat: "cat8" },
{ id: 1465, arabic: "حِلٌّ", pro: "হিল্‌", bangla: "বৈধ, হালাল", english: "lawful", count: 5, cat: "cat8" },
{ id: 1466, arabic: "حِمَارٍ", pro: "হিমার", bangla: "গাধা", english: "donkey", count: 5, cat: "cat8" },
{ id: 1467, arabic: "حَوَارِيُّونَ", pro: "হাওয়ারিইয়্যূন", bangla: "ঈসা (আ.)-এর শিষ্যগণ", english: "disciples of Isa (AS)", count: 5, cat: "cat8" },
{ id: 1468, arabic: "حُوتٍ", pro: "হূত", bangla: "মাছ", english: "fish", count: 5, cat: "cat8" },
{ id: 1469, arabic: "خَاطِئِينَ", pro: "খতিইন", bangla: "পাপী, অপরাধী", english: "sinners", count: 5, cat: "cat8" },
{ id: 1470, arabic: "خَالِصَةً", pro: "খলিসহ", bangla: "বিশেষভাবে, কেবল", english: "exclusively", count: 5, cat: "cat8" },
{ id: 1471, arabic: "خُرُوجٍ", pro: "খুরূজ", bangla: "বের হওয়া, উত্থান", english: "coming out, emergence", count: 5, cat: "cat8" },
{ id: 1472, arabic: "خَصِيمٌ", pro: "খসীম", bangla: "ঝগড়াটে, বিতর্ককারী", english: "quarrelsome, contentious", count: 5, cat: "cat8" },
{ id: 1473, arabic: "خَطْبٌ", pro: "খত্‌ব", bangla: "উদ্দেশ্য, ব্যাপার", english: "matter, affair", count: 5, cat: "cat8" },
{ id: 1474, arabic: "خُطُوَاتِ", pro: "খুতুওয়াত", bangla: "পদাঙ্ক", english: "footsteps", count: 5, cat: "cat8" },
{ id: 1475, arabic: "خِنزِيرٍ", pro: "খিন্‌যীর", bangla: "শুকর", english: "swine, pig", count: 5, cat: "cat8" },
{ id: 1476, arabic: "خَيْلٍ", pro: "খইল", bangla: "ঘোড়া, অশ্বারোহী", english: "horses, cavalry", count: 5, cat: "cat8" },
{ id: 1477, arabic: "دَيْنٍ", pro: "দাইন", bangla: "ঋণ", english: "debt", count: 5, cat: "cat8" },
{ id: 1478, arabic: "ذَا", pro: "যা", bangla: "এটি", english: "this", count: 5, cat: "cat8" },
{ id: 1479, arabic: "رَشَدٍ", pro: "রশাদ", bangla: "সত্য/কল্যাণের পথ", english: "right guidance", count: 5, cat: "cat8" },
{ id: 1480, arabic: "رُعْبٍ", pro: "রু'উব", bangla: "ভয়-ভীতি, ত্রাস", english: "terror, fear", count: 5, cat: "cat8" },
{ id: 1481, arabic: "رَقِيبٍ", pro: "রক্বীব", bangla: "তত্ত্বাবধায়ক, প্রহরী", english: "watcher, guardian", count: 5, cat: "cat8" },
{ id: 1482, arabic: "زَيْتُونٍ", pro: "যাইতূন", bangla: "জলপাই", english: "olive", count: 5, cat: "cat8" },
{ id: 1483, arabic: "سُجَّدًا", pro: "সুজ্জাদান", bangla: "নতশিরে", english: "prostrating", count: 5, cat: "cat8" },
{ id: 1484, arabic: "سَلَمٌ", pro: "ছালাম", bangla: "শান্তি, বশ্যতা", english: "peace, submission", count: 5, cat: "cat8" },
{ id: 1485, arabic: "سَوْآتٍ", pro: "ছাওআত", bangla: "লজ্জাস্থান", english: "private parts", count: 5, cat: "cat8" },
{ id: 1486, arabic: "شَارِبُونَ", pro: "শারিবূন", bangla: "পানকারী, যে পান করে", english: "those who drink", count: 5, cat: "cat8" },
{ id: 1487, arabic: "شَاعِرٍ", pro: "শা'ইর", bangla: "কবি", english: "poet", count: 5, cat: "cat8" },
{ id: 1488, arabic: "شِرْكٌ", pro: "শির্‌ক", bangla: "শিরক, অংশ", english: "association, partnership", count: 5, cat: "cat8" },
{ id: 1489, arabic: "شَطْرَ", pro: "শাত্‌রা", bangla: "দিকে", english: "towards", count: 5, cat: "cat8" },
{ id: 1490, arabic: "صَاغِرُونَ", pro: "সগিরূন", bangla: "লাঞ্ছিত, অপদস্থ", english: "disgraced, humbled", count: 5, cat: "cat8" },
{ id: 1491, arabic: "صَدَقَةٌ", pro: "সদাক্বাহ", bangla: "সাদকা, দান", english: "charity", count: 5, cat: "cat8" },
{ id: 1492, arabic: "صِدِّيقٌ", pro: "সিদ্দীক", bangla: "সত্যবাদী", english: "truthful, righteous", count: 5, cat: "cat8" },
{ id: 1493, arabic: "صَيْدٌ", pro: "সইদ", bangla: "শিকার", english: "hunting, game", count: 5, cat: "cat8" },
{ id: 1494, arabic: "ضَيْفٌ", pro: "দইফ", bangla: "মেহমান, অতিথি", english: "guest", count: 5, cat: "cat8" },
{ id: 1495, arabic: "طَائِرٌ", pro: "তা'ইর", bangla: "পাখি, মন্দভাগ্য, অমঙ্গল", english: "bird, omen", count: 5, cat: "cat8" },
{ id: 1496, arabic: "طَرَفٌ", pro: "তরফ", bangla: "পার্শ্ব, চারপাশ", english: "side, extremity", count: 5, cat: "cat8" },
{ id: 1497, arabic: "طَرِيقَةٌ", pro: "তরীক্বহ", bangla: "পথ", english: "way, path", count: 5, cat: "cat8" },
{ id: 1498, arabic: "ظَلَّامٌ", pro: "যল্লাম", bangla: "বড় অত্যাচারী", english: "greatly unjust", count: 5, cat: "cat8" },
{ id: 1499, arabic: "عَدَدٌ", pro: "আদাদ", bangla: "গণনা, সংখ্যা, হিসাব", english: "number, count", count: 5, cat: "cat8" },
{ id: 1500, arabic: "عَزْمٌ", pro: "আয্‌ম", bangla: "দৃঢ় সংকল্প", english: "firm resolve", count: 5, cat: "cat8" },
{ id: 1501, arabic: "عُسْرٌ", pro: "উছ্‌র", bangla: "কষ্ট, কঠোরতা", english: "hardship", count: 5, cat: "cat8" },
{ id: 1502, arabic: "عَشْرٌ", pro: "আশ্‌র", bangla: "দশ", english: "ten", count: 5, cat: "cat8" },
{ id: 1503, arabic: "عَطَاءٌ", pro: "আতা'", bangla: "দান, পুরস্কার", english: "gift, reward", count: 5, cat: "cat8" },
{ id: 1504, arabic: "عَفُوٌّ", pro: "আফূ", bangla: "মার্জনাকারী, ক্ষমাশীল", english: "the Pardoner", count: 5, cat: "cat8" },
{ id: 1505, arabic: "عَلَقَةٌ", pro: "আলাক্বাহ", bangla: "রক্তপিণ্ড, জমাট রক্ত", english: "clot of blood", count: 5, cat: "cat8" },
{ id: 1506, arabic: "غَدًا", pro: "গদান", bangla: "আগামীকাল", english: "tomorrow", count: 5, cat: "cat8" },
{ id: 1507, arabic: "غُدُوٌّ", pro: "গুদূ", bangla: "সকাল", english: "morning", count: 5, cat: "cat8" },
{ id: 1508, arabic: "غُرْفَةٌ", pro: "গুরফাহ", bangla: "কক্ষ, প্রাসাদ", english: "chamber, room", count: 5, cat: "cat8" },
{ id: 1509, arabic: "غَفْلَةٌ", pro: "গফলাহ", bangla: "অসতর্ক, উদাসীন", english: "heedlessness", count: 5, cat: "cat8" },
{ id: 1510, arabic: "فَوْجٌ", pro: "ফাওজ", bangla: "দল, গ্রুপ", english: "group, troop", count: 5, cat: "cat8" },
{ id: 1511, arabic: "قَائِلٌ", pro: "ক্ব'ইল", bangla: "বক্তা, কথক", english: "speaker", count: 5, cat: "cat8" },
{ id: 1512, arabic: "قَارِعَةٌ", pro: "ক্বরি'আহ", bangla: "বিপর্যয়, মহাপ্রলয়", english: "the striking calamity", count: 5, cat: "cat8" },
{ id: 1513, arabic: "قَيِّمٌ", pro: "ক্বইয়িম", bangla: "সুপ্রতিষ্ঠিত", english: "well-established, upright", count: 5, cat: "cat8" },
{ id: 1514, arabic: "كَاتِبٌ", pro: "কাতিব", bangla: "লেখক", english: "scribe, writer", count: 5, cat: "cat8" },
{ id: 1515, arabic: "كَافَّةً", pro: "কাফ্‌ফাহ", bangla: "সমগ্র, সমবেতভাবে", english: "all, entirely", count: 5, cat: "cat8" },
{ id: 1516, arabic: "كَرْهٍ", pro: "কার্‌হ", bangla: "অনিচ্ছায়, জোরপূর্বক", english: "unwillingly, by force", count: 5, cat: "cat8" },
{ id: 1517, arabic: "كَلْبٍ", pro: "কাল্‌ব", bangla: "কুকুর", english: "dog", count: 5, cat: "cat8" },
{ id: 1518, arabic: "كَوْكَبٌ", pro: "কাওকাব", bangla: "তারকা, তারা", english: "star", count: 5, cat: "cat8" },
{ id: 1519, arabic: "لَوْحٍ", pro: "লাওহ", bangla: "ফলক, তক্তা", english: "tablet, board", count: 5, cat: "cat8" },
{ id: 1520, arabic: "مُبْطِلُونَ", pro: "মুবতিলূন", bangla: "মিথ্যাশ্রয়ী, অসত্যপন্থি", english: "falsifiers", count: 5, cat: "cat8" },
{ id: 1521, arabic: "مُتْرَفٌ", pro: "মুতরফ", bangla: "সমৃদ্ধশীল, বিত্তশালী, ঐশ্বর্যশালী ব্যক্তি", english: "affluent, luxurious", count: 5, cat: "cat8" },
{ id: 1522, arabic: "مُتَشَابِهٌ", pro: "মুতাশাবিহ", bangla: "সদৃশ, সুসামঞ্জস্যপূর্ণ", english: "resembling, similar", count: 5, cat: "cat8" },
{ id: 1523, arabic: "مَحِيصٌ", pro: "মাহীস", bangla: "আশ্রয়স্থল, পালানোর জায়গা, নিষ্কৃতি", english: "refuge, escape", count: 5, cat: "cat8" },
{ id: 1524, arabic: "مُخْرَجٌ", pro: "মুখরজ", bangla: "উত্থিত, বহিষ্কৃত", english: "brought out, expelled", count: 5, cat: "cat8" },
{ id: 1525, arabic: "مَرْضَاتٍ", pro: "মারদাত", bangla: "সন্তুষ্টি", english: "pleasure, approval", count: 5, cat: "cat8" },
{ id: 1526, arabic: "مِرْيَةٍ", pro: "মির্‌ইয়াহ", bangla: "সন্দেহ, সংশয়, দ্বিধা", english: "doubt", count: 5, cat: "cat8" },
{ id: 1527, arabic: "مَسْئُولٌ", pro: "মাছ্‌'ঊল", bangla: "জিজ্ঞাসিত, পালনীয়", english: "questioned, accountable", count: 5, cat: "cat8" },
{ id: 1528, arabic: "مُصْبِحِينَ", pro: "মুসবিহীন", bangla: "সকাল", english: "at dawn", count: 5, cat: "cat8" },
{ id: 1529, arabic: "مُصْلِحٌ", pro: "মুসলিহ", bangla: "সংশোধনকারী", english: "one who reforms", count: 5, cat: "cat8" },
{ id: 1530, arabic: "مُطَهَّرَةٌ", pro: "মুতহহারাহ", bangla: "পবিত্র", english: "purified", count: 5, cat: "cat8" },
{ id: 1531, arabic: "مَعْدُودَةٌ", pro: "মা'দূদাহ", bangla: "নির্দিষ্ট সংখ্যক, সীমিত", english: "numbered, limited", count: 5, cat: "cat8" },
{ id: 1532, arabic: "مَكَانَتٍ", pro: "মাকানাহ", bangla: "নিজ অবস্থান, জায়গা", english: "position, place", count: 5, cat: "cat8" },
{ id: 1533, arabic: "مَلُومٌ", pro: "মালূম", bangla: "নিন্দিত, তিরস্কৃত", english: "blamed", count: 5, cat: "cat8" },
{ id: 1534, arabic: "مُنَافِقَاتٌ", pro: "মুনাফিক্বত", bangla: "মুনাফিক নারী", english: "hypocrite women", count: 5, cat: "cat8" },
{ id: 1535, arabic: "مُنذَرِينَ", pro: "মুনযারীন", bangla: "সতর্কীকৃত", english: "those warned", count: 5, cat: "cat8" },
{ id: 1536, arabic: "مُنزِلِينَ", pro: "মুনযিলীন", bangla: "বর্ষণকারী, অবতীর্ণকারী", english: "sender down", count: 5, cat: "cat8" },
{ id: 1537, arabic: "مُنِيرٌ", pro: "মুনীর", bangla: "উজ্জ্বল, দীপ্তিময়", english: "luminous, radiant", count: 5, cat: "cat8" },
{ id: 1538, arabic: "مَهْدٌ", pro: "মাহ্‌দ", bangla: "দোলনা, বিছানা, শয্যা", english: "cradle", count: 5, cat: "cat8" },
{ id: 1539, arabic: "مُهْلِكٌ", pro: "মুহ্‌লিক", bangla: "ধ্বংসকারী", english: "destroyer", count: 5, cat: "cat8" },
{ id: 1540, arabic: "مُوقِنِينَ", pro: "মূক্বিনীন", bangla: "দৃঢ় বিশ্বাসী", english: "those with certainty", count: 5, cat: "cat8" },
{ id: 1541, arabic: "مَيْتَةٌ", pro: "মাইতাহ", bangla: "মৃত, নিষ্প্রাণ", english: "dead", count: 5, cat: "cat8" },
{ id: 1542, arabic: "نَادِمِينَ", pro: "নাদিমীন", bangla: "অনুতাপকারী, লজ্জিত", english: "regretful", count: 5, cat: "cat8" },
{ id: 1543, arabic: "نَاظِرِينَ", pro: "নাযিরীন", bangla: "অপেক্ষাকারী, দর্শক", english: "watchers, waiters", count: 5, cat: "cat8" },
{ id: 1544, arabic: "نُبُوَّةً", pro: "নুবুওওয়াহ", bangla: "নবুয়ত", english: "prophethood", count: 5, cat: "cat8" },
{ id: 1545, arabic: "نُشُورٌ", pro: "নুশূর", bangla: "উত্থান, পুনরুত্থান", english: "resurrection", count: 5, cat: "cat8" },
{ id: 1546, arabic: "نُفُورٌ", pro: "নুফূর", bangla: "বিমুখতা, ঘৃণা, পালানো", english: "aversion, flight", count: 5, cat: "cat8" },
{ id: 1547, arabic: "نِكَاحٌ", pro: "নিকাহ", bangla: "বিয়ে", english: "marriage", count: 5, cat: "cat8" },
{ id: 1548, arabic: "وَازِرَةٌ", pro: "ওয়াযিরাহ", bangla: "বোঝা বহনকারী", english: "bearer of burden", count: 5, cat: "cat8" },
{ id: 1549, arabic: "وَاقِعٌ", pro: "ওয়াক্বি'আ", bangla: "ঘটনা, আপতিত", english: "occurring, befalling", count: 5, cat: "cat8" },
{ id: 1550, arabic: "وُسْعٌ", pro: "উছ্‌'আ", bangla: "সামর্থ্য, সাধ্য", english: "capacity, ability", count: 5, cat: "cat8" },
{ id: 1551, arabic: "يَحْيَىٰ", pro: "ইয়াহ্‌ইয়া", bangla: "ইয়াহিয়া (আ.)", english: "Yahya (AS)", count: 5, cat: "cat8" },
{ id: 1552, arabic: "أَحْبَارٌ", pro: "আহবার", bangla: "পণ্ডিত, জ্ঞানী ব্যক্তি", english: "scholars, rabbis", count: 4, cat: "cat8" },
{ id: 1553, arabic: "أَخْسَرِينَ", pro: "আখছারীন", bangla: "অধিকতর ক্ষতিগ্রস্ত", english: "greatest losers", count: 4, cat: "cat8" },
{ id: 1554, arabic: "أَرْحَمُ", pro: "আরহাম", bangla: "পরম দয়ালু", english: "most merciful", count: 4, cat: "cat8" },
{ id: 1555, arabic: "أَرْذَلُ", pro: "আরযাল", bangla: "হীনতম, নিকৃষ্টতম", english: "most abject", count: 4, cat: "cat8" },
{ id: 1556, arabic: "أَزْكَىٰ", pro: "আয্‌কা", bangla: "শুদ্ধতম, পবিত্রতম", english: "purest", count: 4, cat: "cat8" },
{ id: 1557, arabic: "أَسْلِحَتَ", pro: "আছলিহাত", bangla: "অস্ত্রশস্ত্র", english: "weapons, arms", count: 4, cat: "cat8" },
{ id: 1558, arabic: "أَسِيرٌ", pro: "আসীর", bangla: "বন্দি", english: "captive, prisoner", count: 4, cat: "cat8" },
{ id: 1559, arabic: "أَصِيلٌ", pro: "আসীল", bangla: "সন্ধ্যা", english: "evening", count: 4, cat: "cat8" },
{ id: 1560, arabic: "أَظْهَرُ", pro: "আতহার", bangla: "পবিত্রতম", english: "purest, most fitting", count: 4, cat: "cat8" },
{ id: 1561, arabic: "أَقْوَمُ", pro: "আকওয়াম", bangla: "দৃঢ়তর, অধিক সংগত", english: "more upright, straighter", count: 4, cat: "cat8" },
{ id: 1562, arabic: "أُكُلٌ", pro: "আকল", bangla: "খাওয়া", english: "eating, food", count: 4, cat: "cat8" },
{ id: 1563, arabic: "أَكِنَّةٍ", pro: "আকিন্নাহ", bangla: "আবরণ, পর্দা", english: "coverings, veils", count: 4, cat: "cat8" },
{ id: 1564, arabic: "أَكْوَابٍ", pro: "আকওয়াব", bangla: "পানপাত্র, পেয়ালা", english: "goblets, cups", count: 4, cat: "cat8" },
{ id: 1565, arabic: "أَمَانَاتٍ", pro: "আমানাত", bangla: "আমানত", english: "trusts", count: 4, cat: "cat8" },
{ id: 1566, arabic: "أَمَدٌ", pro: "আমাদ", bangla: "সময়, মেয়াদ", english: "term, duration", count: 4, cat: "cat8" },
{ id: 1567, arabic: "أَمْسٍ", pro: "আমছ", bangla: "গতকাল", english: "yesterday", count: 4, cat: "cat8" },
{ id: 1568, arabic: "أُمِّيٌّ", pro: "উম্মী", bangla: "নিরক্ষর", english: "unlettered", count: 4, cat: "cat8" },
{ id: 1569, arabic: "أَيْكَةَ", pro: "আইকাহ", bangla: "বনবাসী, কাঠ", english: "dwellers of the wood", count: 4, cat: "cat8" },
{ id: 1570, arabic: "أَيُّوبَ", pro: "আইয়ূব", bangla: "আইয়ুব (আ.)", english: "Ayyub (AS)", count: 4, cat: "cat8" },
{ id: 1571, arabic: "إِسْتَبْرَقٍ", pro: "ইছতাবরক্ব", bangla: "পুরু রেশম কাপড়", english: "thick silk brocade", count: 4, cat: "cat8" },
{ id: 1572, arabic: "اَللَّائِي", pro: "আল্লায়ী", bangla: "যারা, যাদেরকে (স্ত্রী)", english: "those who (feminine)", count: 4, cat: "cat8" },
{ id: 1573, arabic: "اِنْتِقَامٍ", pro: "ইনতিক্বম", bangla: "প্রতিশোধ", english: "retribution", count: 4, cat: "cat8" },
{ id: 1574, arabic: "بَأْسَاءَ", pro: "বা'সা'", bangla: "দুঃখ, অভাব-অনটন", english: "hardship, adversity", count: 4, cat: "cat8" },
{ id: 1575, arabic: "بَاسِطٌ", pro: "বাসিত", bangla: "প্রশস্তকারী", english: "one who extends", count: 4, cat: "cat8" },
{ id: 1576, arabic: "بَالٍ", pro: "বাল", bangla: "অবস্থা", english: "state, condition", count: 4, cat: "cat8" },
{ id: 1577, arabic: "بُرُوجٍ", pro: "বুরুজ", bangla: "গ্রহ-নক্ষত্র, দুর্গ", english: "constellations, towers", count: 4, cat: "cat8" },
{ id: 1578, arabic: "بَعْثٌ", pro: "বা'ছ", bangla: "উত্থান", english: "resurrection", count: 4, cat: "cat8" },
{ id: 1579, arabic: "بَقَرَةٌ", pro: "বাক্বরাহ", bangla: "গাভী", english: "cow", count: 4, cat: "cat8" },
{ id: 1580, arabic: "تَقِيٌّ", pro: "তাকী", bangla: "আল্লাহর ভয়", english: "God-fearing", count: 4, cat: "cat8" },
{ id: 1581, arabic: "ثُبُورٌ", pro: "ছুবূর", bangla: "মৃত্যু, ধ্বংস", english: "destruction, doom", count: 4, cat: "cat8" },
{ id: 1582, arabic: "ثَقِيلٌ", pro: "ছাক্বীল", bangla: "ভারী, ঘন", english: "heavy", count: 4, cat: "cat8" },
{ id: 1583, arabic: "ثَمَّ", pro: "ছাম্মা", bangla: "সেখানে", english: "there", count: 4, cat: "cat8" },
{ id: 1584, arabic: "جِهَادٍ", pro: "জিহাদ", bangla: "জিহাদ", english: "struggle, jihad", count: 4, cat: "cat8" },
{ id: 1585, arabic: "جَهَالَةٍ", pro: "জাহালাহ", bangla: "অজ্ঞ, মূর্খ", english: "ignorance", count: 4, cat: "cat8" },
{ id: 1586, arabic: "جَوَابٍ", pro: "জাওয়াব", bangla: "জবাব, উত্তর", english: "answer, reply", count: 4, cat: "cat8" },
{ id: 1587, arabic: "جُوعٍ", pro: "জূ'ই", bangla: "ক্ষুধা", english: "hunger", count: 4, cat: "cat8" },
{ id: 1588, arabic: "حَاصِبٍ", pro: "হাসিব", bangla: "ঝড়ো হাওয়া", english: "violent storm", count: 4, cat: "cat8" },
{ id: 1589, arabic: "حِجْرٌ", pro: "হিজর", bangla: "অলঙ্ঘনীয়, বোধসম্পন্ন, হিজর উপত্যকা", english: "forbidden, Hijr valley", count: 4, cat: "cat8" },
{ id: 1590, arabic: "حَرْبٌ", pro: "হার্‌ব", bangla: "যুদ্ধ", english: "war", count: 4, cat: "cat8" },
{ id: 1591, arabic: "حَصِيدٌ", pro: "হাসীদ", bangla: "ফসল, কৃষিজাত", english: "harvest, reaped crop", count: 4, cat: "cat8" },
{ id: 1592, arabic: "حِلْيَةٌ", pro: "হিল্‌ইয়াহ", bangla: "অলংকার, গহনা", english: "ornament, jewelry", count: 4, cat: "cat8" },
{ id: 1593, arabic: "حُورٌ", pro: "হূর", bangla: "হুর, রূপসী", english: "companions of paradise", count: 4, cat: "cat8" },
{ id: 1594, arabic: "خَاوِيَةٌ", pro: "খ-উইয়াহ", bangla: "ধ্বংসপ্রাপ্ত, পরিত্যক্ত", english: "fallen, ruined", count: 4, cat: "cat8" },
{ id: 1595, arabic: "خَبِيثَةٌ", pro: "খাবীছাহ", bangla: "খারাপ, অপবিত্র", english: "vile, impure", count: 4, cat: "cat8" },
{ id: 1596, arabic: "خَزَنَتٌ", pro: "খযানাহ", bangla: "প্রহরী, রক্ষী", english: "keepers, guards", count: 4, cat: "cat8" },
{ id: 1597, arabic: "خُضْرٌ", pro: "খুদর", bangla: "সবুজ", english: "green", count: 4, cat: "cat8" },
{ id: 1598, arabic: "خَلِيلٌ", pro: "খলীল", bangla: "বন্ধু", english: "close friend", count: 4, cat: "cat8" },
{ id: 1599, arabic: "دَأْبٌ", pro: "দা'ব", bangla: "কর্মপন্থা, অভ্যাস", english: "manner, habit", count: 4, cat: "cat8" },
{ id: 1600, arabic: "دَابِرٌ", pro: "দাবির", bangla: "মূল", english: "root, remnant", count: 4, cat: "cat8" },
{ id: 1601, arabic: "دَاخِرُونَ", pro: "দাখিরূন", bangla: "বিনয়ী, হীন, অপমানিত", english: "abased, humbled", count: 4, cat: "cat8" },
{ id: 1602, arabic: "دَاعٍ", pro: "দা'ঈ", bangla: "আহ্বানকারী", english: "one who calls", count: 4, cat: "cat8" },
{ id: 1603, arabic: "دَعْوَىٰ", pro: "দা'ওয়া", bangla: "ডাক, দোয়া, আহ্বান", english: "call, claim", count: 4, cat: "cat8" },
{ id: 1604, arabic: "ذُرِّيَّاتٍ", pro: "যুররিয়্যাত", bangla: "বংশধর, সন্তান-সন্ততি", english: "offspring", count: 4, cat: "cat8" },
{ id: 1605, arabic: "رَاجِعُونَ", pro: "রাজিঊন", bangla: "প্রত্যাবর্তনকারী", english: "those who return", count: 4, cat: "cat8" },
{ id: 1606, arabic: "رَجْفَةٌ", pro: "রজফাহ", bangla: "ভূমিকম্প", english: "earthquake, tremor", count: 4, cat: "cat8" },
{ id: 1607, arabic: "رَجِيمٌ", pro: "রজীম", bangla: "বিতাড়িত, অভিশপ্ত", english: "accursed, outcast", count: 4, cat: "cat8" },
{ id: 1608, arabic: "رِسَالَةٌ", pro: "রিসালাহ", bangla: "বার্তা, বাণী, রিসালাত", english: "message", count: 4, cat: "cat8" },
{ id: 1609, arabic: "زُخْرُفٌ", pro: "যুখরুফ", bangla: "চাকচিক্য, শোভা, সাজ", english: "adornment, ornamentation", count: 4, cat: "cat8" },
{ id: 1610, arabic: "زُلْفَىٰ", pro: "যুলফা", bangla: "নিকটবর্তী, কাছাকাছি", english: "nearness, close", count: 4, cat: "cat8" },
{ id: 1611, arabic: "زُورٌ", pro: "যূর", bangla: "মিথ্যা", english: "falsehood", count: 4, cat: "cat8" },
{ id: 1612, arabic: "سَاقٌ", pro: "ছাক", bangla: "গোড়ালি, পিণ্ডলী", english: "shin, leg", count: 4, cat: "cat8" },
{ id: 1613, arabic: "سَبْعَةٌ", pro: "ছাব'আহ", bangla: "সাত", english: "seven", count: 4, cat: "cat8" },
{ id: 1614, arabic: "سُجُودٌ", pro: "ছুজূদ", bangla: "সিজদা", english: "prostration", count: 8, cat: "cat8" },
{ id: 1615, arabic: "سَدٌّ", pro: "ছাদ্দ", bangla: "প্রাচীর, পর্বত", english: "barrier, wall", count: 8, cat: "cat8" },
{ id: 1616, arabic: "سِرَاجٌ", pro: "ছিরাজ", bangla: "প্রদীপ, সূর্য", english: "lamp, sun", count: 8, cat: "cat8" },
{ id: 1617, arabic: "سَفِينَةٌ", pro: "ছাফীনাহ", bangla: "নৌকা", english: "ship, boat", count: 8, cat: "cat8" },
{ id: 1618, arabic: "سَقَرُ", pro: "ছাক্বর", bangla: "দোজখ, আগুন", english: "Hellfire", count: 8, cat: "cat8" },
{ id: 1619, arabic: "سَقْفٌ", pro: "ছাক্বফ", bangla: "ছাদ", english: "roof, ceiling", count: 8, cat: "cat8" },
{ id: 1620, arabic: "سَمَّاعُونَ", pro: "ছাম্মা'ঊন", bangla: "কান পাতা, গুপ্তচর", english: "those who listen closely", count: 8, cat: "cat8" },
{ id: 1621, arabic: "سُوقٌ", pro: "ছূক", bangla: "বাজার, গাছের কাণ্ড, পা", english: "market, leg/shin", count: 8, cat: "cat8" },
{ id: 1622, arabic: "شَأْنٌ", pro: "শা'ন", bangla: "অবস্থা, ব্যাপার, বিষয়", english: "affair, matter", count: 8, cat: "cat8" },
{ id: 1623, arabic: "شَعَائِرُ", pro: "শা'আইর", bangla: "নিদর্শন", english: "symbols, rites", count: 8, cat: "cat8" },
{ id: 1624, arabic: "شِفَاءٌ", pro: "শিফা'", bangla: "আরোগ্য", english: "healing, cure", count: 8, cat: "cat8" },
{ id: 1625, arabic: "شِهَابٌ", pro: "শিহাব", bangla: "অগ্নিশিখা, উল্কা", english: "flame, meteor", count: 8, cat: "cat8" },
{ id: 1626, arabic: "صَاحِبَةٌ", pro: "ছাহিবাহ", bangla: "সঙ্গিনী, স্ত্রী", english: "companion, wife", count: 8, cat: "cat8" },
{ id: 1627, arabic: "صَبَّارٌ", pro: "ছাব্বার", bangla: "ধৈর্যশীল", english: "most patient", count: 8, cat: "cat8" },
{ id: 1628, arabic: "صُبْحٌ", pro: "ছুবহ", bangla: "সকাল, প্রভাত", english: "morning, dawn", count: 8, cat: "cat8" },
{ id: 1629, arabic: "صَرْحٌ", pro: "ছর্‌হ", bangla: "প্রাসাদ", english: "palace, tower", count: 8, cat: "cat8" },
{ id: 1630, arabic: "صَعِيدٌ", pro: "ছ'ঈদ", bangla: "ভূমি", english: "ground, earth", count: 8, cat: "cat8" },
{ id: 1631, arabic: "صَلْصَالٌ", pro: "ছলছাল", bangla: "শুকনো মাটি", english: "dried clay", count: 8, cat: "cat8" },
{ id: 1632, arabic: "ضُحًى", pro: "দুহা", bangla: "সূর্যোদয়, কিরণ", english: "forenoon, morning brightness", count: 8, cat: "cat8" },
{ id: 1633, arabic: "ضَعْفٌ", pro: "দ'ফ", bangla: "দুর্বলতা", english: "weakness", count: 8, cat: "cat8" },
{ id: 1634, arabic: "طَائِفٌ", pro: "ত'ইফ", bangla: "তাওয়াফকারী, কুচিন্তা", english: "one who visits, evil suggestion", count: 4, cat: "cat8" },
{ id: 1635, arabic: "طَاغُونٌ", pro: "তগূন", bangla: "সীমালংঘনকারী", english: "transgressors", count: 4, cat: "cat8" },
{ id: 1636, arabic: "طَرِيقٌ", pro: "তরীক", bangla: "পথ", english: "path, way", count: 4, cat: "cat8" },
{ id: 1637, arabic: "طِفْلٌ", pro: "তিফ্‌ল", bangla: "শিশু, বালক", english: "infant, child", count: 4, cat: "cat8" },
{ id: 1638, arabic: "طَلْعٌ", pro: "তল'উ", bangla: "খেজুর গুচ্ছ, গাছের আগা", english: "spadix, fruit-stalk", count: 4, cat: "cat8" },
{ id: 1639, arabic: "طَمَعًا", pro: "তমা'আন", bangla: "আশা", english: "hope, greed", count: 4, cat: "cat8" },
{ id: 1640, arabic: "طَوْعًا", pro: "তও'আন", bangla: "ইচ্ছায়, স্বেচ্ছায়", english: "willingly", count: 4, cat: "cat8" },
{ id: 1641, arabic: "ظَالِمَةٌ", pro: "যালিমাহ", bangla: "অত্যাচারী, সীমালংঘনকারী", english: "unjust, wrongdoer", count: 4, cat: "cat8" },
{ id: 1642, arabic: "ظَهِيرٌ", pro: "যহীর", bangla: "সাহায্যকারী", english: "helper, supporter", count: 4, cat: "cat8" },
{ id: 1643, arabic: "عَجُوزٌ", pro: "'আজূয", bangla: "বৃদ্ধা", english: "old woman", count: 4, cat: "cat8" },
{ id: 1644, arabic: "عَرْضٌ", pro: "'আর্‌দ", bangla: "বিস্তৃতি, প্রত্যক্ষভাবে", english: "width, presentation", count: 4, cat: "cat8" },
{ id: 1645, arabic: "عَشَرَ", pro: "'আশারা", bangla: "দশ", english: "ten", count: 4, cat: "cat8" },
{ id: 1646, arabic: "عُصْبَةٌ", pro: "'উসবাহ", bangla: "দল, পক্ষ", english: "group, band", count: 4, cat: "cat8" },
{ id: 1647, arabic: "عُقْدَةٌ", pro: "'উক্বদাহ", bangla: "বন্ধন, গিঁট", english: "knot, bond", count: 4, cat: "cat8" },
{ id: 1648, arabic: "عَلَانِيَةٌ", pro: "'আলানিয়াহ", bangla: "প্রকাশ্য", english: "openly, publicly", count: 4, cat: "cat8" },
{ id: 1649, arabic: "عُلُوٌّ", pro: "'উলূ", bangla: "অহংকারী, ঊর্ধ্বে, ঔদ্ধত্য", english: "haughtiness, elevation", count: 4, cat: "cat8" },
{ id: 1650, arabic: "عَوْرَةٌ", pro: "'আওরাহ", bangla: "গোপন অঙ্গ, গোপন সময়, অরক্ষিত", english: "private part, vulnerability", count: 4, cat: "cat8" },
{ id: 1651, arabic: "غَمَامٌ", pro: "গমাম", bangla: "মেঘ, দুঃখ", english: "clouds", count: 4, cat: "cat8" },
{ id: 1652, arabic: "غَيَّ", pro: "গই", bangla: "ভ্রান্ত পথ, কুকর্ম", english: "error, misguidance", count: 4, cat: "cat8" },
{ id: 1653, arabic: "غُيُوبٌ", pro: "গুয়ূব", bangla: "অদৃশ্য", english: "unseen things", count: 4, cat: "cat8" },
{ id: 1654, arabic: "فَائِزُونَ", pro: "ফা'ইযূন", bangla: "সফলকাম", english: "the successful", count: 4, cat: "cat8" },
{ id: 1655, arabic: "فَخُورٌ", pro: "ফাখূর", bangla: "অহংকার", english: "boastful", count: 4, cat: "cat8" },
{ id: 1656, arabic: "فِرَارٌ", pro: "ফিরার", bangla: "পলায়ন", english: "fleeing, escape", count: 4, cat: "cat8" },
{ id: 1657, arabic: "فُسُوقٌ", pro: "ফুছূক্ব", bangla: "অন্যায় আচরণ", english: "disobedience, transgression", count: 4, cat: "cat8" },
{ id: 1658, arabic: "قَائِمَةٌ", pro: "ক্ব'ইমাহ", bangla: "দণ্ডায়মান, সংঘটিত", english: "standing, established", count: 4, cat: "cat8" },
{ id: 1659, arabic: "قَارُونُ", pro: "ক্বরূন", bangla: "কারূন (মূসা আ. এর যুগের এক ধনী কৃপণ)", english: "Qarun", count: 4, cat: "cat8" },
{ id: 1660, arabic: "قُدُسٌ", pro: "ক্বুদুছ", bangla: "পবিত্র", english: "holy", count: 4, cat: "cat8" },
{ id: 1661, arabic: "قِصَاصٌ", pro: "ক্বিসাস", bangla: "বদলা, অনুরূপ জখম", english: "retribution, equal punishment", count: 4, cat: "cat8" },
{ id: 1662, arabic: "قَصْرٌ", pro: "ক্বসর", bangla: "দুর্গ, প্রাসাদ", english: "fortress, palace", count: 4, cat: "cat8" },
{ id: 1663, arabic: "قُعُودٌ", pro: "কু'ঊদ", bangla: "বসা, উপবেশন", english: "sitting, remaining seated", count: 4, cat: "cat8" },
];
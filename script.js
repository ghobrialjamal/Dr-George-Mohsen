/**
 * Dr. George Mohsen Clinic Configuration
 * Update these values to customize contact links, clinic portrait, moderation PIN,
 * and optional Firebase Realtime Database synchronization.
 */
const CLINIC_CONFIG = {
  phone: "+201112946114",
  whatsappNumber: "201112946114",
  instapayAddress: "georgefayeez@instapay",
  instapayPhone: "01112946114",
  instapayUrl: "",
  avatarUrl: "./assets/doctor-photo.jpg",
  supervisorCode: "5896",
  // Leave empty ("") to use built-in browser localStorage + seeded reviews.
  // Set to your Firebase Realtime Database URL (e.g. "https://your-db-default-rtdb.firebaseio.com")
  // to enable live cloud sync across all visitors.
  firebaseDatabaseUrl: ""
};

const STORAGE_KEYS = {
  lang: "dr_george_mohsen_lang",
  theme: "dr_george_mohsen_theme",
  deviceId: "dr_george_mohsen_device_id",
  reviews: "dr_george_mohsen_reviews_v1"
};

const DEFAULT_AVATAR = "./assets/doctor-avatar.svg";
const SVG_NS = "http://www.w3.org/2000/svg";

const ANATOMY_PROTOCOLS = {
  spine: {
    code: "PT-SPN-01",
    ar: {
      title: "الانزلاق الغضروفي وآلام أسفل الظهر",
      desc: "تخفيف الضغط على الفقرات باستخدام العلاج اليدوي والموجات فوق الصوتية مع تمارين ثبات الجذع.",
      modalities: "علاج يدوي · TENS / US",
      duration: "45–60 دقيقة"
    },
    en: {
      title: "Lumbar Disc & Lower Back Pain",
      desc: "Segmental spinal decompression through manual mobilization, ultrasound therapy, and core stability training.",
      modalities: "Manual Therapy · TENS / US",
      duration: "45–60 min"
    }
  },
  shoulder: {
    code: "PT-SHD-02",
    ar: {
      title: "تيبّس الكتف وآلام فقرات الرقبة",
      desc: "استعادة المدى الحركي لمفصل الكتف وتحرير الشد العضلي بالرقبة والأكتاف بأمان تام.",
      modalities: "تحريك مفصلي · مقاومة مرنة",
      duration: "45 دقيقة"
    },
    en: {
      title: "Rotator Cuff & Cervical Stiffness",
      desc: "Restoring overhead joint range of motion while releasing myofascial tension across the neck and scapulae.",
      modalities: "Joint Mobilization · Resistance",
      duration: "45 min"
    }
  },
  knee: {
    code: "PT-KNE-03",
    ar: {
      title: "تأهيل الركبة والرباط الصليبي",
      desc: "برامج تقوية العضلات الرباعية والتوازن الحركي للعودة الآمنة للمشي والنشاط الرياضي.",
      modalities: "تأهيل حركي · تبريد طبي",
      duration: "50–60 دقيقة"
    },
    en: {
      title: "Knee & ACL Sports Rehabilitation",
      desc: "Progressive quadriceps strengthening, proprioceptive balance work, and safe return-to-sport loading.",
      modalities: "Kinetic Rehab · Cryotherapy",
      duration: "50–60 min"
    }
  },
  nerve: {
    code: "PT-NRV-04",
    ar: {
      title: "عرق النسا والانضغاط العصبي",
      desc: "تخفيف التهاب الأعصاب الطرفية عبر تحريك المسار العصبي والعلاج الكهربائي المسكن.",
      modalities: "تحريك عصبي · تسكين TENS",
      duration: "45–50 دقيقة"
    },
    en: {
      title: "Sciatica & Neural Entrapment",
      desc: "Gentle neural gliding paired with analgesic electrotherapy to calm radiating nerve irritation.",
      modalities: "Neural Gliding · TENS",
      duration: "45–50 min"
    }
  }
};

const TRANSLATIONS = {
  ar: {
    pageTitle: "عيادة د. جورج محسن - العلاج الطبيعي والتأهيل الحركي",
    langToggleLabel: "English",
    langToggleAria: "التبديل إلى اللغة الإنجليزية",
    themeToggleAria: "تبديل المظهر الفاتح والداكن",
    navAria: "التنقل الرئيسي",
    menuAria: "فتح القائمة",
    closeAria: "إغلاق",
    brandName: "د. جورج محسن",
    brandSpecialty: "علاج طبيعي وتأهيل",
    avatarAlt: "د. جورج محسن",
    navHome: "الرئيسية",
    navAbout: "المنهج العلاجي",
    navServices: "الأجهزة والتقنيات",
    navPathway: "مسار التأهيل",
    navReviews: "نتائج المرضى",
    ctaHeaderBook: "احجز جلسة",
    ctaWhatsapp: "احجز تقييمك عبر واتساب",
    ctaInstapay: "الدفع عبر InstaPay",
    ctaCall: "اتصال بالعيادة",
    whatsappGreeting: "اريد التواصل، مع دكتور جورج محسن لحجز جلسة علاج طبيعي",
    heroBadge: "عيادة العلاج الطبيعي والتأهيل الحركي وإصابات الملاعب",
    heroTitleMain: "استعادة الحركة الدقيقة.",
    heroTitleSub: "تأهيل علمي يخفف الألم من الجذر.",
    heroSubtitle:
      "بإشراف د. جورج محسن، نجمع بين التقييم الحركي السريري والعلاج اليدوي والأجهزة الطبية الحديثة في برنامج تأهيلي مخصص لحالات العمود الفقري والمفاصل وما بعد العمليات.",
    heroCheck1: "فحص حركي فردي لكل حالة",
    heroCheck2: "جلسات 45–60 دقيقة",
    heroCheck3: "متابعة قياس التحسن أسبوعياً",
    dossierAria: "ملف التخصص وبروتوكولات التأهيل",
    dossierRole: "أخصائي العلاج الطبيعي والتأهيل الحركي",
    dossierAvailable: "متاح للحجز",
    anatomyEyebrow: "منطقة التركيز · البروتوكول",
    anatomyTabsAria: "اختر منطقة التأهيل",
    regionSpine: "العمود الفقري",
    regionShoulder: "الكتف والرقبة",
    regionKnee: "الركبة والملاعب",
    regionNerve: "الأعصاب وعرق النسا",
    specModalitiesLabel: "التقنيات الأساسية",
    specDurationLabel: "مدة الجلسة",
    dossierCallLink: "اتصال مباشر",
    statStripAria: "مؤشرات العيادة",
    stat1Label: "SESSION FORMAT",
    stat1Value: "45–60 دقيقة",
    stat1Note: "تقييم وعلاج فردي لكل مريض",
    stat2Label: "MODALITIES",
    stat2Value: "04 أنظمة",
    stat2Note: "كهربائي · حركي · يدوي · حراري",
    stat3Label: "CARE PROTOCOL",
    stat3Value: "03 مراحل",
    stat3Note: "تشخيص · تسكين · تأهيل ومنع انتكاس",
    stat4Label: "PATIENT RATING",
    statReviewCount: (n) => `بناءً على ${n} تقييمات موثقة`,
    aboutTag: "01 / المنهج العلاجي",
    aboutTitle: "د. جورج محسن — علاج طبيعي مبني على التقييم الدقيق",
    aboutCardSub: "علاج طبيعي وتأهيل حركي وإصابات",
    aboutBio1:
      "نركز في العيادة على تشخيص الخلل الحركي بدقة وتخفيف آلام العمود الفقري والمفاصل والعضلات، مع برامج تأهيل ما بعد العمليات والإصابات الرياضية بأسلوب علمي ومريح للمريض.",
    aboutBio2:
      "كل جلسة تتم وفق قياس واضح للمدى الحركي ومستوى الألم لضمان تقدم ملموس أسبوعاً بعد أسبوع.",
    highlight1: "خطة علاج مخصصة لكل حالة",
    highlight1Desc: "تحديد سبب الألم وميكانيكا الحركة قبل بدء الجلسات بدلاً من البروتوكولات المكررة.",
    highlight2: "أجهزة علاج طبيعي حديثة",
    highlight2Desc: "دمج تقنيات الموجات فوق الصوتية والتنبيه الكهربائي مع العلاج اليدوي لتسريع التئام الأنسجة.",
    highlight3: "تأهيل حركي وإصابات الملاعب",
    highlight3Desc: "استعادة القوة العضلية والتوازن الحركي بأمان بعد الكسور والرباط الصليبي والعمليات.",
    highlight4: "متابعة مستمرة للنتائج",
    highlight4Desc: "إعادة تقييم المدى الحركي وتعديل الأحمال العلاجية وبرنامج التمارين المنزلية أولاً بأول.",
    servicesTag: "02 / الأجهزة والتقنيات",
    servicesTitle: "الوسائل العلاجية المستخدمة في العيادة",
    servicesDesc:
      "منظومة متكاملة من الأجهزة الطبية والتقنيات اليدوية والحركية لتخفيف الألم واستعادة الكفاءة الوظيفية.",
    service1Title: "العلاج الكهربائي والموجات فوق الصوتية",
    service1Desc:
      "أجهزة تنبيه عضلي وتسكين ألم وموجات فوق صوتية (Ultrasound / TENS) لتقليل الالتهابات وتحسين التروية الدموية في الأنسجة العميقة.",
    service1Spec: "ULTRASOUND · TENS · EMS",
    service2Title: "معدات التمارين والتأهيل الحركي",
    service2Desc:
      "أدوات تقوية العضلات، كرات التوازن، والأشرطة المرنة لاستعادة المدى الحركي للمفاصل وتأهيل ما بعد الكسور والعمليات الجراحية.",
    service2Spec: "ROM · BALANCE · RESISTANCE",
    service3Title: "تقنيات العلاج اليدوي (Manual Therapy)",
    service3Desc:
      "أساليب يدوية متخصصة لتحريك المفاصل وفك التيبّس العضلي وتخفيف الضغط على الفقرات والعضلات المشدودة بأمان تام.",
    service3Spec: "MOBILIZATION · MYOFASCIAL RELEASE",
    service4Title: "وسائل العلاج الحراري والتبريد الطبي",
    service4Desc:
      "كمادات حرارية وباردة وأجهزة تسخين عميق للمساعدة في استرخاء الألياف العضلية وتقليل التورم والآلام الحادة والمزمنة.",
    service4Spec: "CRYOTHERAPY · DEEP HEAT",
    pathwayTag: "03 / مسار التأهيل",
    pathwayTitle: "كيف تبدأ رحلة التعافي في العيادة؟",
    pathwayDesc:
      "خطة منظمة من ثلاث مراحل واضحة تنقلك من السيطرة على الألم إلى استعادة القوة والثقة في الحركة.",
    phase1Tag: "اليوم الأول",
    phase1Title: "التقييم الحركي وتشخيص السبب",
    phase1Desc: "فحص المفاصل والفقرات والعضلات واختبار المدى الحركي وتحديد الخطة الزمنية وعدد الجلسات المتوقعة.",
    phase2Tag: "التدخل العلاجي",
    phase2Title: "تسكين الألم وفك التيبّس",
    phase2Desc: "تطبيق جلسات العلاج اليدوي والأجهزة الطبية لتقليل الالتهاب واستعادة حركة المفصل بدون إجهاد.",
    phase3Tag: "الاستقرار الوقائي",
    phase3Title: "التقوية ومنع عودة الإصابة",
    phase3Desc: "تمارين تأهيل متدرجة وبرامج منزلية واضحة لتثبيت النتائج والعودة للنشاط اليومي والرياضي بأمان.",
    reviewsTag: "04 / نتائج وتقييمات المرضى",
    reviewsTitle: "تجارب المرضى بعد الجلسات",
    reviewsDesc:
      "انطباعات حقيقية حول المتابعة السريرية، دقة التقييم، وتحسن الحركة خلال البرنامج العلاجي.",
    supervisorLockedStatus: "يمكنك تعديل وحذف تعليقاتك الخاصة من هذا الجهاز",
    supervisorUnlockedStatus: "وضع المشرف مُفعّل: يمكنك تعديل أو حذف أي تعليق",
    supervisorBtnLocked: "للمشرف فقط",
    supervisorBtnUnlocked: "إغلاق وضع المشرف",
    supervisorDialogEyebrow: "MODERATION",
    supervisorDialogTitle: "تفعيل وضع المشرف",
    supervisorDialogDesc: "أدخل كود المشرف للتمكن من تعديل أو حذف جميع التقييمات.",
    supervisorPrompt: "كود المشرف",
    supervisorUnlockBtn: "تفعيل",
    supervisorWrongCode: "كود المشرف غير صحيح. يرجى المحاولة مرة أخرى.",
    deleteDialogEyebrow: "CONFIRMATION",
    deleteDialogTitle: "حذف التقييم",
    deleteConfirm: "هل أنت متأكد من حذف هذا التعليق؟ لا يمكن التراجع عن هذا الإجراء.",
    ownBadge: "تعليقك",
    menuBtnAria: "خيارات التعليق",
    editOption: "تعديل التعليق",
    deleteOption: "حذف التعليق",
    saveEditBtn: "حفظ التعديل",
    cancelEditBtn: "إلغاء",
    emptyReviews: "لا توجد تقييمات بعد. كن أول من يشارك تجربته!",
    composerEyebrow: "PATIENT FEEDBACK",
    formTitle: "أضف تقييمك أو رأيك",
    nameLabel: "الاسم",
    namePlaceholder: "اكتب اسمك (مثال: جورج محسن)",
    ratingPickerLabel: "التقييم العام",
    starGroupAria: "تقييم النجوم",
    starLabels: ["نجمة واحدة", "نجمتان", "3 نجوم", "4 نجوم", "5 نجوم"],
    ratingSummary: (n) => `(${n} من 5 نجوم)`,
    commentLabel: "التعليق",
    commentPlaceholder: "اكتب تعليقك أو تجربتك مع الجلسات...",
    submitBtn: "إرسال التقييم",
    submittingBtn: "جاري الإرسال...",
    noteSavedLocal: "تم حفظ تقييمك بنجاح.",
    noteSavedCloud: "تم حفظ تقييمك ومزامنته مع قاعدة البيانات.",
    noteCloudFallback: "تعذر الاتصال بقاعدة البيانات، تم الحفظ محلياً على هذا الجهاز.",
    noteUpdated: "تم تحديث التعليق بنجاح.",
    noteDeleted: "تم حذف التعليق بنجاح.",
    noteValidationError: "يرجى إدخال الاسم والتعليق.",
    footerPitch: "عيادة متخصصة في العلاج الطبيعي والتأهيل الحركي وإصابات العمود الفقري والمفاصل.",
    footerStatus: "الحجز متاح يومياً",
    footerNavTitle: "الأقسام",
    footerContactTitle: "التواصل والحجز",
    footerCopy: "© عيادة د. جورج محسن للعلاج الطبيعي والتأهيل",
    instapayDialogTitle: "الدفع عبر InstaPay",
    instapayDialogDesc: "انسخ عنوان الدفع اللحظي أو رقم الهاتف المسجل وأرسِل عبر تطبيق InstaPay.",
    instapayIpaLabel: "عنوان الدفع اللحظي (IPA)",
    instapayPhoneLabel: "رقم الهاتف المسجل",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ",
    instapayCopiedIpa: "تم نسخ عنوان InstaPay بنجاح.",
    instapayCopiedPhone: "تم نسخ رقم الهاتف بنجاح.",
    doneBtn: "تم"
  },
  en: {
    pageTitle: "Dr. George Mohsen Clinic — Physiotherapy & Rehabilitation",
    langToggleLabel: "العربية",
    langToggleAria: "Switch to Arabic",
    themeToggleAria: "Toggle light and dark theme",
    navAria: "Main navigation",
    menuAria: "Open menu",
    closeAria: "Close",
    brandName: "Dr. George Mohsen",
    brandSpecialty: "Physiotherapy & Rehab",
    avatarAlt: "Dr. George Mohsen",
    navHome: "Overview",
    navAbout: "Approach",
    navServices: "Modalities",
    navPathway: "Pathway",
    navReviews: "Outcomes",
    ctaHeaderBook: "Book Session",
    ctaWhatsapp: "Book Assessment via WhatsApp",
    ctaInstapay: "Pay via InstaPay",
    ctaCall: "Call Clinic",
    whatsappGreeting: "Hello, I would like to book a physiotherapy assessment with Dr. George Mohsen",
    heroBadge: "Outpatient Physiotherapy & Sports Rehabilitation",
    heroTitleMain: "Restore precise motion.",
    heroTitleSub: "Evidence-led rehab from the root cause.",
    heroSubtitle:
      "Led by Dr. George Mohsen, our clinic pairs biomechanical assessment, hands-on manual therapy, and modern physical modalities in tailored recovery plans for spine, joint, and post-operative cases.",
    heroCheck1: "1-on-1 clinical evaluation",
    heroCheck2: "45–60 min focused sessions",
    heroCheck3: "Weekly mobility tracking",
    dossierAria: "Specialist clinical dossier and rehabilitation protocols",
    dossierRole: "Physiotherapy & Motor Rehabilitation Specialist",
    dossierAvailable: "Available for booking",
    anatomyEyebrow: "TARGET REGION · PROTOCOL",
    anatomyTabsAria: "Select rehabilitation region",
    regionSpine: "Spine & Disc",
    regionShoulder: "Shoulder & Neck",
    regionKnee: "Knee & Sports",
    regionNerve: "Nerve & Sciatica",
    specModalitiesLabel: "Primary Modalities",
    specDurationLabel: "Session Time",
    dossierCallLink: "Direct call",
    statStripAria: "Clinic clinical indicators",
    stat1Label: "SESSION FORMAT",
    stat1Value: "45–60 min",
    stat1Note: "1-on-1 assessment & targeted care",
    stat2Label: "MODALITIES",
    stat2Value: "04 Systems",
    stat2Note: "Electro · Kinetic · Manual · Thermal",
    stat3Label: "CARE PROTOCOL",
    stat3Value: "03 Phases",
    stat3Note: "Assess · Relieve · Strengthen",
    stat4Label: "PATIENT RATING",
    statReviewCount: (n) => `Based on ${n} verified reviews`,
    aboutTag: "01 / CLINICAL APPROACH",
    aboutTitle: "Dr. George Mohsen — Assessment-driven physiotherapy",
    aboutCardSub: "Physiotherapy, Mobility & Sports Rehab",
    aboutBio1:
      "We focus on diagnosing the exact biomechanical driver behind spine, joint, and muscular pain—combining post-surgical and sports injury rehabilitation in a calm clinical setting.",
    aboutBio2:
      "Every session tracks measurable range-of-motion gains and pain reduction week by week.",
    highlight1: "Personalized plan per case",
    highlight1Desc: "Pinpointing movement mechanics before starting therapy rather than generic templates.",
    highlight2: "Modern physical modalities",
    highlight2Desc: "Combining Ultrasound and TENS with manual release to accelerate tissue recovery.",
    highlight3: "Sports & post-op rehab",
    highlight3Desc: "Safe strength and proprioceptive rebuilding after fractures, ACL repairs, and surgery.",
    highlight4: "Continuous outcome tracking",
    highlight4Desc: "Re-testing joint mobility and adapting clinical loads and home exercises every week.",
    servicesTag: "02 / MODALITIES & EQUIPMENT",
    servicesTitle: "Therapeutic Modalities in the Clinic",
    servicesDesc:
      "Four integrated physical therapy systems engineered to reduce inflammation, restore joint motion, and rebuild strength.",
    service1Title: "Electrotherapy & Ultrasound",
    service1Desc:
      "Targeted muscle stimulation, pain modulation, and Ultrasound / TENS units to calm deep tissue inflammation and boost circulation.",
    service1Spec: "ULTRASOUND · TENS · EMS",
    service2Title: "Kinetic & Exercise Rehab",
    service2Desc:
      "Progressive resistance tools, balance stability equipment, and mobility rigs to restore joint range after fractures and surgery.",
    service2Spec: "ROM · BALANCE · RESISTANCE",
    service3Title: "Manual Therapy Techniques",
    service3Desc:
      "Precision hands-on joint mobilization and myofascial release to relieve vertebral compression and muscular guarding.",
    service3Spec: "MOBILIZATION · MYOFASCIAL RELEASE",
    service4Title: "Thermal & Cryotherapy Care",
    service4Desc:
      "Controlled cryotherapy packs and deep therapeutic heat to ease acute swelling, muscle spasms, and chronic stiffness.",
    service4Spec: "CRYOTHERAPY · DEEP HEAT",
    pathwayTag: "03 / CARE PATHWAY",
    pathwayTitle: "Three Structured Phases to Recovery",
    pathwayDesc:
      "A clear clinical progression moving from pain control to functional strength and relapse prevention.",
    phase1Tag: "Day 01",
    phase1Title: "Biomechanical Assessment",
    phase1Desc: "Detailed joint, spine, and muscle screening with baseline range-of-motion testing and timeline planning.",
    phase2Tag: "Active Relief",
    phase2Title: "Pain Control & Mobility",
    phase2Desc: "Hands-on manual therapy and calibrated physical modalities to reduce irritation without overloading tissues.",
    phase3Tag: "Long-Term",
    phase3Title: "Strength & Prevention",
    phase3Desc: "Graduated loading and tailored home exercise programs for a safe return to daily work and sport.",
    reviewsTag: "04 / PATIENT OUTCOMES",
    reviewsTitle: "Patient Experiences & Feedback",
    reviewsDesc:
      "Verified patient reflections on clinical attention, evaluation clarity, and recovery across sessions.",
    supervisorLockedStatus: "You can edit and delete your own reviews from this device",
    supervisorUnlockedStatus: "Supervisor mode active: you can edit or delete any review",
    supervisorBtnLocked: "Supervisor Access",
    supervisorBtnUnlocked: "Exit Supervisor",
    supervisorDialogEyebrow: "MODERATION",
    supervisorDialogTitle: "Unlock Supervisor Mode",
    supervisorDialogDesc: "Enter the supervisor PIN to edit or remove any patient review.",
    supervisorPrompt: "Supervisor PIN",
    supervisorUnlockBtn: "Unlock",
    supervisorWrongCode: "Incorrect supervisor PIN. Please try again.",
    deleteDialogEyebrow: "CONFIRMATION",
    deleteDialogTitle: "Delete Review",
    deleteConfirm: "Are you sure you want to delete this review? This action cannot be undone.",
    ownBadge: "Your review",
    menuBtnAria: "Review options",
    editOption: "Edit review",
    deleteOption: "Delete review",
    saveEditBtn: "Save changes",
    cancelEditBtn: "Cancel",
    emptyReviews: "No reviews yet. Be the first to share your experience!",
    composerEyebrow: "PATIENT FEEDBACK",
    formTitle: "Share Your Experience",
    nameLabel: "Full name",
    namePlaceholder: "Enter your name (e.g., George Mohsen)",
    ratingPickerLabel: "Overall rating",
    starGroupAria: "Star rating",
    starLabels: ["1 star", "2 stars", "3 stars", "4 stars", "5 stars"],
    ratingSummary: (n) => `(${n} of 5 stars)`,
    commentLabel: "Review",
    commentPlaceholder: "Write your review or experience with the sessions...",
    submitBtn: "Submit Review",
    submittingBtn: "Submitting...",
    noteSavedLocal: "Your review has been saved.",
    noteSavedCloud: "Your review has been saved and synced to the database.",
    noteCloudFallback: "Could not reach the database; saved locally on this device.",
    noteUpdated: "Review updated.",
    noteDeleted: "Review deleted.",
    noteValidationError: "Please enter both your name and comment.",
    footerPitch: "Specialized outpatient physiotherapy and motor rehabilitation clinic for spine, joint, and sports injuries.",
    footerStatus: "Booking open daily",
    footerNavTitle: "Sections",
    footerContactTitle: "Contact & Booking",
    footerCopy: "© Dr. George Mohsen Physiotherapy & Rehabilitation Clinic",
    instapayDialogTitle: "Pay via InstaPay",
    instapayDialogDesc: "Copy the Instant Payment Address or registered phone number and send via the InstaPay app.",
    instapayIpaLabel: "InstaPay Address (IPA)",
    instapayPhoneLabel: "Registered Phone Number",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    instapayCopiedIpa: "InstaPay address copied to clipboard.",
    instapayCopiedPhone: "Phone number copied to clipboard.",
    doneBtn: "Done"
  }
};

const SEED_REVIEWS = [
  {
    id: "seed-1",
    name: "محمد عزت",
    nameEn: "Mohamed Ezzat",
    comment: "متشكر جدا دكتور جورج محسن حقيقي الجلسات فرقت معايا بتحسن ملحوظ",
    commentEn: "Thank you so much Dr. George Mohsen, the sessions truly made a noticeable improvement for me.",
    rating: 5,
    createdAt: 1733900000000,
    authorDeviceId: "seed"
  },
  {
    id: "seed-2",
    name: "رنا محمد",
    nameEn: "Rana Mohamed",
    comment: "عن تجربه من افضل الدكاتره في العلاج الطبيعي والمتابعة الدقيقة",
    commentEn: "From personal experience, one of the best physiotherapy doctors with attentive follow-up.",
    rating: 5,
    createdAt: 1733800000000,
    authorDeviceId: "seed"
  },
  {
    id: "seed-3",
    name: "شروق علي",
    nameEn: "Shorouk Ali",
    comment: "دكتور جورج شاطر جدا وعلي خلق وبيشرح الخطة العلاجية بكل وضوح",
    commentEn: "Dr. George is highly skilled, courteous, and explains the treatment plan very clearly.",
    rating: 5,
    createdAt: 1733700000000,
    authorDeviceId: "seed"
  },
  {
    id: "seed-4",
    name: "احمد حنفي",
    nameEn: "Ahmed Hanafy",
    comment: "من احسن الناس اللي اتعاملت معاها في مجال العلاج الطبيعي والتأهيل",
    commentEn: "One of the finest specialists I have worked with in physiotherapy and rehabilitation.",
    rating: 5,
    createdAt: 1733600000000,
    authorDeviceId: "seed"
  },
  {
    id: "seed-5",
    name: "مريم سعد",
    nameEn: "Mariam Saad",
    comment: "دكتور ممتاز جدا وشاطر وعلى كفاءة وعلم ونتائج ممتازة من أول أسبوع",
    commentEn: "An excellent, knowledgeable doctor with great results right from the first week.",
    rating: 5,
    createdAt: 1733500000000,
    authorDeviceId: "seed"
  },
  {
    id: "seed-6",
    name: "احمد سامح",
    nameEn: "Ahmed Sameh",
    comment: "دكتور جورج محسن من أحسن الناس في العلاج الطبيعي وإصابات الملاعب",
    commentEn: "Dr. George Mohsen is among the very best in physiotherapy and sports injury recovery.",
    rating: 5,
    createdAt: 1733400000000,
    authorDeviceId: "seed"
  }
];

const state = {
  lang: "ar",
  theme: "light",
  region: "spine",
  selectedRating: 5,
  isSupervisorUnlocked: false,
  reviews: [],
  editingId: null,
  openMenuId: null,
  pendingDeleteId: null,
  deviceId: ""
};

function getDeviceId() {
  try {
    let existing = localStorage.getItem(STORAGE_KEYS.deviceId);
    if (!existing) {
      existing = `dev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(STORAGE_KEYS.deviceId, existing);
    }
    return existing;
  } catch {
    return `dev_${Date.now()}_mem`;
  }
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === "en" || saved === "ar" ? saved : "ar";
  } catch {
    return "ar";
  }
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

function getFirebaseBaseUrl() {
  const raw = (CLINIC_CONFIG.firebaseDatabaseUrl || "").trim();
  return raw ? raw.replace(/\/+$/, "") : "";
}

function readLocalReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reviews);
    if (!raw) {
      const cloned = SEED_REVIEWS.map((item) => ({ ...item }));
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(cloned));
      return cloned;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return SEED_REVIEWS.map((item) => ({ ...item }));
  }
}

function writeLocalReviews(reviews) {
  try {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  } catch {
    // Ignore quota errors
  }
}

function sortReviewsNewestFirst(list) {
  return [...list].sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
}

async function fetchAllReviews() {
  const fbBase = getFirebaseBaseUrl();
  if (!fbBase) {
    state.reviews = sortReviewsNewestFirst(readLocalReviews());
    return;
  }

  try {
    const response = await fetch(`${fbBase}/reviews.json?t=${Date.now()}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || typeof data !== "object") {
      state.reviews = [];
      return;
    }
    const items = Object.entries(data).map(([id, entry]) => ({
      id,
      ...(entry || {})
    }));
    state.reviews = sortReviewsNewestFirst(items);
    writeLocalReviews(state.reviews);
  } catch {
    state.reviews = sortReviewsNewestFirst(readLocalReviews());
  }
}

async function createReview(payload) {
  const fbBase = getFirebaseBaseUrl();
  const t = TRANSLATIONS[state.lang];

  if (!fbBase) {
    const localReview = {
      id: `loc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      ...payload
    };
    const updated = sortReviewsNewestFirst([localReview, ...readLocalReviews()]);
    writeLocalReviews(updated);
    state.reviews = updated;
    showSyncNote(t.noteSavedLocal);
    return;
  }

  try {
    const response = await fetch(`${fbBase}/reviews.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    const created = { id: result?.name || `fb_${Date.now()}`, ...payload };
    state.reviews = sortReviewsNewestFirst([created, ...state.reviews]);
    writeLocalReviews(state.reviews);
    showSyncNote(t.noteSavedCloud);
  } catch {
    const fallbackReview = {
      id: `loc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      ...payload
    };
    const updated = sortReviewsNewestFirst([fallbackReview, ...readLocalReviews()]);
    writeLocalReviews(updated);
    state.reviews = updated;
    showSyncNote(t.noteCloudFallback);
  }
}

async function updateReviewComment(reviewId, newComment) {
  const fbBase = getFirebaseBaseUrl();
  const applyLocalUpdate = () => {
    state.reviews = state.reviews.map((item) => {
      if (item.id !== reviewId) return item;
      const next = { ...item, comment: newComment };
      if (state.lang === "en" && typeof item.commentEn === "string") {
        next.commentEn = newComment;
      }
      return next;
    });
    writeLocalReviews(state.reviews);
  };

  if (!fbBase) {
    applyLocalUpdate();
    return;
  }

  try {
    const response = await fetch(`${fbBase}/reviews/${encodeURIComponent(reviewId)}.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: newComment })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    applyLocalUpdate();
  } catch {
    applyLocalUpdate();
  }
}

async function deleteReviewById(reviewId) {
  const fbBase = getFirebaseBaseUrl();
  const removeLocal = () => {
    state.reviews = state.reviews.filter((item) => item.id !== reviewId);
    writeLocalReviews(state.reviews);
  };

  if (!fbBase) {
    removeLocal();
    return;
  }

  try {
    const response = await fetch(`${fbBase}/reviews/${encodeURIComponent(reviewId)}.json`, {
      method: "DELETE"
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    removeLocal();
  } catch {
    removeLocal();
  }
}

function showSyncNote(message) {
  const noteEl = document.getElementById("syncNote");
  if (!noteEl) return;
  noteEl.textContent = message;
  noteEl.classList.add("visible");
  window.clearTimeout(showSyncNote._timer);
  showSyncNote._timer = window.setTimeout(() => {
    noteEl.classList.remove("visible");
  }, 5000);
}

function createSvgIcon(paths, width = 16, height = 16, fill = "none") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", fill);
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  paths.forEach((spec) => {
    const el = document.createElementNS(SVG_NS, spec.tag);
    Object.entries(spec.attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    svg.appendChild(el);
  });
  return svg;
}

function applyClinicConfig(lang) {
  const t = TRANSLATIONS[lang];
  const phoneClean = (CLINIC_CONFIG.phone || "").trim();
  const waNumber = (CLINIC_CONFIG.whatsappNumber || "").replace(/[^\d]/g, "");
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(t.whatsappGreeting)}`;
  const instapayUrl = (CLINIC_CONFIG.instapayUrl || "").trim();
  const avatarSrc = (CLINIC_CONFIG.avatarUrl || DEFAULT_AVATAR).trim() || DEFAULT_AVATAR;

  const ipaEl = document.getElementById("instapayIpaValue");
  const phoneEl = document.getElementById("instapayPhoneValue");
  if (ipaEl) ipaEl.textContent = CLINIC_CONFIG.instapayAddress || "";
  if (phoneEl) phoneEl.textContent = CLINIC_CONFIG.instapayPhone || "";

  document.querySelectorAll("[data-clinic-tel]").forEach((el) => {
    el.setAttribute("href", `tel:${phoneClean}`);
  });

  document.querySelectorAll("[data-clinic-whatsapp]").forEach((el) => {
    el.setAttribute("href", waUrl);
  });

  document.querySelectorAll("[data-clinic-instapay]").forEach((el) => {
    if (instapayUrl) {
      el.setAttribute("href", instapayUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.setAttribute("href", "#instapay");
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  });

  document.querySelectorAll("[data-clinic-avatar]").forEach((img) => {
    img.setAttribute("alt", t.avatarAlt);
    if (img.getAttribute("src") !== avatarSrc) {
      img.setAttribute("src", avatarSrc);
    }
    if (!img.dataset.fallbackBound) {
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", () => {
        if (img.getAttribute("src") !== DEFAULT_AVATAR) {
          img.setAttribute("src", DEFAULT_AVATAR);
        }
      });
    }
  });
}

function setTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  state.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  } catch {
    // Ignore storage errors
  }
}

function updateAnatomyRegion(regionKey) {
  const protocol = ANATOMY_PROTOCOLS[regionKey] || ANATOMY_PROTOCOLS.spine;
  state.region = regionKey in ANATOMY_PROTOCOLS ? regionKey : "spine";
  const localized = protocol[state.lang] || protocol.ar;

  document.querySelectorAll(".anatomy-tab").forEach((tab) => {
    const active = tab.dataset.region === state.region;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".anat-node").forEach((node) => {
    node.classList.toggle("is-active", node.dataset.node === state.region);
  });

  const codeEl = document.getElementById("anatomyProtocolCode");
  const titleEl = document.getElementById("anatomyTitle");
  const descEl = document.getElementById("anatomyDesc");
  const modEl = document.getElementById("anatomyModalities");
  const durEl = document.getElementById("anatomyDuration");

  if (codeEl) codeEl.textContent = protocol.code;
  if (titleEl) titleEl.textContent = localized.title;
  if (descEl) descEl.textContent = localized.desc;
  if (modEl) modEl.textContent = localized.modalities;
  if (durEl) durEl.textContent = localized.duration;
}

function updateRatingStatStrip() {
  const avgEl = document.getElementById("statAvgRating");
  const countEl = document.getElementById("statReviewCount");
  const t = TRANSLATIONS[state.lang];
  const total = state.reviews.length;

  if (avgEl) {
    if (total === 0) {
      avgEl.textContent = "—";
    } else {
      const sum = state.reviews.reduce((acc, r) => acc + Math.max(1, Math.min(5, Number(r.rating) || 5)), 0);
      avgEl.textContent = `${(sum / total).toFixed(1)} / 5.0`;
    }
  }
  if (countEl) {
    countEl.textContent = t.statReviewCount(total);
  }
}

function updateStarPickerUI() {
  const t = TRANSLATIONS[state.lang];
  const buttons = document.querySelectorAll("#starPicker .star-btn");
  buttons.forEach((btn) => {
    const val = Number(btn.dataset.rating || 0);
    btn.classList.toggle("selected", val <= state.selectedRating);
    if (t.starLabels[val - 1]) {
      btn.setAttribute("aria-label", t.starLabels[val - 1]);
    }
  });

  const ratingText = document.getElementById("ratingText");
  if (ratingText) {
    ratingText.textContent = t.ratingSummary(state.selectedRating);
  }
}

function updateSupervisorUI() {
  const t = TRANSLATIONS[state.lang];
  const statusPill = document.getElementById("supervisorStatus");
  const statusText = document.getElementById("supervisorStatusText");
  const statusDot = statusPill?.querySelector(".status-dot");
  const labelEl = document.getElementById("supervisorBtnLabel");

  if (statusText) {
    statusText.textContent = state.isSupervisorUnlocked
      ? t.supervisorUnlockedStatus
      : t.supervisorLockedStatus;
  }
  if (statusPill) {
    statusPill.classList.toggle("is-unlocked", state.isSupervisorUnlocked);
  }
  if (statusDot) {
    statusDot.classList.toggle("dot-emerald", state.isSupervisorUnlocked);
    statusDot.classList.toggle("dot-muted", !state.isSupervisorUnlocked);
  }
  if (labelEl) {
    labelEl.textContent = state.isSupervisorUnlocked
      ? t.supervisorBtnUnlocked
      : t.supervisorBtnLocked;
  }
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "•";
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[1][0]}`;
}

function getDisplayReviewContent(review) {
  if (state.lang === "en") {
    return {
      name: review.nameEn || review.name || "",
      comment: review.commentEn || review.comment || ""
    };
  }
  return {
    name: review.name || "",
    comment: review.comment || ""
  };
}

function openDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (!dialog) return;
  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "true");
  }
}

function closeDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function renderReviews() {
  const container = document.getElementById("reviewsList");
  if (!container) return;

  const t = TRANSLATIONS[state.lang];
  container.replaceChildren();
  updateRatingStatStrip();

  if (!state.reviews.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "section-lead";
    emptyMsg.textContent = t.emptyReviews;
    container.appendChild(emptyMsg);
    return;
  }

  state.reviews.forEach((review) => {
    const isOwn = review.authorDeviceId === state.deviceId;
    const canModify = state.isSupervisorUnlocked || isOwn;
    const display = getDisplayReviewContent(review);
    const ratingVal = Math.max(1, Math.min(5, Number(review.rating) || 5));

    const card = document.createElement("article");
    card.className = "review-card";

    const header = document.createElement("div");
    header.className = "review-header";

    const author = document.createElement("div");
    author.className = "review-author";

    const initials = document.createElement("span");
    initials.className = "review-initials";
    initials.setAttribute("aria-hidden", "true");
    initials.textContent = getInitials(display.name);

    const authorMeta = document.createElement("div");
    const nameRow = document.createElement("span");
    nameRow.className = "patient-name";
    nameRow.textContent = display.name;

    if (isOwn) {
      const ownBadge = document.createElement("span");
      ownBadge.className = "own-badge";
      ownBadge.textContent = t.ownBadge;
      nameRow.appendChild(ownBadge);
    }

    const starsWrap = document.createElement("div");
    starsWrap.className = "stars";
    starsWrap.setAttribute("aria-label", `${ratingVal} / 5`);
    for (let i = 1; i <= 5; i += 1) {
      const isFilled = i <= ratingVal;
      const starSvg = createSvgIcon(
        [{ tag: "polygon", attrs: { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" } }],
        14,
        14,
        isFilled ? "currentColor" : "none"
      );
      starSvg.classList.add(isFilled ? "star-svg-filled" : "star-svg-empty");
      starsWrap.appendChild(starSvg);
    }

    authorMeta.appendChild(nameRow);
    authorMeta.appendChild(starsWrap);
    author.appendChild(initials);
    author.appendChild(authorMeta);
    header.appendChild(author);

    if (canModify) {
      const actions = document.createElement("div");
      actions.className = "review-actions";

      const dotsBtn = document.createElement("button");
      dotsBtn.type = "button";
      dotsBtn.className = "dots-btn";
      dotsBtn.setAttribute("aria-label", t.menuBtnAria);
      dotsBtn.appendChild(
        createSvgIcon([
          { tag: "circle", attrs: { cx: "12", cy: "12", r: "1" } },
          { tag: "circle", attrs: { cx: "12", cy: "5", r: "1" } },
          { tag: "circle", attrs: { cx: "12", cy: "19", r: "1" } }
        ])
      );

      const menu = document.createElement("div");
      menu.className = `dots-menu${state.openMenuId === review.id ? " open" : ""}`;

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.appendChild(
        createSvgIcon(
          [
            { tag: "path", attrs: { d: "M12 20h9" } },
            { tag: "path", attrs: { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" } }
          ],
          14,
          14
        )
      );
      const editText = document.createElement("span");
      editText.textContent = t.editOption;
      editBtn.appendChild(editText);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-option";
      deleteBtn.appendChild(
        createSvgIcon(
          [
            { tag: "path", attrs: { d: "M3 6h18" } },
            { tag: "path", attrs: { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" } },
            { tag: "path", attrs: { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" } }
          ],
          14,
          14
        )
      );
      const delText = document.createElement("span");
      delText.textContent = t.deleteOption;
      deleteBtn.appendChild(delText);

      dotsBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        state.openMenuId = state.openMenuId === review.id ? null : review.id;
        renderReviews();
      });

      editBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        state.openMenuId = null;
        state.editingId = review.id;
        renderReviews();
      });

      deleteBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        state.openMenuId = null;
        state.pendingDeleteId = review.id;
        renderReviews();
        openDialog("deleteDialog");
      });

      menu.appendChild(editBtn);
      menu.appendChild(deleteBtn);
      actions.appendChild(dotsBtn);
      actions.appendChild(menu);
      header.appendChild(actions);
    }

    card.appendChild(header);

    const textEl = document.createElement("p");
    textEl.className = "review-text";
    textEl.textContent = `"${display.comment}"`;
    card.appendChild(textEl);

    if (canModify && state.editingId === review.id) {
      const editBox = document.createElement("div");
      editBox.className = "edit-box";

      const textarea = document.createElement("textarea");
      textarea.className = "field-control field-textarea";
      textarea.value = display.comment;

      const editActions = document.createElement("div");
      editActions.className = "edit-actions";

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-primary btn-sm";
      saveBtn.textContent = t.saveEditBtn;

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-outline btn-sm";
      cancelBtn.textContent = t.cancelEditBtn;

      saveBtn.addEventListener("click", async () => {
        const trimmed = textarea.value.trim();
        if (!trimmed) return;
        await updateReviewComment(review.id, trimmed);
        state.editingId = null;
        showSyncNote(t.noteUpdated);
        renderReviews();
      });

      cancelBtn.addEventListener("click", () => {
        state.editingId = null;
        renderReviews();
      });

      editActions.appendChild(saveBtn);
      editActions.appendChild(cancelBtn);
      editBox.appendChild(textarea);
      editBox.appendChild(editActions);
      card.appendChild(editBox);
    }

    container.appendChild(card);
  });
}

function setLanguage(lang) {
  const nextLang = lang === "en" ? "en" : "ar";
  state.lang = nextLang;
  const t = TRANSLATIONS[nextLang];

  document.documentElement.lang = nextLang;
  document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
  document.title = t.pageTitle;

  try {
    localStorage.setItem(STORAGE_KEYS.lang, nextLang);
  } catch {
    // Ignore storage errors
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key && typeof t[key] === "string") {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key && typeof t[key] === "string") {
      el.setAttribute("placeholder", t[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key && typeof t[key] === "string") {
      el.setAttribute("aria-label", t[key]);
    }
  });

  const langBtn = document.getElementById("langToggleBtn");
  const langLabel = document.getElementById("langToggleLabel");
  if (langBtn) langBtn.setAttribute("aria-label", t.langToggleAria);
  if (langLabel) langLabel.textContent = t.langToggleLabel;

  applyClinicConfig(nextLang);
  updateAnatomyRegion(state.region);
  updateStarPickerUI();
  updateSupervisorUI();
  renderReviews();
}

function setupNavigationAndReveal() {
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link[href^='#']"));
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBtn = document.getElementById("mobileMenuBtn");

  const setActiveNav = (hash) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === hash);
    });
  };

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.hidden = !open;
    mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
  };

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      setDrawerOpen(mobileDrawer ? mobileDrawer.hidden : false);
    });
  }

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  document.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => {
      setDrawerOpen(false);
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) setActiveNav(href);
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) setActiveNav(href);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer && !mobileDrawer.hidden) {
      setDrawerOpen(false);
      mobileBtn?.focus();
    }
  });

  const sections = ["home", "about", "services", "pathway", "reviews"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

function bindEvents() {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      setLanguage(state.lang === "ar" ? "en" : "ar");
    });
  }

  document.querySelectorAll(".anatomy-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.region) {
        updateAnatomyRegion(tab.dataset.region);
      }
    });
  });

  document.querySelectorAll("#starPicker .star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = Number(btn.dataset.rating || 5);
      state.selectedRating = Math.max(1, Math.min(5, value));
      updateStarPickerUI();
    });
  });

  const supervisorBtn = document.getElementById("supervisorBtn");
  const supervisorPinInput = document.getElementById("supervisorPinInput");
  const supervisorPinError = document.getElementById("supervisorPinError");
  const supervisorDialogForm = document.getElementById("supervisorDialogForm");

  if (supervisorBtn) {
    supervisorBtn.addEventListener("click", () => {
      if (state.isSupervisorUnlocked) {
        state.isSupervisorUnlocked = false;
        state.editingId = null;
        state.openMenuId = null;
        updateSupervisorUI();
        renderReviews();
        return;
      }
      if (supervisorPinInput) supervisorPinInput.value = "";
      if (supervisorPinError) supervisorPinError.hidden = true;
      openDialog("supervisorDialog");
      window.setTimeout(() => supervisorPinInput?.focus(), 40);
    });
  }

  if (supervisorDialogForm) {
    supervisorDialogForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const t = TRANSLATIONS[state.lang];
      const entered = (supervisorPinInput?.value || "").trim();
      if (entered === String(CLINIC_CONFIG.supervisorCode)) {
        state.isSupervisorUnlocked = true;
        if (supervisorPinError) supervisorPinError.hidden = true;
        closeDialog("supervisorDialog");
        updateSupervisorUI();
        renderReviews();
      } else if (supervisorPinError) {
        supervisorPinError.textContent = t.supervisorWrongCode;
        supervisorPinError.hidden = false;
        supervisorPinInput?.focus();
      }
    });
  }

  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener("click", async () => {
      const targetId = state.pendingDeleteId;
      state.pendingDeleteId = null;
      closeDialog("deleteDialog");
      if (!targetId) return;
      await deleteReviewById(targetId);
      if (state.editingId === targetId) state.editingId = null;
      showSyncNote(TRANSLATIONS[state.lang].noteDeleted);
      renderReviews();
    });
  }

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.closeDialog;
      if (id === "deleteDialog") state.pendingDeleteId = null;
      if (id) closeDialog(id);
    });
  });

  const copyTextValue = async (text) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback to hidden textarea below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };

  const instapayCopyNote = document.getElementById("instapayCopyNote");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBtn = document.getElementById("mobileMenuBtn");

  document.querySelectorAll("[data-clinic-instapay]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if ((CLINIC_CONFIG.instapayUrl || "").trim()) return;
      event.preventDefault();
      if (mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileBtn?.setAttribute("aria-expanded", "false");
      }
      if (instapayCopyNote) {
        instapayCopyNote.textContent = "";
        instapayCopyNote.classList.remove("visible");
      }
      openDialog("instapayDialog");
    });
  });

  const bindCopyAction = (btnId, getValue, noteKey) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const value = getValue();
      if (!value) return;
      await copyTextValue(value);
      const t = TRANSLATIONS[state.lang];
      btn.textContent = t.copiedBtn;
      if (instapayCopyNote) {
        instapayCopyNote.textContent = t[noteKey];
        instapayCopyNote.classList.add("visible");
      }
      window.clearTimeout(btn._resetTimer);
      btn._resetTimer = window.setTimeout(() => {
        btn.textContent = TRANSLATIONS[state.lang].copyBtn;
      }, 1800);
    });
  };

  bindCopyAction("copyIpaBtn", () => CLINIC_CONFIG.instapayAddress, "instapayCopiedIpa");
  bindCopyAction("copyInstapayPhoneBtn", () => CLINIC_CONFIG.instapayPhone, "instapayCopiedPhone");

  const commentForm = document.getElementById("commentForm");
  if (commentForm) {
    commentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const t = TRANSLATIONS[state.lang];
      const nameInput = document.getElementById("patientNameInput");
      const commentInput = document.getElementById("patientCommentInput");
      const submitBtn = document.getElementById("submitReviewBtn");
      const submitSpan = submitBtn?.querySelector("span");

      const name = (nameInput?.value || "").trim();
      const comment = (commentInput?.value || "").trim();

      if (!name || !comment) {
        showSyncNote(t.noteValidationError);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitSpan) submitSpan.textContent = t.submittingBtn;

      try {
        await createReview({
          authorDeviceId: state.deviceId,
          name,
          comment,
          rating: state.selectedRating,
          createdAt: Date.now()
        });
        if (nameInput) nameInput.value = "";
        if (commentInput) commentInput.value = "";
        state.selectedRating = 5;
        updateStarPickerUI();
        renderReviews();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitSpan) submitSpan.textContent = TRANSLATIONS[state.lang].submitBtn;
      }
    });
  }

  document.addEventListener("click", () => {
    if (state.openMenuId !== null) {
      state.openMenuId = null;
      renderReviews();
    }
  });
}

async function initApp() {
  state.deviceId = getDeviceId();
  setTheme(getInitialTheme());
  const initialLang = getInitialLanguage();
  setupNavigationAndReveal();
  bindEvents();
  setLanguage(initialLang);
  await fetchAllReviews();
  renderReviews();
}

document.addEventListener("DOMContentLoaded", initApp);

/**
 * Dr. George Mohsen Clinic Configuration
 * Update these values to customize contact links, clinic photo, moderation PIN,
 * and optional Firebase Realtime Database synchronization.
 */
const CLINIC_CONFIG = {
  phone: "+201200000000",
  whatsappNumber: "201200000000",
  instapayUrl: "https://ipn.eg/",
  avatarUrl: "./assets/doctor-avatar.svg",
  supervisorCode: "1234",
  // Leave empty ("") to use built-in browser localStorage + seeded reviews.
  // Set to your Firebase Realtime Database URL (e.g. "https://your-db-default-rtdb.firebaseio.com")
  // to enable live cloud sync across all visitors.
  firebaseDatabaseUrl: ""
};

const STORAGE_KEYS = {
  lang: "dr_george_mohsen_lang",
  deviceId: "dr_george_mohsen_device_id",
  reviews: "dr_george_mohsen_reviews_v1"
};

const DEFAULT_AVATAR = "./assets/doctor-avatar.svg";

const TRANSLATIONS = {
  ar: {
    pageTitle: "عيادة د. جورج محسن - علاج طبيعي",
    langToggleLabel: "English",
    langToggleAria: "التبديل إلى اللغة الإنجليزية",
    navAria: "التنقل الرئيسي",
    menuAria: "فتح القائمة",
    brandName: "د. جورج محسن",
    brandSpecialty: "علاج طبيعي",
    avatarAlt: "د. جورج محسن",
    navHome: "الرئيسية",
    navAbout: "عن الطبيب",
    navServices: "الخدمات والأجهزة",
    navReviews: "آراء المرضى",
    navContact: "تواصل معنا",
    navWhatsappMobile: "تواصل على الوتساب",
    ctaWhatsapp: "تواصل عبر الوتساب",
    ctaInstapay: "ادفع عبر InstaPay",
    ctaCall: "اتصل الآن",
    whatsappGreeting: "اريد التواصل، مع دكتور جورج محسن",
    heroBadge: "رعاية متخصصة وتأهيل حركي",
    heroTitle: "د. جورج محسن للعلاج الطبيعي والتأهيل",
    heroSubtitle:
      "نساعدك على استعادة حركتك وتخفيف الألم بأحدث وسائل العلاج الطبيعي والبرنامج التأهيلي المناسب لحالتك بكل أمان واهتمام.",
    aboutTag: "عن الطبيب",
    aboutTitle: "د. جورج محسن - أخصائي العلاج الطبيعي",
    aboutDesc:
      "متابعة دقيقة لكل حالة ووضع خطة علاجية متكاملة تجمع بين الأجهزة الطبية الحديثة والتمارين التأهيلية.",
    aboutCardSub: "علاج طبيعي وتأهيل حركي وإصابات",
    aboutBio1:
      "نركز في العيادة على تشخيص المشكلة الحركية بدقة وتخفيف آلام العمود الفقري والمفاصل والعضلات، مع برامج تأهيل ما بعد العمليات والإصابات الرياضية بأسلوب علمي ومريح للمريض.",
    aboutBio2:
      "كل جلسة بتتم وفق تقييم واضح لحالة المريض ومتابعة مستمرة لتحسن الحركة والمرونة وتقليل الألم تدريجياً.",
    highlight1: "خطة علاج مخصصة لكل حالة",
    highlight2: "أجهزة علاج طبيعي حديثة",
    highlight3: "تأهيل حركي وإصابات",
    highlight4: "متابعة مستمرة للنتائج",
    servicesTag: "الأجهزة والمعدات الطبية",
    servicesTitle: "الخدمات والأجهزة المستخدمة في العيادة",
    servicesDesc:
      "مجموعة متكاملة من الأجهزة والمعدات العلاجية والتأهيلية لدعم سرعة التعافي وتخفيف الألم.",
    service1Title: "أجهزة العلاج الكهربائي والموجات فوق الصوتية",
    service1Desc:
      "أجهزة تنبيه عضلي وتسكين ألم وموجات فوق صوتية (Ultrasound / TENS) لتقليل الالتهابات وتحسين الدورة الدموية في الأنسجة.",
    service2Title: "معدات التمارين والتأهيل الحركي",
    service2Desc:
      "أدوات تقوية العضلات، كرات التوازن، والأشرطة المرنة لاستعادة المدى الحركي للمفاصل وتأهيل ما بعد الكسور والعمليات.",
    service3Title: "تقنيات العلاج اليدوي (Manual Therapy)",
    service3Desc:
      "أساليب يدوية متخصصة لتحسين حركة المفاصل وفك التيبّس العضلي وتخفيف الضغط على الفقرات والعضلات المشدودة.",
    service4Title: "وسائل العلاج الحراري والبارد",
    service4Desc:
      "كمادات حرارية وباردة وأجهزة تسخين عميق للمساعدة في استرخاء العضلات وتقليل التورم والآلام الحادة والمزمنة.",
    reviewsTag: "آراء المرضى",
    reviewsTitle: "ماذا يقول المرضى عن تجربتهم؟",
    reviewsDesc:
      "آراء وتعليقات المرضى حول المتابعة والاهتمام وتحسن الحالة خلال الجلسات.",
    supervisorLockedStatus: "يمكنك تعديل وحذف تعليقاتك الخاصة من هذا الجهاز",
    supervisorUnlockedStatus: "وضع المشرف مُفعّل: يمكنك تعديل أو حذف أي تعليق",
    supervisorBtnLocked: "للمشرف فقط",
    supervisorBtnUnlocked: "إغلاق وضع المشرف",
    supervisorPrompt: "أدخل كود المشرف:",
    supervisorWrongCode: "كود المشرف غير صحيح.",
    ownBadge: "تعليقك",
    menuBtnAria: "خيارات التعليق",
    editOption: "تعديل التعليق",
    deleteOption: "حذف التعليق",
    saveEditBtn: "حفظ التعديل",
    cancelEditBtn: "إلغاء",
    deleteConfirm: "هل أنت متأكد من حذف هذا التعليق؟",
    emptyReviews: "لا توجد تعليقات بعد. كن أول من يشارك تجربته!",
    formTitle: "أضف تعليقك أو رأيك",
    namePlaceholder: "اكتب اسمك (مثال: جورج محسن)",
    ratingPickerLabel: "اختر التقييم:",
    starGroupAria: "تقييم النجوم",
    starLabels: ["نجمة واحدة", "نجمتان", "3 نجوم", "4 نجوم", "5 نجوم"],
    ratingSummary: (n) => `(${n} من 5 نجوم)`,
    commentPlaceholder: "اكتب تعليقك أو تجربتك مع العيادة...",
    submitBtn: "إرسال التعليق",
    submittingBtn: "جاري الإرسال...",
    noteSavedLocal: "تم حفظ تعليقك بنجاح.",
    noteSavedCloud: "تم حفظ تعليقك ومزامنته مع قاعدة البيانات.",
    noteCloudFallback: "تعذر الاتصال بقاعدة البيانات، تم الحفظ محلياً على هذا الجهاز.",
    noteUpdated: "تم تحديث التعليق بنجاح.",
    noteDeleted: "تم حذف التعليق بنجاح.",
    noteValidationError: "يرجى إدخال الاسم والتعليق."
  },
  en: {
    pageTitle: "Dr. George Mohsen Clinic - Physiotherapy",
    langToggleLabel: "العربية",
    langToggleAria: "Switch to Arabic",
    navAria: "Main navigation",
    menuAria: "Open menu",
    brandName: "Dr. George Mohsen",
    brandSpecialty: "Physiotherapy",
    avatarAlt: "Dr. George Mohsen",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services & Devices",
    navReviews: "Patient Reviews",
    navContact: "Contact Us",
    navWhatsappMobile: "Chat on WhatsApp",
    ctaWhatsapp: "Book via WhatsApp",
    ctaInstapay: "Pay via InstaPay",
    ctaCall: "Call Now",
    whatsappGreeting: "Hello, I would like to book an appointment with Dr. George Mohsen",
    heroBadge: "Specialized Care & Motor Rehabilitation",
    heroTitle: "Dr. George Mohsen Physiotherapy & Rehabilitation",
    heroSubtitle:
      "We help you restore mobility and relieve pain using the latest physiotherapy modalities and a personalized rehabilitation program tailored safely to your condition.",
    aboutTag: "About the Specialist",
    aboutTitle: "Dr. George Mohsen - Physiotherapy Specialist",
    aboutDesc:
      "Close follow-up for every case with an integrated treatment plan combining modern medical devices and therapeutic exercises.",
    aboutCardSub: "Physiotherapy, Mobility & Sports Rehab",
    aboutBio1:
      "At our clinic, we focus on accurately diagnosing movement impairments and relieving spine, joint, and muscle pain, alongside post-surgical and sports injury rehabilitation in a scientific, comfortable setting.",
    aboutBio2:
      "Every session follows a clear clinical assessment with continuous progress tracking to improve flexibility, strength, and steady pain reduction.",
    highlight1: "Personalized treatment plan for each case",
    highlight2: "Modern physiotherapy equipment",
    highlight3: "Mobility & sports injury rehab",
    highlight4: "Continuous outcome tracking",
    servicesTag: "Medical Equipment & Modalities",
    servicesTitle: "Clinic Services & Equipment",
    servicesDesc:
      "A comprehensive suite of therapeutic and rehabilitation devices designed to accelerate recovery and relieve pain.",
    service1Title: "Electrotherapy & Ultrasound Units",
    service1Desc:
      "Muscle stimulation, pain modulation, and therapeutic Ultrasound / TENS devices to reduce inflammation and boost local tissue circulation.",
    service2Title: "Exercise & Mobility Rehab Equipment",
    service2Desc:
      "Muscle-strengthening tools, balance balls, and resistance bands to restore joint range of motion and rehabilitate post-fracture and post-op cases.",
    service3Title: "Manual Therapy Techniques",
    service3Desc:
      "Specialized hands-on techniques to mobilize joints, release myofascial stiffness, and ease tension on vertebrae and tight muscles.",
    service4Title: "Thermal & Cryotherapy Modalities",
    service4Desc:
      "Hot and cold packs alongside deep heating systems to relax muscles, minimize swelling, and manage acute and chronic pain.",
    reviewsTag: "Patient Reviews",
    reviewsTitle: "What Do Patients Say About Their Experience?",
    reviewsDesc:
      "Patient feedback on attentive care, clinical follow-up, and steady recovery across sessions.",
    supervisorLockedStatus: "You can edit and delete your own reviews from this device",
    supervisorUnlockedStatus: "Supervisor mode active: you can edit or delete any review",
    supervisorBtnLocked: "Supervisor Only",
    supervisorBtnUnlocked: "Exit Supervisor Mode",
    supervisorPrompt: "Enter supervisor code:",
    supervisorWrongCode: "Incorrect supervisor code.",
    ownBadge: "Your review",
    menuBtnAria: "Review options",
    editOption: "Edit review",
    deleteOption: "Delete review",
    saveEditBtn: "Save changes",
    cancelEditBtn: "Cancel",
    deleteConfirm: "Are you sure you want to delete this review?",
    emptyReviews: "No reviews yet. Be the first to share your experience!",
    formTitle: "Add Your Review or Feedback",
    namePlaceholder: "Enter your name (e.g., George Mohsen)",
    ratingPickerLabel: "Select rating:",
    starGroupAria: "Star rating",
    starLabels: ["1 star", "2 stars", "3 stars", "4 stars", "5 stars"],
    ratingSummary: (n) => `(${n} of 5 stars)`,
    commentPlaceholder: "Write your review or experience with the clinic...",
    submitBtn: "Submit Review",
    submittingBtn: "Submitting...",
    noteSavedLocal: "Your review has been saved successfully.",
    noteSavedCloud: "Your review has been saved and synced to the database.",
    noteCloudFallback: "Could not reach the database; saved locally on this device.",
    noteUpdated: "Review updated successfully.",
    noteDeleted: "Review deleted successfully.",
    noteValidationError: "Please enter both your name and comment."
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
  selectedRating: 5,
  isSupervisorUnlocked: false,
  reviews: [],
  editingId: null,
  openMenuId: null,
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
    // Ignore storage quota errors gracefully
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

function applyClinicConfig(lang) {
  const t = TRANSLATIONS[lang];
  const phoneClean = (CLINIC_CONFIG.phone || "").trim();
  const waNumber = (CLINIC_CONFIG.whatsappNumber || "").replace(/[^\d]/g, "");
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(t.whatsappGreeting)}`;
  const instapayUrl = (CLINIC_CONFIG.instapayUrl || "https://ipn.eg/").trim();
  const avatarSrc = (CLINIC_CONFIG.avatarUrl || DEFAULT_AVATAR).trim() || DEFAULT_AVATAR;

  document.querySelectorAll("[data-clinic-tel]").forEach((el) => {
    el.setAttribute("href", `tel:${phoneClean}`);
  });

  document.querySelectorAll("[data-clinic-whatsapp]").forEach((el) => {
    el.setAttribute("href", waUrl);
  });

  document.querySelectorAll("[data-clinic-instapay]").forEach((el) => {
    el.setAttribute("href", instapayUrl);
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
  const statusEl = document.getElementById("supervisorStatus");
  const btnEl = document.getElementById("supervisorBtn");
  const labelEl = document.getElementById("supervisorBtnLabel");

  if (statusEl) {
    statusEl.textContent = state.isSupervisorUnlocked
      ? t.supervisorUnlockedStatus
      : t.supervisorLockedStatus;
    statusEl.classList.toggle("active", state.isSupervisorUnlocked);
  }
  if (btnEl) {
    btnEl.classList.toggle("unlocked", state.isSupervisorUnlocked);
  }
  if (labelEl) {
    labelEl.textContent = state.isSupervisorUnlocked
      ? t.supervisorBtnUnlocked
      : t.supervisorBtnLocked;
  }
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

function renderReviews() {
  const container = document.getElementById("reviewsList");
  if (!container) return;

  const t = TRANSLATIONS[state.lang];
  container.replaceChildren();

  if (!state.reviews.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "section-desc";
    emptyMsg.textContent = t.emptyReviews;
    container.appendChild(emptyMsg);
    return;
  }

  state.reviews.forEach((review) => {
    const isOwn = review.authorDeviceId === state.deviceId;
    const canModify = state.isSupervisorUnlocked || isOwn;
    const display = getDisplayReviewContent(review);
    const ratingVal = Math.max(1, Math.min(5, Number(review.rating) || 5));

    const card = document.createElement("div");
    card.className = "review-card";

    const header = document.createElement("div");
    header.className = "review-header";

    const authorWrap = document.createElement("div");

    const nameRow = document.createElement("span");
    nameRow.className = "patient-name";
    nameRow.textContent = display.name;

    if (isOwn) {
      const ownBadge = document.createElement("span");
      ownBadge.className = "own-badge";
      ownBadge.textContent = t.ownBadge;
      nameRow.appendChild(ownBadge);
    }

    const starsWrap = document.createElement("span");
    starsWrap.className = "stars";
    starsWrap.setAttribute("aria-label", `${ratingVal} / 5`);
    for (let i = 1; i <= 5; i += 1) {
      const starIcon = document.createElement("i");
      starIcon.className = i <= ratingVal ? "fa-solid fa-star" : "fa-regular fa-star";
      starsWrap.appendChild(starIcon);
    }

    authorWrap.appendChild(nameRow);
    authorWrap.appendChild(starsWrap);
    header.appendChild(authorWrap);

    if (canModify) {
      const actions = document.createElement("div");
      actions.className = "review-actions";

      const dotsBtn = document.createElement("button");
      dotsBtn.type = "button";
      dotsBtn.className = "dots-btn";
      dotsBtn.setAttribute("aria-label", t.menuBtnAria);
      const dotsIcon = document.createElement("i");
      dotsIcon.className = "fa-solid fa-ellipsis-vertical";
      dotsBtn.appendChild(dotsIcon);

      const menu = document.createElement("div");
      menu.className = `dots-menu${state.openMenuId === review.id ? " open" : ""}`;

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      const editIcon = document.createElement("i");
      editIcon.className = "fa-regular fa-pen-to-square";
      const editText = document.createElement("span");
      editText.textContent = t.editOption;
      editBtn.appendChild(editIcon);
      editBtn.appendChild(editText);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-option";
      const delIcon = document.createElement("i");
      delIcon.className = "fa-regular fa-trash-can";
      const delText = document.createElement("span");
      delText.textContent = t.deleteOption;
      deleteBtn.appendChild(delIcon);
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

      deleteBtn.addEventListener("click", async (event) => {
        event.stopPropagation();
        state.openMenuId = null;
        if (!window.confirm(t.deleteConfirm)) {
          renderReviews();
          return;
        }
        await deleteReviewById(review.id);
        if (state.editingId === review.id) {
          state.editingId = null;
        }
        showSyncNote(t.noteDeleted);
        renderReviews();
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
      textarea.className = "form-control";
      textarea.value = display.comment;

      const editActions = document.createElement("div");
      editActions.className = "edit-actions";

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-save-edit";
      saveBtn.textContent = t.saveEditBtn;

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-cancel-edit";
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
  updateStarPickerUI();
  updateSupervisorUI();
  renderReviews();
}

function setupNavigationBehavior() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));

  const setActiveNav = (hash) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === hash);
    });
  };

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (menuToggle) {
        menuToggle.checked = false;
      }
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        setActiveNav(href);
      }
    });
  });

  const sections = ["home", "about", "services", "reviews"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function bindEvents() {
  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      setLanguage(state.lang === "ar" ? "en" : "ar");
    });
  }

  document.querySelectorAll("#starPicker .star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = Number(btn.dataset.rating || 5);
      state.selectedRating = Math.max(1, Math.min(5, value));
      updateStarPickerUI();
    });
  });

  const supervisorBtn = document.getElementById("supervisorBtn");
  if (supervisorBtn) {
    supervisorBtn.addEventListener("click", () => {
      const t = TRANSLATIONS[state.lang];
      if (state.isSupervisorUnlocked) {
        state.isSupervisorUnlocked = false;
        state.editingId = null;
        state.openMenuId = null;
        updateSupervisorUI();
        renderReviews();
        return;
      }
      const entered = window.prompt(t.supervisorPrompt);
      if (entered === null) return;
      if (entered.trim() === String(CLINIC_CONFIG.supervisorCode)) {
        state.isSupervisorUnlocked = true;
        updateSupervisorUI();
        renderReviews();
      } else {
        window.alert(t.supervisorWrongCode);
      }
    });
  }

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
  const initialLang = getInitialLanguage();
  setupNavigationBehavior();
  bindEvents();
  setLanguage(initialLang);
  await fetchAllReviews();
  renderReviews();
}

document.addEventListener("DOMContentLoaded", initApp);

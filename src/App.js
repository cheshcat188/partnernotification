import React, { useState, useEffect, useCallback } from "react";

// ── Translations ──────────────────────────────────────────────────────────────
const T = {
  he: {
    dir: "rtl",
    name: "עברית",
    appTitle: "דיווח אנונימי על בני/בנות זוג",
    tagline: "הדיווח שלך מוגן. הזהות שלך לא נשמרת.",
    start: "התחל/י דיווח",
    privacyNote: "המידע שתמסור/י מתייחס לבני/בנות הזוג בלבד. שמך, מספר הטלפון שלך, וכל פרט מזהה אחר לא יישמר במערכת.",
    voluntaryNote: "הדיווח הוא וולונטרי לחלוטין.",
    contactTitle: "פרטי איש/אשת קשר",
    addContact: "הוסף/י איש/אשת קשר נוסף/ת",
    removeContact: "הסר/י",
    nameLabel: "שם / כינוי",
    namePlaceholder: "שם, כינוי, או כל תיאור מזהה",
    nameSub: "לא חובה — יסייע לצוות לאתר את האדם",
    exposureLabel: "מסגרת זמן החשיפה",
    exposureRequired: "שדה חובה",
    exp1: "עד לפני חודש",
    exp2: "לפני 1–3 חודשים",
    exp3: "לפני יותר מ-3 חודשים",
    langLabel: "שפה מועדפת",
    langRequired: "שדה חובה",
    channelLabel: "ערוצי יצירת קשר",
    channelRequired: "יש לספק לפחות ערוץ קשר אחד",
    phone: "טלפון",
    email: "דוא\"ל",
    whatsapp: "וואטסאפ",
    telegram: "טלגרם",
    instagram: "אינסטגרם",
    other: "אחר",
    channelValuePlaceholder: "הזן/י את פרטי הקשר",
    preferredLabel: "ערוץ מועדף ליצירת קשר ראשוני",
    commentsLabel: "הערות לצוות",
    commentsPlaceholder: "כל מידע נוסף שיעזור לצוות ליצור קשר",
    reviewTitle: "סקירה לפני שליחה",
    reviewNote: "אלה בלבד הפרטים שישמרו. שום מידע על זהותך לא כלול.",
    submitBtn: "שלח/י דיווח",
    successTitle: "הדיווח נשלח בהצלחה",
    successNote: "תודה. הצוות יפנה לאנשי הקשר שסיפקת על מנת לעודד בדיקה וטיפול מתאים. זהותך לא נשמרה.",
    expiredTitle: "הקישור פג תוקפו",
    expiredNote: "קישור גישה זה אינו תקף עוד. אנא פנה/י לצוות המרפאה לקבלת קוד QR חדש.",
    backToStart: "חזרה להתחלה",
    staffLogin: "כניסת צוות",
    staffTitle: "תור עבודה — דיווחי שותפים",
    adminTitle: "לוח ניהול",
    logout: "יציאה",
    active: "פעיל",
    inactive: "לא פעיל",
    starred: "HIV",
    filter: "סינון",
    all: "הכל",
    attempts: "ניסיונות יצירת קשר",
    markInactive: "סמן כלא פעיל",
    markActive: "סמן כפעיל",
    received: "התקבל",
    noItems: "אין פריטים בתור",
    username: "שם משתמש",
    password: "סיסמה",
    loginBtn: "כניסה",
    loginError: "פרטים שגויים",
    analyticsTitle: "נתוני ביצועים",
    totalContacts: "סה\"כ אנשי קשר",
    activeItems: "פריטים פעילים",
    completedItems: "פריטים שהושלמו",
    avgAttempts: "ממוצע ניסיונות",
    byStaff: "לפי עובד/ת",
    contactsSubmitted: "דיווחים שהוגשו",
    next: "המשך",
    back: "חזרה",
    step1: "פרטי קשר",
    step2: "סקירה",
  },
  en: {
    dir: "ltr",
    name: "English",
    appTitle: "Anonymous Partner Notification",
    tagline: "Your report is protected. Your identity is never saved.",
    start: "Start Report",
    privacyNote: "The information you provide relates only to your contacts. Your name, phone number, and any identifying detail will not be stored.",
    voluntaryNote: "Reporting is entirely voluntary.",
    contactTitle: "Contact Details",
    addContact: "Add Another Contact",
    removeContact: "Remove",
    nameLabel: "Name / Nickname",
    namePlaceholder: "Name, nickname, or any identifying description",
    nameSub: "Optional — helps staff locate the person",
    exposureLabel: "Exposure Timeframe",
    exposureRequired: "Required",
    exp1: "Up to 1 month ago",
    exp2: "1–3 months ago",
    exp3: "More than 3 months ago",
    langLabel: "Preferred Language",
    langRequired: "Required",
    channelLabel: "Contact Channels",
    channelRequired: "At least one contact channel is required",
    phone: "Phone",
    email: "Email",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    instagram: "Instagram",
    other: "Other",
    channelValuePlaceholder: "Enter contact details",
    preferredLabel: "Preferred first contact channel",
    commentsLabel: "Comments for Staff",
    commentsPlaceholder: "Any additional information that may help staff make contact",
    reviewTitle: "Review Before Submitting",
    reviewNote: "Only these details will be saved. No information about your identity is included.",
    submitBtn: "Submit Report",
    successTitle: "Report Submitted Successfully",
    successNote: "Thank you. Staff will contact the people you listed to encourage appropriate testing and treatment. Your identity has not been saved.",
    expiredTitle: "Link Expired",
    expiredNote: "This access link is no longer valid. Please contact clinic staff for a new QR code.",
    backToStart: "Back to Start",
    staffLogin: "Staff Login",
    staffTitle: "Work Queue — Partner Reports",
    adminTitle: "Admin Dashboard",
    logout: "Logout",
    active: "Active",
    inactive: "Inactive",
    starred: "HIV",
    filter: "Filter",
    all: "All",
    attempts: "Contact Attempts",
    markInactive: "Mark Inactive",
    markActive: "Mark Active",
    received: "Received",
    noItems: "No items in queue",
    username: "Username",
    password: "Password",
    loginBtn: "Login",
    loginError: "Invalid credentials",
    analyticsTitle: "Performance Analytics",
    totalContacts: "Total Contacts",
    activeItems: "Active Items",
    completedItems: "Completed",
    avgAttempts: "Avg Attempts",
    byStaff: "By Staff Member",
    contactsSubmitted: "Reports Submitted",
    next: "Next",
    back: "Back",
    step1: "Contact Details",
    step2: "Review",
  },
  ar: {
    dir: "rtl",
    name: "العربية",
    appTitle: "الإبلاغ المجهول عن الشركاء",
    tagline: "تقريرك محمي. هويتك لن تُحفظ أبداً.",
    start: "بدء التقرير",
    privacyNote: "المعلومات التي تقدمها تتعلق فقط بجهات الاتصال. لن يتم تخزين اسمك أو رقم هاتفك أو أي تفاصيل تعريفية.",
    voluntaryNote: "الإبلاغ طوعي تماماً.",
    contactTitle: "تفاصيل جهة الاتصال",
    addContact: "إضافة جهة اتصال أخرى",
    removeContact: "إزالة",
    nameLabel: "الاسم / اللقب",
    namePlaceholder: "اسم أو لقب أو أي وصف تعريفي",
    nameSub: "اختياري — يساعد الموظفين في تحديد الشخص",
    exposureLabel: "الإطار الزمني للتعرض",
    exposureRequired: "مطلوب",
    exp1: "حتى شهر واحد مضى",
    exp2: "منذ 1-3 أشهر",
    exp3: "منذ أكثر من 3 أشهر",
    langLabel: "اللغة المفضلة",
    langRequired: "مطلوب",
    channelLabel: "قنوات الاتصال",
    channelRequired: "مطلوب قناة اتصال واحدة على الأقل",
    phone: "هاتف",
    email: "بريد إلكتروني",
    whatsapp: "واتساب",
    telegram: "تيليغرام",
    instagram: "إنستغرام",
    other: "أخرى",
    channelValuePlaceholder: "أدخل تفاصيل الاتصال",
    preferredLabel: "قناة الاتصال الأولى المفضلة",
    commentsLabel: "تعليقات للموظفين",
    commentsPlaceholder: "أي معلومات إضافية قد تساعد الموظفين في الاتصال",
    reviewTitle: "مراجعة قبل الإرسال",
    reviewNote: "هذه التفاصيل فقط ستُحفظ. لا تتضمن أي معلومات عن هويتك.",
    submitBtn: "إرسال التقرير",
    successTitle: "تم إرسال التقرير بنجاح",
    successNote: "شكراً لك. سيتصل الموظفون بالأشخاص الذين أدرجتهم لتشجيع الفحص والعلاج المناسب. لم يتم حفظ هويتك.",
    expiredTitle: "انتهت صلاحية الرابط",
    expiredNote: "رابط الوصول هذا لم يعد صالحاً. يرجى التواصل مع موظفي العيادة للحصول على رمز QR جديد.",
    backToStart: "العودة إلى البداية",
    staffLogin: "دخول الموظفين",
    staffTitle: "قائمة انتظار العمل — تقارير الشركاء",
    adminTitle: "لوحة الإدارة",
    logout: "تسجيل الخروج",
    active: "نشط",
    inactive: "غير نشط",
    starred: "HIV",
    filter: "تصفية",
    all: "الكل",
    attempts: "محاولات الاتصال",
    markInactive: "تعليم كغير نشط",
    markActive: "تعليم كنشط",
    received: "تم الاستلام",
    noItems: "لا توجد عناصر في القائمة",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    loginBtn: "تسجيل الدخول",
    loginError: "بيانات اعتماد غير صحيحة",
    analyticsTitle: "تحليلات الأداء",
    totalContacts: "إجمالي جهات الاتصال",
    activeItems: "العناصر النشطة",
    completedItems: "مكتمل",
    avgAttempts: "متوسط المحاولات",
    byStaff: "حسب الموظف",
    contactsSubmitted: "التقارير المقدمة",
    next: "التالي",
    back: "رجوع",
    step1: "تفاصيل الاتصال",
    step2: "مراجعة",
  },
  ru: {
    dir: "ltr",
    name: "Русский",
    appTitle: "Анонимное уведомление партнёров",
    tagline: "Ваш отчёт защищён. Ваша личность никогда не сохраняется.",
    start: "Начать отчёт",
    privacyNote: "Информация, которую вы предоставляете, касается только ваших контактов. Ваше имя, номер телефона и любые идентифицирующие данные не будут сохранены.",
    voluntaryNote: "Сообщение является полностью добровольным.",
    contactTitle: "Данные контакта",
    addContact: "Добавить ещё контакт",
    removeContact: "Удалить",
    nameLabel: "Имя / псевдоним",
    namePlaceholder: "Имя, псевдоним или любое описание",
    nameSub: "Необязательно — помогает персоналу идентифицировать человека",
    exposureLabel: "Временной период контакта",
    exposureRequired: "Обязательное поле",
    exp1: "До 1 месяца назад",
    exp2: "1–3 месяца назад",
    exp3: "Более 3 месяцев назад",
    langLabel: "Предпочитаемый язык",
    langRequired: "Обязательное поле",
    channelLabel: "Каналы связи",
    channelRequired: "Требуется хотя бы один канал связи",
    phone: "Телефон",
    email: "Эл. почта",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    instagram: "Instagram",
    other: "Другое",
    channelValuePlaceholder: "Введите контактные данные",
    preferredLabel: "Предпочтительный первый канал связи",
    commentsLabel: "Комментарии для персонала",
    commentsPlaceholder: "Любая дополнительная информация, которая может помочь персоналу",
    reviewTitle: "Проверка перед отправкой",
    reviewNote: "Только эти данные будут сохранены. Никакая информация о вашей личности не включена.",
    submitBtn: "Отправить отчёт",
    successTitle: "Отчёт успешно отправлен",
    successNote: "Спасибо. Персонал свяжется с людьми из вашего списка, чтобы рекомендовать тестирование и лечение. Ваша личность не была сохранена.",
    expiredTitle: "Срок действия ссылки истёк",
    expiredNote: "Эта ссылка доступа больше недействительна. Обратитесь к персоналу клиники за новым QR-кодом.",
    backToStart: "Вернуться к началу",
    staffLogin: "Вход для персонала",
    staffTitle: "Рабочая очередь — отчёты о партнёрах",
    adminTitle: "Панель администратора",
    logout: "Выйти",
    active: "Активный",
    inactive: "Неактивный",
    starred: "ВИЧ",
    filter: "Фильтр",
    all: "Все",
    attempts: "Попытки связи",
    markInactive: "Отметить как неактивный",
    markActive: "Отметить как активный",
    received: "Получено",
    noItems: "Нет элементов в очереди",
    username: "Имя пользователя",
    password: "Пароль",
    loginBtn: "Войти",
    loginError: "Неверные данные",
    analyticsTitle: "Аналитика производительности",
    totalContacts: "Всего контактов",
    activeItems: "Активные",
    completedItems: "Завершённые",
    avgAttempts: "Среднее попыток",
    byStaff: "По сотруднику",
    contactsSubmitted: "Отчётов подано",
    next: "Далее",
    back: "Назад",
    step1: "Данные контакта",
    step2: "Проверка",
  },
  am: {
    dir: "ltr",
    name: "አማርኛ",
    appTitle: "ስም-አልባ የጓደኛ ማሳወቂያ",
    tagline: "ሪፖርትህ ተጠብቋል። ማንነትህ ፈጽሞ አይቀመጥም።",
    start: "ሪፖርት ጀምር",
    privacyNote: "የምትሰጠው መረጃ ለዕውቂያዎችህ ብቻ ነው። ስምህ፣ ስልክ ቁጥርህ፣ ወይም ማናቸውም መለያ መረጃ አይቀመጥም።",
    voluntaryNote: "ሪፖርት ማድረጉ ሙሉ በሙሉ በፈቃደኝነት ነው።",
    contactTitle: "የዕውቂያ ዝርዝሮች",
    addContact: "ሌላ ዕውቂያ ጨምር",
    removeContact: "አስወግድ",
    nameLabel: "ስም / ቅጽል ስም",
    namePlaceholder: "ስም፣ ቅጽል ስም፣ ወይም ማናቸውም መለያ",
    nameSub: "አስፈላጊ አይደለም — ሰራተኞቹ ሰውዬውን እንዲያገኙ ይረዳል",
    exposureLabel: "የተጋለጠበት ጊዜ",
    exposureRequired: "ያስፈልጋል",
    exp1: "እስከ 1 ወር ወደ ኋላ",
    exp2: "ከ1-3 ወራት ወደ ኋላ",
    exp3: "ከ3 ወራት በላይ ወደ ኋላ",
    langLabel: "የሚፈልጉት ቋንቋ",
    langRequired: "ያስፈልጋል",
    channelLabel: "የዕውቂያ ቻናሎች",
    channelRequired: "ቢያንስ አንድ የዕውቂያ ቻናል ያስፈልጋል",
    phone: "ስልክ",
    email: "ኢሜይል",
    whatsapp: "ዋትሳፕ",
    telegram: "ቴሌግራም",
    instagram: "ኢንስታግራም",
    other: "ሌላ",
    channelValuePlaceholder: "የዕውቂያ ዝርዝሮቹን ያስገቡ",
    preferredLabel: "የሚፈለገው የዕውቂያ ቻናል",
    commentsLabel: "ለሰራተኞቹ አስተያየቶች",
    commentsPlaceholder: "ሰራተኞቹ ዕውቂያ ለማድረግ ሊረዳ የሚችል ማናቸውም ተጨማሪ መረጃ",
    reviewTitle: "ከመላክ በፊት ይገምግሙ",
    reviewNote: "እነዚህ ዝርዝሮች ብቻ ይቀመጣሉ። ስለ ማንነትህ ምንም መረጃ አልተካተተም።",
    submitBtn: "ሪፖርቱን ላክ",
    successTitle: "ሪፖርቱ በተሳካ ሁኔታ ተልኳል",
    successNote: "አመሰግናለሁ። ሰራተኞቹ ለጠቀስካቸው ሰዎች ተገቢ ምርምርና ህክምናን ለማበረታታት ያነጋግራሉ። ማንነትህ አልተቀመጠም።",
    expiredTitle: "ሊንኩ ጊዜው አልፏል",
    expiredNote: "ይህ የመዳረሻ ሊንክ ልክ አይደለም። አዲስ QR ኮድ ለማግኘት ክሊኒክ ሰራተኞቹን ያነጋግሩ።",
    backToStart: "ወደ መጀመሪያ ተመለስ",
    staffLogin: "የሰራተኛ መግቢያ",
    staffTitle: "የስራ ወረፋ — የጓደኛ ሪፖርቶች",
    adminTitle: "የአስተዳዳሪ ዳሽቦርድ",
    logout: "ውጣ",
    active: "ንቁ",
    inactive: "ንቁ ያልሆነ",
    starred: "HIV",
    filter: "ማጣሪያ",
    all: "ሁሉም",
    attempts: "የዕውቂያ ሙከራዎች",
    markInactive: "እንደ ንቁ ያልሆነ ምልክት አድርግ",
    markActive: "እንደ ንቁ ምልክት አድርግ",
    received: "ተቀብሏል",
    noItems: "በወረፋ ውስጥ ምንም ንጥሎች የሉም",
    username: "የተጠቃሚ ስም",
    password: "የይለፍ ቃል",
    loginBtn: "ግባ",
    loginError: "ትክክለኛ ያልሆኑ ምስክርነቶች",
    analyticsTitle: "የአፈጻጸም ትንታኔ",
    totalContacts: "ጠቅላላ ዕውቂያዎች",
    activeItems: "ንቁ ንጥሎች",
    completedItems: "የተጠናቀቀ",
    avgAttempts: "አማካይ ሙከራዎች",
    byStaff: "በሰራተኛ",
    contactsSubmitted: "የቀረቡ ሪፖርቶች",
    next: "ቀጣይ",
    back: "ተመለስ",
    step1: "የዕውቂያ ዝርዝሮች",
    step2: "ይገምግሙ",
  },
};

const LANGS = ["he", "en", "ar", "ru", "am"];
const CONTACT_CHANNELS = ["phone", "email", "whatsapp", "telegram", "instagram", "other"];
const EXPOSURE_OPTIONS = ["exp1", "exp2", "exp3"];

// ── Fake staff/admin users ────────────────────────────────────────────────────
const STAFF_USERS = {
  dr_cohen: { password: "clinic123", role: "physician", name: "Dr. Cohen" },
  dr_levy: { password: "clinic123", role: "physician", name: "Dr. Levy" },
  admin: { password: "admin456", role: "admin", name: "Admin" },
};

// ── Demo seed data ────────────────────────────────────────────────────────────
function makeSeedQueue() {
  return [
    { id: 1, name: "Alex M.", exposure: "exp1", lang: "en", channels: [{ type: "whatsapp", value: "+972-50-111-2222" }], preferred: "whatsapp", comments: "Usually responds in evenings", hiv: true, status: "active", attempts: 2, received: "2026-03-23T09:14:00", assignedTo: "dr_cohen" },
    { id: 2, name: "ד.כ.", exposure: "exp2", lang: "he", channels: [{ type: "phone", value: "050-333-4444" }, { type: "telegram", value: "@dk_anon" }], preferred: "phone", comments: "", hiv: false, status: "active", attempts: 1, received: "2026-03-24T11:02:00", assignedTo: "dr_levy" },
    { id: 3, name: null, exposure: "exp1", lang: "ar", channels: [{ type: "instagram", value: "@user.anon" }], preferred: "instagram", comments: "Prefers contact in Arabic", hiv: false, status: "inactive", attempts: 3, received: "2026-03-22T08:30:00", assignedTo: "dr_cohen" },
    { id: 4, name: "Natasha", exposure: "exp3", lang: "ru", channels: [{ type: "email", value: "natasha@example.com" }], preferred: "email", comments: "", hiv: true, status: "active", attempts: 0, received: "2026-03-25T07:55:00", assignedTo: "dr_levy" },
    { id: 5, name: "TA", exposure: "exp2", lang: "am", channels: [{ type: "phone", value: "+972-52-999-8888" }], preferred: "phone", comments: "Best reached after 18:00", hiv: false, status: "active", attempts: 1, received: "2026-03-24T14:20:00", assignedTo: "dr_cohen" },
  ];
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function newContact() {
  return { id: Date.now(), name: "", exposure: "", lang: "", channels: [{ type: "phone", value: "" }], preferred: "", comments: "" };
}
function isTokenValid() {
  // Simulate: token valid. In production, check signed JWT expiry.
  return true;
}

// ── Styles ────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --teal: #2A7D7B;
    --teal-light: #3B9997;
    --teal-pale: #EAF4F4;
    --teal-mid: #C4E4E3;
    --sand: #F5F0E8;
    --sand-dark: #E8E0D0;
    --ink: #1A2626;
    --ink-mid: #3A4E4E;
    --ink-light: #6B8080;
    --red: #C94040;
    --gold: #D4A82A;
    --white: #FDFCFB;
    --shadow: 0 2px 12px rgba(42,125,123,0.10);
    --shadow-lg: 0 8px 32px rgba(42,125,123,0.15);
    --radius: 16px;
    --radius-sm: 8px;
    --font-display: 'DM Serif Display', Georgia, serif;
    --font-body: 'DM Sans', system-ui, sans-serif;
  }

  html, body, #root { height: 100%; }
  body { font-family: var(--font-body); background: var(--sand); color: var(--ink); -webkit-font-smoothing: antialiased; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* ── Lang switcher bar ── */
  .lang-bar { background: var(--ink); display: flex; gap: 0; padding: 0; overflow-x: auto; }
  .lang-btn { background: none; border: none; color: rgba(255,255,255,0.5); font-family: var(--font-body); font-size: 13px; padding: 10px 16px; cursor: pointer; transition: all .2s; white-space: nowrap; }
  .lang-btn.active, .lang-btn:hover { color: #fff; background: var(--teal); }

  /* ── Patient flow ── */
  .patient-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 24px 16px 48px; }

  .hero { width: 100%; max-width: 520px; text-align: center; padding: 40px 0 32px; }
  .hero-icon { width: 56px; height: 56px; background: var(--teal); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; }
  .hero-icon svg { color: white; }
  .hero h1 { font-family: var(--font-display); font-size: clamp(26px, 5vw, 36px); color: var(--ink); line-height: 1.2; margin-bottom: 10px; }
  .hero .tagline { color: var(--ink-light); font-size: 15px; font-weight: 300; }

  .card { background: var(--white); border-radius: var(--radius); box-shadow: var(--shadow); padding: 28px; width: 100%; max-width: 520px; margin-bottom: 16px; }

  .privacy-box { background: var(--teal-pale); border-left: 3px solid var(--teal); border-radius: var(--radius-sm); padding: 16px 18px; margin-bottom: 20px; font-size: 14px; color: var(--ink-mid); line-height: 1.6; }
  [dir="rtl"] .privacy-box { border-left: none; border-right: 3px solid var(--teal); }

  .btn-primary { display: block; width: 100%; background: var(--teal); color: white; border: none; border-radius: 50px; padding: 16px; font-family: var(--font-body); font-size: 17px; font-weight: 500; cursor: pointer; transition: background .2s, transform .1s; }
  .btn-primary:hover { background: var(--teal-light); }
  .btn-primary:active { transform: scale(.98); }
  .btn-primary:disabled { opacity: .5; cursor: not-allowed; }

  .btn-secondary { background: var(--sand); border: 1.5px solid var(--sand-dark); color: var(--ink-mid); border-radius: 50px; padding: 11px 22px; font-family: var(--font-body); font-size: 14px; cursor: pointer; transition: all .2s; }
  .btn-secondary:hover { border-color: var(--teal); color: var(--teal); }

  .btn-ghost { background: none; border: none; color: var(--teal); font-family: var(--font-body); font-size: 14px; cursor: pointer; padding: 8px 0; text-decoration: underline; }
  .btn-ghost:hover { color: var(--teal-light); }

  /* ── Form elements ── */
  .field-group { margin-bottom: 22px; }
  .field-label { display: block; font-size: 13px; font-weight: 500; color: var(--ink-mid); margin-bottom: 6px; letter-spacing: .3px; text-transform: uppercase; }
  .field-sub { font-size: 12px; color: var(--ink-light); margin-top: 4px; font-weight: 300; }
  .field-error { font-size: 12px; color: var(--red); margin-top: 4px; }

  input[type=text], input[type=email], input[type=tel], select, textarea {
    width: 100%; border: 1.5px solid var(--sand-dark); border-radius: var(--radius-sm);
    padding: 12px 14px; font-family: var(--font-body); font-size: 15px; color: var(--ink);
    background: var(--white); transition: border-color .2s;
    -webkit-appearance: none; appearance: none;
  }
  input:focus, select:focus, textarea:focus { outline: none; border-color: var(--teal); }
  textarea { resize: vertical; min-height: 80px; }
  select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B8080' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; padding-right: 36px; }
  [dir="rtl"] select { background-position: left 14px center; padding-right: 14px; padding-left: 36px; }

  /* ── Channels ── */
  .channel-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
  .chip { border: 1.5px solid var(--sand-dark); border-radius: 50px; padding: 7px 14px; font-size: 13px; cursor: pointer; background: var(--white); color: var(--ink-mid); transition: all .18s; }
  .chip.active { border-color: var(--teal); background: var(--teal-pale); color: var(--teal); font-weight: 500; }
  .channel-inputs { display: flex; flex-direction: column; gap: 10px; }
  .channel-input-row { display: flex; gap: 8px; align-items: center; }
  .channel-type-label { font-size: 12px; color: var(--ink-light); min-width: 70px; text-align: right; }
  [dir="rtl"] .channel-type-label { text-align: left; }

  /* ── Contact card ── */
  .contact-card { border: 1.5px solid var(--sand-dark); border-radius: var(--radius); padding: 20px; margin-bottom: 16px; position: relative; background: var(--white); }
  .contact-card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
  .contact-num { font-size: 12px; font-weight: 600; color: var(--teal); text-transform: uppercase; letter-spacing: 1px; }
  .remove-btn { background: none; border: none; color: var(--ink-light); cursor: pointer; font-size: 13px; padding: 4px 8px; border-radius: 4px; }
  .remove-btn:hover { color: var(--red); background: #fef2f2; }

  /* ── Review screen ── */
  .review-contact { border: 1.5px solid var(--teal-mid); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 12px; background: var(--teal-pale); }
  .review-row { display: flex; gap: 8px; font-size: 14px; margin-bottom: 6px; }
  .review-key { color: var(--ink-light); min-width: 120px; font-size: 13px; }
  .review-val { color: var(--ink); font-weight: 500; }

  /* ── Success / Expired ── */
  .result-screen { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 24px; text-align: center; }
  .result-icon { width: 72px; height: 72px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; }
  .result-icon.success { background: var(--teal); }
  .result-icon.expired { background: var(--sand-dark); }
  .result-screen h2 { font-family: var(--font-display); font-size: 28px; margin-bottom: 12px; }
  .result-screen p { color: var(--ink-mid); font-size: 15px; max-width: 380px; line-height: 1.7; }

  /* ── Step indicator ── */
  .steps { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; }
  .step-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sand-dark); transition: all .3s; }
  .step-dot.active { background: var(--teal); width: 24px; border-radius: 4px; }

  /* ── Staff / Admin ── */
  .staff-wrap { min-height: 100vh; background: var(--ink); display: flex; flex-direction: column; }
  .staff-header { background: var(--ink); padding: 0 24px; border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: space-between; height: 58px; }
  .staff-title { color: white; font-family: var(--font-display); font-size: 18px; }
  .staff-nav { display: flex; gap: 4px; }
  .staff-nav-btn { background: none; border: none; color: rgba(255,255,255,0.5); padding: 8px 14px; border-radius: 8px; cursor: pointer; font-size: 13px; font-family: var(--font-body); transition: all .2s; }
  .staff-nav-btn.active, .staff-nav-btn:hover { background: rgba(255,255,255,0.1); color: white; }
  .staff-body { flex: 1; padding: 24px; max-width: 900px; margin: 0 auto; width: 100%; }

  /* Queue ── */
  .queue-filters { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
  .filter-chip { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.6); border-radius: 50px; padding: 6px 14px; font-size: 12px; cursor: pointer; font-family: var(--font-body); transition: all .2s; }
  .filter-chip.active { background: var(--teal); border-color: var(--teal); color: white; }

  .queue-item { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-sm); padding: 16px 20px; margin-bottom: 10px; display: flex; gap: 16px; align-items: flex-start; }
  .queue-item.inactive { opacity: .5; }
  .queue-item-star { font-size: 18px; }
  .queue-item-body { flex: 1; }
  .queue-item-name { color: white; font-weight: 500; font-size: 15px; margin-bottom: 4px; }
  .queue-item-meta { color: rgba(255,255,255,0.5); font-size: 12px; display: flex; gap: 12px; flex-wrap: wrap; }
  .queue-item-channels { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
  .q-chip { background: rgba(255,255,255,0.1); border-radius: 4px; padding: 3px 8px; font-size: 11px; color: rgba(255,255,255,0.7); }
  .queue-item-actions { display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
  .q-btn { border: 1px solid rgba(255,255,255,0.2); background: none; color: rgba(255,255,255,0.7); border-radius: 6px; padding: 6px 12px; font-size: 12px; cursor: pointer; font-family: var(--font-body); transition: all .2s; white-space: nowrap; }
  .q-btn:hover { background: rgba(255,255,255,0.12); color: white; }
  .attempts-row { display: flex; align-items: center; gap: 8px; }
  .attempts-num { color: rgba(255,255,255,0.9); font-size: 14px; font-weight: 500; min-width: 20px; text-align: center; }
  .attempts-btn { background: rgba(255,255,255,0.1); border: none; color: white; width: 24px; height: 24px; border-radius: 4px; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; }
  .attempts-btn:hover { background: var(--teal); }

  /* Analytics ── */
  .analytics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 24px; }
  .stat-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-sm); padding: 20px; text-align: center; }
  .stat-num { font-family: var(--font-display); font-size: 36px; color: var(--teal-light); }
  .stat-label { color: rgba(255,255,255,0.5); font-size: 12px; margin-top: 4px; }
  .staff-table { width: 100%; border-collapse: collapse; }
  .staff-table th { color: rgba(255,255,255,0.4); font-size: 11px; text-transform: uppercase; letter-spacing: .5px; padding: 8px 12px; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .staff-table td { color: rgba(255,255,255,0.8); font-size: 14px; padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05); }
  .progress-bar { height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; overflow: hidden; margin-top: 4px; }
  .progress-fill { height: 100%; background: var(--teal-light); border-radius: 2px; }

  /* Login ── */
  .login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--ink); padding: 24px; }
  .login-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius); padding: 40px 32px; width: 100%; max-width: 360px; }
  .login-card h2 { font-family: var(--font-display); color: white; font-size: 24px; margin-bottom: 8px; text-align: center; }
  .login-sub { color: rgba(255,255,255,0.4); font-size: 13px; text-align: center; margin-bottom: 28px; }
  .login-field { margin-bottom: 16px; }
  .login-field label { display: block; color: rgba(255,255,255,0.5); font-size: 12px; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 6px; }
  .login-field input { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 12px 14px; color: white; font-family: var(--font-body); font-size: 15px; width: 100%; }
  .login-field input:focus { outline: none; border-color: var(--teal); }
  .login-error { color: #f87171; font-size: 13px; text-align: center; margin-bottom: 12px; }
  .login-btn { width: 100%; background: var(--teal); color: white; border: none; border-radius: 8px; padding: 14px; font-family: var(--font-body); font-size: 15px; font-weight: 500; cursor: pointer; margin-top: 8px; transition: background .2s; }
  .login-btn:hover { background: var(--teal-light); }

  .badge { display: inline-flex; align-items: center; border-radius: 4px; padding: 2px 7px; font-size: 11px; font-weight: 600; }
  .badge-active { background: rgba(42,125,123,0.25); color: #5bc4c1; }
  .badge-inactive { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.35); }

  .section-title { font-family: var(--font-display); color: white; font-size: 20px; margin-bottom: 16px; }

  .bottom-row { display: flex; gap: 12px; justify-content: space-between; margin-top: 8px; }
  
  .hiv-flag { display: inline-block; background: rgba(212,168,42,0.2); color: var(--gold); border-radius: 4px; padding: 2px 7px; font-size: 11px; font-weight: 700; margin-left: 6px; }
  [dir="rtl"] .hiv-flag { margin-left: 0; margin-right: 6px; }
`;

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("he");
  const [view, setView] = useState("landing"); // landing | form | review | success | expired | staff-login | staff-queue | staff-admin
  const [contacts, setContacts] = useState([newContact()]);
  const [errors, setErrors] = useState({});
  const [queue, setQueue] = useState(makeSeedQueue());
  const [staffUser, setStaffUser] = useState(null);
  const [staffTab, setStaffTab] = useState("queue");
  const [queueFilter, setQueueFilter] = useState("all");
  const [loginCreds, setLoginCreds] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const t = T[lang];
  const dir = t.dir;

  // ── Contact field helpers ─────────────────────────────────────────────────
  const updateContact = useCallback((id, field, value) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  }, []);

  const toggleChannel = useCallback((id, ch) => {
    setContacts(prev => prev.map(c => {
      if (c.id !== id) return c;
      const has = c.channels.some(x => x.type === ch);
      const channels = has ? c.channels.filter(x => x.type !== ch) : [...c.channels, { type: ch, value: "" }];
      return { ...c, channels };
    }));
  }, []);

  const updateChannelValue = useCallback((id, ch, val) => {
    setContacts(prev => prev.map(c => {
      if (c.id !== id) return c;
      return { ...c, channels: c.channels.map(x => x.type === ch ? { ...x, value: val } : x) };
    }));
  }, []);

  // ── Validation ────────────────────────────────────────────────────────────
  function validate() {
    const errs = {};
    contacts.forEach((c, i) => {
      if (!c.exposure) errs[`${i}-exposure`] = true;
      if (!c.lang) errs[`${i}-lang`] = true;
      if (!c.channels.length || !c.channels.some(x => x.value.trim())) errs[`${i}-channel`] = true;
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNext() {
    if (validate()) setView("review");
  }

  function handleSubmit() {
    // Add to queue (demo)
    const now = new Date().toISOString();
    const newItems = contacts.map((c, i) => ({
      id: Date.now() + i,
      name: c.name || null,
      exposure: c.exposure,
      lang: c.lang,
      channels: c.channels.filter(x => x.value.trim()),
      preferred: c.preferred,
      comments: c.comments,
      hiv: false,
      status: "active",
      attempts: 0,
      received: now,
      assignedTo: "dr_cohen",
    }));
    setQueue(prev => [...newItems, ...prev]);
    setView("success");
  }

  // ── Staff login ───────────────────────────────────────────────────────────
  function handleLogin(e) {
    e.preventDefault();
    const user = STAFF_USERS[loginCreds.username.toLowerCase()];
    if (user && user.password === loginCreds.password) {
      setStaffUser({ ...user, username: loginCreds.username });
      setLoginError("");
      setView(user.role === "admin" ? "staff-admin" : "staff-queue");
      setStaffTab(user.role === "admin" ? "analytics" : "queue");
    } else {
      setLoginError(t.loginError);
    }
  }

  function handleLogout() {
    setStaffUser(null);
    setView("landing");
    setLoginCreds({ username: "", password: "" });
  }

  // ── Queue helpers ─────────────────────────────────────────────────────────
  function toggleStatus(id) {
    setQueue(prev => prev.map(q => q.id === id ? { ...q, status: q.status === "active" ? "inactive" : "active" } : q));
  }
  function changeAttempts(id, delta) {
    setQueue(prev => prev.map(q => q.id === id ? { ...q, attempts: Math.max(0, q.attempts + delta) } : q));
  }

  const filteredQueue = queue.filter(q => {
    if (queueFilter === "active") return q.status === "active";
    if (queueFilter === "inactive") return q.status === "inactive";
    if (queueFilter === "hiv") return q.hiv;
    return true;
  });

  // ── Analytics data ────────────────────────────────────────────────────────
  const totalContacts = queue.length;
  const activeItems = queue.filter(q => q.status === "active").length;
  const completedItems = queue.filter(q => q.status === "inactive").length;
  const avgAttempts = queue.length ? (queue.reduce((s, q) => s + q.attempts, 0) / queue.length).toFixed(1) : 0;
  const staffStats = Object.entries(STAFF_USERS).filter(([, v]) => v.role === "physician").map(([key, v]) => {
    const items = queue.filter(q => q.assignedTo === key);
    const done = items.filter(q => q.status === "inactive").length;
    return { name: v.name, total: items.length, done, rate: items.length ? Math.round((done / items.length) * 100) : 0 };
  });

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>
      <div className="app" dir={dir}>

        {/* ── Staff Login ── */}
        {view === "staff-login" && (
          <div className="login-wrap">
            <div className="login-card">
              <h2>🏥</h2>
              <h2 style={{ marginTop: 8 }}>{t.staffLogin}</h2>
              <p className="login-sub">Partner Outreach Platform</p>
              {loginError && <p className="login-error">{loginError}</p>}
              <div className="login-field">
                <label>{t.username}</label>
                <input type="text" value={loginCreds.username}
                  onChange={e => setLoginCreds(p => ({ ...p, username: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && handleLogin(e)} />
              </div>
              <div className="login-field">
                <label>{t.password}</label>
                <input type="password" value={loginCreds.password}
                  onChange={e => setLoginCreds(p => ({ ...p, password: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && handleLogin(e)} />
              </div>
              <button className="login-btn" onClick={handleLogin}>{t.loginBtn}</button>
              <div style={{ textAlign: "center", marginTop: 20 }}>
                <button className="btn-ghost" style={{ color: "rgba(255,255,255,0.4)", textDecorationColor: "rgba(255,255,255,0.2)" }}
                  onClick={() => setView("landing")}>← Back</button>
              </div>
              <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, textAlign: "center", marginTop: 16 }}>
                Demo: dr_cohen / clinic123 · dr_levy / clinic123 · admin / admin456
              </p>
            </div>
          </div>
        )}

        {/* ── Staff Queue ── */}
        {(view === "staff-queue" || view === "staff-admin") && staffUser && (
          <div className="staff-wrap">
            <div className="staff-header">
              <span className="staff-title">🏥 Partner Outreach</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {staffUser.role === "admin" && (
                  <nav className="staff-nav">
                    <button className={`staff-nav-btn ${staffTab === "queue" ? "active" : ""}`} onClick={() => setStaffTab("queue")}>Queue</button>
                    <button className={`staff-nav-btn ${staffTab === "analytics" ? "active" : ""}`} onClick={() => setStaffTab("analytics")}>{t.analyticsTitle}</button>
                  </nav>
                )}
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{staffUser.name}</span>
                <button className="q-btn" onClick={handleLogout}>{t.logout}</button>
              </div>
            </div>
            <div className="staff-body">
              {(staffTab === "queue" || staffUser.role === "physician") && (
                <>
                  <h2 className="section-title">{t.staffTitle}</h2>
                  <div className="queue-filters">
                    {["all","active","inactive","hiv"].map(f => (
                      <button key={f} className={`filter-chip ${queueFilter === f ? "active" : ""}`}
                        onClick={() => setQueueFilter(f)}>
                        {f === "all" ? t.all : f === "hiv" ? "⭐ HIV" : f === "active" ? t.active : t.inactive}
                      </button>
                    ))}
                  </div>
                  {filteredQueue.length === 0
                    ? <p style={{ color: "rgba(255,255,255,0.3)", textAlign: "center", padding: "40px 0" }}>{t.noItems}</p>
                    : filteredQueue.map(item => (
                      <div key={item.id} className={`queue-item ${item.status === "inactive" ? "inactive" : ""}`}>
                        <div className="queue-item-star">{item.hiv ? "⭐" : "·"}</div>
                        <div className="queue-item-body">
                          <div className="queue-item-name">
                            {item.name || <em style={{ color: "rgba(255,255,255,0.3)" }}>—</em>}
                            {item.hiv && <span className="hiv-flag">HIV</span>}
                            <span className={`badge ${item.status === "active" ? "badge-active" : "badge-inactive"}`} style={{ marginLeft: 8 }}>
                              {item.status === "active" ? t.active : t.inactive}
                            </span>
                          </div>
                          <div className="queue-item-meta">
                            <span>📅 {T["en"][item.exposure]}</span>
                            <span>🌐 {T[item.lang]?.name || item.lang}</span>
                            <span>📨 {new Date(item.received).toLocaleDateString()}</span>
                            {item.comments && <span>💬 {item.comments}</span>}
                          </div>
                          <div className="queue-item-channels">
                            {item.channels.map((ch, ci) => (
                              <span key={ci} className="q-chip">{ch.type}: {ch.value}</span>
                            ))}
                          </div>
                        </div>
                        <div className="queue-item-actions">
                          <button className="q-btn" onClick={() => toggleStatus(item.id)}>
                            {item.status === "active" ? t.markInactive : t.markActive}
                          </button>
                          <div className="attempts-row">
                            <button className="attempts-btn" onClick={() => changeAttempts(item.id, -1)}>−</button>
                            <span className="attempts-num">{item.attempts}</span>
                            <button className="attempts-btn" onClick={() => changeAttempts(item.id, 1)}>+</button>
                          </div>
                          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>{t.attempts}</span>
                        </div>
                      </div>
                    ))
                  }
                </>
              )}
              {staffTab === "analytics" && staffUser.role === "admin" && (
                <>
                  <h2 className="section-title">{t.analyticsTitle}</h2>
                  <div className="analytics-grid">
                    <div className="stat-card"><div className="stat-num">{totalContacts}</div><div className="stat-label">{t.totalContacts}</div></div>
                    <div className="stat-card"><div className="stat-num">{activeItems}</div><div className="stat-label">{t.activeItems}</div></div>
                    <div className="stat-card"><div className="stat-num">{completedItems}</div><div className="stat-label">{t.completedItems}</div></div>
                    <div className="stat-card"><div className="stat-num">{avgAttempts}</div><div className="stat-label">{t.avgAttempts}</div></div>
                  </div>
                  <h3 style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 12 }}>{t.byStaff}</h3>
                  <table className="staff-table">
                    <thead><tr>
                      <th>Staff</th><th>Assigned</th><th>Completed</th><th>Rate</th>
                    </tr></thead>
                    <tbody>{staffStats.map((s, i) => (
                      <tr key={i}>
                        <td>{s.name}</td>
                        <td>{s.total}</td>
                        <td>{s.done}</td>
                        <td>
                          <div>{s.rate}%</div>
                          <div className="progress-bar"><div className="progress-fill" style={{ width: `${s.rate}%` }} /></div>
                        </td>
                      </tr>
                    ))}</tbody>
                  </table>
                  <div style={{ marginTop: 24 }}>
                    <button className="q-btn" onClick={() => setStaffTab("queue")}>← View Queue</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── Patient flow ── */}
        {!["staff-login","staff-queue","staff-admin"].includes(view) && (
          <>
            <div className="lang-bar">
              {LANGS.map(l => (
                <button key={l} className={`lang-btn ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>
                  {T[l].name}
                </button>
              ))}
            </div>

            {/* Expired */}
            {view === "expired" && (
              <div className="result-screen">
                <div className="result-icon expired">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6B8080" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                </div>
                <h2>{t.expiredTitle}</h2>
                <p>{t.expiredNote}</p>
              </div>
            )}

            {/* Success */}
            {view === "success" && (
              <div className="result-screen">
                <div className="result-icon success">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h2>{t.successTitle}</h2>
                <p>{t.successNote}</p>
                <button className="btn-ghost" style={{ marginTop: 32 }} onClick={() => { setContacts([newContact()]); setView("landing"); }}>
                  {t.backToStart}
                </button>
              </div>
            )}

            {/* Landing */}
            {view === "landing" && (
              <div className="patient-wrap">
                <div className="hero">
                  <div className="hero-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <h1>{t.appTitle}</h1>
                  <p className="tagline">{t.tagline}</p>
                </div>
                <div className="card">
                  <div className="privacy-box">
                    <p>{t.privacyNote}</p>
                    <p style={{ marginTop: 8, fontWeight: 500 }}>{t.voluntaryNote}</p>
                  </div>
                  <button className="btn-primary" onClick={() => setView("form")}>{t.start}</button>
                </div>
                <div style={{ marginTop: 8 }}>
                  <button className="btn-ghost" style={{ color: "var(--ink-light)", fontSize: 13 }} onClick={() => setView("staff-login")}>
                    {t.staffLogin}
                  </button>
                </div>
              </div>
            )}

            {/* Form */}
            {view === "form" && (
              <div className="patient-wrap">
                <div style={{ width: "100%", maxWidth: 520, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <button className="btn-ghost" onClick={() => setView("landing")}>← {t.back}</button>
                  <div className="steps">
                    <div className="step-dot active"/>
                    <div className="step-dot"/>
                  </div>
                </div>
                {contacts.map((c, idx) => (
                  <div key={c.id} className="card">
                    <div className="contact-card-header">
                      <span className="contact-num">{t.contactTitle} {contacts.length > 1 ? idx + 1 : ""}</span>
                      {contacts.length > 1 && (
                        <button className="remove-btn" onClick={() => setContacts(prev => prev.filter(x => x.id !== c.id))}>
                          ✕ {t.removeContact}
                        </button>
                      )}
                    </div>

                    {/* Name */}
                    <div className="field-group">
                      <label className="field-label">{t.nameLabel}</label>
                      <input type="text" placeholder={t.namePlaceholder} value={c.name}
                        onChange={e => updateContact(c.id, "name", e.target.value)} />
                      <p className="field-sub">{t.nameSub}</p>
                    </div>

                    {/* Exposure */}
                    <div className="field-group">
                      <label className="field-label">{t.exposureLabel} *</label>
                      <select value={c.exposure} onChange={e => updateContact(c.id, "exposure", e.target.value)}>
                        <option value="">—</option>
                        {EXPOSURE_OPTIONS.map(o => <option key={o} value={o}>{t[o]}</option>)}
                      </select>
                      {errors[`${idx}-exposure`] && <p className="field-error">{t.exposureRequired}</p>}
                    </div>

                    {/* Language */}
                    <div className="field-group">
                      <label className="field-label">{t.langLabel} *</label>
                      <select value={c.lang} onChange={e => updateContact(c.id, "lang", e.target.value)}>
                        <option value="">—</option>
                        {LANGS.map(l => <option key={l} value={l}>{T[l].name}</option>)}
                      </select>
                      {errors[`${idx}-lang`] && <p className="field-error">{t.langRequired}</p>}
                    </div>

                    {/* Channels */}
                    <div className="field-group">
                      <label className="field-label">{t.channelLabel} *</label>
                      <div className="channel-chips">
                        {CONTACT_CHANNELS.map(ch => (
                          <button key={ch} className={`chip ${c.channels.some(x => x.type === ch) ? "active" : ""}`}
                            onClick={() => toggleChannel(c.id, ch)}>
                            {t[ch]}
                          </button>
                        ))}
                      </div>
                      <div className="channel-inputs">
                        {c.channels.map(ch => (
                          <div key={ch.type} className="channel-input-row">
                            <span className="channel-type-label">{t[ch.type]}</span>
                            <input type="text" placeholder={t.channelValuePlaceholder}
                              value={ch.value} onChange={e => updateChannelValue(c.id, ch.type, e.target.value)} />
                          </div>
                        ))}
                      </div>
                      {errors[`${idx}-channel`] && <p className="field-error">{t.channelRequired}</p>}
                    </div>

                    {/* Preferred */}
                    {c.channels.length > 1 && (
                      <div className="field-group">
                        <label className="field-label">{t.preferredLabel}</label>
                        <select value={c.preferred} onChange={e => updateContact(c.id, "preferred", e.target.value)}>
                          <option value="">—</option>
                          {c.channels.map(ch => <option key={ch.type} value={ch.type}>{t[ch.type]}</option>)}
                        </select>
                      </div>
                    )}

                    {/* Comments */}
                    <div className="field-group">
                      <label className="field-label">{t.commentsLabel}</label>
                      <textarea placeholder={t.commentsPlaceholder} value={c.comments}
                        onChange={e => updateContact(c.id, "comments", e.target.value)} />
                    </div>
                  </div>
                ))}

                <div style={{ width: "100%", maxWidth: 520, display: "flex", flexDirection: "column", gap: 12 }}>
                  <button className="btn-secondary" onClick={() => setContacts(prev => [...prev, newContact()])}>
                    + {t.addContact}
                  </button>
                  <button className="btn-primary" onClick={handleNext}>{t.next} →</button>
                </div>
              </div>
            )}

            {/* Review */}
            {view === "review" && (
              <div className="patient-wrap">
                <div style={{ width: "100%", maxWidth: 520, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <button className="btn-ghost" onClick={() => setView("form")}>← {t.back}</button>
                  <div className="steps">
                    <div className="step-dot"/>
                    <div className="step-dot active"/>
                  </div>
                </div>
                <div className="card">
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 8 }}>{t.reviewTitle}</h3>
                  <div className="privacy-box" style={{ marginBottom: 20 }}>{t.reviewNote}</div>
                  {contacts.map((c, idx) => (
                    <div key={c.id} className="review-contact">
                      {contacts.length > 1 && <p style={{ fontSize: 12, fontWeight: 600, color: "var(--teal)", marginBottom: 10 }}>{t.contactTitle} {idx + 1}</p>}
                      {c.name && <div className="review-row"><span className="review-key">{t.nameLabel}</span><span className="review-val">{c.name}</span></div>}
                      {c.exposure && <div className="review-row"><span className="review-key">{t.exposureLabel}</span><span className="review-val">{t[c.exposure]}</span></div>}
                      {c.lang && <div className="review-row"><span className="review-key">{t.langLabel}</span><span className="review-val">{T[c.lang]?.name}</span></div>}
                      {c.channels.map(ch => (
                        <div key={ch.type} className="review-row">
                          <span className="review-key">{t[ch.type]}</span>
                          <span className="review-val">{ch.value || "—"}</span>
                        </div>
                      ))}
                      {c.comments && <div className="review-row"><span className="review-key">{t.commentsLabel}</span><span className="review-val">{c.comments}</span></div>}
                    </div>
                  ))}
                  <button className="btn-primary" style={{ marginTop: 8 }} onClick={handleSubmit}>{t.submitBtn}</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export const t = {
  storageError:
    "لم يتم حفظ التغييرات. قد تكون مساحة التخزين في متصفحك ممتلئة أو معطلة.",
  corruptDeck:
    "تعذرت قراءة مجموعتك المحفوظة وتمت إعادة تعيينها. سيتم استبدال بياناتك فقط بعد إجراء تغيير.",
  emptyDeck: "المجموعة فارغة. أضف بطاقة أو استورد ملف JSON.",
  addCard: "أضف بطاقة",
  frontPlaceholder: "المقدمة (مثال: Hello)",
  backPlaceholder: "الظهر (مثال: مرحباً)",
  frontLabel: "نص وجه البطاقة",
  backLabel: "نص ظهر البطاقة",
  addBtn: "أضف بطاقة",
  addedBtn: "تمت الإضافة ✓",
  deckTitle: "المجموعة",
  delete: "حذف",
  noCards: "لا توجد بطاقات بعد.",
  exportJson: "تصدير JSON",
  importJson: "استيراد JSON",
  previous: "السابق",
  shuffle: "خلط",
  next: "التالي",
  cardOf: (cur, tot) => `بطاقة ${cur} من ${tot}`,
  flashcardLabel: (front) => `بطاقة: ${front}. اضغط Enter أو Space للقلب.`,
  cardShowing: (showingBack) => (showingBack ? "عرض الإجابة" : "عرض السؤال"),
  confirmImport: (count) =>
    `الاستيراد سيستبدل مجموعتك الحالية (${count} بطاقات). هل تريد المتابعة؟`,
  toggleThemeAria: (mode) =>
    mode === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن",
  selectJson: "يرجى اختيار ملف JSON صالح.",
  errTooLarge: "الملف كبير جداً (الحد الأقصى 5 ميجابايت).",
  errRead: "تعذر قراءة الملف.",
  errInvalidDeck:
    "مجموعة غير صالحة: يُتوقع مصفوفة من العناصر التي تحتوي على نصين 'front' و 'back'.",
  errInvalidJson: "ملف JSON غير صالح.",
  installApp: "تثبيت التطبيق",
  notNow: "لاحقاً",
  contactEmail: "send.zine@gmail.com",
  otherProjects: "مشاريعي الأخرى",
};

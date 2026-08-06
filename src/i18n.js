import { useLocalStorage } from "./hooks/useLocalStorage.js";

const strings = {
  en: {
    storageError:
      "Changes could not be saved. Your browser storage may be full or disabled.",
    corruptDeck:
      "Your saved deck could not be read and was reset. Your data will be replaced only after you make a change.",
    emptyDeck: "Your deck is empty. Add a card or import a JSON file.",
    addCard: "Add a card",
    frontPlaceholder: "Front (e.g. Hello)",
    backPlaceholder: "Back (e.g. مرحباً)",
    frontLabel: "Card front text",
    backLabel: "Card back text",
    addBtn: "Add card",
    addedBtn: "Added ✓",
    deckTitle: "Deck",
    delete: "Delete",
    noCards: "No cards yet.",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    previous: "Previous",
    shuffle: "Shuffle",
    next: "Next",
    cardOf: (cur, tot) => `Card ${cur} of ${tot}`,
    flashcardLabel: (front) =>
      `Flashcard: ${front}. Press Enter or Space to flip.`,
    toggleThemeAria: (mode) =>
      mode === "dark" ? "Switch to light mode" : "Switch to dark mode",
    selectJson: "Please select a valid .json file.",
    errTooLarge: "File is too large (max 5 MB).",
    errRead: "Could not read file.",
    errInvalidDeck:
      "Invalid deck: expected an array of objects with string 'front' and 'back'.",
    errInvalidJson: "Invalid JSON file.",
    installApp: "Install app",
    contactEmail: "send.zine@gmail.com",
    otherProjects: "My other projects",
    footerRights: "All rights reserved.",
  },
  ar: {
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
    toggleThemeAria: (mode) =>
      mode === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن",
    selectJson: "يرجى اختيار ملف JSON صالح.",
    errTooLarge: "الملف كبير جداً (الحد الأقصى 5 ميجابايت).",
    errRead: "تعذر قراءة الملف.",
    errInvalidDeck:
      "مجموعة غير صالحة: يُتوقع مصفوفة من العناصر التي تحتوي على نصين 'front' و 'back'.",
    errInvalidJson: "ملف JSON غير صالح.",
    installApp: "تثبيت التطبيق",
    contactEmail: "send.zine@gmail.com",
    otherProjects: "مشاريعي الأخرى",
    footerRights: "جميع الحقوق محفوظة.",
  },
};

export function useLanguage() {
  const [lang, setLang] = useLocalStorage(
    "morajaa.lang",
    "ar",
    (v) => v === "ar" || v === "en"
  );
  const t = strings[lang] || strings.ar;
  return [lang, setLang, t];
}

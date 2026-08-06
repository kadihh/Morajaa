import { useLocalStorage } from "./hooks/useLocalStorage.js";

const strings = {
  en: {
    storageError:
      "Changes could not be saved. Your browser storage may be full or disabled.",
    emptyDeck: "Your deck is empty. Add a card or import a JSON file.",
    addCard: "Add a card",
    frontPlaceholder: "Front (e.g. Hello)",
    backPlaceholder: "Back (e.g. مرحباً)",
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
    selectJson: "Please select a valid .json file.",
    errTooLarge: "File is too large (max 5 MB).",
    errRead: "Could not read file.",
    errInvalidDeck:
      "Invalid deck: expected an array of objects with string 'front' and 'back'.",
    errInvalidJson: "Invalid JSON file.",
    installApp: "Install app",
    contactEmail: "send.zine@gmail.com",
    otherProjects: "My other projects",
    linkDaftari: "دفتري (Daftari)",
    linkMurih: "مريح (Murih)",
    footerRights: "All rights reserved.",
  },
  ar: {
    storageError:
      "لم يتم حفظ التغييرات. قد تكون مساحة التخزين في متصفحك ممتلئة أو معطلة.",
    emptyDeck: "المجموعة فارغة. أضف بطاقة أو استورد ملف JSON.",
    addCard: "أضف بطاقة",
    frontPlaceholder: "المقدمة (مثال: Hello)",
    backPlaceholder: "الظهر (مثال: مرحباً)",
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
    selectJson: "يرجى اختيار ملف JSON صالح.",
    errTooLarge: "الملف كبير جداً (الحد الأقصى 5 ميجابايت).",
    errRead: "تعذر قراءة الملف.",
    errInvalidDeck:
      "مجموعة غير صالحة: يُتوقع مصفوفة من العناصر التي تحتوي على نصين 'front' و 'back'.",
    errInvalidJson: "ملف JSON غير صالح.",
    installApp: "تثبيت التطبيق",
    contactEmail: "send.zine@gmail.com",
    otherProjects: "مشاريعي الأخرى",
    linkDaftari: "دفتري (Daftari)",
    linkMurih: "مريح (Murih)",
    footerRights: "جميع الحقوق محفوظة.",
  },
};

export function useLanguage() {
  const [lang, setLang] = useLocalStorage("morajaa.lang", "ar", null);
  const t = strings[lang] || strings.ar;
  return [lang, setLang, t];
}

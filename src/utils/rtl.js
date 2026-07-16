const ARABIC_REGEX = /[؀-ۿݐ-ݿ]|\u0600-\u06FF|\u0750-\u077F|\u08A0-\u08FF|\uFB50-\uFDFF|\uFE70-\uFEFF/;

export function isArabic(text) {
  if (typeof text !== "string") return false;
  return ARABIC_REGEX.test(text);
}

export function directionFor(text) {
  return isArabic(text) ? "rtl" : "ltr";
}

// Arabic Unicode ranges:
// U+0600-U+06FF  Arabic (main block)
// U+0750-U+077F  Arabic Supplement
// U+08A0-U+08FF  Arabic Extended-A
// U+FB50-U+FDFF  Arabic Presentation Forms-A
// U+FE70-U+FEFD  Arabic Presentation Forms-B (excludes U+FEFF BOM)
const ARABIC_REGEX =
  /\u0600-\u06FF|\u0750-\u077F|\u08A0-\u08FF|\uFB50-\uFDFF|\uFE70-\uFEFD/;

export function isArabic(text) {
  if (typeof text !== "string") return false;
  return ARABIC_REGEX.test(text);
}

export function directionFor(text) {
  return isArabic(text) ? "rtl" : "ltr";
}

export const getPersianDate = (date: Date): string => {
  return date.toLocaleDateString("fa-IR").replace(/\u200E/g, "");
};
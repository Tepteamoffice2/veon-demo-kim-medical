// Facts from veon/client.json only. Nothing here is invented: numbers carry «за даними компанії».
export const PHONE_DISPLAY = "0 800 33 68 45";
export const PHONE_HREF = "tel:0800336845";
export const EMAIL = "info@kim-medical.com";
export const FACEBOOK = "https://www.facebook.com/kimmedical";
export const INSTAGRAM = "https://www.instagram.com/kim_medical/";
export const FUTURE_NOTE = "Розділ у розробці";

export const mailto = (subject: string): string =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

/** Sterilisation requirements date (company statement, B-F008 / W-F002). */
export const CSV_DATE = { y: 2027, m: 0, d: 1, label: "01.01.2027" };

export function daysUntilCsv(now: Date = new Date()): number {
  const target = Date.UTC(CSV_DATE.y, CSV_DATE.m, CSV_DATE.d);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86_400_000);
}

/** «залишилось 29 днів» with Ukrainian plural agreement. */
export function daysLeftText(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `залишився ${n} день`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `залишилось ${n} дні`;
  return `залишилось ${n} днів`;
}

export const NAV = [
  { id: "napryamy", label: "Напрями" },
  { id: "csv", label: "ЦСВ під ключ", rec: "U-R004" },
  { id: "servis", label: "Сервіс" },
  { id: "navchannya", label: "Навчання" },
  { id: "brendy", label: "Бренди" },
  { id: "kontakty", label: "Контакти" },
] as const;

export const TOPICS = [
  { key: "equipment", label: "Обладнання", subject: "Запит: Обладнання" },
  { key: "csv", label: "Проєкт ЦСВ", subject: "Запит: Проєкт ЦСВ" },
  { key: "service", label: "Сервіс", subject: "Запит: Сервіс" },
  { key: "training", label: "Навчання", subject: "Запит: Навчання" },
] as const;

export const BRANDS = [
  { name: "BioCer", country: "Німеччина" },
  { name: "GETINGE / Maquet", country: "Швеція" },
  { name: "DR-KIM", country: "Південна Корея" },
  { name: "UZUMCU", country: "Туреччина" },
  { name: "MIXTA", country: "Туреччина" },
  { name: "EUROCLINIC", country: "Італія" },
  { name: "Laparo", country: "" },
  { name: "LASOTRONIX", country: "" },
  { name: "EEGDigiTrack", country: "" },
  { name: "HAPO", country: "" },
  { name: "MAN & TEL", country: "" },
] as const;

export const CLINICS = ["Добробут", "CitiDoctor", "HBMedical", "ADONIS", "Oxford Medical", "Спіженко"] as const;

export const COURSES = [
  "Основи лапароскопічної хірургії",
  "Основи шиття в лапароскопії",
  "Тренінг з гістероскопії",
  "Перша медична допомога",
  "Основи лапароскопії в гінекології",
  "Ультразвукова діагностика для гінекологів",
] as const;

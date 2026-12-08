export interface Language {
  code: string;        // ISO code used by i18next
  name: string;        // English name
  native: string;      // native name
  region: string;      // Uganda region
  complete: boolean;   // full translation available
}

export const LANGUAGES: Language[] = [
  { code: "en",  name: "English",           native: "English",        region: "National",   complete: true  },
  { code: "sw",  name: "Swahili",           native: "Kiswahili",      region: "National",   complete: true  },
  { code: "lg",  name: "Luganda",           native: "Luganda",        region: "Central",    complete: true  },
  { code: "nyn", name: "Runyankole",        native: "Runyankore",     region: "Western",    complete: false },
  { code: "ach", name: "Acholi",            native: "Luo",            region: "Northern",   complete: false },
  { code: "teo", name: "Ateso",             native: "Ateso",          region: "Eastern",    complete: false },
  { code: "lgg", name: "Lugbara",           native: "Lugbara",        region: "West Nile",  complete: false },
  { code: "leb", name: "Leblango",          native: "Leb Lango",      region: "Northern",   complete: false },
  { code: "xog", name: "Lusoga",            native: "Olusoga",        region: "Eastern",    complete: false },
  { code: "nyo", name: "Runyoro-Rutooro",   native: "Runyoro",        region: "Western",    complete: false },
  { code: "cgg", name: "Rukiga",            native: "Rukiga",         region: "Western",    complete: false },
  { code: "myx", name: "Lumasaba",          native: "Lumasaba",       region: "Eastern",    complete: false },
  { code: "kdj", name: "Karamojong",        native: "Ngakarimojong",  region: "Northern",   complete: false },
  { code: "rub", name: "Rutooro",           native: "Rutooro",        region: "Western",    complete: false },
];

export const DEFAULT_LANG = "en";
export const STORAGE_KEY = "plu_lang";

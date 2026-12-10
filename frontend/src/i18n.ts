export const translations = {
  en: { welcome: "Welcome", members: "Members", events: "Events", dashboard: "Dashboard", login: "Login", search: "Search" },
  lg: { welcome: "Tukusanyukidde", members: "Bammemba", events: "Ebikujjuko", dashboard: "Ekifaananyi", login: "Yingira", search: "Noonya" },
  sw: { welcome: "Karibu", members: "Wanachama", events: "Matukio", dashboard: "Dashibodi", login: "Ingia", search: "Tafuta" },
};
export type Lang = keyof typeof translations;
export function useT() {
  const lang = (localStorage.getItem("lang") as Lang) || "en";
  return (key: keyof typeof translations.en) => translations[lang][key] || translations.en[key];
}
export function setLang(l: Lang) { localStorage.setItem("lang", l); location.reload(); }
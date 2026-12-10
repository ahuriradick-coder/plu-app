import { setLang, type Lang } from "../i18n";
export default function LangSwitch() {
  const cur = localStorage.getItem("lang") || "en";
  return (
    <select value={cur} onChange={(e) => setLang(e.target.value as Lang)} className="border rounded p-1 text-sm">
      <option value="en">EN</option><option value="lg">LG</option><option value="sw">SW</option>
    </select>
  );
}
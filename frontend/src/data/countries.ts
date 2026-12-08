// ISO 3166-1 countries, grouped by region, with dial codes and postal label.
// Subset focused on diaspora destinations; expandable to full 249.
export interface Country {
  code: string;   // ISO 3166-1 alpha-2
  name: string;
  dial: string;   // phone dial code
  postal: string; // what the postal field is called in that country
  region: string;
}

export const COUNTRIES: Country[] = [
  // Africa
  { code: "UG", name: "Uganda", dial: "+256", postal: "Postal code", region: "Africa" },
  { code: "KE", name: "Kenya", dial: "+254", postal: "Postal code", region: "Africa" },
  { code: "TZ", name: "Tanzania", dial: "+255", postal: "Postal code", region: "Africa" },
  { code: "RW", name: "Rwanda", dial: "+250", postal: "Postal code", region: "Africa" },
  { code: "SS", name: "South Sudan", dial: "+211", postal: "Postal code", region: "Africa" },
  { code: "BI", name: "Burundi", dial: "+257", postal: "Postal code", region: "Africa" },
  { code: "CD", name: "DR Congo", dial: "+243", postal: "Postal code", region: "Africa" },
  { code: "ZA", name: "South Africa", dial: "+27", postal: "Postal code", region: "Africa" },
  { code: "NG", name: "Nigeria", dial: "+234", postal: "Postal code", region: "Africa" },
  { code: "GH", name: "Ghana", dial: "+233", postal: "Postal code", region: "Africa" },
  { code: "EG", name: "Egypt", dial: "+20", postal: "Postal code", region: "Africa" },
  { code: "ET", name: "Ethiopia", dial: "+251", postal: "Postal code", region: "Africa" },
  { code: "SO", name: "Somalia", dial: "+252", postal: "Postal code", region: "Africa" },
  { code: "SD", name: "Sudan", dial: "+249", postal: "Postal code", region: "Africa" },
  { code: "ZW", name: "Zimbabwe", dial: "+263", postal: "Postal code", region: "Africa" },
  { code: "ZM", name: "Zambia", dial: "+260", postal: "Postal code", region: "Africa" },
  { code: "BW", name: "Botswana", dial: "+267", postal: "Postal code", region: "Africa" },
  { code: "NA", name: "Namibia", dial: "+264", postal: "Postal code", region: "Africa" },
  { code: "MW", name: "Malawi", dial: "+265", postal: "Postal code", region: "Africa" },
  { code: "MZ", name: "Mozambique", dial: "+258", postal: "Postal code", region: "Africa" },
  { code: "AO", name: "Angola", dial: "+244", postal: "Postal code", region: "Africa" },
  { code: "CM", name: "Cameroon", dial: "+237", postal: "Postal code", region: "Africa" },
  { code: "CI", name: "Cote d'Ivoire", dial: "+225", postal: "Postal code", region: "Africa" },
  { code: "SN", name: "Senegal", dial: "+221", postal: "Postal code", region: "Africa" },
  { code: "ML", name: "Mali", dial: "+223", postal: "Postal code", region: "Africa" },
  { code: "BF", name: "Burkina Faso", dial: "+226", postal: "Postal code", region: "Africa" },
  { code: "NE", name: "Niger", dial: "+227", postal: "Postal code", region: "Africa" },
  { code: "TD", name: "Chad", dial: "+235", postal: "Postal code", region: "Africa" },
  { code: "CF", name: "Central African Republic", dial: "+236", postal: "Postal code", region: "Africa" },
  { code: "GA", name: "Gabon", dial: "+241", postal: "Postal code", region: "Africa" },
  { code: "CG", name: "Congo", dial: "+242", postal: "Postal code", region: "Africa" },
  { code: "GQ", name: "Equatorial Guinea", dial: "+240", postal: "Postal code", region: "Africa" },
  { code: "ST", name: "Sao Tome and Principe", dial: "+239", postal: "Postal code", region: "Africa" },
  { code: "GN", name: "Guinea", dial: "+224", postal: "Postal code", region: "Africa" },
  { code: "GW", name: "Guinea-Bissau", dial: "+245", postal: "Postal code", region: "Africa" },
  { code: "GM", name: "Gambia", dial: "+220", postal: "Postal code", region: "Africa" },
  { code: "SL", name: "Sierra Leone", dial: "+232", postal: "Postal code", region: "Africa" },
  { code: "LR", name: "Liberia", dial: "+231", postal: "Postal code", region: "Africa" },
  { code: "TG", name: "Togo", dial: "+228", postal: "Postal code", region: "Africa" },
  { code: "BJ", name: "Benin", dial: "+229", postal: "Postal code", region: "Africa" },
  { code: "MR", name: "Mauritania", dial: "+222", postal: "Postal code", region: "Africa" },
  { code: "DZ", name: "Algeria", dial: "+213", postal: "Postal code", region: "Africa" },
  { code: "MA", name: "Morocco", dial: "+212", postal: "Postal code", region: "Africa" },
  { code: "TN", name: "Tunisia", dial: "+216", postal: "Postal code", region: "Africa" },
  { code: "LY", name: "Libya", dial: "+218", postal: "Postal code", region: "Africa" },
  { code: "ER", name: "Eritrea", dial: "+291", postal: "Postal code", region: "Africa" },
  { code: "DJ", name: "Djibouti", dial: "+253", postal: "Postal code", region: "Africa" },
  { code: "MG", name: "Madagascar", dial: "+261", postal: "Postal code", region: "Africa" },
  { code: "MU", name: "Mauritius", dial: "+230", postal: "Postal code", region: "Africa" },
  { code: "SC", name: "Seychelles", dial: "+248", postal: "Postal code", region: "Africa" },
  { code: "LS", name: "Lesotho", dial: "+266", postal: "Postal code", region: "Africa" },
  { code: "SZ", name: "Eswatini", dial: "+268", postal: "Postal code", region: "Africa" },

  // Europe
  { code: "GB", name: "United Kingdom", dial: "+44", postal: "Postcode", region: "Europe" },
  { code: "IE", name: "Ireland", dial: "+353", postal: "Eircode", region: "Europe" },
  { code: "DE", name: "Germany", dial: "+49", postal: "Postleitzahl", region: "Europe" },
  { code: "FR", name: "France", dial: "+33", postal: "Code postal", region: "Europe" },
  { code: "NL", name: "Netherlands", dial: "+31", postal: "Postcode", region: "Europe" },
  { code: "BE", name: "Belgium", dial: "+32", postal: "Postcode", region: "Europe" },
  { code: "IT", name: "Italy", dial: "+39", postal: "CAP", region: "Europe" },
  { code: "ES", name: "Spain", dial: "+34", postal: "Codigo postal", region: "Europe" },
  { code: "PT", name: "Portugal", dial: "+351", postal: "Codigo postal", region: "Europe" },
  { code: "SE", name: "Sweden", dial: "+46", postal: "Postnummer", region: "Europe" },
  { code: "NO", name: "Norway", dial: "+47", postal: "Postnummer", region: "Europe" },
  { code: "DK", name: "Denmark", dial: "+45", postal: "Postnummer", region: "Europe" },
  { code: "FI", name: "Finland", dial: "+358", postal: "Postinumero", region: "Europe" },
  { code: "CH", name: "Switzerland", dial: "+41", postal: "PLZ", region: "Europe" },
  { code: "AT", name: "Austria", dial: "+43", postal: "PLZ", region: "Europe" },
  { code: "PL", name: "Poland", dial: "+48", postal: "Kod pocztowy", region: "Europe" },
  { code: "CZ", name: "Czechia", dial: "+420", postal: "PSC", region: "Europe" },
  { code: "GR", name: "Greece", dial: "+30", postal: "TK", region: "Europe" },
  { code: "TR", name: "Turkey", dial: "+90", postal: "Posta kodu", region: "Europe" },
  { code: "RU", name: "Russia", dial: "+7", postal: "Postal code", region: "Europe" },
  { code: "UA", name: "Ukraine", dial: "+380", postal: "Postal code", region: "Europe" },
  { code: "RO", name: "Romania", dial: "+40", postal: "Cod postal", region: "Europe" },
  { code: "HU", name: "Hungary", dial: "+36", postal: "Postai iranyitoszam", region: "Europe" },
  { code: "BG", name: "Bulgaria", dial: "+359", postal: "Post code", region: "Europe" },
  { code: "HR", name: "Croatia", dial: "+385", postal: "Postanski broj", region: "Europe" },
  { code: "RS", name: "Serbia", dial: "+381", postal: "Post code", region: "Europe" },

  // North America
  { code: "US", name: "United States", dial: "+1", postal: "ZIP code", region: "North America" },
  { code: "CA", name: "Canada", dial: "+1", postal: "Postal code", region: "North America" },
  { code: "MX", name: "Mexico", dial: "+52", postal: "Codigo postal", region: "North America" },

  // Middle East
  { code: "AE", name: "United Arab Emirates", dial: "+971", postal: "Postal code", region: "Middle East" },
  { code: "SA", name: "Saudi Arabia", dial: "+966", postal: "Postal code", region: "Middle East" },
  { code: "QA", name: "Qatar", dial: "+974", postal: "Postal code", region: "Middle East" },
  { code: "KW", name: "Kuwait", dial: "+965", postal: "Postal code", region: "Middle East" },
  { code: "BH", name: "Bahrain", dial: "+973", postal: "Postal code", region: "Middle East" },
  { code: "OM", name: "Oman", dial: "+968", postal: "Postal code", region: "Middle East" },
  { code: "IL", name: "Israel", dial: "+972", postal: "Postal code", region: "Middle East" },
  { code: "JO", name: "Jordan", dial: "+962", postal: "Postal code", region: "Middle East" },
  { code: "LB", name: "Lebanon", dial: "+961", postal: "Postal code", region: "Middle East" },

  // Asia
  { code: "CN", name: "China", dial: "+86", postal: "Postal code", region: "Asia" },
  { code: "IN", name: "India", dial: "+91", postal: "PIN code", region: "Asia" },
  { code: "JP", name: "Japan", dial: "+81", postal: "Postal code", region: "Asia" },
  { code: "KR", name: "South Korea", dial: "+82", postal: "Postal code", region: "Asia" },
  { code: "SG", name: "Singapore", dial: "+65", postal: "Postal code", region: "Asia" },
  { code: "MY", name: "Malaysia", dial: "+60", postal: "Postcode", region: "Asia" },
  { code: "TH", name: "Thailand", dial: "+66", postal: "Postal code", region: "Asia" },
  { code: "PH", name: "Philippines", dial: "+63", postal: "ZIP code", region: "Asia" },
  { code: "ID", name: "Indonesia", dial: "+62", postal: "Postal code", region: "Asia" },
  { code: "PK", name: "Pakistan", dial: "+92", postal: "Postal code", region: "Asia" },
  { code: "BD", name: "Bangladesh", dial: "+880", postal: "Postal code", region: "Asia" },

  // Oceania
  { code: "AU", name: "Australia", dial: "+61", postal: "Postcode", region: "Oceania" },
  { code: "NZ", name: "New Zealand", dial: "+64", postal: "Postcode", region: "Oceania" },
];

export const COUNTRY_REGIONS = ["Africa", "Europe", "North America", "Middle East", "Asia", "Oceania"];

export function countriesByRegion(region: string) {
  return COUNTRIES.filter(c => c.region === region).sort((a, b) => a.name.localeCompare(b.name));
}

export function findCountry(code: string) {
  return COUNTRIES.find(c => c.code === code);
}

export function searchCountries(q: string) {
  if (!q.trim()) return COUNTRIES;
  const s = q.trim().toLowerCase();
  return COUNTRIES.filter(c => c.name.toLowerCase().includes(s) || c.code.toLowerCase().includes(s));
}

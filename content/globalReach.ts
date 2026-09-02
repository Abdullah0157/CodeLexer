export type Region = {
  code: string;
  name: string;
  short: string;
  lat: number;
  lng: number;
  projects: number;
  focus: string;
  services: string[];
};

/**
 * Per-region data for the Global section. NOTE: projects counts and the
 * global stats below are PLACEHOLDERS for layout. Replace with verified
 * numbers before launch.
 */
export const regions: Region[] = [
  { code: "US", name: "United States", short: "United States", lat: 38.9, lng: -77.0, projects: 1850, focus: "Enterprise AI", services: ["AI Engineering", "Cloud", "DevOps", "Enterprise Apps"] },
  { code: "CA", name: "Canada", short: "Canada", lat: 45.4, lng: -75.7, projects: 520, focus: "Product Engineering", services: ["Web", "Mobile", "Cloud"] },
  { code: "GB", name: "United Kingdom", short: "United Kingdom", lat: 51.5, lng: -0.12, projects: 640, focus: "FinTech & Platforms", services: ["FinTech", "Cloud", "Cybersecurity"] },
  { code: "DE", name: "Germany", short: "Germany", lat: 52.52, lng: 13.4, projects: 480, focus: "Enterprise Software", services: ["AI Engineering", "Cloud", "DevOps", "Enterprise Apps", "Mobile"] },
  { code: "AU", name: "Australia", short: "Australia", lat: -33.87, lng: 151.21, projects: 340, focus: "Digital Products", services: ["Web", "Mobile", "Cloud"] },
  { code: "NL", name: "Netherlands", short: "Netherlands", lat: 52.37, lng: 4.9, projects: 240, focus: "Commerce & Data", services: ["E-commerce", "Data", "Cloud"] },
  { code: "CH", name: "Switzerland", short: "Switzerland", lat: 47.37, lng: 8.54, projects: 210, focus: "Secure Systems", services: ["Cybersecurity", "FinTech", "Cloud"] },
  { code: "SG", name: "Singapore", short: "Singapore", lat: 1.35, lng: 103.82, projects: 300, focus: "APAC Platforms", services: ["AI Engineering", "Cloud", "Mobile"] },
  { code: "AE", name: "United Arab Emirates", short: "UAE", lat: 25.2, lng: 55.27, projects: 410, focus: "GCC Enterprise", services: ["Enterprise Apps", "AI Engineering", "Cloud"] },
  { code: "SA", name: "Saudi Arabia", short: "Saudi Arabia", lat: 24.71, lng: 46.68, projects: 360, focus: "GCC Digital", services: ["Enterprise Apps", "Cloud", "Mobile"] },
];

const byCode = Object.fromEntries(regions.map((r) => [r.code, r]));

// The network routes that animate "data flowing" between regions.
const connections: [string, string][] = [
  ["US", "GB"], ["US", "CA"], ["US", "SG"], ["GB", "DE"], ["DE", "NL"],
  ["NL", "CH"], ["GB", "AE"], ["AE", "SA"], ["SG", "AU"], ["DE", "SG"], ["US", "AE"],
];

export const globeArcs = connections
  .map(([a, b]) => {
    const s = byCode[a], e = byCode[b];
    if (!s || !e) return null;
    return { startLat: s.lat, startLng: s.lng, endLat: e.lat, endLng: e.lng };
  })
  .filter(Boolean) as { startLat: number; startLng: number; endLat: number; endLng: number }[];

// PLACEHOLDER company stats, replace with verified figures.
export const globalStats: { value: string; label: string }[] = [
  { value: "10", label: "Countries" },
  { value: "5,000+", label: "Projects delivered" },
  { value: "90+", label: "Clients" },
  { value: "28", label: "Engineers" },
  { value: "<2h", label: "Response time" },
];

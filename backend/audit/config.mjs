export const CONFIG = {
  FRONTEND: "https://plu-app.pages.dev",
  API: "https://plu-app.onrender.com/api",
  ADMIN: { identifier: "PC-100019", pin: "123456" },
  TIMEOUTS: { page: 30000, api: 15000 },
  PAGES: [
    { path: "/", name: "Splash", expect: ["Install PLU", "Sign in", "Welcome"] },
    { path: "/login", name: "Login", expect: ["Sign in", "PC Number"] },
    { path: "/verify", name: "Verify", expect: ["Membership Verification", "PC Number"] },
    { path: "/endorse", name: "Endorse", expect: ["Endorse", "NIN", "District"] },
    { path: "/officers", name: "Officers", expect: ["Officers Register", "National"] },
    { path: "/events", name: "Events", expect: ["Events", "RSVP"] },
    { path: "/corruption/report", name: "Report", expect: ["Report Corruption", "Category"] },
    { path: "/corruption/track", name: "Track", expect: ["Track Your Report", "tracking"] },
    { path: "/corruption/wall", name: "Wall", expect: ["Wall of Justice"] },
    { path: "/notifications", name: "Notifications", expect: ["Alerts"] }
  ],
  AUTH_PAGES: [
    { path: "/dashboard", name: "Dashboard", expect: ["Quick Actions", "Membership"] },
    { path: "/admin", name: "Admin", expect: ["Admin", "Manage"] },
    { path: "/admin/officers", name: "Admin Officers", expect: ["Manage Officers", "Add Officer"] },
    { path: "/admin/events", name: "Admin Events", expect: ["Manage Events", "Create Event"] },
    { path: "/admin/alerts", name: "Admin Alerts", expect: ["Manage Alerts", "Broadcast"] }
  ],
  API_ENDPOINTS: [
    { method: "GET", path: "/health", expectStatus: 200 },
    { method: "GET", path: "/officers?limit=3", expectStatus: 200 },
    { method: "GET", path: "/officers/export.csv", expectStatus: 200 },
    { method: "GET", path: "/events", expectStatus: 200 },
    { method: "GET", path: "/verify/PC-100019", expectStatus: 200 },
    { method: "GET", path: "/verify/PO-10001", expectStatus: 200 },
    { method: "GET", path: "/corruption/stats", expectStatus: 200 },
    { method: "GET", path: "/corruption/wall", expectStatus: 200 },
    { method: "GET", path: "/corruption/track/TEST", expectStatus: 404 },
    { method: "GET", path: "/endorsements", expectStatus: 200 },
    { method: "GET", path: "/endorsements/stats", expectStatus: 200 },
    { method: "GET", path: "/stats", expectStatus: 200 },
    { method: "GET", path: "/stats/summary", expectStatus: 200 }
  ]
};
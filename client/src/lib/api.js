// In dev, Vite proxies /api -> http://localhost:4000 (see vite.config.js).
// In production, the Express server serves the built app from the same origin.
const BASE = "/api";

export async function submitLead(payload) {
  const res = await fetch(`${BASE}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Submission failed.");
  return data;
}

export async function adminLogin(username, password) {
  const res = await fetch(`${BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Login failed.");
  return data;
}

export async function fetchLeads(token) {
  const res = await fetch(`${BASE}/admin/leads`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error("unauthorized");
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Failed to load leads.");
  return data;
}

export function leadsExcelUrl(token) {
  return `${BASE}/admin/leads.xlsx?token=${encodeURIComponent(token)}`;
}

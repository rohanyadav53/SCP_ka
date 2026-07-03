import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import ExcelJS from "exceljs";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 4000;
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "inkotek2026";
const JWT_SECRET = process.env.JWT_SECRET || "inkotek-dev-secret";
const CLIENT_ORIGIN = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim());

const DATA_DIR = path.join(__dirname, "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// ---------------------------------------------------------------------------
// Storage helpers (simple JSON file store — no native deps, portable)
// ---------------------------------------------------------------------------
function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(LEADS_FILE)) fs.writeFileSync(LEADS_FILE, "[]", "utf-8");
}

function readLeads() {
  ensureStore();
  try {
    return JSON.parse(fs.readFileSync(LEADS_FILE, "utf-8") || "[]");
  } catch {
    return [];
  }
}

function writeLeads(leads) {
  ensureStore();
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

// ---------------------------------------------------------------------------
// App setup
// ---------------------------------------------------------------------------
const app = express();
app.use(express.json({ limit: "256kb" }));
app.use(
  cors({
    origin: (origin, cb) => {
      // allow non-browser tools (curl/Postman, no origin) and whitelisted origins
      if (!origin || CLIENT_ORIGIN.includes(origin)) return cb(null, true);
      return cb(null, true); // permissive for demo; tighten for production
    },
  })
);

const clean = (v, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// ---------------------------------------------------------------------------
// Public: lead capture
// ---------------------------------------------------------------------------
app.post("/api/leads", (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 120);
  const email = clean(b.email, 160);

  if (!name || !email) {
    return res
      .status(400)
      .json({ ok: false, error: "Name and email are required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please provide a valid email address." });
  }

  const lead = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    name,
    company: clean(b.company, 160),
    email,
    phone: clean(b.phone, 40),
    industry: clean(b.industry, 60),
    inkCategory: clean(b.inkCategory, 80),
    message: clean(b.message, 2000),
    requestMsds: !!b.requestMsds,
    source: clean(b.source, 60) || "website",
    createdAt: new Date().toISOString(),
  };

  const leads = readLeads();
  leads.push(lead);
  writeLeads(leads);

  return res.status(201).json({ ok: true, id: lead.id });
});

// ---------------------------------------------------------------------------
// Admin auth
// ---------------------------------------------------------------------------
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ role: "admin", sub: username }, JWT_SECRET, {
      expiresIn: "8h",
    });
    return res.json({ ok: true, token });
  }
  return res.status(401).json({ ok: false, error: "Invalid credentials." });
});

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7) : null;
  const token = bearer || req.query.token;
  if (!token) return res.status(401).json({ ok: false, error: "No token." });
  try {
    jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ ok: false, error: "Invalid or expired token." });
  }
}

// ---------------------------------------------------------------------------
// Admin: list leads (JSON)
// ---------------------------------------------------------------------------
app.get("/api/admin/leads", requireAdmin, (req, res) => {
  const leads = readLeads().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json({ ok: true, count: leads.length, leads });
});

// ---------------------------------------------------------------------------
// Admin: download leads as Excel
// ---------------------------------------------------------------------------
app.get("/api/admin/leads.xlsx", requireAdmin, async (req, res) => {
  const leads = readLeads().sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );

  const wb = new ExcelJS.Workbook();
  wb.creator = "Inkotek (Shyam Chemical & Polymers)";
  wb.created = new Date();
  const ws = wb.addWorksheet("Leads");

  ws.columns = [
    { header: "Date", key: "createdAt", width: 22 },
    { header: "Name", key: "name", width: 22 },
    { header: "Company", key: "company", width: 26 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "Industry", key: "industry", width: 16 },
    { header: "Ink Category", key: "inkCategory", width: 22 },
    { header: "MSDS Requested", key: "requestMsds", width: 16 },
    { header: "Source", key: "source", width: 14 },
    { header: "Message", key: "message", width: 50 },
  ];

  ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  ws.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1E5FBF" },
  };
  ws.getRow(1).alignment = { vertical: "middle" };

  leads.forEach((l) => {
    ws.addRow({
      createdAt: new Date(l.createdAt).toLocaleString(),
      name: l.name,
      company: l.company,
      email: l.email,
      phone: l.phone,
      industry: l.industry,
      inkCategory: l.inkCategory,
      requestMsds: l.requestMsds ? "Yes" : "No",
      source: l.source,
      message: l.message,
    });
  });

  const stamp = new Date().toISOString().slice(0, 10);
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="inkotek-leads-${stamp}.xlsx"`
  );

  await wb.xlsx.write(res);
  res.end();
});

app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));

// ---------------------------------------------------------------------------
// Serve built frontend in production (optional)
// ---------------------------------------------------------------------------
const clientDist = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

app.listen(PORT, () => {
  console.log(`\n  Inkotek API running on http://localhost:${PORT}`);
  console.log(`  Admin login: user="${ADMIN_USER}" pass="${ADMIN_PASS}"`);
  console.log(`  Leads stored at: ${LEADS_FILE}\n`);
});

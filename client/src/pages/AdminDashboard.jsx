import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchLeads, leadsExcelUrl } from "../lib/api.js";
import Logo from "../components/Logo.jsx";

export default function AdminDashboard() {
  const nav = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const token = localStorage.getItem("inkotek_admin_token");

  useEffect(() => {
    if (!token) {
      nav("/admin");
      return;
    }
    fetchLeads(token)
      .then((d) => setLeads(d.leads || []))
      .catch((e) => {
        if (e.message === "unauthorized") {
          localStorage.removeItem("inkotek_admin_token");
          nav("/admin");
        }
      })
      .finally(() => setLoading(false));
  }, [token, nav]);

  function logout() {
    localStorage.removeItem("inkotek_admin_token");
    nav("/admin");
  }

  const filtered = leads.filter((l) => {
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return [l.name, l.company, l.email, l.industry, l.inkCategory]
      .filter(Boolean)
      .some((v) => v.toLowerCase().includes(s));
  });

  const fmt = (iso) => new Date(iso).toLocaleString();

  return (
    <section className="dash">
      <div className="dash__bar">
        <div className="dash__brand">
          <Logo size={32} />
          <span className="badge">Leads Dashboard</span>
        </div>
        <div className="dash__actions">
          <a className="btn btn-primary" href={leadsExcelUrl(token)} target="_blank" rel="noreferrer">
            ⬇ Download Excel
          </a>
          <button className="btn btn-ghost" onClick={logout}>Log out</button>
        </div>
      </div>

      <div className="dash__body">
        <div className="dash__stats">
          <div className="dash__stat">
            <strong>{leads.length}</strong>
            <span>Total leads</span>
          </div>
          <div className="dash__stat">
            <strong>{leads.filter((l) => l.requestMsds).length}</strong>
            <span>MSDS requested</span>
          </div>
          <div className="dash__stat">
            <strong>
              {leads.filter((l) => {
                const d = new Date(l.createdAt);
                return Date.now() - d.getTime() < 7 * 864e5;
              }).length}
            </strong>
            <span>Last 7 days</span>
          </div>
        </div>

        <input
          className="dash__search"
          placeholder="Search by name, company, email, industry…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        {loading ? (
          <p className="dash__empty">Loading leads…</p>
        ) : filtered.length === 0 ? (
          <p className="dash__empty">No leads yet. Submit the contact form to see them here.</p>
        ) : (
          <div className="dash__tablewrap">
            <table className="dash__table">
              <thead>
                <tr>
                  <th>Date</th><th>Name</th><th>Company</th><th>Email</th>
                  <th>Phone</th><th>Industry</th><th>Ink</th><th>MSDS</th><th>Message</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id}>
                    <td>{fmt(l.createdAt)}</td>
                    <td>{l.name}</td>
                    <td>{l.company || "—"}</td>
                    <td><a href={`mailto:${l.email}`}>{l.email}</a></td>
                    <td>{l.phone || "—"}</td>
                    <td>{l.industry || "—"}</td>
                    <td>{l.inkCategory || "—"}</td>
                    <td>{l.requestMsds ? "Yes" : "—"}</td>
                    <td className="dash__msg">{l.message || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

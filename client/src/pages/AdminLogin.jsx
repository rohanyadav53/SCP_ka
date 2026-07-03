import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../lib/api.js";
import InkBackground from "../components/InkBackground.jsx";
import Logo from "../components/Logo.jsx";

export default function AdminLogin() {
  const nav = useNavigate();
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const { token } = await adminLogin(u, p);
      localStorage.setItem("inkotek_admin_token", token);
      nav("/admin/leads");
    } catch (e2) {
      setErr(e2.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="adminauth">
      <InkBackground />
      <div className="molecular" />
      <div className="adminauth__card glass">
        <Logo size={40} />
        <h2 style={{ marginTop: 18 }}>Admin Sign In</h2>
        <p>Access the leads dashboard and export the Excel file.</p>
        <form onSubmit={onSubmit}>
          <label className="field">
            <span>Username</span>
            <input value={u} onChange={(e) => setU(e.target.value)} autoFocus required />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" value={p} onChange={(e) => setP(e.target.value)} required />
          </label>
          {err && <p className="leadform__err">{err}</p>}
          <button className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
        <p className="adminauth__hint">
          Default demo: <code>admin</code> / <code>inkotek2026</code> — change in <code>server/.env</code>
        </p>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginAdmin as loginAdminAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AdminLoginPage() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await loginAdminAPI(form);
      loginAdmin(res.data.token, res.data.admin);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login gagal. Periksa email dan password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 50%, #0c4a6e 100%)" }}>
      {/* Decorative dots */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />

      <div className="w-full max-w-md relative z-10">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white/15 backdrop-blur border-2 border-white/30 rounded-3xl flex items-center justify-center text-4xl shadow-2xl mx-auto mb-4">🔐</div>
          <h1 className="text-2xl font-black text-white tracking-wide">Portal Petugas</h1>
          <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mt-1">SIPEMAS — Akses Terbatas</p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-xl font-black text-white mb-1">Login Petugas 👮</h2>
          <p className="text-blue-200 text-sm mb-7">Masukkan kredensial Anda untuk mengakses panel administrasi pengaduan.</p>

          {error && <div className="mb-5 p-3 bg-red-500/20 border border-red-400/30 rounded-xl text-red-200 text-sm font-medium">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">Email Petugas</label>
              <input
                type="email"
                placeholder="petugas@sipemas.id"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-blue-300/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-blue-300/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition"
              />
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-white text-blue-700 font-black text-sm rounded-2xl hover:bg-blue-50 transition shadow-lg disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "⏳ Memverifikasi..." : "🔑 Masuk ke Panel Petugas"}
            </button>
          </form>

          <div className="mt-6 p-3 bg-white/5 border border-white/10 rounded-xl text-center">
            <p className="text-blue-300 text-[11px] font-mono">Demo: admin@sipemas.id / Admin@123</p>
            <p className="text-blue-400/60 text-[10px] mt-1">Jalankan <span className="font-mono">GET /api/admin/seed</span> untuk membuat akun admin</p>
          </div>
        </div>

        <div className="text-center mt-6 space-y-2">
          <Link to="/login" className="block text-sm text-blue-200 hover:text-white transition font-medium">
            Warga? Login di sini →
          </Link>
          <Link to="/" className="block text-sm text-blue-300/70 hover:text-blue-200 transition">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

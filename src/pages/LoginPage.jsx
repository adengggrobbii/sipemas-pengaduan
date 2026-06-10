import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, loginUser as loginUserAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess(""); setLoading(true);
    try {
      if (mode === "register") {
        const res = await registerUser(form);
        loginUser(res.data.token, res.data.user);
        navigate("/");
      } else {
        const res = await loginUserAPI({ email: form.email, password: form.password });
        loginUser(res.data.token, res.data.user);
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 50%, #f0fdf4 100%)" }}>
      {/* Background blobs */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 hero-gradient rounded-2xl flex items-center justify-center text-3xl shadow-lg mx-auto mb-4">🏛️</div>
          <h1 className="text-2xl font-black text-blue-700 tracking-wide">SIPEMAS</h1>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mt-1">Sistem Pengaduan Masyarakat</p>
        </div>

        <div className="soft-card rounded-3xl p-8">
          {/* Mode Toggle */}
          <div className="flex bg-slate-100 rounded-2xl p-1 mb-7">
            {[["login", "Masuk"], ["register", "Daftar Akun"]].map(([m, label]) => (
              <button key={m} type="button" onClick={() => { setMode(m); setError(""); setForm({ name: "", email: "", password: "", phone: "", address: "" }); }}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === m ? "bg-white text-blue-700 shadow" : "text-slate-400 hover:text-slate-600"}`}>
                {label}
              </button>
            ))}
          </div>

          <h2 className="text-xl font-black text-slate-800 mb-1">{mode === "login" ? "Selamat Datang 👋" : "Buat Akun Baru 🎉"}</h2>
          <p className="text-slate-400 text-sm mb-6">{mode === "login" ? "Login untuk mulai menyampaikan pengaduan Anda." : "Daftar agar laporan Anda bisa dipantau lebih mudah."}</p>

          {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">⚠️ {error}</div>}
          {success && <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium">✅ {success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Lengkap <span className="text-red-400">*</span></label>
                  <input className="form-input" placeholder="Nama sesuai KTP" value={form.name} onChange={set("name")} required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">No. Telepon</label>
                  <input className="form-input" placeholder="Contoh: 0812-3456-7890" value={form.phone} onChange={set("phone")} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Alamat</label>
                  <input className="form-input" placeholder="Kelurahan, Kecamatan, Kota" value={form.address} onChange={set("address")} />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email <span className="text-red-400">*</span></label>
              <input type="email" className="form-input" placeholder="nama@email.com" value={form.email} onChange={set("email")} required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Password <span className="text-red-400">*</span></label>
              <input type="password" className="form-input" placeholder="Minimal 6 karakter" value={form.password} onChange={set("password")} required minLength={6} />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "⏳ Memproses..." : mode === "login" ? "🔑 Masuk" : "📝 Daftar Sekarang"}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400">
            Apakah Anda petugas?{" "}
            <Link to="/admin/login" className="text-blue-600 font-bold hover:underline">Login sebagai Petugas →</Link>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-slate-400 hover:text-blue-600 transition font-medium">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

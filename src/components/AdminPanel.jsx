import { useState } from "react";
import { Link } from "react-router-dom";
import { getCategoryIcon, getStatusClass, getUrgencyClass, statusOptions } from "../data/complaintsData";

export default function AdminPanel({ complaints, onUpdateComplaint, isAdmin }) {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(isAdmin || false);
  const [authError, setAuthError] = useState(false);
  const [selected, setSelected] = useState(null);
  const [responseText, setResponseText] = useState("");
  const [newStatus, setNewStatus] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === "admin123") { setUnlocked(true); setAuthError(false); }
    else { setAuthError(true); }
  };

  const handleUpdate = () => {
    if (!selected) return;
    onUpdateComplaint(selected.ticketId, {
      status: newStatus || selected.status,
      response: responseText || selected.response,
    });
    setSelected(null);
    setResponseText("");
    setNewStatus("");
  };

  if (!unlocked) {
    return (
      <div className="animate-fade-in max-w-sm mx-auto">
        <div className="soft-card rounded-3xl p-8">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🔐</div>
          <h3 className="text-xl font-black text-slate-800 text-center mb-1">Panel Petugas</h3>
          <p className="text-slate-400 text-sm text-center mb-6">Masukkan sandi akses untuk melanjutkan</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="password" className="form-input text-center tracking-widest" placeholder="••••••••" value={passcode} onChange={(e) => setPasscode(e.target.value)} />
            {authError && <p className="text-red-500 text-xs text-center font-semibold">Sandi salah. Coba lagi.</p>}
            <button type="submit" className="btn-primary w-full">Masuk sebagai Petugas</button>
          </form>
          <p className="text-center text-xs text-slate-300 mt-4 font-mono">Demo sandi: admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-black text-slate-800">🔐 Panel Petugas</h3>
          <p className="text-slate-400 text-sm">Kelola dan tanggapi laporan pengaduan masyarakat</p>
        </div>
        <button onClick={() => { setUnlocked(false); setPasscode(""); }} className="btn-secondary text-sm px-4 py-2">
          🚪 Keluar
        </button>
      </div>

      {/* Stats mini */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Perlu Ditangani", count: complaints.filter(c => c.status === "Diajukan").length, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Sedang Diproses", count: complaints.filter(c => c.status === "Diproses").length, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Selesai", count: complaints.filter(c => c.status === "Selesai").length, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((s) => (
          <div key={s.label} className={`soft-card rounded-2xl p-5 ${s.bg}`}>
            <div className={`text-3xl font-black ${s.color}`}>{s.count}</div>
            <div className="text-slate-500 text-xs mt-1 font-semibold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Complaints Table */}
      <div className="soft-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tiket</th>
                <th className="text-left p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pengaduan</th>
                <th className="text-left p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Urgensi</th>
                <th className="text-left p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.ticketId} className="border-b border-slate-50 hover:bg-blue-50/40 transition">
                  <td className="p-4 font-mono text-xs text-slate-400 whitespace-nowrap">{c.ticketId}</td>
                  <td className="p-4">
                    <div className="flex items-start gap-2">
                      <span className="text-lg mt-0.5">{getCategoryIcon(c.category)}</span>
                      <div>
                        <div className="font-semibold text-slate-700 text-sm line-clamp-1">{c.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">📍 {c.location}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${getUrgencyClass(c.urgency)}`}>{c.urgency}</span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${getStatusClass(c.status)}`}>{c.status}</span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <button onClick={() => { setSelected(c); setResponseText(c.response || ""); setNewStatus(c.status); }}
                      className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition cursor-pointer">
                      ✏️ Tanggapi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Response Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-xs text-slate-400 font-mono">{selected.ticketId}</div>
                <h4 className="text-lg font-black text-slate-800">{selected.title}</h4>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">✕</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Perbarui Status</label>
                <select className="form-input" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                  {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Tulis Tanggapan Resmi</label>
                <textarea rows={4} className="form-input resize-none" placeholder="Contoh: Tim Dinas PU telah menerima laporan dan akan segera mengirimkan petugas ke lokasi..." value={responseText} onChange={(e) => setResponseText(e.target.value)} />
              </div>
              <div className="flex gap-3">
                <button onClick={handleUpdate} className="btn-primary flex-1">💾 Simpan Tanggapan</button>
                <button onClick={() => setSelected(null)} className="btn-secondary flex-1">Batal</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

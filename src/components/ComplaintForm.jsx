import { useState } from "react";
import { Link } from "react-router-dom";
import { categoryOptions, urgencyOptions } from "../data/complaintsData";
import { createComplaint } from "../services/api";

export default function ComplaintForm({ onSubmit, isLoggedIn }) {
  const [form, setForm] = useState({
    title: "", category: "Infrastruktur", urgency: "Sedang",
    location: "", description: "", reporter: "", isAnonymous: false, image: null, imagePreview: null,
  });
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.location || !form.description) {
      setError("Harap lengkapi semua kolom yang wajib diisi.");
      return;
    }
    setError("");
    try {
      const payload = {
        title: form.title, category: form.category, urgency: form.urgency,
        location: form.location, description: form.description,
        isAnonymous: form.isAnonymous, image: form.imagePreview || null,
      };
      const res = await createComplaint(payload);
      const complaint = res.data.complaint;
      onSubmit(complaint);
      setSubmitted(complaint.ticketId);
      setForm({ title: "", category: "Infrastruktur", urgency: "Sedang", location: "", description: "", isAnonymous: false, image: null, imagePreview: null });
    } catch (err) {
      setError(err.response?.data?.message || "Gagal mengirim laporan. Coba lagi.");
    }
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((f) => ({ ...f, image: file, imagePreview: reader.result }));
    reader.readAsDataURL(file);
  };

  const urgencyColors = { "Tinggi": "border-red-300 bg-red-50 text-red-700", "Sedang": "border-amber-300 bg-amber-50 text-amber-700", "Rendah": "border-green-300 bg-green-50 text-green-700" };

  if (submitted) {
    return (
      <div className="animate-fade-in max-w-lg mx-auto">
        <div className="soft-card rounded-3xl p-10 text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-5">✅</div>
          <h3 className="text-2xl font-black text-slate-800 mb-2">Laporan Terkirim!</h3>
          <p className="text-slate-500 text-sm mb-6">Terima kasih telah menyampaikan pengaduan Anda. Nomor tiket Anda adalah:</p>
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 mb-6">
            <div className="text-xs text-blue-500 font-semibold uppercase tracking-wider mb-1">Nomor Tiket Pengaduan</div>
            <div className="text-2xl font-black text-blue-700 font-mono tracking-wider">{submitted}</div>
          </div>
          <p className="text-xs text-slate-400 mb-6">Simpan nomor tiket ini untuk memantau perkembangan laporan Anda di tab <strong>Lacak Laporan</strong>.</p>
          <button onClick={() => setSubmitted(null)} className="btn-primary w-full">
            📝 Buat Laporan Baru
          </button>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="animate-fade-in max-w-lg mx-auto">
        <div className="soft-card rounded-3xl p-10 text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h3 className="text-xl font-black text-slate-800 mb-2">Login Diperlukan</h3>
          <p className="text-slate-400 text-sm mb-6">Anda harus login terlebih dahulu untuk dapat menyampaikan laporan pengaduan.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/login" className="btn-primary px-8 py-3 text-center">🔑 Login Sekarang</Link>
            <Link to="/login" className="btn-secondary px-8 py-3 text-center">📝 Daftar Akun Baru</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="soft-card rounded-3xl p-8">
        <div className="mb-7">
          <h3 className="text-2xl font-black text-slate-800">📝 Buat Laporan Pengaduan</h3>
          <p className="text-slate-400 text-sm mt-1">Sampaikan keluhan Anda dengan lengkap agar dapat segera ditindaklanjuti.</p>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium flex items-center gap-2">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Judul */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Judul Pengaduan <span className="text-red-400">*</span></label>
            <input className="form-input" placeholder="Contoh: Jalan Berlubang di Jl. Merdeka" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>

          {/* Kategori & Urgensi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kategori <span className="text-red-400">*</span></label>
              <select className="form-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categoryOptions.map((c) => <option key={c.value} value={c.value}>{c.icon} {c.value}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Tingkat Urgensi <span className="text-red-400">*</span></label>
              <div className="flex gap-2">
                {urgencyOptions.map((u) => (
                  <button type="button" key={u} onClick={() => setForm({ ...form, urgency: u })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition ${form.urgency === u ? urgencyColors[u] : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"}`}>
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lokasi */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Lokasi Kejadian <span className="text-red-400">*</span></label>
            <input className="form-input" placeholder="Nama jalan, RT/RW, kelurahan, kecamatan" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Deskripsi Lengkap <span className="text-red-400">*</span></label>
            <textarea rows={4} className="form-input resize-none" placeholder="Jelaskan masalah secara rinci, kapan terjadi, dampak yang ditimbulkan, dll." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          {/* Foto Bukti */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Foto Bukti (Opsional)</label>
            <input type="file" accept="image/*" onChange={handleImage}
              className="w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-50 file:text-blue-600 file:font-semibold file:cursor-pointer cursor-pointer" />
            {form.imagePreview && (
              <div className="mt-3 rounded-xl overflow-hidden h-36 border border-blue-100">
                <img src={form.imagePreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Identitas */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.isAnonymous} onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked, reporter: "" })}
                className="w-4 h-4 rounded accent-blue-600" />
              <span className="text-sm text-slate-600 font-medium">Kirim sebagai <strong>Anonim</strong> (identitas dirahasiakan)</span>
            </label>
            {!form.isAnonymous && (
              <input className="form-input" placeholder="Nama lengkap pelapor" value={form.reporter} onChange={(e) => setForm({ ...form, reporter: e.target.value })} />
            )}
          </div>

          <button type="submit" className="btn-primary w-full py-3 text-base">
            📤 Kirim Laporan Pengaduan
          </button>
        </form>
      </div>
    </div>
  );
}

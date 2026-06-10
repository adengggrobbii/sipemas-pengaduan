import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getComplaints, updateComplaint, deleteComplaint, getNews, createNews, deleteNews } from "../services/api";
import { getCategoryIcon, getStatusClass, getUrgencyClass, statusOptions } from "../data/complaintsData";

const NEWS_CATEGORIES = ["Kesehatan", "Ekonomi", "Bencana", "Pemerintahan", "Pendidikan", "Infrastruktur", "Sosial", "Lainnya"];

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("manage"); // "summary" | "manage" | "news"
  const [complaints, setComplaints] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Complaint modal states
  const [selected, setSelected] = useState(null);
  const [responseText, setResponseText] = useState("");
  const [newStatus, setNewStatus] = useState("");

  // News form states
  const [showAddNewsModal, setShowAddNewsModal] = useState(false);
  const [newsForm, setNewsForm] = useState({
    title: "",
    summary: "",
    content: "",
    category: "Pemerintahan",
    source: "Humas Pemkab Pringsewu",
    image: "",
    isFeatured: false,
  });

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [resComplaints, resNews] = await Promise.all([getComplaints(), getNews()]);
      setComplaints(resComplaints.data);
      setNewsList(resNews.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!admin) {
      navigate("/admin/login");
    } else {
      fetchAll();
    }
  }, [admin, navigate]);

  const handleUpdate = async () => {
    if (!selected) return;
    try {
      const res = await updateComplaint(selected.ticketId, {
        status: newStatus || selected.status,
        response: responseText || selected.response,
      });
      setComplaints((prev) =>
        prev.map((c) => (c.ticketId === selected.ticketId ? res.data.complaint : c))
      );
      setSelected(null);
      setResponseText("");
      setNewStatus("");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal memperbarui pengaduan.");
    }
  };

  const handleDelete = async (ticketId) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus laporan ${ticketId}?`)) return;
    try {
      await deleteComplaint(ticketId);
      setComplaints((prev) => prev.filter((c) => c.ticketId !== ticketId));
      alert("Laporan berhasil dihapus.");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus laporan.");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewsForm((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    try {
      let finalImage = newsForm.image;
      if (!finalImage) {
        finalImage = `https://picsum.photos/seed/${Math.random().toString(36).substring(7)}/800/450`;
      }
      const res = await createNews({ ...newsForm, image: finalImage });
      setNewsList((prev) => [res.data.news, ...prev]);
      setShowAddNewsModal(false);
      setNewsForm({
        title: "",
        summary: "",
        content: "",
        category: "Pemerintahan",
        source: "Humas Pemkab Pringsewu",
        image: "",
        isFeatured: false,
      });
      alert("Berita berhasil ditambahkan!");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menambahkan berita.");
    }
  };

  const handleDeleteNews = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus berita ini?")) return;
    try {
      await deleteNews(id);
      setNewsList((prev) => prev.filter((n) => n._id !== id));
      alert("Berita berhasil dihapus.");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus berita.");
    }
  };

  // Stats computation
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "Diajukan").length;
  const processing = complaints.filter((c) => c.status === "Diproses").length;
  const completed = complaints.filter((c) => c.status === "Selesai").length;
  const rejected = complaints.filter((c) => c.status === "Ditolak").length;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-3">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Memuat Dashboard Petugas...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        {/* Header/Logo */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-xl text-white shadow shadow-blue-500/30">🔐</div>
          <div>
            <h2 className="font-black text-white text-base tracking-wide leading-none">SIPEMAS</h2>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">Portal Petugas</p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="p-4 mx-4 my-4 bg-slate-800/50 rounded-2xl border border-slate-800">
          <div className="text-xs text-slate-500 uppercase font-black tracking-wider mb-1">Petugas Aktif</div>
          <div className="font-bold text-white text-sm truncate">{admin?.name}</div>
          <div className="text-[10px] text-blue-400 font-semibold truncate mt-0.5">🏢 {admin?.department}</div>
        </div>

        {/* Menu Nav */}
        <nav className="flex-1 px-4 space-y-1">
          <button onClick={() => setActiveMenu("summary")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition text-left ${activeMenu === "summary" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-white"}`}>
            <span>📊</span> Ringkasan Statistik
          </button>
          <button onClick={() => setActiveMenu("manage")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition text-left ${activeMenu === "manage" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-white"}`}>
            <span>📋</span> Kelola Pengaduan
            {pending > 0 && <span className="ml-auto bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">{pending}</span>}
          </button>
          <button onClick={() => setActiveMenu("news")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition text-left ${activeMenu === "news" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-white"}`}>
            <span>📰</span> Kelola Berita
          </button>
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-slate-800 flex flex-col gap-2">
          <button onClick={() => navigate("/")} className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition text-center cursor-pointer">
            🏠 Lihat Portal Warga
          </button>
          <button onClick={logout} className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition cursor-pointer">
            🚪 Keluar
          </button>
        </div>
      </aside>

      {/* CONTENT AREA */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <header className="mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800">
              {activeMenu === "summary" && "📊 Ringkasan Laporan"}
              {activeMenu === "manage" && "📋 Kelola Pengaduan Warga"}
              {activeMenu === "news" && "📰 Kelola Berita Pringsewu"}
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">
              {activeMenu === "summary" && "Pantau ringkasan performa tanggapan pengaduan."}
              {activeMenu === "manage" && "Tanggapi pengaduan masyarakat dan perbarui status pengerjaan."}
              {activeMenu === "news" && "Tulis, publikasikan, dan kelola berita seputar kejadian di Pringsewu."}
            </p>
          </div>
          <div className="flex gap-2">
            {activeMenu === "news" && (
              <button onClick={() => setShowAddNewsModal(true)} className="btn-primary text-xs px-4 py-2">
                ➕ Tambah Berita
              </button>
            )}
            <button onClick={fetchAll} className="btn-secondary text-xs px-4 py-2">🔄 Segarkan Data</button>
          </div>
        </header>

        {/* SUMMARY MENU */}
        {activeMenu === "summary" && (
          <div className="space-y-8 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Total Laporan", count: total, color: "text-slate-700 bg-white border-slate-200" },
                { label: "Menunggu Verifikasi", count: pending, color: "text-amber-600 bg-amber-50/50 border-amber-100" },
                { label: "Sedang Diproses", count: processing, color: "text-blue-600 bg-blue-50/50 border-blue-100" },
                { label: "Selesai Ditangani", count: completed, color: "text-emerald-600 bg-emerald-50/50 border-emerald-100" },
              ].map((s, idx) => (
                <div key={idx} className={`border rounded-2xl p-6 shadow-sm flex flex-col justify-between ${s.color}`}>
                  <div className="text-3xl font-black">{s.count}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-2">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Quick Chart-like summary */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-700 mb-4">Persentase Status Penanganan</h3>
              <div className="space-y-4">
                {[
                  { label: "Menunggu Verifikasi (Diajukan)", count: pending, percent: total ? Math.round((pending / total) * 100) : 0, color: "bg-amber-400" },
                  { label: "Sedang Diproses", count: processing, percent: total ? Math.round((processing / total) * 100) : 0, color: "bg-blue-500" },
                  { label: "Selesai", count: completed, percent: total ? Math.round((completed / total) * 100) : 0, color: "bg-emerald-500" },
                  { label: "Ditolak", count: rejected, percent: total ? Math.round((rejected / total) * 100) : 0, color: "bg-red-400" },
                ].map((bar, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-600">{bar.label}</span>
                      <span className="text-slate-500">{bar.count} laporan ({bar.percent}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className={`h-full ${bar.color} transition-all duration-500`} style={{ width: `${bar.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MANAGE COMPLAINTS MENU */}
        {activeMenu === "manage" && (
          <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4">Tiket</th>
                    <th className="p-4">Laporan</th>
                    <th className="p-4">Kategori</th>
                    <th className="p-4">Urgensi</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {complaints.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center p-12 text-slate-400">Belum ada pengaduan masuk.</td>
                    </tr>
                  ) : (
                    complaints.map((c) => (
                      <tr key={c.ticketId} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 font-mono text-xs font-bold text-slate-400 whitespace-nowrap">{c.ticketId}</td>
                        <td className="p-4 max-w-xs">
                          <div className="font-bold text-slate-700 line-clamp-1">{c.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5 truncate">📍 {c.location}</div>
                        </td>
                        <td className="p-4 whitespace-nowrap font-medium text-slate-600">
                          {getCategoryIcon(c.category)} {c.category}
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getUrgencyClass(c.urgency)}`}>{c.urgency}</span>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getStatusClass(c.status)}`}>{c.status}</span>
                        </td>
                        <td className="p-4 whitespace-nowrap text-center space-x-2">
                          <button onClick={() => { setSelected(c); setResponseText(c.response || ""); setNewStatus(c.status); }}
                            className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 transition rounded-xl font-bold text-xs cursor-pointer">
                            ✏️ Tanggapi
                          </button>
                          {admin?.role === "admin" && (
                            <button onClick={() => handleDelete(c.ticketId)}
                              className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 transition rounded-xl font-bold text-xs cursor-pointer">
                              🗑️ Hapus
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MANAGE NEWS MENU */}
        {activeMenu === "news" && (
          <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4">Info Berita</th>
                    <th className="p-4">Kategori</th>
                    <th className="p-4">Sumber</th>
                    <th className="p-4">Tanggal Rilis</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {newsList.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center p-12 text-slate-400">Belum ada berita. Klik 'Tambah Berita' untuk memulai.</td>
                    </tr>
                  ) : (
                    newsList.map((n) => (
                      <tr key={n._id} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 max-w-sm">
                          <div className="flex items-center gap-3">
                            {n.image && (
                              <img src={n.image} alt={n.title} className="w-12 h-8 object-cover rounded-md border shrink-0" />
                            )}
                            <div className="min-w-0">
                              <div className="font-bold text-slate-700 truncate">{n.title}</div>
                              <div className="text-xs text-slate-400 mt-0.5 truncate">{n.summary}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 whitespace-nowrap font-medium text-slate-600">
                          {n.category}
                        </td>
                        <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                          {n.source}
                        </td>
                        <td className="p-4 whitespace-nowrap text-slate-400 text-xs">
                          {new Date(n.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          {n.isFeatured ? (
                            <span className="text-[10px] px-2 py-0.5 bg-red-50 text-red-600 border border-red-100 rounded-full font-bold">Utama</span>
                          ) : (
                            <span className="text-[10px] px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-100 rounded-full font-bold">Umum</span>
                          )}
                        </td>
                        <td className="p-4 whitespace-nowrap text-center">
                          <button onClick={() => handleDeleteNews(n._id)}
                            className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 transition rounded-xl font-bold text-xs cursor-pointer">
                            🗑️ Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* COMPLAINT RESPONSE MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs text-slate-400 font-mono mb-1">{selected.ticketId}</div>
                  <h4 className="text-lg font-black text-slate-800">{selected.title}</h4>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1">✕</button>
              </div>

              {selected.image && (
                <img src={selected.image} alt="Bukti" className="w-full h-44 object-cover rounded-2xl mb-4 border border-slate-100" />
              )}

              <div className="p-4 bg-slate-50 rounded-2xl mb-5 text-sm space-y-2">
                <div><span className="font-bold text-slate-500">📍 Lokasi:</span> <span className="text-slate-700">{selected.location}</span></div>
                <div><span className="font-bold text-slate-500">👤 Pelapor:</span> <span className="text-slate-700">{selected.reporter}</span></div>
                <div><span className="font-bold text-slate-500">📝 Keterangan:</span> <p className="text-slate-600 mt-1 leading-relaxed">{selected.description}</p></div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">Perbarui Status Penanganan</label>
                  <select className="form-input" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">Tulis Tanggapan Resmi Petugas</label>
                  <textarea rows={4} className="form-input resize-none" placeholder="Tuliskan tanggapan resmi kedinasan..." value={responseText} onChange={(e) => setResponseText(e.target.value)} />
                </div>
                <div className="flex gap-3">
                  <button onClick={handleUpdate} className="btn-primary flex-1 py-3">💾 Simpan Tanggapan</button>
                  <button onClick={() => setSelected(null)} className="btn-secondary flex-1 py-3">Batal</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEWS MODAL */}
      {showAddNewsModal && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowAddNewsModal(false)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleNewsSubmit} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-black text-slate-800">➕ Tulis Berita Baru</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Publikasikan informasi atau kabar terbaru ke warga.</p>
                </div>
                <button type="button" onClick={() => setShowAddNewsModal(false)} className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1">✕</button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Judul Berita *</label>
                  <input type="text" required className="form-input" placeholder="Masukkan judul utama berita..." value={newsForm.title} onChange={(e) => setNewsForm((prev) => ({ ...prev, title: e.target.value }))} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Kategori *</label>
                    <select className="form-input" value={newsForm.category} onChange={(e) => setNewsForm((prev) => ({ ...prev, category: e.target.value }))}>
                      {NEWS_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Sumber Berita</label>
                    <input type="text" className="form-input" placeholder="Humas Pemkab..." value={newsForm.source} onChange={(e) => setNewsForm((prev) => ({ ...prev, source: e.target.value }))} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Ringkasan Singkat *</label>
                  <input type="text" required className="form-input" placeholder="Ringkasan 1-2 kalimat untuk kartu depan..." value={newsForm.summary} onChange={(e) => setNewsForm((prev) => ({ ...prev, summary: e.target.value }))} />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Isi Berita Lengkap *</label>
                  <textarea rows={6} required className="form-input resize-none" placeholder="Tuliskan berita lengkap di sini..." value={newsForm.content} onChange={(e) => setNewsForm((prev) => ({ ...prev, content: e.target.value }))} />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Unggah Gambar Sampul</label>
                  <input type="file" accept="image/*" className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" onChange={handleFileChange} />
                  {newsForm.image && (
                    <img src={newsForm.image} alt="Preview" className="w-full h-32 object-cover rounded-xl mt-2 border" />
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input type="checkbox" id="isFeatured" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" checked={newsForm.isFeatured} onChange={(e) => setNewsForm((prev) => ({ ...prev, isFeatured: e.target.checked }))} />
                  <label htmlFor="isFeatured" className="text-xs font-bold text-slate-700 cursor-pointer">Sematkan sebagai Berita Utama (Featured)</label>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <button type="submit" className="btn-primary flex-1 py-3">📣 Publikasikan</button>
                  <button type="button" onClick={() => setShowAddNewsModal(false)} className="btn-secondary flex-1 py-3">Batal</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

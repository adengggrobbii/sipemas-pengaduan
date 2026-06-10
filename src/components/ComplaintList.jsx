import { useState } from "react";
import { categoryOptions, getCategoryIcon, getCategoryStripe, getStatusClass, getUrgencyClass } from "../data/complaintsData";

export default function ComplaintList({ complaints }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [filterUrgency, setFilterUrgency] = useState("Semua");
  const [selected, setSelected] = useState(null);

  const filtered = complaints.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) || c.ticketId.toLowerCase().includes(q);
    const matchStatus = filterStatus === "Semua" || c.status === filterStatus;
    const matchCat = filterCategory === "Semua" || c.category === filterCategory;
    const matchUrg = filterUrgency === "Semua" || c.urgency === filterUrgency;
    return matchSearch && matchStatus && matchCat && matchUrg;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filter Bar */}
      <div className="soft-card rounded-2xl p-5 space-y-4">
        <input className="form-input" placeholder="🔍  Cari berdasarkan judul, lokasi, atau nomor tiket..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {["Semua", "Diajukan", "Diproses", "Selesai", "Ditolak"].map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${filterStatus === s ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-500 border-slate-200 hover:border-blue-300"}`}>
              {s}
            </button>
          ))}
          <div className="w-px bg-slate-200 mx-1 self-stretch" />
          {["Semua", ...categoryOptions.map(c => c.value)].map((cat) => (
            <button key={cat} onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${filterCategory === cat ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-500 border-slate-200 hover:border-indigo-300"}`}>
              {cat === "Semua" ? "Semua Kategori" : `${getCategoryIcon(cat)} ${cat}`}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="flex justify-between items-center text-sm text-slate-400">
        <span>Menampilkan <strong className="text-slate-600">{filtered.length}</strong> dari {complaints.length} laporan</span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="soft-card rounded-2xl p-16 text-center">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-slate-400 font-medium">Tidak ada laporan yang sesuai dengan filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((c) => (
            <div key={c.ticketId} className="soft-card rounded-2xl overflow-hidden cursor-pointer" onClick={() => setSelected(c)}>
              <div className={`h-1.5 w-full ${getCategoryStripe(c.category)}`} />
              <div className="p-5">
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getCategoryIcon(c.category)}</span>
                    <span className="text-xs text-slate-400 font-mono">{c.ticketId}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getUrgencyClass(c.urgency)}`}>{c.urgency}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getStatusClass(c.status)}`}>{c.status}</span>
                  </div>
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2">{c.title}</h4>
                <p className="text-xs text-slate-400 mb-3 flex items-center gap-1">📍 {c.location}</p>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{c.description}</p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                  <span>👤 {c.reporter}</span>
                  <span>📅 {c.createdAt ? new Date(c.createdAt).toLocaleDateString("id-ID") : c.date}</span>
                </div>
                {c.response && (
                  <div className="mt-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mb-1">✅ Tanggapan Resmi · {c.respondedBy}</div>
                    <p className="text-xs text-emerald-800 line-clamp-2 leading-relaxed">{c.response}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className={`h-2 ${getCategoryStripe(selected.category)} rounded-t-3xl`} />
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs text-slate-400 font-mono mb-1">{selected.ticketId}</div>
                  <h3 className="text-lg font-black text-slate-800">{selected.title}</h3>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1">✕</button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`text-xs px-3 py-1 rounded-full font-bold ${getStatusClass(selected.status)}`}>{selected.status}</span>
                <span className={`text-xs px-3 py-1 rounded-full font-bold ${getUrgencyClass(selected.urgency)}`}>Urgensi: {selected.urgency}</span>
                <span className="text-xs px-3 py-1 rounded-full font-bold bg-slate-100 text-slate-600">{getCategoryIcon(selected.category)} {selected.category}</span>
              </div>
              {selected.image && <img src={selected.image} alt="Bukti" className="w-full h-48 object-cover rounded-2xl mb-4 border border-slate-100" />}
              <div className="space-y-3 text-sm">
                <div className="flex gap-2"><span className="text-slate-400">📍</span><span className="text-slate-700">{selected.location}</span></div>
                <div className="flex gap-2"><span className="text-slate-400">👤</span><span className="text-slate-700">{selected.reporter}</span></div>
                <div className="flex gap-2"><span className="text-slate-400">📅</span><span className="text-slate-700">{selected.createdAt ? new Date(selected.createdAt).toLocaleDateString("id-ID") : selected.date}</span></div>
              </div>
              <div className="mt-4 p-4 bg-slate-50 rounded-2xl">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Deskripsi Lengkap</div>
                <p className="text-sm text-slate-700 leading-relaxed">{selected.description}</p>
              </div>
              {selected.response && (
                <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">✅ Tanggapan Resmi · {selected.respondedBy}</div>
                  <div className="text-[10px] text-emerald-500 mb-2">{selected.respondedDate}</div>
                  <p className="text-sm text-emerald-800 leading-relaxed">{selected.response}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

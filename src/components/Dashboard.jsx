import { getCategoryIcon, getStatusClass, getUrgencyClass } from "../data/complaintsData";

export default function Dashboard({ complaints, setActiveTab }) {
  const total = complaints.length;
  const diajukan = complaints.filter((c) => c.status === "Diajukan").length;
  const diproses = complaints.filter((c) => c.status === "Diproses").length;
  const selesai = complaints.filter((c) => c.status === "Selesai").length;

  const recent = [...complaints].sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)).slice(0, 3);

  const stats = [
    { label: "Total Laporan", value: total, icon: "📋", color: "from-blue-500 to-blue-600", bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Baru Diajukan", value: diajukan, icon: "📨", color: "from-sky-400 to-blue-500", bg: "bg-sky-50", text: "text-sky-700" },
    { label: "Sedang Diproses", value: diproses, icon: "⚙️", color: "from-amber-400 to-orange-500", bg: "bg-amber-50", text: "text-amber-700" },
    { label: "Selesai Ditangani", value: selesai, icon: "✅", color: "from-emerald-400 to-green-600", bg: "bg-emerald-50", text: "text-emerald-700" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="hero-gradient rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="pattern-dots absolute inset-0 opacity-30 rounded-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
              SISTEM AKTIF
            </div>
            <h2 className="text-3xl font-black tracking-tight mb-2">Portal Pengaduan Masyarakat</h2>
            <p className="text-blue-100 text-sm max-w-lg leading-relaxed">
              Sampaikan keluhan dan aspirasi Anda dengan mudah, aman, dan terpantau. Setiap laporan akan ditindaklanjuti oleh dinas terkait.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <button onClick={() => setActiveTab("form")} className="px-5 py-2.5 bg-white text-blue-700 font-bold rounded-xl text-sm hover:bg-blue-50 transition shadow animate-pulse">
                📝 Buat Laporan
              </button>
              <button onClick={() => setActiveTab("track")} className="px-5 py-2.5 bg-white/20 backdrop-blur border border-white/30 text-white font-semibold rounded-xl text-sm hover:bg-white/30 transition">
                🔍 Lacak Laporan
              </button>
            </div>
          </div>
          <div className="glass-hero p-5 text-center min-w-[130px] animate-float">
            <div className="text-4xl font-black">{total}</div>
            <div className="text-blue-100 text-xs font-semibold mt-1 uppercase tracking-wider">Total Pengaduan</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`soft-card rounded-2xl p-5 stat-glow`}>
            <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
            <div className={`text-3xl font-black ${s.text}`}>{s.value}</div>
            <div className="text-slate-500 text-xs font-semibold mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress Bar Overview */}
      <div className="soft-card rounded-2xl p-6">
        <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">📊 <span>Ringkasan Status Pengaduan</span></h3>
        <div className="space-y-3">
          {[
            { label: "Selesai", value: selesai, total, color: "bg-emerald-500" },
            { label: "Diproses", value: diproses, total, color: "bg-amber-400" },
            { label: "Diajukan", value: diajukan, total, color: "bg-blue-400" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-24 text-xs text-slate-500 font-semibold text-right">{item.label}</div>
              <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className={`h-full ${item.color} rounded-full transition-all duration-700`}
                  style={{ width: item.total ? `${(item.value / item.total) * 100}%` : "0%" }} />
              </div>
              <div className="w-8 text-xs text-slate-500 font-bold">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="soft-card rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">Laporan Terbaru</h3>
          <button onClick={() => setActiveTab("list")} className="text-blue-500 text-xs font-semibold hover:underline">Lihat Semua →</button>
        </div>
        <div className="space-y-3">
          {recent.map((c) => (
            <div key={c.ticketId} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition">
              <div className="text-xl mt-0.5">{getCategoryIcon(c.category)}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-700 text-sm truncate">{c.title}</div>
                <div className="text-slate-400 text-xs mt-0.5 font-mono">{c.ticketId} · {c.createdAt ? new Date(c.createdAt).toLocaleDateString("id-ID") : c.date}</div>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${getStatusClass(c.status)}`}>{c.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="soft-card rounded-2xl p-6">
        <h3 className="font-bold text-slate-700 mb-5 flex items-center gap-2">📖 <span>Alur Pengaduan</span></h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { step: "1", icon: "✍️", title: "Buat Laporan", desc: "Isi formulir pengaduan dengan lengkap dan jelas" },
            { step: "2", icon: "📨", title: "Laporan Diterima", desc: "Sistem memberikan nomor tiket unik kepada Anda" },
            { step: "3", icon: "⚙️", title: "Ditindaklanjuti", desc: "Dinas terkait memproses dan menangani laporan" },
            { step: "4", icon: "✅", title: "Selesai", desc: "Masalah terselesaikan dan status diperbarui" },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center text-xl mx-auto mb-2">{s.icon}</div>
              <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-1">Langkah {s.step}</div>
              <div className="font-bold text-slate-700 text-sm">{s.title}</div>
              <div className="text-slate-400 text-xs mt-1 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { getCategoryIcon, getStatusClass, getUrgencyClass } from "../data/complaintsData";

export default function TrackComplaint({ complaints }) {
  const [ticketId, setTicketId] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const found = complaints.find((c) => c.ticketId.toLowerCase() === ticketId.trim().toLowerCase());
    if (found) { setResult(found); setNotFound(false); }
    else { setResult(null); setNotFound(true); }
  };

  const steps = [
    { key: "Diajukan", label: "Laporan Diajukan", icon: "📨", desc: "Laporan diterima oleh sistem dan sedang menunggu verifikasi." },
    { key: "Diproses", label: "Sedang Diproses", icon: "⚙️", desc: "Laporan sedang ditindaklanjuti oleh dinas terkait." },
    { key: "Selesai", label: "Selesai Ditangani", icon: "✅", desc: "Masalah telah berhasil diselesaikan." },
  ];

  const getStepIndex = (status) => {
    if (status === "Ditolak") return -1;
    return steps.findIndex((s) => s.key === status);
  };

  return (
    <div className="animate-fade-in max-w-xl mx-auto space-y-6">
      <div className="soft-card rounded-3xl p-8">
        <h3 className="text-2xl font-black text-slate-800 mb-1">🔍 Lacak Laporan</h3>
        <p className="text-slate-400 text-sm mb-6">Masukkan nomor tiket pengaduan Anda untuk memantau status penanganan.</p>
        <form onSubmit={handleSearch} className="flex gap-3">
          <input className="form-input flex-1 font-mono" placeholder="Contoh: PGD-202606-001" value={ticketId} onChange={(e) => setTicketId(e.target.value)} />
          <button type="submit" className="btn-primary px-6 whitespace-nowrap">Cari</button>
        </form>
      </div>

      {notFound && (
        <div className="soft-card rounded-2xl p-8 text-center animate-fade-in">
          <div className="text-4xl mb-3">❌</div>
          <h4 className="font-bold text-slate-700 mb-2">Nomor Tiket Tidak Ditemukan</h4>
          <p className="text-slate-400 text-sm">Pastikan nomor tiket yang Anda masukkan sudah benar. Contoh format: <span className="font-mono text-blue-600">PGD-202606-001</span></p>
        </div>
      )}

      {result && (
        <div className="soft-card rounded-3xl overflow-hidden animate-fade-in">
          <div className="hero-gradient p-6 text-white">
            <div className="text-xs font-mono text-blue-100 mb-1">{result.ticketId}</div>
            <h4 className="text-lg font-black mb-2">{result.title}</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-semibold">{getCategoryIcon(result.category)} {result.category}</span>
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-semibold">⚡ {result.urgency}</span>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Info row */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-slate-50 rounded-xl"><div className="text-xs text-slate-400 mb-1">Pelapor</div><div className="font-semibold text-slate-700">{result.reporter}</div></div>
              <div className="p-3 bg-slate-50 rounded-xl"><div className="text-xs text-slate-400 mb-1">Tanggal</div><div className="font-semibold text-slate-700">{result.createdAt ? new Date(result.createdAt).toLocaleDateString("id-ID") : result.date}</div></div>
              <div className="p-3 bg-slate-50 rounded-xl col-span-2"><div className="text-xs text-slate-400 mb-1">Lokasi</div><div className="font-semibold text-slate-700">{result.location}</div></div>
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-500">Status Saat Ini:</span>
              <span className={`text-sm px-4 py-1.5 rounded-full font-bold ${getStatusClass(result.status)}`}>{result.status}</span>
            </div>

            {/* Timeline */}
            {result.status !== "Ditolak" ? (
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Timeline Pengaduan</div>
                <div className="space-y-0">
                  {steps.map((step, idx) => {
                    const currentIdx = getStepIndex(result.status);
                    const isDone = idx <= currentIdx;
                    const isActive = idx === currentIdx;
                    return (
                      <div key={step.key} className="flex gap-4 relative">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 border-2 transition-all ${isDone ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-300"} ${isActive ? "shadow-md shadow-blue-200" : ""}`}>
                            {isDone ? step.icon : "○"}
                          </div>
                          {idx < steps.length - 1 && <div className={`w-0.5 h-8 mt-1 ${isDone && idx < currentIdx ? "bg-blue-300" : "bg-slate-200"}`} />}
                        </div>
                        <div className="pb-6">
                          <div className={`font-bold text-sm ${isDone ? "text-slate-800" : "text-slate-300"}`}>{step.label}</div>
                          <div className={`text-xs mt-0.5 leading-relaxed ${isDone ? "text-slate-500" : "text-slate-300"}`}>{step.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl">
                <div className="text-sm font-bold text-red-600 mb-1">❌ Laporan Ditolak</div>
                <p className="text-xs text-red-500">Laporan Anda tidak dapat diproses. Silakan hubungi dinas terkait untuk informasi lebih lanjut.</p>
              </div>
            )}

            {/* Response */}
            {result.response && (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Tanggapan Resmi · {result.respondedBy}</div>
                <div className="text-[10px] text-emerald-400 mb-2">{result.respondedDate}</div>
                <p className="text-sm text-emerald-800 leading-relaxed">{result.response}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

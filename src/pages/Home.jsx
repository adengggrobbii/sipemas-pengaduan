import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getComplaints } from "../services/api";
import Dashboard from "../components/Dashboard";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintList from "../components/ComplaintList";
import TrackComplaint from "../components/TrackComplaint";
import ContactInfo from "../components/ContactInfo";
import NewsSection from "../components/NewsSection";

const TABS = [
  { id: "dashboard", label: "Beranda",       icon: "🏠" },
  { id: "form",      label: "Buat Laporan",  icon: "📝" },
  { id: "list",      label: "Daftar Laporan",icon: "📋" },
  { id: "track",     label: "Lacak Laporan", icon: "🔍" },
  { id: "news",      label: "Berita",        icon: "📰" },
  { id: "contact",   label: "Dinas & Kontak",icon: "📞" },
];

export default function Home() {
  const { user, admin, logout, isLoggedIn, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [complaints, setComplaints] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [apiError, setApiError] = useState(false);

  const fetchComplaints = async () => {
    try {
      setLoadingData(true);
      const res = await getComplaints();
      setComplaints(res.data);
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, []);

  const handleNewComplaint = (complaint) => {
    setComplaints((prev) => [complaint, ...prev]);
  };

  const currentSession = user || admin;

  return (
    <div className="min-h-screen selection:bg-blue-200 selection:text-blue-900"
      style={{ background: "linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 50%, #f0fdf4 100%)" }}>

      {/* Decorative blobs */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2" />

      {/* HEADER */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center text-xl shadow shrink-0">🏛️</div>
            <div>
              <h1 className="font-black text-lg text-blue-700 tracking-wide leading-none">SIPEMAS</h1>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">Sistem Pengaduan Masyarakat</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {complaints.length} Laporan
            </span>

            {currentSession ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-right">
                  <div className="text-xs font-bold text-slate-700">{currentSession.name}</div>
                  <div className="text-[10px] text-slate-400">{isAdmin ? `🔐 ${admin.department}` : "👤 Warga"}</div>
                </div>
                {isAdmin && (
                  <Link to="/admin" className="btn-primary text-xs px-3 py-2">Masuk Panel</Link>
                )}
                <button onClick={logout} className="btn-secondary text-xs px-3 py-2">Keluar</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-xs px-4 py-2">Masuk</Link>
                <Link to="/login" className="btn-primary text-xs px-4 py-2">Daftar</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative z-10">

        {/* API Error Banner */}
        {apiError && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <div className="font-bold text-amber-700 text-sm">Server backend belum terhubung</div>
              <div className="text-amber-600 text-xs mt-1">
                Pastikan server backend sudah berjalan di <span className="font-mono">http://localhost:5000</span>.
                Jalankan: <span className="font-mono bg-amber-100 px-1 rounded">cd server && npm install && npm run dev</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <nav className="flex overflow-x-auto gap-2 pb-2 mb-8 scrollbar-none">
          {TABS.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border font-semibold text-sm whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100"
                  : "bg-white/70 border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-white"
              }`}>
              <span>{tab.icon}</span><span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Loading State */}
        {loadingData && activeTab !== "form" && activeTab !== "track" && activeTab !== "contact" ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-slate-400 text-sm font-medium">Memuat data pengaduan...</p>
          </div>
        ) : (
          <>
            {activeTab === "dashboard" && <Dashboard complaints={complaints} setActiveTab={setActiveTab} />}
            {activeTab === "form"      && <ComplaintForm onSubmit={handleNewComplaint} isLoggedIn={isLoggedIn} />}
            {activeTab === "list"      && <ComplaintList complaints={complaints} />}
            {activeTab === "track"     && <TrackComplaint complaints={complaints} />}
            {activeTab === "news"      && <NewsSection />}
            {activeTab === "contact"   && <ContactInfo />}
          </>
        )}
      </main>

      <footer className="text-center py-8 mt-8 border-t border-blue-100 bg-white/50 space-y-2">
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} SIPEMAS — Sistem Pengaduan Masyarakat</p>
        <p className="text-[11px] text-slate-300">Melayani masyarakat dengan transparan, cepat, dan bertanggung jawab.</p>
        <div className="text-[11px]">
          <Link to="/admin" className="text-blue-500 hover:underline font-semibold">🔑 Portal Khusus Petugas (Dinas)</Link>
        </div>
      </footer>
    </div>
  );
}
import { useState, useEffect } from "react";
import { getNews } from "../services/api";

const CATEGORIES = ["Semua", "Kesehatan", "Ekonomi", "Bencana", "Pemerintahan", "Pendidikan", "Infrastruktur", "Sosial", "Lainnya"];

const categoryIcon = { Kesehatan: "🏥", Ekonomi: "📊", Bencana: "🔥", Pemerintahan: "🏛️", Pendidikan: "📚", Infrastruktur: "🏗️", Sosial: "🤝", Lainnya: "📋" };
const categoryColor = { Kesehatan: "bg-emerald-600", Ekonomi: "bg-blue-600", Bencana: "bg-red-600", Pemerintahan: "bg-indigo-600", Pendidikan: "bg-amber-500", Infrastruktur: "bg-slate-600", Sosial: "bg-pink-500", Lainnya: "bg-gray-500" };

const PLACEHOLDER = "https://picsum.photos/seed/default-news/800/450";

export default function NewsSection() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filterCat, setFilterCat] = useState("Semua");

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const res = await getNews();
      setNews(res.data);
    } catch {
      // fallback: no data
    } finally {
      setLoading(false);
    }
  };

  const filtered = filterCat === "Semua" ? news : news.filter((n) => n.category === filterCat);
  const featured = filtered.find((n) => n.isFeatured) || filtered[0];
  const others = filtered.filter((n) => n._id !== featured?._id);

  const formatDate = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-slate-400 text-sm">Memuat berita...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">📰 Berita & Informasi</h2>
          <p className="text-slate-400 text-sm mt-1">Berita terkini seputar Kabupaten <strong>Pringsewu</strong>, Lampung</p>
        </div>
        <button onClick={fetchNews} className="btn-secondary text-xs px-3 py-2 shrink-0">🔄 Perbarui</button>
      </div>

      {/* Category Filter */}
      <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setFilterCat(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition shrink-0 ${filterCat === cat ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-500 border-slate-200 hover:border-blue-300"}`}>
            {cat !== "Semua" && categoryIcon[cat]} {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="soft-card rounded-2xl p-16 text-center">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-slate-400 font-medium">Belum ada berita pada kategori ini.</p>
        </div>
      ) : (
        <>
          {/* FEATURED ARTICLE */}
          {featured && (
            <div onClick={() => setSelected(featured)}
              className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-72 md:h-96 w-full overflow-hidden">
                <img
                  src={featured.image || PLACEHOLDER}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              {/* Featured badge */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  🔥 Utama
                </span>
                <span className={`text-white text-[10px] font-bold px-2.5 py-1 rounded-lg ${categoryColor[featured.category] || "bg-blue-600"}`}>
                  {categoryIcon[featured.category]} {featured.category}
                </span>
              </div>
              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white font-black text-lg md:text-2xl leading-tight mb-2 line-clamp-3 drop-shadow-lg">
                  {featured.title}
                </h3>
                <div className="flex items-center gap-3 text-white/70 text-xs">
                  <span>🏢 {featured.source}</span>
                  <span>•</span>
                  <span>📅 {formatDate(featured.createdAt)}</span>
                </div>
              </div>
            </div>
          )}

          {/* OTHER NEWS GRID */}
          {others.length > 0 && (
            <div>
              <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-600 rounded-full inline-block" />
                Berita Lainnya
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {others.map((item) => (
                  <div key={item._id} onClick={() => setSelected(item)}
                    className="group soft-card rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-200 flex flex-col">
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={item.image || PLACEHOLDER}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.src = PLACEHOLDER; }}
                      />
                      <div className="absolute top-2 left-2">
                        <span className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-md ${categoryColor[item.category] || "bg-blue-600"}`}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="p-4 flex flex-col flex-1">
                      <h4 className="font-bold text-slate-800 text-sm line-clamp-3 leading-snug mb-2 flex-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                        {item.summary}
                      </p>
                      <div className="flex justify-between items-center pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                        <span>📅 {formatDate(item.createdAt)}</span>
                        <span className="text-blue-500 font-semibold">Baca selengkapnya →</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Disclaimer */}
      <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl text-xs text-blue-600 flex gap-2">
        <span className="shrink-0">ℹ️</span>
        <span>Berita bersumber dari media resmi dan instansi pemerintah Kabupaten Pringsewu, Lampung. Dikelola oleh Admin SIPEMAS.</span>
      </div>

      {/* DETAIL MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}>
            {/* Modal image */}
            <div className="relative h-56 overflow-hidden rounded-t-3xl">
              <img
                src={selected.image || PLACEHOLDER}
                alt={selected.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = PLACEHOLDER; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center font-bold transition">
                ✕
              </button>
              <div className="absolute bottom-4 left-4">
                <span className={`text-white text-[11px] font-bold px-2.5 py-1 rounded-lg ${categoryColor[selected.category] || "bg-blue-600"}`}>
                  {categoryIcon[selected.category]} {selected.category}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-black text-slate-800 leading-snug mb-3">{selected.title}</h3>
              <div className="flex flex-wrap gap-3 text-xs text-slate-400 mb-5 pb-4 border-b border-slate-100">
                <span>✍️ {selected.author}</span>
                <span>🏢 {selected.source}</span>
                <span>📅 {formatDate(selected.createdAt)}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{selected.content}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

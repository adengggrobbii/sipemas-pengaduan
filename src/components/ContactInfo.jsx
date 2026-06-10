import { contactList } from "../data/complaintsData";

export default function ContactInfo() {
  return (
    <div className="animate-fade-in space-y-6 max-w-4xl mx-auto">
      <div className="soft-card rounded-3xl p-8 hero-gradient text-white">
        <h3 className="text-2xl font-black mb-2">📞 Dinas & Kontak Terkait</h3>
        <p className="text-blue-100 text-sm">Hubungi instansi berikut secara langsung untuk keadaan darurat atau informasi lebih lanjut.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contactList.map((c, i) => (
          <div key={i} className="soft-card rounded-2xl p-5 flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl shrink-0">{c.icon}</div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-800 text-sm">{c.name}</h4>
              <p className="text-slate-400 text-xs mt-0.5 mb-2">{c.desc}</p>
              <a href={`tel:${c.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition border border-blue-100">
                📱 {c.phone}
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="soft-card rounded-2xl p-6">
        <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">❓ <span>Pertanyaan Umum (FAQ)</span></h4>
        <div className="space-y-4">
          {[
            { q: "Berapa lama laporan saya akan diproses?", a: "Umumnya laporan akan diverifikasi dalam 1x24 jam. Penanganan lapangan dapat memakan waktu 3–14 hari kerja tergantung tingkat urgensi dan kompleksitas masalah." },
            { q: "Apakah saya bisa mengirim laporan secara anonim?", a: "Ya. Anda dapat mencentang opsi 'Anonim' saat mengisi formulir. Identitas Anda akan sepenuhnya dirahasiakan dari publik maupun petugas." },
            { q: "Bagaimana cara memantau perkembangan laporan saya?", a: "Gunakan menu 'Lacak Laporan' dan masukkan nomor tiket yang Anda terima setelah mengirimkan laporan." },
            { q: "Jenis pengaduan apa yang tidak dapat diproses?", a: "Laporan yang bersifat SARA, mengandung hoaks, atau tidak berkaitan dengan pelayanan publik tidak akan dapat diproses." },
          ].map((faq, i) => (
            <div key={i} className="border-l-4 border-blue-200 pl-4 py-1">
              <div className="font-semibold text-slate-700 text-sm mb-1">{faq.q}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

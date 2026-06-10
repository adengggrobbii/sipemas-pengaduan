import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Love() {
    const navigate = useNavigate();

    // 1. MUSIC PLAYER STATE & REF
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const musicUrl = "https://assets.mixkit.co/music/preview/mixkit-romantic-memories-142.mp3"; // Beautiful romantic piano

    // Toggle Play/Pause
    const toggleMusic = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(err => console.log("Play failed: ", err));
        }
        setIsPlaying(!isPlaying);
    };

    // 2. BACKGROUND FLOATING HEARTS SETUP (25 static configurations to prevent heavy calculations)
    const [hearts, setHearts] = useState([]);
    useEffect(() => {
        const heartIcons = ["💖", "❤️", "💕", "💘", "💝", "🌸"];
        const generatedHearts = Array.from({ length: 25 }, (_, i) => ({
            id: i,
            icon: heartIcons[Math.floor(Math.random() * heartIcons.length)],
            left: Math.random() * 100,
            duration: 8 + Math.random() * 10,
            delay: Math.random() * -15, // Negative delay so they are already spread out on load
            drift: -100 + Math.random() * 200,
            rotation: -45 + Math.random() * 90,
            scale: 0.5 + Math.random() * 0.8
        }));
        setHearts(generatedHearts);
    }, []);

    // 3. ANNIVERSARY TIMER (Using January 1, 2025 as default - customizable)
    const anniversaryDate = new Date("2026-06-08T00:00:00");
    const [timeDiff, setTimeDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const updateTimer = () => {
            const now = new Date();
            const difference = now - anniversaryDate;

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            setTimeDiff({ days, hours, minutes, seconds });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    // 4. MEMORIES GALLERY CONFIG
    const images = [
        { src: "/bira1.jpg", title: "Senyum Manismu", desc: "Foto ini selalu berhasil buat hari-hariku jadi cerah kembali. Senyum kamu itu candu banget!" },
        { src: "/bira2.jpg", title: "Momen Ngegemesin", desc: "Setiap ekspresi lucu dan cemberutmu itu malah bikin aku makin sayang sama kamu. Jangan bosen lucu ya!" },
        { src: "/bira3.jpg", title: "Cantik & Anggun", desc: "Anggun, menawan, dan luar biasa. Aku selalu bersyukur bisa memilikimu di hidupku." },
        { src: "/bira4.jpg", title: "Hari Istimewa", desc: "Setiap momen kecil yang kita lalui berdua selalu terasa berharga. Terima kasih selalu ada." },
    ];

    const [activeImgIndex, setActiveImgIndex] = useState(null);

    const handlePrevImage = (e) => {
        e.stopPropagation();
        setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNextImage = (e) => {
        e.stopPropagation();
        setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    // 5. LOVE LETTER POPUP
    const [isOpenLetter, setIsOpenLetter] = useState(false);

    // 6. PLAYFUL Q&A ("Sayang Aku Nggak?")
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0, isMoved: false });
    const [hasSaidYes, setHasSaidYes] = useState(false);
    const [yesConfetti, setYesConfetti] = useState([]);

    const handleNoHover = () => {
        const container = document.getElementById("qa-container");
        if (!container) return;
        const rect = container.getBoundingClientRect();
        // Keep button within the card borders
        const padding = 20;
        const buttonWidth = 100;
        const buttonHeight = 40;
        const newX = padding + Math.random() * (rect.width - buttonWidth - padding * 2);
        const newY = padding + Math.random() * (rect.height - buttonHeight - padding * 2);
        setNoButtonPos({ x: newX, y: newY, isMoved: true });
    };

    const handleYesClick = () => {
        setHasSaidYes(true);
        // Trigger heart rain shower
        const confettiArray = Array.from({ length: 45 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            duration: 1.5 + Math.random() * 2,
            scale: 0.5 + Math.random() * 1
        }));
        setYesConfetti(confettiArray);

        // Reset confetti after a few seconds
        setTimeout(() => {
            setYesConfetti([]);
        }, 3500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-red-100 text-gray-800 font-sans relative overflow-x-hidden pb-16">
            {/* AUDIO HTML ELEMENT */}
            <audio ref={audioRef} src={musicUrl} loop />

            {/* FLOATING MUSIC PLAYER */}
            <button
                onClick={toggleMusic}
                className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-2xl transition duration-300 focus:outline-none flex items-center justify-center glow-pink"
                title="Putar Musik Romantis"
            >
                {isPlaying ? (
                    // Pause Icon & Rotating Music Disk
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold tracking-wider animate-pulse hidden md:inline">Playing</span>
                        <svg className="w-6 h-6 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ animationDuration: '3s' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                    </div>
                ) : (
                    // Play Icon
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold tracking-wider hidden md:inline">Play Music</span>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                )}
            </button>

            {/* BACKGROUND FLOATING HEARTS */}
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="animate-floating-heart text-2xl select-none"
                    style={{
                        "--left": `${heart.left}%`,
                        "--duration": `${heart.duration}s`,
                        "--delay": `${heart.delay}s`,
                        "--drift": `${heart.drift}px`,
                        "--rotation": `${heart.rotation}deg`,
                        "--scale": heart.scale,
                    }}
                >
                    {heart.icon}
                </div>
            ))}

            {/* CONFETTI SHOWER */}
            {yesConfetti.map((c) => (
                <div
                    key={c.id}
                    className="animate-love-confetti text-4xl select-none z-40"
                    style={{
                        "--left": `${c.left}%`,
                        "--duration": `${c.duration}s`,
                        "--scale": c.scale,
                        bottom: '0px'
                    }}
                >
                    ❤️
                </div>
            ))}

            {/* HEADER / NAVIGATION BACK */}
            <div className="max-w-6xl mx-auto px-6 pt-6 flex justify-between items-center relative z-10">
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/60 hover:bg-white/90 text-rose-600 font-semibold shadow-md transition duration-300 text-sm"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Kembali</span>
                </button>
                <div className="text-rose-600 font-bold text-xl flex items-center space-x-1 animate-pulse">
                    <span>❤️</span>
                    <span className="hidden sm:inline">My Princess Bira Ndut</span>
                </div>
            </div>

            {/* HERO SECTION */}
            <div className="max-w-4xl mx-auto px-6 text-center pt-8 md:pt-12 relative z-10 flex flex-col items-center">
                <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-pink-400 rounded-full blur-xl opacity-60 group-hover:opacity-80 transition duration-500"></div>
                    <video
                        src="/video.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full shadow-2xl border-4 border-white relative z-10 hover:scale-105 transition duration-500 cursor-pointer glow-pink"
                        onClick={() => setActiveImgIndex(2)}
                    />
                    <div className="absolute bottom-2 right-2 bg-rose-500 text-white p-2 rounded-full z-20 shadow-lg animate-bounce">
                        💖
                    </div>
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-rose-800 tracking-tight mb-4 drop-shadow-sm">
                    Jawabannya ya kamu, Bira Ndut ❤️
                </h1>

                <p className="text-base md:text-xl text-gray-700 max-w-xl leading-relaxed mb-8 font-medium italic">
                    "Dari sekian banyak orang di dunia ini, cuma kamu yang bisa bikin aku senyum tanpa alasan. Kamu bukan cuma cantik... tapi juga alasan kenapa hari-hariku jadi lebih berwarna ✨"
                </p>

                {/* COUNTDOWN TIMER COMPONENT */}
                <div className="w-full max-w-2xl bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/60 mb-12">
                    <h3 className="text-rose-700 font-bold text-lg mb-4 flex items-center justify-center space-x-2">
                        <svg className="w-5 h-5 animate-pulse text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                        <span>Sudah Sekian Lama Kita Bersama</span>
                        <svg className="w-5 h-5 animate-pulse text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                    </h3>
                    <div className="grid grid-cols-4 gap-2 md:gap-4">
                        <div className="bg-white/80 rounded-xl p-3 shadow-sm border border-pink-100 flex flex-col items-center">
                            <span className="text-2xl md:text-4xl font-extrabold text-rose-600">{timeDiff.days}</span>
                            <span className="text-xs md:text-sm text-gray-500 font-semibold uppercase mt-1">Hari</span>
                        </div>
                        <div className="bg-white/80 rounded-xl p-3 shadow-sm border border-pink-100 flex flex-col items-center">
                            <span className="text-2xl md:text-4xl font-extrabold text-rose-600">{timeDiff.hours}</span>
                            <span className="text-xs md:text-sm text-gray-500 font-semibold uppercase mt-1">Jam</span>
                        </div>
                        <div className="bg-white/80 rounded-xl p-3 shadow-sm border border-pink-100 flex flex-col items-center">
                            <span className="text-2xl md:text-4xl font-extrabold text-rose-600">{timeDiff.minutes}</span>
                            <span className="text-xs md:text-sm text-gray-500 font-semibold uppercase mt-1">Menit</span>
                        </div>
                        <div className="bg-white/80 rounded-xl p-3 shadow-sm border border-pink-100 flex flex-col items-center">
                            <span className="text-2xl md:text-4xl font-extrabold text-rose-600">{timeDiff.seconds}</span>
                            <span className="text-xs md:text-sm text-gray-500 font-semibold uppercase mt-1">Detik</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION: PHOTO GALLERY */}
            <div className="max-w-6xl mx-auto px-6 mb-16 relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-rose-800 mb-2">Galeri Kenangan Kita 📸</h2>
                    <div className="w-24 h-1 bg-rose-400 mx-auto rounded-full"></div>
                    <p className="text-gray-600 text-sm md:text-base mt-2">Klik foto mana pun untuk memperbesar dan melihat pesannya.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            onClick={() => setActiveImgIndex(index)}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-pink-100/50 hover:shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer group"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                                    <span className="text-white text-sm font-semibold flex items-center space-x-1">
                                        <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                        </svg>
                                        <span>Lihat Detail</span>
                                    </span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-rose-700 text-lg mb-1">{img.title}</h3>
                                <p className="text-gray-500 text-sm line-clamp-2">{img.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* LIGHTBOX MODAL */}
            {activeImgIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4"
                    onClick={() => setActiveImgIndex(null)}
                >
                    <button
                        className="absolute top-4 right-4 text-white hover:text-rose-400 p-2 rounded-full focus:outline-none transition"
                        onClick={() => setActiveImgIndex(null)}
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="max-w-4xl w-full flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-2xl relative z-10" onClick={(e) => e.stopPropagation()}>
                        {/* Image side */}
                        <div className="w-full md:w-2/3 h-80 md:h-[500px] bg-black relative flex items-center justify-center">
                            <img
                                src={images[activeImgIndex].src}
                                alt={images[activeImgIndex].title}
                                className="max-w-full max-h-full object-contain"
                            />

                            {/* Navigation inside Lightbox */}
                            <button
                                onClick={handlePrevImage}
                                className="absolute left-4 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={handleNextImage}
                                className="absolute right-4 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* Text side */}
                        <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col justify-center bg-gradient-to-b from-white to-pink-50">
                            <span className="text-rose-500 font-bold text-xs uppercase tracking-wider mb-2">Kenangan #{activeImgIndex + 1}</span>
                            <h3 className="text-2xl font-extrabold text-rose-800 mb-4">{images[activeImgIndex].title}</h3>
                            <p className="text-gray-700 leading-relaxed text-sm md:text-base font-medium">
                                {images[activeImgIndex].desc}
                            </p>
                            <div className="mt-8 flex items-center space-x-2 text-rose-400">
                                <span>💖</span>
                                <span className="text-xs font-bold uppercase tracking-wider">Love You Always</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* SECTION: LOVE LETTER */}
            <div className="max-w-4xl mx-auto px-6 mb-16 relative z-10 flex flex-col items-center">
                <div className="text-center mb-6">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-rose-800 mb-1">Surat Cinta Spesial Untukmu ✉️</h2>
                    <div className="w-16 h-1 bg-rose-400 mx-auto rounded-full"></div>
                </div>

                {!isOpenLetter ? (
                    // Closed Envelope
                    <div
                        onClick={() => setIsOpenLetter(true)}
                        className="w-full max-w-md bg-white/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white hover:scale-105 hover:bg-white/80 hover:shadow-2xl transition duration-500 cursor-pointer flex flex-col items-center group text-center"
                    >
                        <div className="text-6xl mb-4 animate-bounce group-hover:scale-110 transition duration-300">✉️</div>
                        <h3 className="font-bold text-rose-800 text-xl mb-2">Ada satu surat spesial...</h3>
                        <p className="text-gray-600 text-sm">Klik amplop ini untuk membuka dan membaca pesannya.</p>
                    </div>
                ) : (
                    // Opened Letter Sheet
                    <div className="w-full max-w-xl bg-amber-50 rounded-2xl p-8 md:p-10 shadow-2xl border-2 border-amber-100 relative z-10 animate-fade-in">
                        {/* Decorative Tape */}
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-yellow-100/70 border border-yellow-200/50 shadow-sm opacity-90 rotate-2"></div>

                        <div className="flex justify-between items-start mb-6">
                            <span className="text-rose-500 font-semibold text-sm">Untuk Bira Ndut Tercinta,</span>
                            <button
                                onClick={() => setIsOpenLetter(false)}
                                className="text-gray-400 hover:text-rose-600 p-1 font-bold text-sm"
                            >
                                Tutup Surat ✕
                            </button>
                        </div>

                        <div className="text-gray-800 font-serif leading-relaxed text-base md:text-lg space-y-4">
                            <p>Halo pacarku sayang, Bira Ndut.</p>
                            <p>
                                Aku cuma mau nulis surat kecil ini buat ngingetin kamu betapa bersyukurnya aku punya kamu di hidupku. Dari hari pertama kita deket, sampai detik ini, perasaan sayangku ke kamu ga pernah berkurang sedikit pun, malah makin bertambah setiap harinya.
                            </p>
                            <p>
                                Terima kasih ya sudah sabar ngadepin aku, terima kasih buat semua canda tawa, cerita-cerita random kamu, dan semua perhatian manis yang selalu kamu kasih. Setiap kali aku ngerasa capek, ngeliat muka kamu atau denger suara kamu aja udah langsung bikin energiku penuh lagi.
                            </p>
                            <p>
                                Tetep jadi Bira Ndut yang ceria ya, yang ngegemesin, yang suka bikin aku jatuh cinta berkali-kali. Aku janji bakal terus ada di samping kamu, dukung semua mimpi-mimpimu, dan jaga kamu sebisa aku.
                            </p>
                            <p className="text-right font-sans italic font-bold text-rose-700 mt-8">
                                Dari seseorang yang selalu menyayangimu, ❤️
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION: PLAYFUL Q&A */}
            <div className="max-w-2xl mx-auto px-6 relative z-10">
                <div
                    id="qa-container"
                    className="w-full bg-white/40 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/60 text-center relative overflow-hidden min-h-[300px] flex flex-col justify-center items-center"
                >
                    {!hasSaidYes ? (
                        <>
                            <div className="text-5xl mb-4 animate-pulse">🙈</div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-rose-800 mb-6">
                                Pertanyaan Terakhir...<br />Apakah kamu sayang sama aku?
                            </h2>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full relative h-24 sm:h-auto">
                                <button
                                    onClick={handleYesClick}
                                    className="px-8 py-3 text-lg font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-lg hover:scale-105 transition duration-300 w-48 sm:w-auto relative z-10 cursor-pointer"
                                >
                                    SAYANG BANGET! ❤️
                                </button>

                                <button
                                    style={noButtonPos.isMoved ? { position: "absolute", left: `${noButtonPos.x}px`, top: `${noButtonPos.y}px` } : {}}
                                    onMouseEnter={handleNoHover}
                                    onClick={handleNoHover}
                                    className="px-6 py-2.5 text-md font-bold bg-white text-rose-500 border-2 border-rose-200 rounded-full shadow-md transition-all duration-200 w-48 sm:w-auto"
                                >
                                    Nggak 😜
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="animate-scale-up flex flex-col items-center">
                            <div className="text-6xl mb-4">🥰 😘 💖</div>
                            <h2 className="text-3xl font-extrabold text-rose-800 mb-4">
                                Yeaaay! Aku Juga Sayang Banget Sama Kamu!
                            </h2>
                            <p className="text-gray-700 text-lg max-w-md mx-auto italic font-semibold">
                                Makasih yaa sayang udah klik tombolnya! Ga sabar buat lewatin lebih banyak hari-hari bahagia bareng kamu. Mwaaaah! 💋
                            </p>
                            <button
                                onClick={() => setHasSaidYes(false)}
                                className="mt-6 text-xs text-rose-500 hover:underline font-semibold"
                            >
                                Ulangi Pertanyaan
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* FOOTER */}
            <div className="text-center mt-16 text-xs text-rose-600/70 font-semibold tracking-wider relative z-10">
                <p className="flex items-center justify-center space-x-1">
                    <span>Dibuat dengan</span>
                    <span className="text-rose-500 animate-pulse">💖</span>
                    <span>khusus untuk Bira Ndut</span>
                </p>
                <p className="mt-1">© {new Date().getFullYear()} Our Love Story</p>
            </div>
        </div>
    );
}
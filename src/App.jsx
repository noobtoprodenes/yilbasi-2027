import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Clock,
  Gift,
  Sparkles,
  Grid3X3,
  Heart,
  Settings,
  X,
  Send,
  RotateCw,
  Plus,
  CheckCircle2,
  Lightbulb,
  Play,
  Trophy,
  Star,
} from "lucide-react";

const DEFAULT_LETTER = `Geride bıraktığımız yılın en güzel tarafı, her anında senin olmandı. Birlikte güldüğümüz, sustuğumuzda bile anlaştığımız, birbirimize iyi geldiğimiz o anların hepsi kalbimin en güzel yerinde duruyor. Ne kadar zor bir yıl geçirsek de bu yıllar geçecek sevgilim...

2027'ye girerken senden tek dileğim hep böyle yan yana olmamız. Seninle evlenelim güzel sevgilim, en saçma şakalara yine sabaha kadar gülelim ve birbirimizin en güvenli limanı olmaya devam edelim.

İyi ki varsın, iyi ki benimsin. Nice mutlu yıllarımıza...`;

const COUPONS = [
  "İstediğin Yerde Kahve",
  "Film Seçme Hakkı",
  "Bütün Gün Trip Jokeri",
  "Sürpriz Akşam Yemeği",
  "Sarılma + Masaj Hakkı",
  "İstediğin Tatlı Benden",
];

const WHEEL_GRADIENTS = [
  ["#ff3377", "#b8144d"],
  ["#8b5cf6", "#5b21b6"],
  ["#f59e0b", "#b45309"],
  ["#ec4899", "#9d174d"],
  ["#3b82f6", "#1d4ed8"],
  ["#a855f7", "#6b21a8"],
];

const DEFAULT_NOTES = [
  "Sustuğumuzda bile anlaşabildiğimiz anlar en sevdiğim anlar.",
  "2027'de en saçma şakalara yine sabaha kadar gülelim.",
  "Ne kadar zor bir yıl olursa olsun elini hiç bırakmayacağım.",
  "Birlikte kahve içip hiçbir şey yapmadan oturmak bile en güzel plan.",
  "Gülüşün bütün kötü günlerimi bir saniyede sıfırlıyor.",
  "2027 dileğim: Yan yana, huzurlu, daha çok anı biriktirerek...",
  "İyi ki benim en güvenli limanımsın.",
  "Adalar'a bir kez daha gidip denize karşı oturalım.",
  "Mezuniyet fotoğrafındaki o tatlı anı hâlâ gülümsetiyor.",
  "Sana o mavi şeyleri aldığımız gün gibi hep sürprizli olalım.",
  "1 TL muhabbetinin devamı 2027'de gelecek, hazır ol.",
  "Seni her halinle çok seviyorum Minnoş.",
];

const CLEAN_WORDS = [
  { num: 1, dir: "across", row: 0, col: 1, answer: "DECATHLON", clue: "Sana nerede o güzel mavi şeyleri aldık?" },
  { num: 2, dir: "down", row: 0, col: 4, answer: "ADALAR", clue: "Birlikte gittiğimiz bir deniz?" },
  { num: 3, dir: "across", row: 2, col: 1, answer: "CINARCIK", clue: "Enes'e eşofman altı alınan yer?" },
  { num: 4, dir: "down", row: 0, col: 7, answer: "SOL", clue: "Mezuniyet fotoğrafında hangi ayağın kalkık?" },
  { num: 5, dir: "across", row: 4, col: 0, answer: "MCDONALDS", clue: "Yalova'da yazın seni ziyaret ederken buluştuğumuz yer?" },
  { num: 6, dir: "down", row: 4, col: 4, answer: "NOODLE", clue: "1 TL muhabbeti :) nerede yapılmış olabilir?" },
  { num: 7, dir: "across", row: 6, col: 3, answer: "MINNOS", clue: "Mesajlaşırken en sık kullandığımız 'bizim kelimemiz'?" },
  { num: 8, dir: "across", row: 8, col: 5, answer: "SAHIL", clue: "Birlikte ilk flört anlarımızdaki en önemli buluşma yerlerimizden biri?" },
];

function fireConfetti() {
  confetti({
    particleCount: 80,
    spread: 90,
    origin: { y: 0.6 },
    colors: ["#ff4d8d", "#ffc857", "#a855f7", "#ffffff"],
  });
  setTimeout(() => {
    confetti({ particleCount: 50, angle: 60, spread: 65, origin: { x: 0, y: 0.65 } });
    confetti({ particleCount: 50, angle: 120, spread: 65, origin: { x: 1, y: 0.65 } });
  }, 240);
}

export default function App() {
  const [tab, setTab] = useState("countdown");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState(() => {
    try {
      return {
        partner: "Sevgilim",
        sender: "Enes",
        phone: "",
        letter: DEFAULT_LETTER,
        ...JSON.parse(localStorage.getItem("yb_react_settings") || "{}"),
      };
    } catch {
      return { partner: "Sevgilim", sender: "Enes", phone: "", letter: DEFAULT_LETTER };
    }
  });

  const saveSettings = (next) => {
    setSettings(next);
    localStorage.setItem("yb_react_settings", JSON.stringify(next));
    setSettingsOpen(false);
  };

  const navItems = [
    { id: "countdown", label: "Sayaç", icon: Clock },
    { id: "wheel", label: "Çark", icon: Gift },
    { id: "jar", label: "Kavanoz", icon: Sparkles },
    { id: "puzzle", label: "Bulmaca", icon: Grid3X3 },
    { id: "flappy", label: "Oyun", icon: Heart },
  ];

  return (
    <div className="relative min-h-screen pb-28 text-[#faf6ff] overflow-x-hidden">
      {/* Arka plan parıltı katmanı */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-pink-600/20 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      {/* Üst Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-5 py-4 bg-[#090612]/70 backdrop-blur-2xl border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-amber-300 to-pink-500 shadow-[0_0_14px_#ff4d8d]" />
          <span className="font-semibold tracking-wide text-[15px]">2027'ye Birlikte</span>
        </div>
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center transition active:scale-95"
          aria-label="Ayarlar"
        >
          <Settings className="w-4 h-4 text-white/80" />
        </button>
      </header>

      {/* İçerik */}
      <main className="max-w-lg mx-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === "countdown" && <CountdownSection settings={settings} />}
            {tab === "wheel" && <WheelSection settings={settings} />}
            {tab === "jar" && <JarSection />}
            {tab === "puzzle" && <CrosswordSection />}
            {tab === "flappy" && <FlappySection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Alt Menü */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#0b0716]/90 backdrop-blur-2xl border-t border-white/10 px-2 pt-2.5 pb-4">
        <div className="max-w-lg mx-auto grid grid-cols-5 gap-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
                  active ? "text-amber-300" : "text-purple-200/55 hover:text-purple-100/85"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/15 to-white/5 border border-white/15 -z-10"
                  />
                )}
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Ayarlar Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <SettingsModal
            settings={settings}
            onClose={() => setSettingsOpen(false)}
            onSave={saveSettings}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* 1. GERİ SAYIM & SÜRPRİZ KUTUSU */
function CountdownSection({ settings }) {
  const target = useMemo(() => new Date("2027-01-01T00:00:00+03:00").getTime(), []);
  const [diff, setDiff] = useState(Math.max(0, target - Date.now()));
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      const next = Math.max(0, target - Date.now());
      setDiff(next);
      if (next === 0 && !opened) {
        setOpened(true);
        fireConfetti();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [target, opened]);

  const units = [
    { label: "GÜN", val: Math.floor(diff / 86400000) },
    { label: "SAAT", val: Math.floor((diff % 86400000) / 3600000) },
    { label: "DAKİKA", val: Math.floor((diff % 3600000) / 60000) },
    { label: "SANİYE", val: Math.floor((diff % 60000) / 1000) },
  ];

  const handleOpen = () => {
    setOpened(true);
    fireConfetti();
  };

  return (
    <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-b from-[#1f1336]/90 to-[#110a21]/90 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-4">
        <Star className="w-3 h-3 fill-amber-300" />
        Yeni Yıl Sürprizi
      </div>

      <h1 className="font-serif text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-amber-100 to-pink-200 bg-clip-text text-transparent mb-2">
        2027'ye Kalan
      </h1>
      <p className="text-xs text-purple-200/70 mb-7">
        00:00 olduğunda sürpriz mektubun otomatik açılır.
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3 mb-7">
        {units.map((u) => (
          <div
            key={u.label}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/12 via-white/[0.04] to-transparent border border-white/15 py-4 px-1 shadow-inner"
          >
            <motion.div
              key={u.val}
              initial={{ y: -8, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-b from-white to-amber-300 bg-clip-text text-transparent"
            >
              {String(u.val).padStart(2, "0")}
            </motion.div>
            <div className="text-[10px] tracking-widest font-semibold text-purple-200/65 mt-1">
              {u.label}
            </div>
          </div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleOpen}
        className="w-full py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 shadow-[0_12px_32px_rgba(236,72,153,0.4)] flex items-center justify-center gap-2"
      >
        <Gift className="w-5 h-5" />
        Sürprizi Aç / Önizle
      </motion.button>

      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="mt-7 text-left rounded-3xl p-6 bg-gradient-to-br from-pink-500/20 via-purple-500/15 to-amber-400/10 border border-pink-300/40 shadow-[0_16px_40px_rgba(236,72,153,0.18)]"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400 animate-pulse" />
              <h2 className="font-serif text-2xl font-semibold text-amber-100">
                {settings.partner}...
              </h2>
            </div>
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-purple-50/95">
              {settings.letter}
            </p>
            <p className="font-serif text-right text-amber-300 text-xl mt-5">
              — {settings.sender}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 2. KUPON ÇARKI (Karnaval Işıklı SVG) */
function WheelSection({ settings }) {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState(null);
  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("yb_react_coupons") || "[]")
  );

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const extra = 360 * (6 + Math.floor(Math.random() * 3)) + Math.random() * 360;
    const nextAngle = angle + extra;
    setAngle(nextAngle);

    setTimeout(() => {
      setSpinning(false);
      const seg = 360 / COUPONS.length;
      const normalized = (360 - (nextAngle % 360)) % 360;
      const idx = Math.floor(normalized / seg) % COUPONS.length;
      const prize = COUPONS[idx];
      setWon(prize);
      const updated = [prize, ...history].slice(0, 10);
      setHistory(updated);
      localStorage.setItem("yb_react_coupons", JSON.stringify(updated));
      fireConfetti();
    }, 3800);
  };

  const phone = (settings.phone || "").replace(/\D/g, "");
  const waText = encodeURIComponent(
    `2027 Kupon Çarkı'ndan şunu kazandım: "${won}" 🎉 Kullanmak istiyorum!`
  );
  const waUrl = phone ? `https://wa.me/${phone}?text=${waText}` : `https://wa.me/?text=${waText}`;

  const bulbs = Array.from({ length: 18 });

  return (
    <div className="rounded-[30px] bg-gradient-to-b from-[#1f1336]/90 to-[#110a21]/90 backdrop-blur-2xl border border-white/15 p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-3">
        2027 Çekiliş & Kupon
      </span>
      <h2 className="font-serif text-3xl font-bold mb-1.5">Şans Çarkı</h2>
      <p className="text-xs text-purple-200/75 mb-6">
        Çarkı çevir, kazandığın kuponu tek tıkla bana WhatsApp'tan gönder.
      </p>

      <div className="relative w-[308px] h-[308px] mx-auto mb-6 flex items-center justify-center">
        {/* İğne */}
        <motion.div
          animate={spinning ? { rotate: [0, -14, 10, -8, 6, 0] } : { rotate: 0 }}
          transition={spinning ? { repeat: Infinity, duration: 0.25 } : {}}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-0 h-0 border-l-[13px] border-r-[13px] border-t-[24px] border-l-transparent border-r-transparent border-t-amber-300 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]" />
        </motion.div>

        {/* Dış Altın Çerçeve & Işıklar */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/40 via-pink-500/30 to-amber-300/40 p-[9px] shadow-[0_0_50px_rgba(236,72,153,0.3)]">
          <div className="relative w-full h-full rounded-full bg-[#0c0718]">
            {bulbs.map((_, i) => {
              const deg = (i * 360) / bulbs.length;
              return (
                <span
                  key={i}
                  style={{
                    transform: `rotate(${deg}deg) translateY(-149px)`,
                  }}
                  className={`absolute top-1/2 left-1/2 -ml-1 -mt-1 w-2 h-2 rounded-full ${
                    i % 2 === 0 ? "bg-amber-200 shadow-[0_0_8px_#fcd34d]" : "bg-pink-300 shadow-[0_0_8px_#f9a8d4]"
                  } ${spinning ? "animate-ping" : ""}`}
                />
              );
            })}

            <svg
              viewBox="0 0 300 300"
              className="w-full h-full rounded-full"
              style={{
                transform: `rotate(${angle}deg)`,
                transition: spinning ? "transform 3.8s cubic-bezier(0.12, 0.72, 0.1, 1)" : "none",
              }}
            >
              <defs>
                {WHEEL_GRADIENTS.map(([c1, c2], i) => (
                  <linearGradient key={i} id={`wg-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={c1} />
                    <stop offset="100%" stopColor={c2} />
                  </linearGradient>
                ))}
              </defs>
              {COUPONS.map((label, i) => {
                const step = 360 / COUPONS.length;
                const start = ((i * step - 90) * Math.PI) / 180;
                const end = (((i + 1) * step - 90) * Math.PI) / 180;
                const x1 = 150 + 146 * Math.cos(start);
                const y1 = 150 + 146 * Math.sin(start);
                const x2 = 150 + 146 * Math.cos(end);
                const y2 = 150 + 146 * Math.sin(end);
                const midDeg = i * step + step / 2 - 90;
                return (
                  <g key={label}>
                    <path
                      d={`M150,150 L${x1},${y1} A146,146 0 0,1 ${x2},${y2} Z`}
                      fill={`url(#wg-${i % WHEEL_GRADIENTS.length})`}
                      stroke="rgba(9,6,18,0.55)"
                      strokeWidth="2.5"
                    />
                    <text
                      x="150"
                      y="150"
                      fill="#fff"
                      fontSize="11.2"
                      fontWeight="700"
                      textAnchor="end"
                      dominantBaseline="middle"
                      transform={`rotate(${midDeg} 150 150) translate(134 0)`}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="28" fill="#120b24" stroke="#fcd34d" strokeWidth="4" />
              <text x="150" y="152" textAnchor="middle" dominantBaseline="middle" fontSize="15">
                💗
              </text>
            </svg>
          </div>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={spin}
        disabled={spinning}
        className="w-full py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-pink-500 to-amber-400 shadow-[0_12px_28px_rgba(236,72,153,0.35)] disabled:opacity-60 flex items-center justify-center gap-2 transition"
      >
        <RotateCw className={`w-5 h-5 ${spinning ? "animate-spin" : ""}`} />
        {spinning ? "Çevriliyor..." : "Çarkı Çevir"}
      </motion.button>

      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-400/15 to-pink-500/15 border border-amber-300/40"
          >
            <p className="text-[11px] text-amber-200/80 uppercase tracking-widest font-semibold">
              Kazandığın Kupon
            </p>
            <h3 className="text-xl font-bold mt-1 mb-3">{won}</h3>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#25d366] text-[#052e16] font-semibold flex items-center justify-center gap-2 shadow-md"
            >
              <Send className="w-4 h-4" /> WhatsApp'tan Gönder
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 text-left">
        <h4 className="text-[11px] uppercase tracking-widest text-purple-200/55 mb-2 font-semibold">
          Kazanılanlar
        </h4>
        <div className="flex flex-wrap gap-2">
          {history.length ? (
            history.map((h, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1.5 rounded-full bg-white/10 border border-white/10"
              >
                🎟 {h}
              </span>
            ))
          ) : (
            <span className="text-xs text-purple-200/45">Henüz kupon çevirmedin.</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. DİLEK KAVANOZU */
function JarSection() {
  const [note, setNote] = useState("");
  const [shaking, setShaking] = useState(false);
  const [wish, setWish] = useState("");
  const [custom, setCustom] = useState(() =>
    JSON.parse(localStorage.getItem("yb_react_wishes") || "[]")
  );

  const pickNote = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 450);
    const all = [...DEFAULT_NOTES, ...custom];
    setNote(all[Math.floor(Math.random() * all.length)]);
  };

  const addWish = (e) => {
    e.preventDefault();
    const val = wish.trim();
    if (!val) return;
    const next = [val, ...custom];
    setCustom(next);
    localStorage.setItem("yb_react_wishes", JSON.stringify(next));
    setWish("");
    setNote(`Kavanoza eklendi: "${val}"`);
    confetti({ particleCount: 25, spread: 50, origin: { y: 0.55 } });
  };

  return (
    <div className="rounded-[30px] bg-gradient-to-b from-[#1f1336]/90 to-[#110a21]/90 backdrop-blur-2xl border border-white/15 p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-3">
        Dijital Anı & 2027
      </span>
      <h2 className="font-serif text-3xl font-bold mb-1.5">Dilek Kavanozu</h2>
      <p className="text-xs text-purple-200/75 mb-7">
        Parlayan kavanoza dokun, içinden bir anı ya da 2027 dileği süzülsün.
      </p>

      <motion.button
        onClick={pickNote}
        animate={shaking ? { rotate: [0, -9, 9, -6, 6, 0], scale: [1, 1.04, 1] } : {}}
        transition={{ duration: 0.45 }}
        whileTap={{ scale: 0.96 }}
        className="relative mx-auto flex flex-col items-center mb-7"
      >
        <div className="absolute -inset-6 rounded-full bg-amber-300/10 blur-2xl pointer-events-none" />
        {/* Kapak */}
        <div className="relative z-10 w-28 h-6 rounded-t-xl rounded-b-sm bg-gradient-to-r from-[#8f5e24] via-[#ffe08a] to-[#8f5e24] shadow-lg border border-amber-200/40" />
        <div className="w-24 h-2 bg-black/30 -mt-0.5 rounded-b" />
        {/* Cam Gövde */}
        <div className="relative w-44 h-52 rounded-[36px] rounded-b-[48px] border-2 border-white/35 bg-gradient-to-br from-white/25 via-pink-400/10 to-amber-300/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_55px_rgba(255,200,87,0.28),inset_0_0_30px_rgba(255,255,255,0.18)] overflow-hidden">
          {/* Cam parlaması */}
          <div className="absolute top-3 left-3 w-5 h-32 rounded-full bg-white/25 blur-[2px]" />
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2.6 }}
            className="absolute top-7 left-9 text-amber-200 text-lg"
          >
            ✦
          </motion.span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 3.1 }}
            className="absolute top-12 right-8 text-pink-400 text-xl"
          >
            💗
          </motion.span>
          <motion.span
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.9 }}
            className="absolute bottom-8 left-10 text-yellow-200 text-base"
          >
            ★
          </motion.span>
          <span className="relative z-10 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0c0718]/75 border border-amber-300/45 text-amber-200 shadow-lg">
            Dokun ✨
          </span>
        </div>
      </motion.button>

      <AnimatePresence mode="wait">
        {note && (
          <motion.div
            key={note}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-white/12 to-white/5 border border-dashed border-amber-300/60 text-[15px] leading-relaxed shadow-lg"
          >
            “{note}”
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={addWish} className="flex gap-2">
        <input
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="2027 için bir dilek ekle..."
          className="flex-1 rounded-xl bg-white/5 border border-white/15 px-3.5 py-3 text-sm outline-none focus:border-pink-400"
        />
        <button
          type="submit"
          className="px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 font-semibold text-sm flex items-center gap-1 shadow-md"
        >
          <Plus className="w-4 h-4" /> Ekle
        </button>
      </form>

      {custom.length > 0 && (
        <div className="mt-5 text-left">
          <h4 className="text-[11px] uppercase tracking-widest text-purple-200/55 mb-2 font-semibold">
            Eklediğin Dilekler ({custom.length})
          </h4>
          <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
            {custom.map((w, i) => (
              <div key={i} className="text-xs px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                ✦ {w}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 4. GAZETE ÇAPRAZ BULMACASI */
function CrosswordSection() {
  const [selected, setSelected] = useState(CLEAN_WORDS[0]);
  const [grid, setGrid] = useState({});
  const [won, setWon] = useState(false);

  const cells = useMemo(() => {
    const map = {};
    CLEAN_WORDS.forEach((w) => {
      for (let i = 0; i < w.answer.length; i++) {
        const r = w.row + (w.dir === "down" ? i : 0);
        const c = w.col + (w.dir === "across" ? i : 0);
        const key = `${r},${c}`;
        if (!map[key]) map[key] = { r, c, letter: w.answer[i], num: i === 0 ? w.num : null, words: [] };
        else if (i === 0) map[key].num = w.num;
        map[key].words.push(w.num);
      }
    });
    return map;
  }, []);

  const checkWin = (nextGrid) => {
    const allOk = Object.values(cells).every(
      (cell) => (nextGrid[`${cell.r},${cell.c}`] || "") === cell.letter
    );
    if (allOk && !won) {
      setWon(true);
      fireConfetti();
    }
  };

  const handleChange = (key, val) => {
    const ch = val.toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
    const next = { ...grid, [key]: ch };
    setGrid(next);
    checkWin(next);
  };

  const revealHint = () => {
    const next = { ...grid };
    for (let i = 0; i < selected.answer.length; i++) {
      const r = selected.row + (selected.dir === "down" ? i : 0);
      const c = selected.col + (selected.dir === "across" ? i : 0);
      const k = `${r},${c}`;
      if (next[k] !== selected.answer[i]) {
        next[k] = selected.answer[i];
        break;
      }
    }
    setGrid(next);
    checkWin(next);
  };

  return (
    <div className="rounded-[30px] bg-gradient-to-b from-[#1f1336]/90 to-[#110a21]/90 backdrop-blur-2xl border border-white/15 p-5 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-2">
        İkinize Özel
      </span>
      <h2 className="font-serif text-2xl font-bold mb-1">Anı Bulmacası</h2>
      <p className="text-xs text-purple-200/70 mb-4">
        Soruya dokun, kareli alana harfleri yaz (Türkçe harf yerine İngilizce karşılığı kullanılır).
      </p>

      <div className="bg-[#f5f1e6] p-2.5 rounded-2xl shadow-inner inline-grid grid-cols-10 gap-[2px] mx-auto mb-4">
        {Array.from({ length: 100 }).map((_, idx) => {
          const r = Math.floor(idx / 10);
          const c = idx % 10;
          const key = `${r},${c}`;
          const cell = cells[key];
          if (!cell) return <div key={key} className="w-7 h-7 sm:w-8 sm:h-8 bg-[#1f192b] rounded-[3px]" />;
          const isHighlighted = cell.words.includes(selected.num);
          const isCorrect = (grid[key] || "") === cell.letter;
          return (
            <div
              key={key}
              onClick={() => setSelected(CLEAN_WORDS.find((w) => w.num === cell.words[0]))}
              className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-[3px] border ${
                isHighlighted
                  ? "bg-amber-200 border-amber-500"
                  : isCorrect
                  ? "bg-emerald-100 border-emerald-500"
                  : "bg-white border-neutral-400"
              }`}
            >
              {cell.num && (
                <span className="absolute top-[1px] left-[2px] text-[8px] font-bold text-neutral-700 leading-none">
                  {cell.num}
                </span>
              )}
              <input
                value={grid[key] || ""}
                onChange={(e) => handleChange(key, e.target.value)}
                maxLength={1}
                className="w-full h-full bg-transparent text-center font-bold text-sm text-neutral-900 uppercase outline-none pt-1"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2 text-left rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 mb-3">
        <div className="text-xs leading-snug">
          <strong className="text-amber-300">
            {selected.num}. ({selected.dir === "across" ? "Soldan Sağa" : "Yukarıdan Aşağı"}):
          </strong>{" "}
          {selected.clue}
        </div>
        <button
          onClick={revealHint}
          className="shrink-0 px-2.5 py-1.5 rounded-lg bg-amber-400/15 text-amber-300 text-xs font-semibold flex items-center gap-1"
        >
          <Lightbulb className="w-3.5 h-3.5" /> Harf
        </button>
      </div>

      <div className="text-left max-h-48 overflow-y-auto space-y-1.5 pr-1">
        {CLEAN_WORDS.map((w) => (
          <button
            key={w.num}
            onClick={() => setSelected(w)}
            className={`w-full text-left text-xs px-3 py-2 rounded-xl border transition ${
              selected.num === w.num
                ? "bg-amber-400/15 border-amber-300/40 text-amber-100"
                : "bg-white/[0.03] border-white/5 text-purple-200/80 hover:bg-white/10"
            }`}
          >
            <strong>{w.num}.</strong> {w.clue}
          </button>
        ))}
      </div>

      {won && (
        <div className="mt-4 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-sm flex items-center justify-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> Tebrikler Minnoş, hepsini bildin!
        </div>
      )}
    </div>
  );
}

/* 5. FLAPPY KALP OYUNU (Neon + Parıltı İzli) */
function FlappySection() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("yb_react_best") || "0"));
  const stateRef = useRef({
    y: 190,
    vy: 0,
    pipes: [],
    trail: [],
    frame: 0,
    score: 0,
    running: false,
  });

  const start = () => {
    stateRef.current = { y: 190, vy: 0, pipes: [], trail: [], frame: 0, score: 0, running: true };
    setScore(0);
    setStatus("playing");
  };

  const flap = () => {
    if (stateRef.current.running) stateRef.current.vy = -5.9;
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        flap();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (status !== "playing") return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    };

    const loop = () => {
      const s = stateRef.current;
      if (!s.running) return;

      // Gece gökyüzü
      const bg = ctx.createLinearGradient(0, 0, 0, 420);
      bg.addColorStop(0, "#0e0720");
      bg.addColorStop(1, "#2a1245");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 310, 420);

      // Hareketli yıldızlar
      for (let i = 0; i < 24; i++) {
        const sx = (i * 49 - s.frame * (i % 2 === 0 ? 0.45 : 0.9)) % 310;
        const sy = (i * 31) % 390;
        ctx.fillStyle = i % 3 === 0 ? "rgba(253,224,71,0.7)" : "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.arc(sx < 0 ? sx + 310 : sx, sy, i % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      s.vy += 0.32;
      s.y += s.vy;

      // Kalp arkasındaki parıltı izi
      s.trail.push({ x: 80, y: s.y, life: 18 });
      s.trail = s.trail.filter((t) => t.life > 0);
      for (const t of s.trail) {
        t.x -= 2.2;
        t.life--;
        ctx.fillStyle = `rgba(255, 77, 141, ${(t.life / 18) * 0.45})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, (t.life / 18) * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (s.frame % 92 === 0) {
        const gap = 132;
        const top = 48 + Math.random() * (420 - gap - 110);
        s.pipes.push({ x: 310, top, bottom: top + gap, passed: false });
      }

      for (const p of s.pipes) {
        p.x -= 2.3;
        const pg = ctx.createLinearGradient(p.x, 0, p.x + 46, 0);
        pg.addColorStop(0, "#f43f5e");
        pg.addColorStop(0.5, "#ec4899");
        pg.addColorStop(1, "#9333ea");
        ctx.fillStyle = pg;
        roundRect(p.x, -10, 46, p.top + 10, 12);
        roundRect(p.x, p.bottom, 46, 430 - p.bottom, 12);

        // Parlak üst/alt başlık
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        roundRect(p.x - 2, p.top - 10, 50, 10, 5);
        roundRect(p.x - 2, p.bottom, 50, 10, 5);

        if (!p.passed && p.x + 46 < 80) {
          p.passed = true;
          s.score += 1;
          setScore(s.score);
          if (s.score > best) {
            setBest(s.score);
            localStorage.setItem("yb_react_best", String(s.score));
          }
          if (s.score === 10) {
            s.running = false;
            setStatus("won");
            fireConfetti();
            return;
          }
        }

        if (80 + 12 > p.x && 80 - 12 < p.x + 46 && (s.y - 12 < p.top || s.y + 12 > p.bottom)) {
          s.running = false;
          setStatus("over");
          return;
        }
      }

      s.pipes = s.pipes.filter((p) => p.x > -55);
      if (s.y < 0 || s.y > 420) {
        s.running = false;
        setStatus("over");
        return;
      }

      // Kalp karakteri
      ctx.save();
      ctx.translate(80, s.y);
      ctx.rotate(Math.max(-0.4, Math.min(0.45, s.vy * 0.06)));
      ctx.shadowColor = "#ff4d8d";
      ctx.shadowBlur = 16;
      ctx.font = "28px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("💗", 0, 0);
      ctx.restore();

      s.frame++;
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [status, best]);

  return (
    <div className="rounded-[30px] bg-gradient-to-b from-[#1f1336]/90 to-[#110a21]/90 backdrop-blur-2xl border border-white/15 p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-2">
        Mini Oyun
      </span>
      <h2 className="font-serif text-3xl font-bold mb-1">Kalp Uçurma</h2>
      <p className="text-xs text-purple-200/75 mb-4">
        Ekrana dokun veya Boşluk tuşuna bas. <strong>10 engeli</strong> geç, sürpriz açılsın!
      </p>

      <div className="flex justify-around mb-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-sm">
        <span>
          Skor: <strong className="text-amber-300 text-base">{score}</strong>
        </span>
        <span className="flex items-center gap-1">
          <Trophy className="w-4 h-4 text-pink-400" /> Rekor:{" "}
          <strong className="text-base">{best}</strong>
        </span>
      </div>

      <div className="relative inline-block rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
        <canvas
          ref={canvasRef}
          width={310}
          height={420}
          onPointerDown={flap}
          className="block touch-none bg-[#0e0720]"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 bg-[#090612]/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-5">
            <h3 className="font-serif text-2xl font-bold">
              {status === "won"
                ? "🎉 10'u Geçtin!"
                : status === "over"
                ? `Skor: ${score}`
                : "Hazır mısın?"}
            </h3>
            <p className="text-xs text-purple-200/80 max-w-[220px]">
              {status === "won"
                ? "Sürpriz açıldı: 2027'nin en şanslı kalbi hep seninle!"
                : "10 engeli geçersen sürpriz mesaj açılır!"}
            </p>
            <button
              onClick={start}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 font-semibold text-sm flex items-center gap-2 shadow-lg"
            >
              <Play className="w-4 h-4" /> {status === "idle" ? "Başla" : "Tekrar Oyna"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* AYARLAR MODAL */
function SettingsModal({ settings, onClose, onSave }) {
  const [form, setForm] = useState(settings);
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="w-full max-w-md rounded-3xl bg-[#1a1130] border border-white/15 p-5 space-y-3 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold">Kişiselleştir</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <label className="block text-xs text-purple-200/75">
          Hitap / İsim
          <input
            value={form.partner}
            onChange={(e) => setForm({ ...form, partner: e.target.value })}
            className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
          />
        </label>
        <label className="block text-xs text-purple-200/75">
          Senin Adın
          <input
            value={form.sender}
            onChange={(e) => setForm({ ...form, sender: e.target.value })}
            className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
          />
        </label>
        <label className="block text-xs text-purple-200/75">
          WhatsApp Numaran (905xxxxxxxxx)
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="905xxxxxxxxx"
            className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
          />
        </label>
        <label className="block text-xs text-purple-200/75">
          Yeni Yıl Mektubu
          <textarea
            rows={5}
            value={form.letter}
            onChange={(e) => setForm({ ...form, letter: e.target.value })}
            className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
          />
        </label>
        <button
          onClick={() => onSave(form)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 font-semibold text-sm"
        >
          Kaydet
        </button>
      </motion.div>
    </div>
  );
}

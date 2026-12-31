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
} from "lucide-react";

const DEFAULT_LETTER = `Geride bıraktığımız yılın en güzel tarafı, her anında senin olmandı. Birlikte güldüğümüz, sustuğumuzda bile anlaştığımız, birbirimize iyi geldiğimiz o anların hepsi kalbimin en güzel yerinde duruyor. Ne kadar zor bir yıl geçirsek de bu yıllar geçecek sevgilim...

2027'ye girerken senden tek dileğim hep böyle yan yana olmamız. Seninle evlenelim güzel sevgilim, en saçma şakalara yine sabaha kadar gülelim ve birbirimizin en güvenli limanı olmaya devam edelim.

İyi ki varsın, iyi ki benimsin. Nice mutlu yıllarımıza...`;

const COUPONS = [
  "İstediğin Yerde Kahve",
  "Film Seçme Hakkı Sende",
  "Bütün Gün Trip Jokeri",
  "Sürpriz Akşam Yemeği",
  "Sarılma + Masaj Hakkı",
  "İstediğin Tatlı Benden",
];

const WHEEL_COLORS = [
  "#e11d48",
  "#7c3aed",
  "#d97706",
  "#db2777",
  "#2563eb",
  "#9333ea",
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

// Gazete Çapraz Bulmaca verisi (13x12 ızgara)
const CROSSWORD_WORDS = [
  { num: 1, dir: "across", row: 1, col: 1, answer: "DECATHLON", clue: "Sana nerede o güzel mavi şeyleri aldık?" },
  { num: 2, dir: "down", row: 1, col: 4, answer: "ADALAR", clue: "Birlikte gittiğimiz bir deniz?" },
  { num: 3, dir: "across", row: 3, col: 2, answer: "MCDONALDS", clue: "Yalova'da yazın seni ziyaret ederken buluştuğumuz yer?" },
  { num: 4, dir: "down", row: 3, col: 7, answer: "NOODLE", clue: "1 TL muhabbeti :) nerede yapılmış olabilir?" },
  { num: 5, dir: "across", row: 5, col: 0, answer: "CINARCIK", clue: "Enes'e eşofman altı alınan yer?" },
  { num: 6, dir: "down", row: 5, col: 0, answer: "SOL", clue: "Mezuniyet fotoğrafında hangi ayağın kalkık? (Yön)", altCol: 11, altRow: 1 },
  { num: 7, dir: "across", row: 7, col: 3, answer: "MINNOS", clue: "Mesajlaşırken en sık kullandığımız 'bizim kelimemiz'?" },
  { num: 8, dir: "across", row: 9, col: 4, answer: "SAHIL", clue: "İlk flört anlarımızdaki en önemli buluşma yerlerimizden biri?" },
];

// Temiz, çakışmasız 12x12 bulmaca koordinatları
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
  confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 }, colors: ["#ff4d8d", "#ffc857", "#a855f7", "#ffffff"] });
  setTimeout(() => {
    confetti({ particleCount: 45, angle: 60, spread: 60, origin: { x: 0, y: 0.65 } });
    confetti({ particleCount: 45, angle: 120, spread: 60, origin: { x: 1, y: 0.65 } });
  }, 250);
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
    <div className="min-h-screen pb-28 text-[#faf6ff]">
      {/* Üst Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-5 py-4 bg-[#090612]/70 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-amber-300 to-pink-500 shadow-[0_0_12px_#ff4d8d]" />
          <span className="font-semibold tracking-wide text-[15px]">2027'ye Birlikte</span>
        </div>
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition"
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
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22 }}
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
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#0b0716]/90 backdrop-blur-xl border-t border-white/10 px-2 pt-2.5 pb-4">
        <div className="max-w-lg mx-auto grid grid-cols-5 gap-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
                  active ? "text-amber-300" : "text-purple-200/55 hover:text-purple-100/80"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-white/10 border border-white/10 -z-10"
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
    { label: "Gün", val: Math.floor(diff / 86400000) },
    { label: "Saat", val: Math.floor((diff % 86400000) / 3600000) },
    { label: "Dakika", val: Math.floor((diff % 3600000) / 60000) },
    { label: "Saniye", val: Math.floor((diff % 60000) / 1000) },
  ];

  const handleOpen = () => {
    setOpened(true);
    fireConfetti();
  };

  return (
    <div className="rounded-3xl bg-[#18102a]/75 backdrop-blur-xl border border-white/10 p-6 text-center shadow-2xl">
      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-3">
        Yeni Yıl Sürprizi
      </span>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-6">2027'ye Kalan</h1>

      <div className="grid grid-cols-4 gap-2.5 mb-6">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 py-3.5 px-1"
          >
            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-br from-white to-amber-300 bg-clip-text text-transparent">
              {String(u.val).padStart(2, "0")}
            </div>
            <div className="text-[11px] text-purple-200/70 mt-0.5">{u.label}</div>
          </div>
        ))}
      </div>

      <button
        onClick={handleOpen}
        className="w-full py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 shadow-lg shadow-pink-500/25 hover:brightness-110 active:scale-[0.98] transition flex items-center justify-center gap-2"
      >
        <Gift className="w-5 h-5" />
        Sürprizi Aç / Önizle
      </button>

      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-left rounded-2xl p-5 bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-amber-400/10 border border-pink-400/35"
          >
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400 animate-pulse" />
              <h2 className="font-serif text-xl font-semibold">{settings.partner}...</h2>
            </div>
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-purple-50/95">
              {settings.letter}
            </p>
            <p className="font-serif text-right text-amber-300 text-lg mt-4">
              — {settings.sender}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 2. KUPON ÇARKI */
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
    const extra = 360 * (5 + Math.floor(Math.random() * 3)) + Math.random() * 360;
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
    }, 3600);
  };

  const phone = (settings.phone || "").replace(/\D/g, "");
  const waText = encodeURIComponent(
    `2027 Kupon Çarkı'ndan şunu kazandım: "${won}" 🎉 Kullanmak istiyorum!`
  );
  const waUrl = phone ? `https://wa.me/${phone}?text=${waText}` : `https://wa.me/?text=${waText}`;

  return (
    <div className="rounded-3xl bg-[#18102a]/75 backdrop-blur-xl border border-white/10 p-6 text-center shadow-2xl">
      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-3">
        2027 Çekiliş & Kupon
      </span>
      <h2 className="font-serif text-3xl font-bold mb-2">Şans Çarkı</h2>
      <p className="text-sm text-purple-200/75 mb-5">
        Çarkı çevir, kazandığın kuponu tek tıkla WhatsApp'tan bana gönder.
      </p>

      <div className="relative w-[290px] h-[290px] mx-auto mb-6">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[22px] border-l-transparent border-r-transparent border-t-amber-300 drop-shadow-lg" />
        <svg
          viewBox="0 0 300 300"
          className="w-full h-full rounded-full shadow-[0_0_0_6px_rgba(255,255,255,0.08),0_20px_45px_rgba(225,29,72,0.28)]"
          style={{
            transform: `rotate(${angle}deg)`,
            transition: spinning ? "transform 3.6s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {COUPONS.map((label, i) => {
            const step = 360 / COUPONS.length;
            const start = ((i * step - 90) * Math.PI) / 180;
            const end = (((i + 1) * step - 90) * Math.PI) / 180;
            const x1 = 150 + 148 * Math.cos(start);
            const y1 = 150 + 148 * Math.sin(start);
            const x2 = 150 + 148 * Math.cos(end);
            const y2 = 150 + 148 * Math.sin(end);
            const midDeg = i * step + step / 2 - 90;
            return (
              <g key={label}>
                <path
                  d={`M150,150 L${x1},${y1} A148,148 0 0,1 ${x2},${y2} Z`}
                  fill={WHEEL_COLORS[i % WHEEL_COLORS.length]}
                  stroke="#090612"
                  strokeWidth="2"
                />
                <text
                  x="150"
                  y="150"
                  fill="#fff"
                  fontSize="11"
                  fontWeight="600"
                  textAnchor="end"
                  dominantBaseline="middle"
                  transform={`rotate(${midDeg} 150 150) translate(134 0)`}
                >
                  {label}
                </text>
              </g>
            );
          })}
          <circle cx="150" cy="150" r="22" fill="#0f0a1d" stroke="#ffc857" strokeWidth="3" />
        </svg>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="w-full py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-pink-500 to-amber-400 shadow-lg shadow-pink-500/25 disabled:opacity-60 flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        <RotateCw className={`w-5 h-5 ${spinning ? "animate-spin" : ""}`} />
        {spinning ? "Çevriliyor..." : "Çarkı Çevir"}
      </button>

      {won && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-5 p-4 rounded-2xl bg-amber-400/10 border border-amber-300/35"
        >
          <p className="text-xs text-purple-200/75 uppercase tracking-wider">Kazandığın Kupon</p>
          <h3 className="text-lg font-bold mt-1 mb-3">{won}</h3>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-[#25d366] text-[#052e16] font-semibold flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> WhatsApp'tan Gönder
          </a>
        </motion.div>
      )}

      <div className="mt-6 text-left">
        <h4 className="text-xs uppercase tracking-wider text-purple-200/60 mb-2">Kazanılanlar</h4>
        <div className="flex flex-wrap gap-2">
          {history.length ? (
            history.map((h, i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                🎟 {h}
              </span>
            ))
          ) : (
            <span className="text-xs text-purple-200/50">Henüz kupon çevirmedin.</span>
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
    const next = [...custom, val];
    setCustom(next);
    localStorage.setItem("yb_react_wishes", JSON.stringify(next));
    setWish("");
    setNote(`Kavanoza eklendi: "${val}"`);
  };

  return (
    <div className="rounded-3xl bg-[#18102a]/75 backdrop-blur-xl border border-white/10 p-6 text-center shadow-2xl">
      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-3">
        Dijital Anı & 2027
      </span>
      <h2 className="font-serif text-3xl font-bold mb-2">Dilek Kavanozu</h2>
      <p className="text-sm text-purple-200/75 mb-6">
        Kavanoza dokun, içinden bir anı veya 2027 dileği çıksın.
      </p>

      <motion.button
        onClick={pickNote}
        animate={shaking ? { rotate: [0, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        whileTap={{ scale: 0.96 }}
        className="mx-auto flex flex-col items-center mb-6"
      >
        <div className="w-24 h-5 rounded-t-lg rounded-b bg-gradient-to-r from-amber-700 via-amber-200 to-amber-700 shadow-md" />
        <div className="relative w-40 h-48 rounded-[32px] rounded-b-[44px] border-2 border-white/30 bg-gradient-to-br from-white/25 via-pink-500/10 to-amber-400/15 flex items-center justify-center shadow-[0_0_45px_rgba(255,200,87,0.22)]">
          <Sparkles className="w-5 h-5 text-amber-300 absolute top-5 left-6 animate-pulse" />
          <Heart className="w-5 h-5 text-pink-400 fill-pink-400 absolute top-8 right-6 animate-bounce" />
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#090612]/70 border border-amber-300/40 text-amber-200">
            Dokun ✨
          </span>
        </div>
      </motion.button>

      <AnimatePresence mode="wait">
        {note && (
          <motion.div
            key={note}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-5 p-4 rounded-2xl bg-white/10 border border-dashed border-amber-300/50 text-[15px] leading-relaxed"
          >
            {note}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={addWish} className="flex gap-2">
        <input
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="2027 için bir dilek ekle..."
          className="flex-1 rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-pink-400"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 font-medium text-sm flex items-center gap-1"
        >
          <Plus className="w-4 h-4" /> Ekle
        </button>
      </form>
    </div>
  );
}

/* 4. GAZETE ÇAPRAZ BULMACASI */
function CrosswordSection() {
  const [selected, setSelected] = useState(CLEAN_WORDS[0]);
  const [grid, setGrid] = useState({});
  const [won, setWon] = useState(false);

  // 10x10 ızgara haritası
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
    <div className="rounded-3xl bg-[#18102a]/75 backdrop-blur-xl border border-white/10 p-5 text-center shadow-2xl">
      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-2">
        İkinize Özel
      </span>
      <h2 className="font-serif text-2xl font-bold mb-1">Anı Bulmacası</h2>
      <p className="text-xs text-purple-200/70 mb-4">Soruya dokun, kareli alana harfleri yaz (Türkçe harf yerine İngilizce karşılığı kullanılır).</p>

      {/* Gazete Izgarası */}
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
                isHighlighted ? "bg-amber-200 border-amber-500" : isCorrect ? "bg-emerald-100 border-emerald-500" : "bg-white border-neutral-400"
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

      {/* Aktif İpucu */}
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

      {/* Tüm Sorular */}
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

/* 5. FLAPPY KALP OYUNU */
function FlappySection() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | playing | over | won
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("yb_react_best") || "0"));
  const stateRef = useRef({ y: 180, vy: 0, pipes: [], frame: 0, score: 0, running: false });

  const start = () => {
    stateRef.current = { y: 180, vy: 0, pipes: [], frame: 0, score: 0, running: true };
    setScore(0);
    setStatus("playing");
  };

  const flap = () => {
    if (stateRef.current.running) stateRef.current.vy = -6.0;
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

    const loop = () => {
      const s = stateRef.current;
      if (!s.running) return;

      // Arka plan + yıldızlar
      const grad = ctx.createLinearGradient(0, 0, 0, 400);
      grad.addColorStop(0, "#120924");
      grad.addColorStop(1, "#2c1347");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 300, 400);

      ctx.fillStyle = "rgba(255,255,255,0.45)";
      for (let i = 0; i < 18; i++) {
        const sx = (i * 53 - s.frame * 0.4) % 300;
        const sy = (i * 37) % 380;
        ctx.fillRect(sx < 0 ? sx + 300 : sx, sy, 2, 2);
      }

      s.vy += 0.34;
      s.y += s.vy;

      if (s.frame % 90 === 0) {
        const gap = 128;
        const top = 46 + Math.random() * (400 - gap - 100);
        s.pipes.push({ x: 300, top, bottom: top + gap, passed: false });
      }

      for (const p of s.pipes) {
        p.x -= 2.3;
        const pGrad = ctx.createLinearGradient(p.x, 0, p.x + 42, 0);
        pGrad.addColorStop(0, "#ec4899");
        pGrad.addColorStop(1, "#a855f7");
        ctx.fillStyle = pGrad;
        ctx.fillRect(p.x, 0, 42, p.top);
        ctx.fillRect(p.x, p.bottom, 42, 400 - p.bottom);

        if (!p.passed && p.x + 42 < 78) {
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

        if (78 + 12 > p.x && 78 - 12 < p.x + 42 && (s.y - 12 < p.top || s.y + 12 > p.bottom)) {
          s.running = false;
          setStatus("over");
          return;
        }
      }

      s.pipes = s.pipes.filter((p) => p.x > -50);
      if (s.y < 0 || s.y > 400) {
        s.running = false;
        setStatus("over");
        return;
      }

      ctx.font = "26px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("💗", 78, s.y);

      s.frame++;
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [status, best]);

  return (
    <div className="rounded-3xl bg-[#18102a]/75 backdrop-blur-xl border border-white/10 p-6 text-center shadow-2xl">
      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-amber-400/10 border border-amber-300/30 text-amber-300 mb-2">
        Mini Oyun
      </span>
      <h2 className="font-serif text-3xl font-bold mb-1">Kalp Uçurma</h2>
      <p className="text-xs text-purple-200/75 mb-4">
        Ekrana dokun veya Boşluk tuşuna bas. <strong>10 engeli</strong> geç, sürpriz açılsın!
      </p>

      <div className="flex justify-around mb-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
        <span>Skor: <strong className="text-amber-300">{score}</strong></span>
        <span className="flex items-center gap-1"><Trophy className="w-4 h-4 text-pink-400" /> Rekor: <strong>{best}</strong></span>
      </div>

      <div className="relative inline-block rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
        <canvas
          ref={canvasRef}
          width={300}
          height={400}
          onPointerDown={flap}
          className="block touch-none bg-[#120924]"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 bg-[#090612]/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-5">
            <h3 className="font-serif text-2xl font-bold">
              {status === "won" ? "🎉 10'u Geçtin!" : status === "over" ? `Skor: ${score}` : "Hazır mısın?"}
            </h3>
            <p className="text-xs text-purple-200/80">
              {status === "won"
                ? "Sürpriz açıldı: 2027'nin en şanslı kalbi hep seninle!"
                : "10 engeli geçersen sürpriz mesaj açılır!"}
            </p>
            <button
              onClick={start}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 font-semibold text-sm flex items-center gap-2"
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
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="w-full max-w-md rounded-3xl bg-[#1a1130] border border-white/15 p-5 space-y-3 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold">Kişiselleştir</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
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

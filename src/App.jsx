import React, { useState, useEffect, useRef } from "react";
import {
  Clock, X, Check, ChevronRight, ChevronLeft, RotateCcw, Award, AlertTriangle,
  Home, BarChart3, Settings, Flame, Target, ListChecks, Signpost,
  Shuffle, BookOpen, User, Sparkles, Infinity as InfinityIcon, TrendingUp,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Namuna savollar
// ---------------------------------------------------------------------------

const QUESTIONS = [
  {
    id: 1,
    text: "Siz to'g'riga harakatlanyapsiz. Chorrahada kimga yo'l berishingiz kerak?",
    visual: "intersection",
    intersection: { yourDirection: "up" },
    options: ["O'ngdan kelayotgan sariq mashinaga", "Chapdan kelayotgan ko'k mashinaga", "Hech kimga, men asosiy yo'ldaman"],
    correct: 0,
    explain: "Teng ahamiyatli yo'llar kesishgan chorrahada o'ngdan kelayotgan transportga yo'l berish kerak.",
  },
  {
    id: 2,
    text: "Ushbu yo'l belgisi nimani bildiradi?",
    visual: "sign",
    signType: "warning",
    signIcon: "children",
    options: ["Bolalar muassasasiga yaqinlashyapsiz, ehtiyot bo'ling", "Piyodalar o'tish joyi taqiqlangan", "Maktab tugadi"],
    correct: 0,
    explain: "Ogohlantiruvchi uchburchak belgi bolalar chiqib qolishi mumkinligi haqida ogohlantiradi.",
  },
  {
    id: 3,
    text: "Chapga burilmoqchisiz. Qarama-qarshi tomondan to'g'riga kelayotgan mashina bor. Nima qilasiz?",
    visual: "intersection",
    intersection: { yourDirection: "left-turn" },
    options: ["Birinchi bo'lib burilib olaman", "Qarama-qarshidan kelayotgan transportga yo'l beraman", "Signal berib o'taman"],
    correct: 1,
    explain: "Chapga burilishda qarama-qarshi tomondan to'g'riga yoki o'ngga ketayotgan transportga yo'l berish shart.",
  },
  {
    id: 4,
    text: "Ushbu belgi qanday cheklov qo'yadi?",
    visual: "sign",
    signType: "prohibition",
    signIcon: "no-entry",
    options: ["Faqat yuk mashinalariga kirish taqiqlangan", "Barcha transport vositalarining kirishi taqiqlangan", "Faqat mototsikllarga taqiqlangan"],
    correct: 1,
    explain: "Qizil doiradagi oq to'rtburchak — barcha transport vositalarining kirishi taqiqlanganligini bildiradi.",
  },
  {
    id: 5,
    text: "Aholi punktida ruxsat etilgan maksimal tezlik qancha?",
    visual: null,
    options: ["50 km/soat", "70 km/soat", "90 km/soat"],
    correct: 1,
    explain: "Aholi punktlarida transport vositalarining tezligi soatiga 70 km dan oshmasligi kerak.",
  },
];

const WEEKDAYS = ["D", "S", "C", "P", "J", "S", "Y"];

// ---------------------------------------------------------------------------
// Vizual komponentlar
// ---------------------------------------------------------------------------

function IntersectionDiagram({ config }) {
  const rot = { up: 0, "left-turn": -90, right: 90 };
  return (
    <div className="bg-slate-100 rounded-xl p-4 flex justify-center">
      <svg viewBox="0 0 240 240" className="w-56 h-56">
        <rect x="90" y="0" width="60" height="240" fill="#4b5563" />
        <rect x="0" y="90" width="240" height="60" fill="#4b5563" />
        <line x1="120" y1="0" x2="120" y2="90" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
        <line x1="120" y1="150" x2="120" y2="240" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
        <line x1="0" y1="120" x2="90" y2="120" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
        <line x1="150" y1="120" x2="240" y2="120" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
        <rect x="185" y="105" width="26" height="14" rx="2" fill="#94a3b8" />
        <rect x="30" y="105" width="26" height="14" rx="2" fill="#94a3b8" />
        <g transform={`translate(120,205) rotate(${rot[config.yourDirection] || 0})`}>
          <rect x="-10" y="-16" width="20" height="32" rx="4" fill="#dc2626" />
          <rect x="-7" y="-11" width="14" height="8" rx="1" fill="#fecaca" />
        </g>
        {config.yourDirection === "left-turn" ? (
          <path d="M120,180 L120,155 Q120,145 110,145 L95,145" stroke="#16a34a" strokeWidth="4" fill="none" markerEnd="url(#arrowhead2)" />
        ) : (
          <line x1="120" y1="180" x2="120" y2="150" stroke="#16a34a" strokeWidth="4" markerEnd="url(#arrowhead2)" />
        )}
        <defs>
          <marker id="arrowhead2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#16a34a" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

function RoadSign({ type, icon }) {
  if (type === "warning") {
    return (
      <div className="bg-slate-100 rounded-xl p-6 flex justify-center">
        <svg viewBox="0 0 120 120" className="w-32 h-32">
          <polygon points="60,10 110,100 10,100" fill="white" stroke="#dc2626" strokeWidth="7" strokeLinejoin="round" />
          {icon === "children" && (
            <g stroke="#1f2937" strokeWidth="3" fill="none" strokeLinecap="round">
              <circle cx="48" cy="55" r="6" fill="#1f2937" stroke="none" />
              <path d="M48,63 L48,78 M40,70 L56,70 M48,78 L42,90 M48,78 L54,90" />
              <circle cx="72" cy="60" r="5" fill="#1f2937" stroke="none" />
              <path d="M72,67 L72,80 M66,73 L78,73 M72,80 L67,90 M72,80 L77,90" />
            </g>
          )}
        </svg>
      </div>
    );
  }
  return (
    <div className="bg-slate-100 rounded-xl p-6 flex justify-center">
      <svg viewBox="0 0 120 120" className="w-32 h-32">
        <circle cx="60" cy="60" r="52" fill="#dc2626" />
        {icon === "no-entry" && <rect x="30" y="50" width="60" height="20" rx="3" fill="white" />}
      </svg>
    </div>
  );
}

function ProgressBar({ value, colorClass = "bg-blue-950" }) {
  return (
    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${colorClass} rounded-full transition-all`} style={{ width: `${value}%` }} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Asosiy ilova
// ---------------------------------------------------------------------------

const EXAM_TIME = 20 * 60;
const MAX_MISTAKES = 2;

const MODES = [
  { key: "daily", label: "Kunlik mashq", sub: "Savol sonini tanlang", icon: BookOpen },
  { key: "tickets", label: "Biletlar", sub: "7 ta bilet, 0%", icon: ListChecks },
  { key: "signs", label: "Yo'l belgilari", sub: "Barcha belgilarni o'rganing", icon: Signpost },
  { key: "mistakes", label: "Xatolar bilan ishlash", sub: "Xato qilingan savollar", icon: RotateCcw },
  { key: "random", label: "Chalg'ituvchi testlar", sub: "Eng ko'p xato qilinadigan", icon: Shuffle },
];

const PREMIUM_PERKS = [
  { icon: InfinityIcon, text: "Barcha 61 bilet — cheklovsiz" },
  { icon: Award, text: "Cheklovsiz rasmiy imtihon" },
  { icon: TrendingUp, text: "Shaxsiy zaif tomonlar tahlili" },
  { icon: BarChart3, text: "Kengaytirilgan statistika" },
];

const PLANS = [
  { key: "14d", label: "14 kunlik", price: "25 000", perDay: "1 786", badge: null },
  { key: "30d", label: "30 kunlik", price: "40 000", perDay: "1 333", badge: "Eng foydali" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [userName] = useState(() => {
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    return tgUser?.first_name || "Foydalanuvchi";
  });
  const [screen, setScreen] = useState("dashboard");
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongIds, setWrongIds] = useState([]);
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [failReason, setFailReason] = useState(null);
  const [streakDay] = useState(3);
  const [selectedPlan, setSelectedPlan] = useState("30d");
  const timerRef = useRef(null);

  useEffect(() => {
    if (screen === "question") {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setFailReason("time");
            setScreen("result");
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [screen]);

  function startExam() {
    setScreen("question");
    setQIndex(0);
    setSelected(null);
    setAnswered(false);
    setCorrectCount(0);
    setWrongIds([]);
    setTimeLeft(EXAM_TIME);
    setFailReason(null);
  }

  function selectAnswer(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const q = QUESTIONS[qIndex];
    if (idx === q.correct) {
      setCorrectCount((c) => c + 1);
    } else {
      const newWrong = [...wrongIds, q.id];
      setWrongIds(newWrong);
      if (newWrong.length > MAX_MISTAKES) {
        clearInterval(timerRef.current);
        setTimeout(() => {
          setFailReason("mistakes");
          setScreen("result");
        }, 900);
      }
    }
  }

  function nextQuestion() {
    if (qIndex + 1 >= QUESTIONS.length) {
      clearInterval(timerRef.current);
      setFailReason("completed");
      setScreen("result");
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  }

  function backHome() {
    setScreen("dashboard");
    setTab("home");
  }

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  const q = QUESTIONS[qIndex];
  const passed = failReason === "completed" && wrongIds.length <= MAX_MISTAKES;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col" style={{ minHeight: "100vh" }}>
      <div className="flex-1 overflow-y-auto">
          {screen === "dashboard" && tab === "home" && (
            <div>
              <div className="bg-blue-950 text-white px-6 pt-7 pb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-300 text-xs">Xush kelibsiz,</p>
                    <h1 className="text-xl font-bold flex items-center gap-1.5">
                      {userName} <span className="text-yellow-400 text-base">&#9889;</span>
                    </h1>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center">
                    <User size={18} className="text-blue-300" />
                  </div>
                </div>

                <div className="bg-blue-900/60 rounded-2xl px-4 py-3.5 mt-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs text-blue-200 font-medium flex items-center gap-1">
                      <Flame size={13} className="text-orange-400" /> Shu hafta
                    </span>
                    <span className="text-xs text-blue-300">3/7 kun</span>
                  </div>
                  <div className="flex justify-between">
                    {WEEKDAYS.map((d, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-medium ${
                            i <= streakDay ? "bg-teal-400 text-blue-950" : "bg-blue-800 text-blue-400"
                          }`}
                        >
                          {i <= streakDay ? <Check size={13} /> : ""}
                        </div>
                        <span className="text-[10px] text-blue-400">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 -mt-3 relative z-10">
                <button
                  onClick={startExam}
                  className="w-full bg-red-600 text-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-lg shadow-red-600/20 active:scale-[0.98] transition"
                >
                  <div className="text-left">
                    <p className="font-semibold text-base">Rasmiy imtihonni boshlash</p>
                    <p className="text-red-100 text-xs mt-0.5">{QUESTIONS.length} savol &bull; 20 daqiqa</p>
                  </div>
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="px-5 pt-5">
                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">0%</p>
                    <p className="text-[10px] text-slate-400">tayyorgarlik</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">0%</p>
                    <p className="text-[10px] text-slate-400">o'tish ehtimoli</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">35</p>
                    <p className="text-[10px] text-slate-400">jami savol</p>
                  </div>
                </div>

                <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-3">Mashq rejimlari</p>
                <div className="grid grid-cols-2 gap-2.5 pb-6">
                  {MODES.map((m) => (
                    <button
                      key={m.key}
                      onClick={m.key === "daily" || m.key === "tickets" ? startExam : undefined}
                      className="bg-slate-50 rounded-xl p-3 text-left active:scale-[0.97] transition"
                    >
                      <m.icon size={17} className="text-blue-950 mb-2" />
                      <p className="text-[13px] font-medium text-slate-900 leading-tight">{m.label}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{m.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {screen === "dashboard" && tab === "stats" && (
            <div className="px-5 pt-6 pb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Statistika</h2>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-slate-50 rounded-xl p-3.5">
                  <Target size={16} className="text-blue-950 mb-1.5" />
                  <p className="text-xl font-bold text-slate-900">50%</p>
                  <p className="text-[11px] text-slate-400">aniqlik</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3.5">
                  <Flame size={16} className="text-orange-500 mb-1.5" />
                  <p className="text-xl font-bold text-slate-900">3 kun</p>
                  <p className="text-[11px] text-slate-400">ketma-ketlik</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3.5">
                  <ListChecks size={16} className="text-blue-950 mb-1.5" />
                  <p className="text-xl font-bold text-slate-900">35</p>
                  <p className="text-[11px] text-slate-400">yechilgan</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3.5">
                  <Award size={16} className="text-blue-950 mb-1.5" />
                  <p className="text-xl font-bold text-slate-900">0</p>
                  <p className="text-[11px] text-slate-400">tugallangan</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-slate-900 mb-3.5">Imtihonga tayyorgarlik</p>
                <div className="space-y-3">
                  {[
                    ["O'tish ehtimoli", 42],
                    ["O'rganilgan savollar", 35],
                    ["O'zlashtirish sifati", 50],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">{label}</span>
                        <span className="font-medium text-slate-800">{val}%</span>
                      </div>
                      <ProgressBar value={val} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {screen === "dashboard" && tab === "settings" && (
            <div className="px-5 pt-6 pb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Sozlamalar</h2>
              <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-blue-950 text-white flex items-center justify-center font-semibold">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{userName}</p>
                  <p className="text-xs text-slate-400">Telegram profili</p>
                </div>
              </div>

              <button
                onClick={() => setScreen("premium")}
                className="w-full bg-amber-400 rounded-xl px-4 py-3.5 flex items-center justify-between mb-4 active:scale-[0.98] transition"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles size={18} className="text-amber-800" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-amber-900">Premium</p>
                    <p className="text-[11px] text-amber-800">Cheklovsiz imkoniyatlarni oching</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-amber-800" />
              </button>

              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {[
                  ["Til", "O'zbekcha"],
                  ["Mavzu", "Och rang"],
                  ["Shrift o'lchami", "O'rta"],
                  ["Bildirishnomalar", "Yoqilgan"],
                ].map(([label, val]) => (
                  <div key={label} className="px-4 py-3 flex items-center justify-between text-sm bg-white">
                    <span className="text-slate-700">{label}</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      {val} <ChevronRight size={14} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {screen === "question" && q && (
            <div>
              <div className="bg-blue-950 text-white px-5 pt-5 pb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-blue-200">Savol {qIndex + 1}/{QUESTIONS.length}</span>
                  <div className="flex items-center gap-1.5 bg-blue-900 rounded-full px-3 py-1">
                    <Clock size={13} />
                    <span className="text-sm font-mono font-semibold tabular-nums">{minutes}:{seconds}</span>
                  </div>
                </div>
                <ProgressBar value={(qIndex / QUESTIONS.length) * 100} colorClass="bg-white" />
                <div className="flex gap-1.5 mt-3">
                  {Array.from({ length: MAX_MISTAKES + 1 }).map((_, i) => (
                    <div key={i} className={`w-2 h-2 rounded-full ${i < wrongIds.length ? "bg-red-400" : "bg-blue-800"}`} />
                  ))}
                  <span className="text-xs text-blue-300 ml-1">xatolar</span>
                </div>
              </div>

              <div className="px-5 pt-5">
                {q.visual === "intersection" && <IntersectionDiagram config={q.intersection} />}
                {q.visual === "sign" && <RoadSign type={q.signType} icon={q.signIcon} />}
                <p className="text-slate-900 font-medium text-[15px] leading-snug mt-4 mb-4">{q.text}</p>

                <div className="space-y-2.5 pb-6">
                  {q.options.map((opt, idx) => {
                    let style = "border-slate-200 bg-white";
                    if (answered) {
                      if (idx === q.correct) style = "border-green-500 bg-green-50";
                      else if (idx === selected) style = "border-red-500 bg-red-50";
                      else style = "border-slate-100 bg-white opacity-50";
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => selectAnswer(idx)}
                        disabled={answered}
                        className={`w-full text-left border-2 rounded-xl px-4 py-3 text-sm text-slate-800 flex items-center justify-between transition ${style}`}
                      >
                        <span>{opt}</span>
                        {answered && idx === q.correct && <Check size={18} className="text-green-600 shrink-0 ml-2" />}
                        {answered && idx === selected && idx !== q.correct && <X size={18} className="text-red-600 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="pb-5">
                    <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4">
                      <p className="text-xs text-slate-500 leading-relaxed">{q.explain}</p>
                    </div>
                    <button onClick={nextQuestion} className="w-full bg-blue-950 text-white rounded-xl py-3.5 font-medium text-sm active:scale-[0.98] transition">
                      {qIndex + 1 >= QUESTIONS.length ? "Yakunlash" : "Keyingi savol"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {screen === "premium" && (
            <div>
              <div className="bg-slate-950 text-white px-5 pt-5 pb-7">
                <button onClick={() => setScreen("dashboard")} className="flex items-center gap-1 text-slate-400 text-sm mb-5">
                  <ChevronLeft size={16} /> Orqaga
                </button>
                <div className="w-12 h-12 rounded-2xl bg-amber-400 flex items-center justify-center mb-4">
                  <Sparkles size={22} className="text-amber-900" />
                </div>
                <h2 className="text-xl font-bold mb-1">Premium imkoniyatlar</h2>
                <p className="text-slate-400 text-sm">O'zingizga mos tarifni tanlang</p>
              </div>

              <div className="px-5 -mt-3 relative z-10">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-5">
                  {PREMIUM_PERKS.map((p, i) => (
                    <div key={i} className={`flex items-center gap-3 py-2.5 ${i !== 0 ? "border-t border-slate-100" : ""}`}>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <p.icon size={15} className="text-blue-950" />
                      </div>
                      <span className="text-sm text-slate-700">{p.text}</span>
                    </div>
                  ))}
                </div>

                <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-2.5">Muddatni tanlang</p>
                <div className="space-y-2.5 mb-6">
                  {PLANS.map((plan) => (
                    <button
                      key={plan.key}
                      onClick={() => setSelectedPlan(plan.key)}
                      className={`w-full rounded-xl px-4 py-3.5 flex items-center justify-between border-2 transition ${
                        selectedPlan === plan.key ? "border-blue-950 bg-blue-50" : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="text-left flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selectedPlan === plan.key ? "border-blue-950" : "border-slate-300"
                          }`}
                        >
                          {selectedPlan === plan.key && <div className="w-2 h-2 rounded-full bg-blue-950" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-slate-900">{plan.label}</span>
                            {plan.badge && (
                              <span className="text-[10px] font-medium bg-blue-950 text-white px-1.5 py-0.5 rounded">{plan.badge}</span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">kuniga {plan.perDay} so'm</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-slate-900">{plan.price} so'm</span>
                    </button>
                  ))}
                </div>

                <button className="w-full bg-blue-950 text-white rounded-xl py-3.5 font-medium text-sm active:scale-[0.98] transition mb-6">
                  Tarifni faollashtirish
                </button>
              </div>
            </div>
          )}

          {screen === "result" && (
            <div className="px-6 py-8">
              <div className="flex flex-col items-center text-center mb-6">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${passed ? "bg-green-100" : "bg-red-100"}`}>
                  {passed ? <Award size={30} className="text-green-600" /> : <X size={30} className="text-red-600" />}
                </div>
                <h2 className="text-xl font-bold text-slate-900">{passed ? "Imtihon topshirildi!" : "Imtihon topshirilmadi"}</h2>
                <p className="text-slate-400 text-sm mt-1">
                  {failReason === "time" && "Vaqt tugadi"}
                  {failReason === "mistakes" && "Ruxsat etilgan xatolar sonidan oshdingiz"}
                  {failReason === "completed" && (passed ? "Barcha shartlar bajarildi" : "Xatolar ko'p bo'ldi")}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6">
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-slate-900">{correctCount}</p>
                  <p className="text-[11px] text-slate-400">to'g'ri</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-slate-900">{wrongIds.length}</p>
                  <p className="text-[11px] text-slate-400">xato</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-slate-900">
                    {String(Math.floor((EXAM_TIME - timeLeft) / 60)).padStart(2, "0")}:{String((EXAM_TIME - timeLeft) % 60).padStart(2, "0")}
                  </p>
                  <p className="text-[11px] text-slate-400">vaqt</p>
                </div>
              </div>

              <button onClick={startExam} className="w-full bg-blue-950 text-white rounded-xl py-3.5 font-medium text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition mb-2.5">
                <RotateCcw size={16} />
                Qayta boshlash
              </button>
              <button onClick={backHome} className="w-full border border-slate-200 text-slate-700 rounded-xl py-3.5 font-medium text-sm active:scale-[0.98] transition">
                Bosh sahifaga qaytish
              </button>
            </div>
          )}
        </div>

        {screen === "dashboard" && (
          <div className="border-t border-slate-100 flex bg-white">
            {[
              { key: "home", label: "O'rganish", icon: Home },
              { key: "stats", label: "Statistika", icon: BarChart3 },
              { key: "settings", label: "Sozlamalar", icon: Settings },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-1 flex flex-col items-center gap-1 py-2.5 ${tab === t.key ? "text-blue-950" : "text-slate-350"}`}
              >
                <t.icon size={19} strokeWidth={tab === t.key ? 2.4 : 1.8} className={tab === t.key ? "" : "text-slate-400"} />
                <span className={`text-[10.5px] ${tab === t.key ? "font-semibold" : "text-slate-400"}`}>{t.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
  );
}
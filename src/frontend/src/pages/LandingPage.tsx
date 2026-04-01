import { useEffect, useRef, useState } from "react";

type SpotStatus = "free" | "occupied" | "reserved";
type GateStatus = "open" | "closed" | "heavy";

const translations: Record<string, Record<string, string>> = {
  en: {
    hero_title: "Park Smarter,",
    hero_title2: "Move Faster.",
    hero_subtitle:
      "Real-time availability, seamless booking, and intelligent management for modern urban infrastructure.",
    book_now: "Book a Spot",
    view_demo: "Explore Demo",
    solutions_title: "Industry Solutions",
    parking_grid_title: "Live Parking Availability",
    language_label: "EN",
    traffic_title: "Traffic Flow Dashboard",
    utilities_title: "Utilities & Features",
  },
  hi: {
    hero_title: "स्मार्ट पार्किंग,",
    hero_title2: "तेज़ आवागमन।",
    hero_subtitle:
      "रियल-टाइम उपलब्धता, आसान बुकिंग और आधुनिक बुनियादी ढांचे के लिए बुद्धिमान प्रबंधन।",
    book_now: "अभी बुक करें",
    view_demo: "डेमो देखें",
    solutions_title: "उद्योग समाधान",
    parking_grid_title: "लाइव पार्किंग उपलब्धता",
    language_label: "हिन्दी",
    traffic_title: "यातायात प्रवाह डैशबोर्ड",
    utilities_title: "उपयोगिताएँ",
  },
  ta: {
    hero_title: "ஸ்மார்ட் பார்க்கிங்,",
    hero_title2: "வேகமான பயணம்.",
    hero_subtitle:
      "நிகழ்நேர கிடைக்கும் தன்மை, தடையற்ற முன்பதிவு மற்றும் நவீன நகர்ப்புற உள்கட்டமைப்பிற்கான நுண்ணிய மேலாண்மை.",
    book_now: "இடம் பதிவு செய்",
    view_demo: "டெமோ பார்க்க",
    solutions_title: "தொழில் தீர்வுகள்",
    parking_grid_title: "நேரடி பார்க்கிங் கிடைக்கும் தன்மை",
    language_label: "தமிழ்",
    traffic_title: "போக்குவரத்து டாஷ்போர்டு",
    utilities_title: "பயன்பாடுகள்",
  },
  mr: {
    hero_title: "स्मार्ट पार्किंग,",
    hero_title2: "जलद प्रवास।",
    hero_subtitle:
      "रिअल-टाइम उपलब्धता, निर्बाध बुकिंग आणि आधुनिक शहरी पायाभूत सुविधांसाठी बुद्धिमान व्यवस्थापन.",
    book_now: "जागा बुक करा",
    view_demo: "डेमो पहा",
    solutions_title: "उद्योग उपाय",
    parking_grid_title: "थेट पार्किंग उपलब्धता",
    language_label: "मराठी",
    traffic_title: "वाहतूक प्रवाह डॅशबोर्ड",
    utilities_title: "उपयुक्तता",
  },
};

const langKeys = ["en", "hi", "ta", "mr"];

const industries = [
  {
    icon: "fa-building",
    name: "Hotels",
    tagline: "Premium guest experience",
    details:
      "SmartPark transforms hotel parking with dedicated valet integration, guest pre-booking, and license plate recognition (ANPR). Our system reduces lobby congestion by 60%, offers dynamic pricing for guests vs. public, and integrates with hotel PMS for seamless billing.",
  },
  {
    icon: "fa-hospital",
    name: "Hospitals",
    tagline: "Priority access for patients",
    details:
      "Hospital parking requires sensitive management. SmartPark provides priority zones for ambulances and emergency vehicles, accessibility spots with automated guidance, and visitor time-limit enforcement. Real-time capacity alerts reduce staff stress.",
  },
  {
    icon: "fa-shop",
    name: "Shopping Malls",
    tagline: "Maximize shopper dwell time",
    details:
      "SmartPark's mall solution offers floor-by-floor live capacity maps, loyalty-linked parking credits, and integration with POS systems for validation. EV charging bays with tenant billing and event day surge pricing.",
  },
  {
    icon: "fa-plane",
    name: "Airports",
    tagline: "Efficient traveler flow",
    details:
      "Airport parking demands scale, security, and reliability. SmartPark handles multi-terminal guidance, short-stay vs. long-stay dynamic routing, flight-integrated departure alerts, and prepaid booking via mobile.",
  },
  {
    icon: "fa-briefcase",
    name: "Offices",
    tagline: "Smart employee allocation",
    details:
      "Corporate campuses benefit from SmartPark's employee permit system, hot-desking for hybrid workers, and EV charging allocation. Integrate with HR tools to auto-assign based on role or shift.",
  },
  {
    icon: "fa-stadium",
    name: "Stadiums",
    tagline: "Handle event-day surges",
    details:
      "Events bring thousands of vehicles simultaneously. SmartPark's stadium module handles pre-event booking bursts, zone-based entry management, and post-event batch exits with intelligent light-controlled exit sequencing.",
  },
];

function genSpots(
  prefix: string,
  count: number,
): { id: string; status: SpotStatus }[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}${i + 1}`,
    status:
      Math.random() < 0.5
        ? "free"
        : Math.random() < 0.7
          ? "occupied"
          : "reserved",
  }));
}

const initialPremium = genSpots("P", 12);
const initialBudget = genSpots("B", 16);
const gateNames = [
  "Gate A",
  "Gate B",
  "Gate C",
  "Main Entry",
  "Exit 1",
  "Exit 2",
  "VIP Lane",
  "Barrier 1",
];
const gateStatusList: GateStatus[] = [
  "open",
  "open",
  "heavy",
  "open",
  "open",
  "closed",
  "open",
  "heavy",
];

interface ChatMsg {
  role: "user" | "bot";
  text: string;
}

function getBotResponse(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("booking") || m.includes("book"))
    return "I can help with bookings! Visit our Booking page to reserve a spot instantly.";
  if (
    m.includes("price") ||
    m.includes("pricing") ||
    m.includes("cost") ||
    m.includes("rate")
  )
    return "Base rates: ₹70 per 30 min, ₹100 per hour. EV charging adds ₹25. Long stay discounts available!";
  if (m.includes("cancel"))
    return "To cancel, go to Account page → Active Sessions → Cancel & Refund. Refund is instant.";
  if (m.includes("refund"))
    return "Refunds are processed instantly to your wallet balance. No waiting period.";
  if (m.includes("ev") || m.includes("electric") || m.includes("charging"))
    return "EV charging spots are available! Use the EV filter in our Booking page to find compatible slots.";
  if (m.includes("support") || m.includes("help") || m.includes("assist"))
    return "How can I help? Ask about booking, pricing, EV, or cancellation. Support: support@parkwise.in";
  return "I didn't catch that. Try asking about booking, pricing, EV charging, or cancellations.";
}

const marqueeItems = [
  { icon: "🟢", text: "2,847 spots available" },
  { icon: "🏙️", text: "18 cities covered" },
  { icon: "📅", text: "12,400+ daily bookings" },
  { icon: "⚡", text: "340 EV chargers" },
  { icon: "★", text: "4.9 / 5 rating" },
  { icon: "🛡️", text: "ANPR secured" },
  { icon: "💳", text: "Instant refunds" },
  { icon: "🚀", text: "50ms avg response" },
];

export default function LandingPage({ onBook }: { onBook: () => void }) {
  const [lang, setLang] = useState(0);
  const [premium, setPremium] = useState(initialPremium);
  const [budget, setBudget] = useState(initialBudget);
  const [gates, setGates] = useState(
    gateNames.map((name, i) => ({
      name,
      status: gateStatusList[i] as GateStatus,
    })),
  );
  const [gateUpdated, setGateUpdated] = useState(new Date());
  const [modalIndustry, setModalIndustry] = useState<
    (typeof industries)[0] | null
  >(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsgs, setChatMsgs] = useState<ChatMsg[]>([
    {
      role: "bot",
      text: "Hi! I'm ParkBot 🤖 Ask me about bookings, pricing, EV charging, or cancellations.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [pinStatus, setPinStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );

  const t = (key: string) => translations[langKeys[lang]][key] ?? key;

  useEffect(() => {
    const interval = setInterval(() => {
      const statuses: SpotStatus[] = ["free", "occupied", "reserved"];
      setPremium((prev) => {
        const next = [...prev];
        for (const i of Array.from({ length: 2 }, () =>
          Math.floor(Math.random() * prev.length),
        )) {
          next[i] = {
            ...next[i],
            status: statuses[Math.floor(Math.random() * 3)],
          };
        }
        return next;
      });
      setBudget((prev) => {
        const next = [...prev];
        for (const i of Array.from({ length: 3 }, () =>
          Math.floor(Math.random() * prev.length),
        )) {
          next[i] = {
            ...next[i],
            status: statuses[Math.floor(Math.random() * 3)],
          };
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const gStatuses: GateStatus[] = ["open", "closed", "heavy"];
      setGates((prev) => {
        const next = [...prev];
        for (const i of [
          Math.floor(Math.random() * prev.length),
          Math.floor(Math.random() * prev.length),
        ]) {
          next[i] = {
            ...next[i],
            status: gStatuses[Math.floor(Math.random() * 3)],
          };
        }
        return next;
      });
      setGateUpdated(new Date());
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (chatOpen) chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMsgs, chatOpen]);

  function sendChat() {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMsgs((prev) => [...prev, { role: "user", text: userMsg }]);
    setTimeout(() => {
      setChatMsgs((prev) => [
        ...prev,
        { role: "bot", text: getBotResponse(userMsg) },
      ]);
    }, 500);
  }

  function pinLocation() {
    setPinStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setPinStatus("success");
      },
      () => setPinStatus("error"),
    );
  }

  const freeP = premium.filter((s) => s.status === "free").length;
  const freeB = budget.filter((s) => s.status === "free").length;

  const spotColor = (s: SpotStatus) =>
    s === "free"
      ? "bg-emerald-500 text-white"
      : s === "occupied"
        ? "bg-red-500 text-white"
        : "bg-amber-400 text-black";

  const spotGlow = (s: SpotStatus) =>
    s === "free"
      ? "hover:shadow-[0_0_12px_rgba(34,197,94,0.6)] cursor-pointer"
      : s === "occupied"
        ? ""
        : "hover:shadow-[0_0_12px_rgba(251,191,36,0.5)] cursor-pointer";

  const gateColor = (s: GateStatus) =>
    s === "open" ? "#22c55e" : s === "closed" ? "#ef4444" : "#f59e0b";
  const gateLabel = (s: GateStatus) =>
    s === "open" ? "Open" : s === "closed" ? "Closed" : "Heavy";

  const marqueeContent = [...marqueeItems, ...marqueeItems];

  return (
    <div className="min-h-screen bg-[#0b0f1e]">
      {/* Language Toggle */}
      <div className="fixed top-20 right-4 z-40">
        <button
          type="button"
          onClick={() => setLang((prev) => (prev + 1) % langKeys.length)}
          className="bg-white/5 border border-white/10 text-[#22d3ee] px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
        >
          <i className="fa-solid fa-language mr-1" />
          {t("language_label")}
        </button>
      </div>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-28 pb-20 px-4 sm:px-6">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 10% 50%, rgba(34,211,238,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 85% 30%, rgba(251,191,36,0.05) 0%, transparent 55%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="animate-fadeUp">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-[#22d3ee] mb-6">
              <span className="pulse-dot" />
              Live — 2,400+ Spots Available Now
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-none mb-2">
              {t("hero_title")}
            </h1>
            <h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-none mb-6"
              style={{ color: "#22d3ee" }}
            >
              {t("hero_title2")}
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              {t("hero_subtitle")}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBook}
                className="px-7 py-3.5 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0f1e] font-bold text-base rounded-full transition-all shadow-cyan hover:scale-105"
              >
                <i className="fa-solid fa-calendar-check mr-2" />
                {t("book_now")}
              </button>
              <a
                href="#solutions"
                className="px-7 py-3.5 border border-amber-400/50 text-amber-400 font-semibold text-base rounded-full hover:bg-amber-400/10 transition-all"
              >
                <i className="fa-solid fa-compass mr-2" />
                {t("view_demo")}
              </a>
            </div>
          </div>

          {/* Right: Grid widget */}
          <div
            className="sp-card p-6 relative"
            style={{ boxShadow: "0 0 40px rgba(34,211,238,0.08)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="pulse-dot" />
                <span className="text-sm font-semibold text-white">
                  Live Grid — Premium Zone
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {freeP}/{premium.length} available
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2 mb-5">
              {premium.map((spot) => (
                <div
                  key={spot.id}
                  className={`${spotColor(spot.status)} ${spotGlow(spot.status)} rounded-lg p-1.5 text-center text-[10px] font-bold transition-all duration-500`}
                >
                  {spot.id}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 font-medium">
                Budget Zone
              </span>
              <span className="text-xs text-slate-500">
                {freeB}/{budget.length} available
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {budget.map((spot) => (
                <div
                  key={spot.id}
                  className={`${spotColor(spot.status)} ${spotGlow(spot.status)} rounded-md p-1 text-center text-[9px] font-bold transition-all duration-500`}
                >
                  {spot.id}
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-4 pt-4 border-t border-white/5">
              {[
                ["#22c55e", "Free"],
                ["#ef4444", "Occupied"],
                ["#fbbf24", "Reserved"],
              ].map(([c, l]) => (
                <div key={l} className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: c }}
                  />
                  <span className="text-xs text-slate-400">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE TICKER ── */}
      <div
        className="overflow-hidden border-y border-white/5 py-3"
        style={{ background: "rgba(34,211,238,0.03)" }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {marqueeContent.map((item, i) => (
            <span
              key={`${item.text}-${i}`}
              className="inline-flex items-center gap-2 mx-8 text-sm text-slate-400"
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
              <span className="text-white/10 ml-4">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["2,400+", "Spots Managed", "#22d3ee"],
            ["18", "Cities Active", "#fbbf24"],
            ["98%", "Uptime SLA", "#22c55e"],
            ["50ms", "Avg Response", "#a78bfa"],
          ].map(([val, label, color]) => (
            <div key={label}>
              <div
                className="font-display text-4xl font-extrabold mb-1"
                style={{ color }}
              >
                {val}
              </div>
              <div className="text-sm text-slate-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE PARKING FULL GRID ── */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="pulse-dot" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t("parking_grid_title")}
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="sp-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">
                <i className="fa-solid fa-star text-amber-400 mr-2" />
                Premium Zone
              </h3>
              <span className="text-xs text-slate-400">
                {freeP}/{premium.length} Free
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {premium.map((spot) => (
                <div
                  key={spot.id}
                  className={`${spotColor(spot.status)} ${spotGlow(spot.status)} rounded-lg p-2 text-center text-xs font-bold transition-all duration-500`}
                >
                  {spot.id}
                </div>
              ))}
            </div>
          </div>
          <div className="sp-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">
                <i className="fa-solid fa-tag text-[#22d3ee] mr-2" />
                Budget Zone
              </h3>
              <span className="text-xs text-slate-400">
                {freeB}/{budget.length} Free
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {budget.map((spot) => (
                <div
                  key={spot.id}
                  className={`${spotColor(spot.status)} ${spotGlow(spot.status)} rounded-lg p-2 text-center text-xs font-bold transition-all duration-500`}
                >
                  {spot.id}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRAFFIC FLOW ── */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h2 className="font-display text-2xl font-bold text-white">
            {t("traffic_title")}
          </h2>
          <span className="text-xs text-slate-500">
            Updated: {gateUpdated.toLocaleTimeString()}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {gates.map((gate) => (
            <div
              key={gate.name}
              className="sp-card p-4 flex items-center gap-3"
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-colors duration-700"
                style={{
                  backgroundColor: gateColor(gate.status),
                  boxShadow: `0 0 8px ${gateColor(gate.status)}`,
                }}
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  {gate.name}
                </div>
                <div
                  className="text-xs"
                  style={{ color: gateColor(gate.status) }}
                >
                  {gateLabel(gate.status)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INDUSTRY SOLUTIONS ── */}
      <section id="solutions" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
          {t("solutions_title")}
        </h2>
        <p className="text-slate-400 mb-10">
          Tailored parking management for every vertical.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind) => (
            <button
              type="button"
              key={ind.name}
              onClick={() => setModalIndustry(ind)}
              className="sp-card p-6 text-left hover:border-[#22d3ee]/30 hover:bg-white/[0.02] transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#22d3ee]/10 transition-colors">
                <i className={`fa-solid ${ind.icon} text-[#22d3ee] text-lg`} />
              </div>
              <h3 className="font-semibold text-white mb-1">{ind.name}</h3>
              <p className="text-sm text-slate-400 mb-3">{ind.tagline}</p>
              <span className="text-[#22d3ee] text-sm font-medium">
                Learn More <i className="fa-solid fa-arrow-right ml-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ── UTILITIES ── */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-10">
          {t("utilities_title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="sp-card p-6">
            <h3 className="text-base font-semibold text-white mb-2">
              <i className="fa-solid fa-map-pin text-red-400 mr-2" />
              Pin Vehicle Location
            </h3>
            <p className="text-sm text-slate-400 mb-5">
              Capture your current GPS coordinates to remember where you parked.
            </p>
            <button
              type="button"
              onClick={pinLocation}
              disabled={pinStatus === "loading"}
              className="px-5 py-2.5 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0f1e] rounded-full font-bold text-sm transition-all disabled:opacity-50 shadow-cyan"
            >
              {pinStatus === "loading" ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin mr-2" />
                  Getting location...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-location-crosshairs mr-2" />
                  Pin My Location
                </>
              )}
            </button>
            {pinStatus === "success" && coords && (
              <div className="mt-4 p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20 animate-fadeIn">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-2">
                  <i className="fa-solid fa-check-circle" /> Location pinned at{" "}
                  {new Date().toLocaleTimeString()}
                </div>
                <div className="text-xs text-slate-400">
                  Lat:{" "}
                  <span className="text-white font-mono">
                    {coords.lat.toFixed(6)}
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  Lng:{" "}
                  <span className="text-white font-mono">
                    {coords.lng.toFixed(6)}
                  </span>
                </div>
              </div>
            )}
            {pinStatus === "error" && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400 animate-fadeIn">
                <i className="fa-solid fa-triangle-exclamation mr-2" />
                Location access denied. Please enable GPS.
              </div>
            )}
          </div>
          <div className="space-y-4">
            {[
              {
                icon: "fa-bolt",
                color: "text-amber-400",
                title: "EV Charging Available",
                desc: "Filter EV-capable slots while booking. Charging included at ₹25 add-on.",
              },
              {
                icon: "fa-shield-halved",
                color: "text-emerald-400",
                title: "ANPR Security",
                desc: "Automatic license plate recognition for seamless access and enhanced security.",
              },
              {
                icon: "fa-mobile-screen",
                color: "text-[#22d3ee]",
                title: "Digital Pass",
                desc: "Get a QR-code pass instantly after booking. No paper tickets needed.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="sp-card p-4 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className={`fa-solid ${item.icon} ${item.color}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-10 px-4 sm:px-6 text-center text-slate-600 text-sm">
        <div className="mb-2 font-display font-bold text-white text-lg">
          <span className="text-[#22d3ee]">Park</span>Wise
        </div>
        <p>
          © {new Date().getFullYear()} ParkWise Technologies. All rights
          reserved.
        </p>
      </footer>

      {/* ── INDUSTRY MODAL ── */}
      {modalIndustry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setModalIndustry(null)}
          onKeyDown={(e) => e.key === "Escape" && setModalIndustry(null)}
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <div
            className="relative sp-card p-8 max-w-lg w-full animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalIndustry(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <i className="fa-solid fa-xmark text-lg" />
            </button>
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
              <i
                className={`fa-solid ${modalIndustry.icon} text-[#22d3ee] text-xl`}
              />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-1">
              {modalIndustry.name}
            </h3>
            <p className="text-[#22d3ee] text-sm mb-4">
              {modalIndustry.tagline}
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              {modalIndustry.details}
            </p>
          </div>
        </div>
      )}

      {/* ── PARKBOT FAB ── */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {chatOpen && (
          <div
            className="w-80 sp-card flex flex-col shadow-2xl animate-fadeIn"
            style={{ height: "440px" }}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#22d3ee] flex items-center justify-center">
                  <i className="fa-solid fa-robot text-[#0b0f1e] text-sm" />
                </div>
                <div>
                  <div className="text-white text-sm font-bold">ParkBot</div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                    <span className="text-xs text-slate-400">Online</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMsgs.map((msg, i) => (
                <div
                  key={`${msg.role}-${i}-${msg.text.slice(0, 8)}`}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#22d3ee] text-[#0b0f1e] font-medium"
                        : "bg-white/5 text-slate-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="p-3 border-t border-white/5 flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendChat()}
                placeholder="Ask anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22d3ee]/40"
              />
              <button
                type="button"
                onClick={sendChat}
                className="w-9 h-9 bg-[#22d3ee] rounded-full flex items-center justify-center text-[#0b0f1e] hover:bg-[#06b6d4] transition-colors flex-shrink-0"
              >
                <i className="fa-solid fa-paper-plane text-sm" />
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-[#22d3ee] hover:bg-[#06b6d4] rounded-full flex items-center justify-center shadow-cyan transition-all hover:scale-110"
        >
          <i
            className={`fa-solid ${chatOpen ? "fa-xmark" : "fa-comment-dots"} text-[#0b0f1e] text-xl`}
          />
        </button>
      </div>
    </div>
  );
}

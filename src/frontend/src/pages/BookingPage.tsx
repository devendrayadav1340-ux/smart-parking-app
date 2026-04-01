import { useState } from "react";

const venues: Record<
  string,
  Record<string, { name: string; address: string; rating: number }[]>
> = {
  Mumbai: {
    Mall: [
      {
        name: "Phoenix Palladium",
        address: "462, Senapati Bapat Marg, Lower Parel",
        rating: 4.7,
      },
      {
        name: "Infiniti Mall",
        address: "New Link Rd, Oshiwara, Andheri West",
        rating: 4.5,
      },
      { name: "R City Mall", address: "LBS Marg, Ghatkopar West", rating: 4.4 },
    ],
    Hospital: [
      {
        name: "Kokilaben Dhirubhai Ambani Hospital",
        address: "Rao Saheb Achutrao Patwardhan Marg, Four Bunglows",
        rating: 4.8,
      },
      {
        name: "Lilavati Hospital",
        address: "A-791, Bandra Reclamation, Bandra West",
        rating: 4.7,
      },
      {
        name: "Jaslok Hospital",
        address: "15, Dr Deshmukh Marg, Pedder Road",
        rating: 4.6,
      },
    ],
    Hotel: [
      {
        name: "The Taj Mahal Palace",
        address: "Apollo Bunder, Colaba",
        rating: 4.9,
      },
      { name: "Trident Nariman Point", address: "Nariman Point", rating: 4.7 },
      {
        name: "ITC Grand Central",
        address: "Dr Babasaheb Ambedkar Rd, Parel",
        rating: 4.6,
      },
    ],
    Airport: [
      {
        name: "CSIA Terminal 2",
        address: "Chhatrapati Shivaji Maharaj Intl Airport",
        rating: 4.5,
      },
      {
        name: "CSIA Terminal 1",
        address: "Santacruz Airport, Domestic Terminal",
        rating: 4.3,
      },
    ],
    Office: [
      {
        name: "BKC Business Hub",
        address: "Bandra Kurla Complex, BKC",
        rating: 4.4,
      },
      {
        name: "Nariman Point Business District",
        address: "Nariman Point",
        rating: 4.3,
      },
      { name: "Vikhroli Corp Park", address: "Vikhroli West", rating: 4.2 },
    ],
  },
  Delhi: {
    Mall: [
      {
        name: "DLF Promenade",
        address: "Nelson Mandela Marg, Vasant Kunj",
        rating: 4.6,
      },
      {
        name: "Select CITYWALK",
        address: "A-3, District Centre, Saket",
        rating: 4.7,
      },
      {
        name: "Ambience Mall Vasant Kunj",
        address: "Nelson Mandela Marg, Vasant Kunj",
        rating: 4.5,
      },
    ],
    Hospital: [
      {
        name: "AIIMS New Delhi",
        address: "Sri Aurobindo Marg, Ansari Nagar",
        rating: 4.8,
      },
      {
        name: "Fortis Escorts Heart Institute",
        address: "Okhla Road",
        rating: 4.7,
      },
      {
        name: "Max Super Specialty Hospital",
        address: "Press Enclave Marg, Saket",
        rating: 4.6,
      },
    ],
    Hotel: [
      {
        name: "The Leela Palace",
        address: "Diplomatic Enclave, Chanakyapuri",
        rating: 4.9,
      },
      {
        name: "ITC Maurya",
        address: "Sardar Patel Marg, Diplomatic Enclave",
        rating: 4.8,
      },
      {
        name: "The Imperial",
        address: "Janpath Lane, Connaught Place",
        rating: 4.7,
      },
    ],
    Airport: [
      { name: "IGI Terminal 3", address: "NH 8, New Delhi", rating: 4.6 },
      {
        name: "IGI Terminal 1",
        address: "Domestic Terminal, IGI Airport",
        rating: 4.4,
      },
    ],
    Office: [
      {
        name: "Connaught Place Business District",
        address: "Connaught Place, New Delhi",
        rating: 4.5,
      },
      {
        name: "Cyber City Gurugram",
        address: "DLF Cyber City, Gurugram",
        rating: 4.6,
      },
    ],
  },
  Bangalore: {
    Mall: [
      { name: "UB City", address: "Vittal Mallya Road", rating: 4.7 },
      {
        name: "Orion Mall",
        address: "Dr Rajkumar Rd, Rajajinagar",
        rating: 4.5,
      },
      {
        name: "Phoenix Marketcity",
        address: "Mahadevapura, Whitefield",
        rating: 4.6,
      },
    ],
    Hospital: [
      {
        name: "Manipal Hospital",
        address: "98, HAL Airport Road",
        rating: 4.7,
      },
      { name: "Fortis Hospital", address: "Bannerghatta Road", rating: 4.6 },
      {
        name: "Narayana Health City",
        address: "258/A, Bommasandra Industrial Area",
        rating: 4.8,
      },
    ],
    Hotel: [
      {
        name: "The Leela Palace Bangalore",
        address: "23, HAL Airport Road",
        rating: 4.8,
      },
      {
        name: "ITC Windsor",
        address: "25, Windsor Square, Golf Course Road",
        rating: 4.7,
      },
    ],
    Airport: [
      {
        name: "KIAL Terminal 2",
        address: "Kempegowda International Airport",
        rating: 4.5,
      },
      {
        name: "KIAL Terminal 1",
        address: "Bengaluru Airport, Devanahalli",
        rating: 4.4,
      },
    ],
    Office: [
      {
        name: "Manyata Tech Park",
        address: "Nagawara, Thanisandra",
        rating: 4.5,
      },
      {
        name: "Electronic City Phase 1",
        address: "Electronic City",
        rating: 4.3,
      },
    ],
  },
  Chennai: {
    Mall: [
      {
        name: "Phoenix Marketcity Chennai",
        address: "Velachery, Taramani",
        rating: 4.6,
      },
      {
        name: "Express Avenue",
        address: "White's Road, Royapettah",
        rating: 4.5,
      },
    ],
    Hospital: [
      {
        name: "Apollo Hospitals",
        address: "21, Greams Lane, Off Greams Road",
        rating: 4.8,
      },
      {
        name: "MIOT International",
        address: "4/112, Mount Poonamallee Road",
        rating: 4.7,
      },
    ],
    Hotel: [
      {
        name: "ITC Grand Chola",
        address: "63, Mount Road, Guindy",
        rating: 4.8,
      },
      {
        name: "The Leela Palace Chennai",
        address: "Adyar Seaface, MRC Nagar",
        rating: 4.7,
      },
    ],
    Airport: [
      {
        name: "Chennai International Airport",
        address: "Meenambakkam, Chennai",
        rating: 4.4,
      },
    ],
    Office: [
      { name: "DLF IT Park", address: "Ramapuram", rating: 4.3 },
      { name: "Tidel Park", address: "Taramani, OMR", rating: 4.4 },
    ],
  },
  Pune: {
    Mall: [
      {
        name: "Phoenix Marketcity Pune",
        address: "Nagar Road, Viman Nagar",
        rating: 4.6,
      },
      {
        name: "Seasons Mall",
        address: "Magarpatta City Road, Hadapsar",
        rating: 4.5,
      },
    ],
    Hospital: [
      { name: "Ruby Hall Clinic", address: "40, Sassoon Road", rating: 4.7 },
      { name: "KEM Hospital Pune", address: "489, Rasta Peth", rating: 4.5 },
    ],
    Hotel: [
      {
        name: "JW Marriott Hotel Pune",
        address: "Senapati Bapat Road",
        rating: 4.8,
      },
      {
        name: "The Westin Pune",
        address: "36/3-B, Koregaon Park Annex",
        rating: 4.7,
      },
    ],
    Airport: [
      {
        name: "Pune International Airport",
        address: "Lohegaon, Pune",
        rating: 4.3,
      },
    ],
    Office: [
      {
        name: "Hinjawadi IT Park Phase 1",
        address: "Hinjawadi Rajiv Gandhi IT Park",
        rating: 4.5,
      },
      { name: "Magarpatta Cybercity", address: "Magarpatta City", rating: 4.4 },
    ],
  },
  Hyderabad: {
    Mall: [
      {
        name: "Inorbit Mall Hyderabad",
        address: "HITEC City Main Road, Madhapur",
        rating: 4.6,
      },
      {
        name: "Forum Sujana Mall",
        address: "KPHB Colony, Kukatpally",
        rating: 4.4,
      },
    ],
    Hospital: [
      {
        name: "Apollo Hospitals Jubilee Hills",
        address: "Film Nagar, Jubilee Hills",
        rating: 4.8,
      },
      {
        name: "KIMS Hospital",
        address: "1-8-31/1, Minister Road, Secunderabad",
        rating: 4.6,
      },
    ],
    Hotel: [
      {
        name: "Taj Falaknuma Palace",
        address: "Engine Bowli, Falaknuma",
        rating: 4.9,
      },
      {
        name: "ITC Kohenur",
        address: "Survey No. 83/1, HITEC City",
        rating: 4.7,
      },
    ],
    Airport: [
      {
        name: "Rajiv Gandhi International Airport",
        address: "Shamshabad, Hyderabad",
        rating: 4.5,
      },
    ],
    Office: [
      { name: "HITEC City", address: "Madhapur, Hyderabad", rating: 4.6 },
      {
        name: "Gachibowli Financial District",
        address: "Financial District, Gachibowli",
        rating: 4.5,
      },
    ],
  },
};

interface Slot {
  id: string;
  ev: boolean;
  status: "available" | "occupied" | "reserved";
}

function genSlots(): Slot[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `S${String(i + 1).padStart(2, "0")}`,
    ev: Math.random() < 0.3,
    status:
      Math.random() < 0.55
        ? "available"
        : Math.random() < 0.6
          ? "occupied"
          : "reserved",
  }));
}

function calcPrice(
  duration: string,
  vehicle: string,
  arrival: string,
  promo: string,
): {
  base: number;
  vehicleAdj: number;
  durationDisc: number;
  earlyBirdDisc: number;
  promoDisc: number;
  total: number;
  durationLabel: string;
  vehicleLabel: string;
} {
  const durMap: Record<string, number> = {
    "30min": 0.5,
    "1hr": 1,
    "2hr": 2,
    "4hr": 4,
    "6hr": 6,
    "8hr": 8,
    "12hr": 12,
    "24hr": 24,
  };
  const hours = durMap[duration] || 1;
  let base = hours <= 0.5 ? 70 : hours * 100;
  const vehicleAdj =
    vehicle === "SUV"
      ? 20
      : vehicle === "Bike"
        ? -15
        : vehicle === "EV"
          ? 25
          : 0;
  const vehicleLabel =
    vehicle === "SUV"
      ? "+₹20 surcharge"
      : vehicle === "Bike"
        ? "-₹15 discount"
        : vehicle === "EV"
          ? "+₹25 EV charging"
          : "No adjustment";
  let durationDiscPct = 0;
  if (hours > 12) durationDiscPct = 20;
  else if (hours > 5) durationDiscPct = 10;
  const durationDisc = Math.round((base * durationDiscPct) / 100);
  const durationLabel =
    durationDiscPct > 0 ? `-${durationDiscPct}% long-stay` : "No discount";
  let earlyBirdDisc = 0;
  if (arrival) {
    const [h] = arrival.split(":").map(Number);
    if (h < 9) earlyBirdDisc = Math.round((base - durationDisc) * 0.05);
  }
  let promoDiscPct = 0;
  const promoUpper = promo.toUpperCase();
  if (promoUpper === "DINER") promoDiscPct = 10;
  else if (promoUpper === "MOVIE") promoDiscPct = 15;
  else if (promoUpper === "WEEKEND") promoDiscPct = 8;
  const promoDisc = Math.round(
    ((base - durationDisc - earlyBirdDisc) * promoDiscPct) / 100,
  );
  const total = Math.max(
    0,
    base + vehicleAdj - durationDisc - earlyBirdDisc - promoDisc,
  );
  return {
    base,
    vehicleAdj,
    durationDisc,
    earlyBirdDisc,
    promoDisc,
    total,
    durationLabel,
    vehicleLabel,
  };
}

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [venue, setVenue] = useState<{
    name: string;
    address: string;
    rating: number;
  } | null>(null);
  const [slots] = useState<Slot[]>(genSlots());
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [evOnly, setEvOnly] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "Car",
    arrival: "",
    duration: "1hr",
    promo: "",
  });
  const [bookingId, setBookingId] = useState("");

  const pricing = calcPrice(
    form.duration,
    form.vehicle,
    form.arrival,
    form.promo,
  );

  const steps = ["City", "Category", "Venue", "Slot", "Details", "Pass"];
  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Pune",
    "Hyderabad",
  ];
  const categories = ["Mall", "Hospital", "Hotel", "Airport", "Office"];
  const cityIcons: Record<string, string> = {
    Mumbai: "fa-water",
    Delhi: "fa-landmark",
    Bangalore: "fa-leaf",
    Chennai: "fa-temple",
    Pune: "fa-mountain",
    Hyderabad: "fa-gem",
  };
  const catIcons: Record<string, string> = {
    Mall: "fa-shop",
    Hospital: "fa-hospital",
    Hotel: "fa-building",
    Airport: "fa-plane",
    Office: "fa-briefcase",
  };

  const filteredSlots = evOnly ? slots.filter((s) => s.ev) : slots;

  function confirm() {
    const id = `SP-${Date.now().toString(36).toUpperCase()}`;
    setBookingId(id);
    const booking = {
      id,
      venue: venue?.name,
      address: venue?.address,
      slot: selectedSlot?.id,
      vehicle: form.vehicle,
      arrival: form.arrival,
      duration: form.duration,
      price: pricing.total,
      name: form.name,
      phone: form.phone,
      ev: selectedSlot?.ev,
      timestamp: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("sp_bookings") || "[]");
      existing.push(booking);
      localStorage.setItem("sp_bookings", JSON.stringify(existing));
    } catch {}
    setStep(6);
  }

  const qrData =
    bookingId && venue && selectedSlot
      ? encodeURIComponent(
          `${bookingId}|${venue.name}|${selectedSlot.id}|${form.vehicle}|${form.duration}`,
        )
      : "";

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 bg-[#0b0f1e]">
      <div className="max-w-3xl mx-auto">
        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step > i + 1
                        ? "bg-emerald-500 text-white"
                        : step === i + 1
                          ? "bg-[#22d3ee] text-[#0b0f1e] ring-4 ring-[#22d3ee]/20"
                          : "bg-white/5 border border-white/10 text-slate-500"
                    }`}
                  >
                    {step > i + 1 ? (
                      <i className="fa-solid fa-check text-[10px]" />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className={`hidden sm:block text-[10px] font-medium ${step === i + 1 ? "text-[#22d3ee]" : step > i + 1 ? "text-emerald-400" : "text-slate-600"}`}
                  >
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-px mx-2 mb-4 transition-all ${step > i + 1 ? "bg-emerald-500/50" : "bg-white/5"}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="sp-card p-6 sm:p-8">
          {/* Step 1: City */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Select City
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Choose the city where you want to park.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {cities.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => {
                      setCity(c);
                      setStep(2);
                    }}
                    className={`p-5 rounded-xl border-2 text-center transition-all hover:border-[#3b82f6] ${
                      city === c
                        ? "border-[#3b82f6] bg-[#1e3a5f]"
                        : "border-[#1e3a5f] bg-[#0d1526] hover:bg-[#1a2a45]"
                    }`}
                  >
                    <i
                      className={`fa-solid ${cityIcons[c] || "fa-city"} text-[#3b82f6] text-2xl mb-2`}
                    />
                    <div className="text-white font-semibold text-sm">{c}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Category */}
          {step === 2 && (
            <div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-[#22d3ee] text-sm mb-4 hover:underline flex items-center gap-1"
              >
                <i className="fa-solid fa-arrow-left mr-1" />
                Back
              </button>
              <h2 className="text-2xl font-bold text-white mb-1">
                Select Category
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Choose the type of venue in{" "}
                <span className="text-[#3b82f6]">{city}</span>.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {categories.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => {
                      setCategory(c);
                      setStep(3);
                    }}
                    className={`p-5 rounded-xl border-2 text-center transition-all hover:border-[#3b82f6] ${
                      category === c
                        ? "border-[#3b82f6] bg-[#1e3a5f]"
                        : "border-[#1e3a5f] bg-[#0d1526] hover:bg-[#1a2a45]"
                    }`}
                  >
                    <i
                      className={`fa-solid ${catIcons[c]} text-[#3b82f6] text-2xl mb-2`}
                    />
                    <div className="text-white font-semibold text-sm">{c}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Venue */}
          {step === 3 && (
            <div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-[#22d3ee] text-sm mb-4 hover:underline flex items-center gap-1"
              >
                <i className="fa-solid fa-arrow-left mr-1" />
                Back
              </button>
              <h2 className="text-2xl font-bold text-white mb-1">
                Select Venue
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                {category} in <span className="text-[#3b82f6]">{city}</span>
              </p>
              <div className="space-y-3">
                {(venues[city]?.[category] || []).map((v) => (
                  <button
                    type="button"
                    key={v.name}
                    onClick={() => {
                      setVenue(v);
                      setStep(4);
                    }}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all hover:border-[#3b82f6] ${
                      venue?.name === v.name
                        ? "border-[#3b82f6] bg-[#1e3a5f]"
                        : "border-[#1e3a5f] bg-[#0d1526] hover:bg-[#1a2a45]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-semibold">{v.name}</div>
                        <div className="text-slate-400 text-xs mt-1">
                          <i className="fa-solid fa-location-dot mr-1" />
                          {v.address}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#facc15] text-sm">
                          <i className="fa-solid fa-star mr-1" />
                          {v.rating}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Slot Selection */}
          {step === 4 && (
            <div>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-[#22d3ee] text-sm mb-4 hover:underline flex items-center gap-1"
              >
                <i className="fa-solid fa-arrow-left mr-1" />
                Back
              </button>
              <h2 className="text-2xl font-bold text-white mb-1">
                Select Slot
              </h2>
              <p className="text-slate-400 text-sm mb-4">{venue?.name}</p>
              <div className="flex items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setEvOnly(!evOnly)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    evOnly
                      ? "bg-[#22d3ee]/10 border-[#22d3ee] text-[#22d3ee]"
                      : "border-white/10 text-slate-400 hover:border-[#22d3ee]/40"
                  }`}
                >
                  <i className="fa-solid fa-bolt text-[#facc15]" />
                  EV Only
                </button>
                <span className="text-xs text-slate-500">
                  {filteredSlots.filter((s) => s.status === "available").length}{" "}
                  available
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {filteredSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot.id}
                    disabled={slot.status !== "available"}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      slot.status !== "available"
                        ? "opacity-40 cursor-not-allowed border-[#1e3a5f] bg-[#0d1526]"
                        : selectedSlot?.id === slot.id
                          ? "border-[#3b82f6] bg-[#1e3a5f]"
                          : "border-white/10 bg-white/5 hover:border-[#22d3ee]/40 hover:shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                    }`}
                  >
                    <div className="text-white font-bold text-xs">
                      {slot.id}
                    </div>
                    {slot.ev && (
                      <i className="fa-solid fa-bolt text-[#facc15] text-xs mt-1" />
                    )}
                    <div
                      className={`text-xs mt-1 ${
                        slot.status === "available"
                          ? "text-[#22c55e]"
                          : slot.status === "occupied"
                            ? "text-[#ef4444]"
                            : "text-[#facc15]"
                      }`}
                    >
                      {slot.status === "available"
                        ? "Free"
                        : slot.status === "occupied"
                          ? "Occ"
                          : "Res"}
                    </div>
                  </button>
                ))}
              </div>
              {selectedSlot && (
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="px-6 py-3 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0f1e] rounded-full font-bold transition-all shadow-cyan"
                  >
                    Continue <i className="fa-solid fa-arrow-right ml-2" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Booking Details */}
          {step === 5 && (
            <div>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="text-[#22d3ee] text-sm mb-4 hover:underline flex items-center gap-1"
              >
                <i className="fa-solid fa-arrow-left mr-1" />
                Back
              </button>
              <h2 className="text-2xl font-bold text-white mb-1">
                Booking Details
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Slot <span className="text-[#3b82f6]">{selectedSlot?.id}</span>{" "}
                at {venue?.name}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label
                    htmlFor="field-name"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="field-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-phone"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="field-phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-vehicle"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Vehicle Type
                  </label>
                  <select
                    id="field-vehicle"
                    value={form.vehicle}
                    onChange={(e) =>
                      setForm({ ...form, vehicle: e.target.value })
                    }
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6]"
                  >
                    {["Car", "SUV", "Bike", "EV"].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="field-arrival"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Arrival Time
                  </label>
                  <input
                    id="field-arrival"
                    type="time"
                    value={form.arrival}
                    onChange={(e) =>
                      setForm({ ...form, arrival: e.target.value })
                    }
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-duration"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Duration
                  </label>
                  <select
                    id="field-duration"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6]"
                  >
                    {[
                      "30min",
                      "1hr",
                      "2hr",
                      "4hr",
                      "6hr",
                      "8hr",
                      "12hr",
                      "24hr",
                    ].map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="field-promo"
                    className="block text-sm text-slate-400 mb-1"
                  >
                    Promo Code{" "}
                    <span className="text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="field-promo"
                    value={form.promo}
                    onChange={(e) =>
                      setForm({ ...form, promo: e.target.value })
                    }
                    placeholder="DINER / MOVIE / WEEKEND"
                    className="w-full bg-[#0d1526] border border-[#1e3a5f] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#3b82f6] uppercase"
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="sp-card-inner p-4 mb-6">
                <h4 className="text-white font-semibold mb-3">
                  <i className="fa-solid fa-receipt text-[#3b82f6] mr-2" />
                  Price Breakdown
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Base Price</span>
                    <span className="text-white">₹{pricing.base}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Vehicle ({form.vehicle})
                    </span>
                    <span
                      className={
                        pricing.vehicleAdj >= 0
                          ? "text-[#ef4444]"
                          : "text-[#22c55e]"
                      }
                    >
                      {pricing.vehicleAdj >= 0 ? "+" : ""}₹{pricing.vehicleAdj}
                    </span>
                  </div>
                  {pricing.durationDisc > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        {pricing.durationLabel}
                      </span>
                      <span className="text-[#22c55e]">
                        -₹{pricing.durationDisc}
                      </span>
                    </div>
                  )}
                  {pricing.earlyBirdDisc > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Early Bird (before 9 AM)
                      </span>
                      <span className="text-[#22c55e]">
                        -₹{pricing.earlyBirdDisc}
                      </span>
                    </div>
                  )}
                  {pricing.promoDisc > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Promo: {form.promo.toUpperCase()}
                      </span>
                      <span className="text-[#22c55e]">
                        -₹{pricing.promoDisc}
                      </span>
                    </div>
                  )}
                  <div className="border-t border-[#1e3a5f] pt-2 flex justify-between font-bold">
                    <span className="text-white">Total</span>
                    <span className="text-[#3b82f6] text-lg">
                      ₹{pricing.total}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={confirm}
                disabled={!form.name || !form.phone || !form.arrival}
                className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all"
              >
                <i className="fa-solid fa-check-circle mr-2" />
                Confirm Booking
              </button>
            </div>
          )}

          {/* Step 6: Digital Pass */}
          {step === 6 && venue && selectedSlot && (
            <div className="text-center">
              <div className="w-16 h-16 bg-[#22c55e]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-check-circle text-[#22c55e] text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Booking Confirmed!
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Your digital pass is ready.
              </p>

              {/* Pass Card */}
              <div className="rounded-2xl overflow-hidden text-left border border-white/10">
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{
                    background: "linear-gradient(135deg, #22d3ee, #0891b2)",
                  }}
                >
                  <div>
                    <div className="text-white font-black text-lg">
                      <i className="fa-solid fa-square-parking mr-2" />
                      SMARTPARK DIGITAL PASS
                    </div>
                    <div className="text-blue-100 text-xs mt-0.5">
                      Official Parking Authorization
                    </div>
                  </div>
                  <div className="text-white text-right">
                    <div className="text-xs text-blue-100">Booking ID</div>
                    <div className="font-mono font-bold text-sm">
                      {bookingId}
                    </div>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-2 gap-x-8 gap-y-4">
                  <div>
                    <div className="text-slate-400 text-xs">Venue</div>
                    <div className="text-white font-semibold text-sm">
                      {venue.name}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Slot</div>
                    <div className="text-white font-semibold text-sm">
                      {selectedSlot.id}{" "}
                      {selectedSlot.ev && (
                        <span className="text-[#facc15]">
                          <i className="fa-solid fa-bolt" />
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Vehicle</div>
                    <div className="text-white font-semibold text-sm">
                      {form.vehicle}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Arrival</div>
                    <div className="text-white font-semibold text-sm">
                      {form.arrival}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Duration</div>
                    <div className="text-white font-semibold text-sm">
                      {form.duration}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Total Paid</div>
                    <div className="text-[#22d3ee] font-bold text-sm font-display">
                      ₹{pricing.total}
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#1e3a5f] px-6 py-4 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-slate-400 text-xs mb-2">
                      Navigate to venue
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name} ${venue.address}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-[#1e3a5f] hover:bg-[#2a4a6f] rounded-lg text-xs text-white flex items-center gap-1"
                      >
                        <i className="fa-brands fa-google" />
                        Maps
                      </a>
                      <a
                        href={`https://maps.apple.com/?q=${encodeURIComponent(venue.name)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-[#1e3a5f] hover:bg-[#2a4a6f] rounded-lg text-xs text-white flex items-center gap-1"
                      >
                        <i className="fa-brands fa-apple" />
                        Maps
                      </a>
                      <a
                        href={`https://waze.com/ul?q=${encodeURIComponent(venue.name)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-[#1e3a5f] hover:bg-[#2a4a6f] rounded-lg text-xs text-white flex items-center gap-1"
                      >
                        <i className="fa-solid fa-route" />
                        Waze
                      </a>
                    </div>
                  </div>
                  {qrData && (
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${qrData}`}
                      alt="QR Code"
                      className="w-24 h-24 rounded-lg bg-white p-1"
                    />
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setCity("");
                    setCategory("");
                    setVenue(null);
                    setSelectedSlot(null);
                    setForm({
                      name: "",
                      phone: "",
                      vehicle: "Car",
                      arrival: "",
                      duration: "1hr",
                      promo: "",
                    });
                  }}
                  className="flex-1 py-3 border border-[#1e3a5f] text-white rounded-lg hover:bg-[#1e3a5f] transition-all"
                >
                  <i className="fa-solid fa-plus mr-2" />
                  Book Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

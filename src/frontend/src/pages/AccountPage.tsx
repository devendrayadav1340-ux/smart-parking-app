import { useEffect, useState } from "react";

interface Vehicle {
  id: string;
  plate: string;
  type: string;
  nickname: string;
  anpr: "Registered" | "Pending";
}
interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  balance: number;
}
interface Booking {
  id: string;
  venue: string;
  address?: string;
  slot: string;
  vehicle: string;
  arrival: string;
  duration: string;
  price: number;
  name: string;
  timestamp: string;
}

const VENUES = [
  "Phoenix Palladium, Mumbai",
  "AIIMS New Delhi",
  "The Taj Mahal Palace, Mumbai",
  "CSIA Terminal 2",
  "BKC Business Hub",
  "DLF Promenade, Delhi",
  "ITC Grand Chola, Chennai",
  "Inorbit Mall Hyderabad",
  "JW Marriott Hotel Pune",
  "Manyata Tech Park, Bangalore",
];

function loadLS<T>(key: string, def: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "") as T;
  } catch {
    return def;
  }
}
function saveLS(key: string, val: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

type Tab = "vehicles" | "wallet" | "bookings" | "feedback";

const navItems: { key: Tab; label: string; icon: string }[] = [
  { key: "vehicles", label: "Vehicles", icon: "fa-car" },
  { key: "wallet", label: "Wallet", icon: "fa-wallet" },
  { key: "bookings", label: "Bookings", icon: "fa-calendar-check" },
  { key: "feedback", label: "Feedback", icon: "fa-comment-dots" },
];

export default function AccountPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() =>
    loadLS("sp_vehicles", []),
  );
  const [vForm, setVForm] = useState({ plate: "", type: "Car", nickname: "" });
  const [balance, setBalance] = useState<number>(() =>
    loadLS("sp_wallet_balance", 500),
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadLS("sp_transactions", []),
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadLS("sp_bookings", []),
  );
  const [addModal, setAddModal] = useState(false);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [fundAmt, setFundAmt] = useState("");
  const [feedback, setFeedback] = useState({
    issue: "Facility",
    venue: VENUES[0],
    message: "",
  });
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("vehicles");

  useEffect(() => {
    saveLS("sp_vehicles", vehicles);
  }, [vehicles]);
  useEffect(() => {
    saveLS("sp_wallet_balance", balance);
    saveLS("sp_transactions", transactions);
  }, [balance, transactions]);
  useEffect(() => {
    saveLS("sp_bookings", bookings);
  }, [bookings]);

  function addVehicle() {
    if (!vForm.plate) return;
    const v: Vehicle = {
      id: Date.now().toString(),
      plate: vForm.plate.toUpperCase(),
      type: vForm.type,
      nickname: vForm.nickname || vForm.plate,
      anpr: Math.random() < 0.7 ? "Registered" : "Pending",
    };
    setVehicles((prev) => [...prev, v]);
    setVForm({ plate: "", type: "Car", nickname: "" });
  }

  function removeVehicle(id: string) {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }

  function addFunds(amt: number) {
    if (amt <= 0) return;
    const newBalance = balance + amt;
    const tx: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      description: "Funds Added",
      amount: amt,
      balance: newBalance,
    };
    setBalance(newBalance);
    setTransactions((prev) => [tx, ...prev]);
    setAddModal(false);
    setFundAmt("");
  }

  function withdrawFunds(amt: number) {
    if (amt <= 0 || amt > balance) return;
    const newBalance = balance - amt;
    const tx: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      description: "Funds Withdrawn",
      amount: -amt,
      balance: newBalance,
    };
    setBalance(newBalance);
    setTransactions((prev) => [tx, ...prev]);
    setWithdrawModal(false);
    setFundAmt("");
  }

  function extendBooking(bId: string) {
    if (balance < 100) {
      alert("Insufficient wallet balance!");
      return;
    }
    setBookings((prev) =>
      prev.map((b) => (b.id === bId ? { ...b, price: b.price + 100 } : b)),
    );
    const newBalance = balance - 100;
    const tx: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      description: "Booking Extended (+1hr)",
      amount: -100,
      balance: newBalance,
    };
    setBalance(newBalance);
    setTransactions((prev) => [tx, ...prev]);
  }

  function cancelBooking(bId: string) {
    const b = bookings.find((x) => x.id === bId);
    if (!b) return;
    const newBalance = balance + b.price;
    const tx: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      description: `Refund: ${b.venue}`,
      amount: b.price,
      balance: newBalance,
    };
    setBalance(newBalance);
    setTransactions((prev) => [tx, ...prev]);
    setBookings((prev) => prev.filter((x) => x.id !== bId));
  }

  function submitFeedback() {
    if (!feedback.message.trim()) return;
    setFeedbackSent(true);
    setFeedback({ issue: "Facility", venue: VENUES[0], message: "" });
    setTimeout(() => setFeedbackSent(false), 4000);
  }

  return (
    <div className="min-h-screen bg-[#0b0f1e] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-white">
            My Account
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your vehicles, wallet, and bookings.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar nav — desktop */}
          <aside className="hidden md:flex flex-col gap-1 w-52 flex-shrink-0">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                  activeTab === item.key
                    ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <i className={`fa-solid ${item.icon} w-4`} />
                {item.label}
              </button>
            ))}
          </aside>

          {/* Mobile tabs */}
          <div className="md:hidden flex gap-1 overflow-x-auto bg-white/5 rounded-xl p-1 mb-2">
            {navItems.map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 min-w-max px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-[#22d3ee] text-[#0b0f1e]"
                    : "text-slate-400"
                }`}
              >
                <i className={`fa-solid ${tab.icon} mr-1`} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="flex-1 min-w-0">
            {/* ─ VEHICLES ─ */}
            {activeTab === "vehicles" && (
              <div className="space-y-5">
                <div className="sp-card p-6">
                  <h2 className="font-display text-lg font-bold text-white mb-4">
                    Add Vehicle
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      value={vForm.plate}
                      onChange={(e) =>
                        setVForm({
                          ...vForm,
                          plate: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="License Plate (MH01AB1234)"
                      className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50"
                    />
                    <select
                      value={vForm.type}
                      onChange={(e) =>
                        setVForm({ ...vForm, type: e.target.value })
                      }
                      className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50"
                    >
                      {["Car", "SUV", "Bike", "EV"].map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                    <input
                      value={vForm.nickname}
                      onChange={(e) =>
                        setVForm({ ...vForm, nickname: e.target.value })
                      }
                      placeholder="Nickname (optional)"
                      className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addVehicle}
                    disabled={!vForm.plate}
                    className="mt-3 px-5 py-2.5 bg-[#22d3ee] hover:bg-[#06b6d4] disabled:opacity-50 text-[#0b0f1e] rounded-full text-sm font-bold transition-all shadow-cyan"
                  >
                    <i className="fa-solid fa-plus mr-2" />
                    Add Vehicle
                  </button>
                </div>

                {vehicles.length === 0 ? (
                  <div className="sp-card p-12 text-center text-slate-500">
                    <i className="fa-solid fa-car text-4xl mb-3 block opacity-30" />
                    No vehicles added yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {vehicles.map((v) => (
                      <div
                        key={v.id}
                        className="sp-card p-4 flex items-start justify-between"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                            <i
                              className={`fa-solid ${
                                v.type === "Bike"
                                  ? "fa-motorcycle"
                                  : v.type === "EV"
                                    ? "fa-bolt"
                                    : "fa-car"
                              } text-[#22d3ee]`}
                            />
                          </div>
                          <div>
                            <div className="text-white font-mono font-bold tracking-wide">
                              {v.plate}
                            </div>
                            <div className="text-slate-400 text-xs">
                              {v.nickname} · {v.type}
                            </div>
                            <span
                              className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                                v.anpr === "Registered"
                                  ? "bg-emerald-500/15 text-emerald-400"
                                  : "bg-amber-400/15 text-amber-400"
                              }`}
                            >
                              {v.anpr}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeVehicle(v.id)}
                          className="text-slate-600 hover:text-red-400 transition-colors"
                        >
                          <i className="fa-solid fa-trash text-sm" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─ WALLET ─ */}
            {activeTab === "wallet" && (
              <div className="space-y-5">
                {/* Gradient wallet card */}
                <div
                  className="rounded-2xl p-6 relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, #0f1a2e 0%, #0e2a3a 50%, #0b2233 100%)",
                    border: "1px solid rgba(34,211,238,0.2)",
                    boxShadow: "0 0 40px rgba(34,211,238,0.08)",
                  }}
                >
                  <div
                    className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
                    style={{
                      background:
                        "radial-gradient(circle, #22d3ee, transparent)",
                      transform: "translate(30%, -30%)",
                    }}
                  />
                  <div className="relative">
                    <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">
                      Smart Wallet
                    </div>
                    <div className="font-display text-5xl font-extrabold text-white mb-1">
                      ₹{balance.toFixed(2)}
                    </div>
                    <div className="text-slate-500 text-sm font-mono">
                      •••• •••• •••• 4821
                    </div>
                    <div className="flex gap-3 mt-5">
                      <button
                        type="button"
                        onClick={() => setAddModal(true)}
                        className="px-4 py-2 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0f1e] rounded-full text-sm font-bold transition-all shadow-cyan"
                      >
                        <i className="fa-solid fa-plus mr-1" />
                        Add Funds
                      </button>
                      <button
                        type="button"
                        onClick={() => setWithdrawModal(true)}
                        className="px-4 py-2 border border-white/15 text-white rounded-full text-sm font-medium hover:bg-white/5 transition-all"
                      >
                        <i className="fa-solid fa-minus mr-1" />
                        Withdraw
                      </button>
                    </div>
                  </div>
                </div>

                <div className="sp-card p-6">
                  <h3 className="font-semibold text-white mb-4">
                    Transaction History
                  </h3>
                  {transactions.length === 0 ? (
                    <p className="text-slate-500 text-sm text-center py-6">
                      No transactions yet.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-slate-500 text-xs uppercase tracking-wide text-left border-b border-white/5">
                            <th className="pb-2">Date</th>
                            <th className="pb-2">Description</th>
                            <th className="pb-2 text-right">Amount</th>
                            <th className="pb-2 text-right">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.map((tx) => (
                            <tr
                              key={tx.id}
                              className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                            >
                              <td className="py-3 text-slate-500 text-xs">
                                {tx.date}
                              </td>
                              <td className="py-3 text-white">
                                {tx.description}
                              </td>
                              <td
                                className={`py-3 text-right font-semibold ${tx.amount >= 0 ? "text-emerald-400" : "text-red-400"}`}
                              >
                                {tx.amount >= 0 ? "+" : ""}₹{tx.amount}
                              </td>
                              <td className="py-3 text-right text-slate-300">
                                ₹{tx.balance}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ─ BOOKINGS ─ */}
            {activeTab === "bookings" && (
              <div>
                <h2 className="font-display text-lg font-bold text-white mb-5">
                  Active Reservations
                </h2>
                {bookings.length === 0 ? (
                  <div className="sp-card p-12 text-center">
                    <i className="fa-solid fa-calendar text-4xl text-slate-600 mb-3 block" />
                    <p className="text-slate-400 mb-4">No bookings yet.</p>
                    <p className="text-slate-500 text-sm">
                      Complete a booking to see it here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((b) => (
                      <div key={b.id} className="sp-card p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-semibold text-white">
                              {b.venue}
                            </div>
                            <div className="text-slate-500 text-xs font-mono mt-0.5">
                              # {b.id}
                            </div>
                          </div>
                          <span className="px-2.5 py-1 bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20 rounded-full text-xs font-semibold">
                            Active
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                          {[
                            ["Slot", b.slot],
                            ["Vehicle", b.vehicle],
                            ["Arrival", b.arrival],
                            ["Duration", b.duration],
                          ].map(([label, val]) => (
                            <div key={label}>
                              <span className="text-slate-500 text-xs uppercase tracking-wide">
                                {label}
                              </span>
                              <div className="text-white text-sm font-medium mt-0.5">
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="font-display text-lg font-bold text-[#22d3ee]">
                            ₹{b.price}
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => extendBooking(b.id)}
                              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-xs font-semibold transition-all"
                            >
                              <i className="fa-solid fa-clock mr-1" />
                              +1hr (₹100)
                            </button>
                            <button
                              type="button"
                              onClick={() => cancelBooking(b.id)}
                              className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold transition-all"
                            >
                              <i className="fa-solid fa-xmark mr-1" />
                              Cancel & Refund
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─ FEEDBACK ─ */}
            {activeTab === "feedback" && (
              <div className="sp-card p-6">
                <h2 className="font-display text-lg font-bold text-white mb-4">
                  <i className="fa-solid fa-comment-dots text-[#22d3ee] mr-2" />
                  Feedback & Reporting
                </h2>
                {feedbackSent && (
                  <div className="mb-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm animate-fadeIn">
                    <i className="fa-solid fa-check-circle mr-2" />
                    Thank you! Your feedback has been submitted.
                  </div>
                )}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fb-issue"
                        className="block text-xs text-slate-400 uppercase tracking-wide mb-2"
                      >
                        Issue Type
                      </label>
                      <select
                        id="fb-issue"
                        value={feedback.issue}
                        onChange={(e) =>
                          setFeedback({ ...feedback, issue: e.target.value })
                        }
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50"
                      >
                        {["Facility", "Billing", "Technical", "Safety"].map(
                          (t) => (
                            <option key={t}>{t}</option>
                          ),
                        )}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="fb-venue"
                        className="block text-xs text-slate-400 uppercase tracking-wide mb-2"
                      >
                        Venue
                      </label>
                      <select
                        id="fb-venue"
                        value={feedback.venue}
                        onChange={(e) =>
                          setFeedback({ ...feedback, venue: e.target.value })
                        }
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50"
                      >
                        {VENUES.map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="fb-message"
                      className="block text-xs text-slate-400 uppercase tracking-wide mb-2"
                    >
                      Describe your issue
                    </label>
                    <textarea
                      id="fb-message"
                      value={feedback.message}
                      onChange={(e) =>
                        setFeedback({ ...feedback, message: e.target.value })
                      }
                      rows={4}
                      placeholder="Please describe your issue in detail..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50 resize-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={submitFeedback}
                    disabled={!feedback.message.trim()}
                    className="px-6 py-2.5 bg-[#22d3ee] hover:bg-[#06b6d4] disabled:opacity-50 text-[#0b0f1e] rounded-full font-bold text-sm transition-all shadow-cyan"
                  >
                    <i className="fa-solid fa-paper-plane mr-2" />
                    Submit Feedback
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Funds Modal */}
      {addModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75"
            role="button"
            tabIndex={0}
            aria-label="Close"
            onClick={() => setAddModal(false)}
            onKeyDown={(e) => e.key === "Escape" && setAddModal(false)}
          />
          <div className="relative sp-card p-6 w-full max-w-sm animate-fadeIn">
            <h3 className="font-display text-white font-bold text-lg mb-4">
              Add Funds
            </h3>
            <div className="flex gap-2 mb-4">
              {[100, 500, 1000].map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => setFundAmt(String(a))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all border ${
                    fundAmt === String(a)
                      ? "border-[#22d3ee] text-[#22d3ee] bg-[#22d3ee]/10"
                      : "border-white/10 text-white hover:border-white/25"
                  }`}
                >
                  ₹{a}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={fundAmt}
              onChange={(e) => setFundAmt(e.target.value)}
              placeholder="Custom amount"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50 mb-4"
            />
            <button
              type="button"
              onClick={() => addFunds(Number(fundAmt))}
              className="w-full py-2.5 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0f1e] rounded-full font-bold shadow-cyan"
            >
              Add ₹{fundAmt || "0"}
            </button>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {withdrawModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75"
            role="button"
            tabIndex={0}
            aria-label="Close"
            onClick={() => setWithdrawModal(false)}
            onKeyDown={(e) => e.key === "Escape" && setWithdrawModal(false)}
          />
          <div className="relative sp-card p-6 w-full max-w-sm animate-fadeIn">
            <h3 className="font-display text-white font-bold text-lg mb-2">
              Withdraw Funds
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Available:{" "}
              <span className="text-white font-bold">₹{balance}</span>
            </p>
            <input
              type="number"
              value={fundAmt}
              onChange={(e) => setFundAmt(e.target.value)}
              placeholder="Amount to withdraw"
              max={balance}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22d3ee]/50 mb-4"
            />
            {Number(fundAmt) > balance && (
              <p className="text-red-400 text-xs mb-2">Insufficient balance</p>
            )}
            <button
              type="button"
              onClick={() => withdrawFunds(Number(fundAmt))}
              disabled={
                !fundAmt || Number(fundAmt) > balance || Number(fundAmt) <= 0
              }
              className="w-full py-2.5 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded-full font-bold"
            >
              Withdraw ₹{fundAmt || "0"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

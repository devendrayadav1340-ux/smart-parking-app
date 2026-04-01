import { useEffect, useState } from "react";
import AccountPage from "./pages/AccountPage";
import BookingPage from "./pages/BookingPage";
import LandingPage from "./pages/LandingPage";

type Page = "home" | "booking" | "account";

function Navbar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => setPage("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#22d3ee] flex items-center justify-center font-display font-bold text-[#0b0f1e] text-base group-hover:scale-105 transition-transform">
            P
          </div>
          <span className="font-display font-bold text-white text-xl tracking-tight">
            ark<span className="text-[#22d3ee]">Wise</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {(["home", "booking", "account"] as Page[]).map((p) => (
            <button
              type="button"
              key={p}
              onClick={() => setPage(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                page === p
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {p === "home"
                ? "Home"
                : p === "booking"
                  ? "Book Parking"
                  : "Account"}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage("booking")}
            className="px-4 py-2 text-sm font-semibold rounded-full bg-[#22d3ee] text-[#0b0f1e] hover:bg-[#06b6d4] transition-all shadow-cyan"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setPage("account")}
            className="px-4 py-2 text-sm font-semibold rounded-full border border-white/15 text-white hover:bg-white/5 transition-all"
          >
            Account
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i
            className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-xl`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass-nav px-4 py-3 flex flex-col gap-1">
          {(["home", "booking", "account"] as Page[]).map((p) => (
            <button
              type="button"
              key={p}
              onClick={() => {
                setPage(p);
                setMenuOpen(false);
              }}
              className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                page === p ? "bg-white/10 text-white" : "text-slate-400"
              }`}
            >
              {p === "home"
                ? "Home"
                : p === "booking"
                  ? "Book Parking"
                  : "Account"}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen bg-[#0b0f1e]">
      <Navbar page={page} setPage={setPage} />
      <div className="pt-16">
        {page === "home" && <LandingPage onBook={() => setPage("booking")} />}
        {page === "booking" && <BookingPage />}
        {page === "account" && <AccountPage />}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { useApp } from "./AppContext";

export function AuthAndPortal() {
  const {
    authOpen,
    closeAuthModal,
    inquiryOpen,
    inquiryPrefill,
    closeInquiryModal,
    authLoading,
    loginWithCredentials,
    registerAccount,
    logOrder,
    toastMessage,
    showToast
  } = useApp();

  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");

  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regType, setRegType] = useState("PRIVATE IMPORTER");
  const [regPort, setRegPort] = useState("Karachi / Port Qasim (PK)");
  const [regPass, setRegPass] = useState("");

  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqVehicle, setInqVehicle] = useState("");
  const [inqPort, setInqPort] = useState("Karachi / Port Qasim (PK)");
  const [inqNotes, setInqNotes] = useState("");

  useEffect(() => {
    setInqVehicle(inquiryPrefill);
  }, [inquiryPrefill]);

  useEffect(() => {
    const locked = authOpen || inquiryOpen;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [authOpen, inquiryOpen]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    const res = await loginWithCredentials(loginEmail, loginPass);
    if (res.error) setAuthError(res.error);
    else {
      setLoginEmail("");
      setLoginPass("");
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    const res = await registerAccount({
      name: regName,
      phone: regPhone,
      email: regEmail,
      type: regType,
      port: regPort,
      password: regPass
    });
    if (res.error) setAuthError(res.error);
    else if (res.info) {
      setAuthInfo(res.info);
      setRegPass("");
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logOrder(inqVehicle.trim(), inqPort, inqNotes.trim(), inqName.trim(), inqPhone.trim());
    showToast(`Thank you, ${inqName.trim()}. Our Yokohama desk received your request.`);
    closeInquiryModal();
    setInqName("");
    setInqPhone("");
    setInqNotes("");
  };

  return (
    <>
      {/* Transparent Steam Frosted-Glass Login Modal (Pure Supabase Auth -> Redirects to /profile) */}
      <AnimatePresence>
        {authOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 z-[1300] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Client Portal Login"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="steam-glass-overlay relative overflow-y-auto max-h-[92vh] w-full max-w-[520px] p-6 sm:p-8 text-white border border-white/25 bg-[linear-gradient(150deg,rgba(255,255,255,0.12)_0%,rgba(18,18,22,0.5)_45%,rgba(8,8,10,0.65)_100%)] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_70px_rgba(0,0,0,0.78)]"
            >
              <button
                type="button"
                onClick={closeAuthModal}
                aria-label="Close login modal"
                className="absolute top-4 right-4 z-20 text-white/75 hover:text-[#DA291C]"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                    NEXORA MEMBER ACCESS
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold tracking-widest bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <ShieldCheck className="w-3 h-3" /> SUPABASE LIVE
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] uppercase mt-1">
                  CLIENT PORTAL LOGIN
                </h2>
                <p className="text-xs text-zinc-300 mt-1 mb-4">
                  Sign in or create your Nexora buyer account powered by Supabase Auth.
                </p>

                <div className="grid grid-cols-2 border-b border-white/15 mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("login");
                      setAuthError("");
                      setAuthInfo("");
                    }}
                    className={`py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase border-b-2 transition ${
                      authTab === "login" ? "border-[#DA291C] text-white" : "border-transparent text-zinc-400"
                    }`}
                  >
                    SIGN IN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("register");
                      setAuthError("");
                      setAuthInfo("");
                    }}
                    className={`py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase border-b-2 transition ${
                      authTab === "register" ? "border-[#DA291C] text-white" : "border-transparent text-zinc-400"
                    }`}
                  >
                    CREATE ACCOUNT
                  </button>
                </div>

                {authTab === "login" ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                    <label className="block">
                      <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-300 uppercase mb-1">
                        EMAIL ADDRESS *
                      </span>
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-white/5 border border-white/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-300 uppercase mb-1">
                        PASSWORD *
                      </span>
                      <div className="relative">
                        <input
                          type={showPass ? "text" : "password"}
                          required
                          value={loginPass}
                          onChange={(e) => setLoginPass(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full bg-white/5 border border-white/20 px-3.5 py-2.5 pr-16 text-sm outline-none focus:border-[#DA291C]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((p) => !p)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold tracking-[0.14em] text-zinc-400 hover:text-white"
                        >
                          {showPass ? "HIDE" : "SHOW"}
                        </button>
                      </div>
                    </label>

                    {authError && <p className="text-xs text-red-400">{authError}</p>}
                    {authInfo && <p className="text-xs text-emerald-300">{authInfo}</p>}

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-3.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] disabled:opacity-60 text-white transition"
                    >
                      {authLoading ? "AUTHENTICATING..." : "SIGN IN TO PORTAL"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          FULL NAME *
                        </span>
                        <input
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Ali Raza"
                          className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          WHATSAPP *
                        </span>
                        <input
                          type="tel"
                          required
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="+92 300 0000000"
                          className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          EMAIL *
                        </span>
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          ACCOUNT TYPE
                        </span>
                        <select
                          value={regType}
                          onChange={(e) => setRegType(e.target.value)}
                          className="w-full bg-[#111] border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        >
                          <option value="PRIVATE IMPORTER">Private Importer</option>
                          <option value="SHOWROOM DEALER">Showroom / Dealer</option>
                        </select>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          DESTINATION PORT
                        </span>
                        <select
                          value={regPort}
                          onChange={(e) => setRegPort(e.target.value)}
                          className="w-full bg-[#111] border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        >
                          {Object.keys(PORT_FREIGHT_USD).map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-300 mb-1">
                          PASSWORD *
                        </span>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={regPass}
                          onChange={(e) => setRegPass(e.target.value)}
                          placeholder="Min 6 chars"
                          className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#DA291C]"
                        />
                      </label>
                    </div>
                    {authError && <p className="text-xs text-red-400">{authError}</p>}
                    {authInfo && <p className="text-xs text-emerald-300">{authInfo}</p>}
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-3.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] disabled:opacity-60 text-white transition"
                    >
                      {authLoading ? "CREATING ACCOUNT..." : "CREATE BUYER ACCOUNT"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direct Custom Auction Order Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeInquiryModal}
            className="fixed inset-0 z-[1300] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Stock Reservation & Quote Order"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 bg-[#111113] text-white border border-white/15"
            >
              <button
                type="button"
                onClick={closeInquiryModal}
                aria-label="Close inquiry modal"
                className="absolute top-4 right-4 text-white/75 hover:text-[#DA291C]"
              >
                <X className="w-6 h-6" />
              </button>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                DIRECT JAPAN DESK
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] uppercase mt-1 pr-6">
                RESERVE STOCK / REQUEST QUOTE
              </h2>
              <p className="text-xs text-zinc-400 mt-1 mb-5">
                Our Yokohama export desk will confirm stock availability, JEVIC inspection report, and landed CIF Proforma Invoice.
              </p>
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="block">
                    <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-400 mb-1">
                      FULL NAME *
                    </span>
                    <input
                      type="text"
                      required
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      placeholder="Hamza Tariq"
                      className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-400 mb-1">
                      WHATSAPP *
                    </span>
                    <input
                      type="tel"
                      required
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="block">
                    <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-400 mb-1">
                      VEHICLE / BRAND *
                    </span>
                    <input
                      type="text"
                      required
                      value={inqVehicle}
                      onChange={(e) => setInqVehicle(e.target.value)}
                      placeholder="2023 Land Cruiser 300 ZX"
                      className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-400 mb-1">
                      DESTINATION PORT
                    </span>
                    <select
                      value={inqPort}
                      onChange={(e) => setInqPort(e.target.value)}
                      className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                    >
                      {Object.keys(PORT_FREIGHT_USD).map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="block text-[10px] font-semibold tracking-[0.15em] text-zinc-400 mb-1">
                    ORDER / BUDGET NOTES
                  </span>
                  <textarea
                    rows={2}
                    value={inqNotes}
                    onChange={(e) => setInqNotes(e.target.value)}
                    placeholder="Grade 4.5+, color preference, max mileage..."
                    className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm outline-none focus:border-[#DA291C]"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-3.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                >
                  SUBMIT TO YOKOHAMA DESK
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-[1500] bg-[#111113] text-white border border-white/15 border-l-4 border-l-[#DA291C] px-4 py-3 text-xs tracking-wider sm:max-w-sm shadow-2xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

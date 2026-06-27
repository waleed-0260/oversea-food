"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

const occasions = [
  "Family Outing",
  "Date Night",
  "Celebration",
  "Group Dinner",
  "Other",
];

const partySizes = ["1–2", "3–4", "5–6", "7–10", "11–16", "16+"];

interface FormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: string;
  occasion: string;
  specialRequests: string;
}

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  partySize: "",
  occasion: "",
  specialRequests: "",
};

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center py-16 px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.1 }}
          >
            <CheckCircle size={72} className="text-[#0E7090] mb-6" />
          </motion.div>
          <h2
            className="text-3xl font-bold text-[#221E1A] mb-3"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            You&apos;re on the list, {form.name.split(" ")[0]}! 🎉
          </h2>
          <p className="text-[#221E1A]/65 text-base max-w-md leading-relaxed">
            We&apos;ve received your reservation request. Our team will confirm your table via phone or email within 24 hours. We can&apos;t wait to see you at the tanks!
          </p>
          <div className="mt-8 bg-[#0E7090]/8 border border-[#0E7090]/20 rounded-xl p-5 text-sm text-[#221E1A]/70 max-w-sm">
            <p><strong>Party of {form.partySize}</strong> · {form.date} · {form.time}</p>
            <p className="mt-1">{form.occasion}</p>
          </div>
          <button
            onClick={() => { setForm(INITIAL); setSubmitted(false); }}
            className="mt-8 text-[#0E7090] text-sm font-medium hover:underline"
          >
            Make another reservation
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
          aria-label="Reservation form"
        >
          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="res-name" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Full Name <span className="text-[#D9572C]">*</span>
              </label>
              <input
                id="res-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="res-phone" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Phone Number <span className="text-[#D9572C]">*</span>
              </label>
              <input
                id="res-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+60 12-345 6789"
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="res-email" className="block text-sm font-medium text-[#221E1A] mb-1.5">
              Email Address <span className="text-[#D9572C]">*</span>
            </label>
            <input
              id="res-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
            />
          </div>

          {/* Date + Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="res-date" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Date <span className="text-[#D9572C]">*</span>
              </label>
              <input
                id="res-date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="res-time" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Preferred Time <span className="text-[#D9572C]">*</span>
              </label>
              <select
                id="res-time"
                name="time"
                required
                value={form.time}
                onChange={handleChange}
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              >
                <option value="">Select a time</option>
                <optgroup label="Lunch (11am – 3pm)">
                  {["11:00am", "11:30am", "12:00pm", "12:30pm", "1:00pm", "1:30pm", "2:00pm", "2:30pm"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </optgroup>
                <optgroup label="Dinner (6pm – 11pm)">
                  {["6:00pm", "6:30pm", "7:00pm", "7:30pm", "8:00pm", "8:30pm", "9:00pm", "9:30pm", "10:00pm", "10:30pm"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          {/* Party size + Occasion */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="res-party" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Party Size <span className="text-[#D9572C]">*</span>
              </label>
              <select
                id="res-party"
                name="partySize"
                required
                value={form.partySize}
                onChange={handleChange}
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              >
                <option value="">Number of guests</option>
                {partySizes.map((s) => (
                  <option key={s} value={s}>{s} guests</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="res-occasion" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                Occasion
              </label>
              <select
                id="res-occasion"
                name="occasion"
                value={form.occasion}
                onChange={handleChange}
                className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
              >
                <option value="">Select occasion</option>
                {occasions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Special requests */}
          <div>
            <label htmlFor="res-requests" className="block text-sm font-medium text-[#221E1A] mb-1.5">
              Special Requests
            </label>
            <textarea
              id="res-requests"
              name="specialRequests"
              rows={4}
              value={form.specialRequests}
              onChange={handleChange}
              placeholder="Allergies, dietary notes, birthday cake, high chairs, or anything else we should know..."
              className="w-full bg-white border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all resize-none"
            />
          </div>

          {/* Peak warning */}
          <div className="flex items-start gap-3 bg-[#D9572C]/8 border border-[#D9572C]/20 rounded-xl p-4 text-sm text-[#221E1A]/70">
            <span className="text-lg shrink-0" aria-hidden>⚡</span>
            <p>
              <strong className="text-[#D9572C]">Peak hours are around 8pm.</strong> Evening walk-ins can see 10–15 minute waits — we strongly recommend booking ahead, especially for groups of 6+.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D9572C] hover:bg-[#bf4a22] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 rounded-full text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Sending your reservation…
              </span>
            ) : (
              "Reserve My Table →"
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

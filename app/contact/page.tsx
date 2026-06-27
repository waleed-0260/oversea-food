"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, Mail, CheckCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="pt-24 pb-20 bg-[#FAF6EC] min-h-screen">
      {/* Header */}
      <div className="wave-bg py-20 px-4">
        <FadeReveal>
          <SectionHeading
            eyebrow="Get in Touch"
            title="We'd Love to Hear from You"
            subtitle="Questions about the menu, group bookings, or just want to know what's in the tanks today? Drop us a line."
            light
          />
        </FadeReveal>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <FadeReveal direction="left">
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: <MapPin className="text-[#D9572C]" size={22} />,
                  title: "Address",
                  content: (
                    <div>
                      <p className="text-sm text-[#221E1A]/70 leading-relaxed">
                        436 Jalan Tun Razak<br />
                        Beside Royal Selangor Golf Club<br />
                        Near Spark Club KL<br />
                        Kuala Lumpur, Malaysia
                      </p>
                      <a
                        href="https://maps.google.com/?q=436+Jalan+Tun+Razak+Kuala+Lumpur"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0E7090] text-xs font-medium mt-2 inline-flex items-center gap-1 hover:underline"
                      >
                        Open in Maps →
                      </a>
                    </div>
                  ),
                },
                {
                  icon: <Clock className="text-[#0E7090]" size={22} />,
                  title: "Hours",
                  content: (
                    <div className="text-sm text-[#221E1A]/70 space-y-1">
                      <p>Lunch: <strong className="text-[#221E1A]">11:00am – 3:00pm</strong></p>
                      <p>Dinner: <strong className="text-[#221E1A]">6:00pm – 11:00pm</strong></p>
                      <p className="text-[#D9572C] text-xs font-medium">Open daily</p>
                    </div>
                  ),
                },
                {
                  icon: <Phone className="text-[#D9572C]" size={22} />,
                  title: "Phone",
                  content: (
                    <a href="tel:+60321456789" className="text-sm text-[#221E1A]/70 hover:text-[#0E7090] transition-colors">
                      +603-2145 6789
                    </a>
                  ),
                },
                {
                  icon: <Mail className="text-[#C99A3D]" size={22} />,
                  title: "Email",
                  content: (
                    <a href="mailto:hello@overseaseafoodkl.com.my" className="text-sm text-[#221E1A]/70 hover:text-[#0E7090] transition-colors">
                      hello@overseaseafoodkl.com.my
                    </a>
                  ),
                },
              ].map(({ icon, title, content }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 bg-white rounded-2xl border border-[#0E7090]/10 p-6 shadow-sm"
                >
                  <div className="w-11 h-11 bg-[#FAF6EC] rounded-xl flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-[#221E1A] mb-1"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {title}
                    </h3>
                    {content}
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="flex items-center gap-4 pl-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#221E1A]/50 hover:text-[#D9572C] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[#221E1A]/50 hover:text-[#0E7090] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden h-56 border border-[#0E7090]/15">
                <iframe
                  title="Oversea Seafood KL map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7926!2d101.7204!3d3.1588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMy4xNTg4LDEwMS43MjA0!5e0!3m2!1sen!2smy!4v1!5m2!1sen!2smy"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeReveal>

          {/* Contact form */}
          <FadeReveal direction="right">
            <div className="bg-white rounded-2xl border border-[#0E7090]/10 p-8 shadow-sm">
              <h2
                className="text-xl font-bold text-[#221E1A] mb-6"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Send us a message
              </h2>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10"
                  >
                    <CheckCircle size={56} className="text-[#0E7090] mb-4" />
                    <h3 className="text-lg font-bold text-[#221E1A] mb-2" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                      Message received!
                    </h3>
                    <p className="text-[#221E1A]/60 text-sm">
                      We'll get back to you within 24 hours. See you at the tanks soon! 🦞
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div>
                      <label htmlFor="c-name" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                        Your Name <span className="text-[#D9572C]">*</span>
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full bg-[#FAF6EC] border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                        Email <span className="text-[#D9572C]">*</span>
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@email.com"
                        className="w-full bg-[#FAF6EC] border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-message" className="block text-sm font-medium text-[#221E1A] mb-1.5">
                        Message <span className="text-[#D9572C]">*</span>
                      </label>
                      <textarea
                        id="c-message"
                        name="message"
                        rows={6}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Your question, feedback, or inquiry..."
                        className="w-full bg-[#FAF6EC] border border-[#0E7090]/20 rounded-xl px-4 py-3 text-sm text-[#221E1A] placeholder-[#221E1A]/30 focus:outline-none focus:border-[#0E7090] focus:ring-2 focus:ring-[#0E7090]/20 transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#0E7090] hover:bg-[#0a5a73] disabled:opacity-70 text-white font-bold py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {loading ? "Sending…" : "Send Message →"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeReveal>
        </div>
      </div>
    </div>
  );
}

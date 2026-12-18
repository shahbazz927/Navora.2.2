import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, Send, X } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/contact";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";
import { useApp } from "../context/AppContext";

export function SiteFooter() {
  const { requireAuth } = useApp();
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `NAVORA Guidance Inquiry from ${name.trim() || "Student"}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
  )}`;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <>
      <footer className="border-t border-[#E6EDF7] bg-white text-[#0B1729]">
        <div className="container-content py-10 sm:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {/* Left: Logo & Tagline */}
            <div className="text-center md:text-left">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <img
                  src="/images/navora-logo.png"
                  alt="NAVORA logo"
                  className="h-7 w-auto object-contain"
                />
                <span className="text-[19px] font-bold tracking-[0.04em] text-[#0B1729]">
                  NAVORA
                </span>
              </Link>
              <p className="mt-1 text-xs font-medium text-[#52627C]">
                Your Future. Your Path. Your Next Step.
              </p>
            </div>

            {/* Center Links */}
            <nav
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[14px] font-medium tracking-[-0.007em] text-[#2A3A55] md:max-w-3xl md:justify-end"
              aria-label="Footer Navigation"
            >
              <Link to="/how-it-works" className="transition-colors hover:text-[#1466E8]">
                How It Works
              </Link>
              <Link to="/assessment" className="transition-colors hover:text-[#1466E8]">
                Assessment
              </Link>
              <Link to="/courses" className="transition-colors hover:text-[#1466E8]">
                Courses
              </Link>
              <Link to="/careers" className="transition-colors hover:text-[#1466E8]">
                Careers
              </Link>
              <Link to="/skills" className="transition-colors hover:text-[#1466E8]">
                Skills
              </Link>
              <Link
                to="/compare"
                onClick={(event) => {
                  if (
                    !requireAuth({
                      initialMode: "signup",
                      message: "Create an account to compare careers side by side.",
                      action: { type: "navigate", to: "/compare" },
                    })
                  ) {
                    event.preventDefault();
                  }
                }}
                className="transition-colors hover:text-[#1466E8]"
              >
                Compare
              </Link>
              <Link to="/study-abroad" className="transition-colors hover:text-[#1466E8]">
                Study Abroad
              </Link>
              <Link to="/mentor" className="transition-colors hover:text-[#1466E8]">
                Mentors
              </Link>
              <Link to="/blog" className="transition-colors hover:text-[#1466E8]">
                Blog
              </Link>
              <Link to="/about" className="transition-colors hover:text-[#1466E8]">
                About
              </Link>
              <Link to="/faq" className="transition-colors hover:text-[#1466E8]">
                FAQ
              </Link>
              <Link to="/methodology" className="transition-colors hover:text-[#1466E8]">
                Methodology
              </Link>
              <Link to="/sources" className="transition-colors hover:text-[#1466E8]">
                Sources
              </Link>
              <Link to="/disclaimer" className="transition-colors hover:text-[#1466E8]">
                Disclaimer
              </Link>
              <Link to="/privacy" className="transition-colors hover:text-[#1466E8]">
                Privacy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-[#1466E8]">
                Terms
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setContactOpen(true);
                }}
                className="transition-colors hover:text-[#1466E8]"
              >
                Quick Message
              </button>
            </nav>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#E6EDF7] pt-6 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
            <p>© 2026 NAVORA. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-[#52627C] hover:text-[#1466E8]"
              >
                {CONTACT_EMAIL}
              </a>
              <Link to="/contact" className="font-medium text-[#52627C] hover:text-[#1466E8]">
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Contact Dialog */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Contact NAVORA"
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1729]/50 p-4 backdrop-blur-xs"
          >
            <div className="fixed inset-0" onClick={() => setContactOpen(false)} aria-hidden="true" />
            <motion.div
              variants={modalPanelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#DCE6F5] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact form"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F7FA] text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#EAF0F8] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FE] text-[#1466E8]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[20px] sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Contact NAVORA</h2>
                  <p className="text-xs text-[#52627C]">{CONTACT_EMAIL}</p>
                </div>
              </div>

              {!submitted ? (
                <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#2A3A55]">Your Name</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Patel"
                      className="field mt-1"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#2A3A55]">Email Address</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="field mt-1"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#2A3A55]">Message</span>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our guidance team help?"
                      className="field mt-1 resize-none"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1466E8] py-2.5 text-[15px] font-semibold tracking-[-0.007em] text-white transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              ) : (
                <div className="mt-6 py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1466E8]" />
                  <p className="mt-3 text-base font-bold text-[#0B1729]">Email draft prepared</p>
                  <p className="mt-1 text-xs leading-5 text-[#52627C]">
                    Your email app should open. If it doesn&apos;t, write to{" "}
                    <a href={mailtoHref} className="font-semibold text-[#1466E8] underline">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

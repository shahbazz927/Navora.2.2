import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, Send, X } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/contact";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";

export function SiteFooter() {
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
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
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
              <p className="mt-1 text-xs font-medium text-[#52627C]">Navigate Your Future.</p>
            </div>

            {/* Center Links */}
            <nav
              className="flex flex-wrap items-center justify-center gap-6 text-[15px] font-medium tracking-[-0.007em] text-[#2A3A55]"
              aria-label="Footer Navigation"
            >
              <Link to="/about" className="transition-colors hover:text-[#1466E8]">
                About
              </Link>
              <Link to="/careers" className="transition-colors hover:text-[#1466E8]">
                Careers
              </Link>
              <Link to="/skills" className="transition-colors hover:text-[#1466E8]">
                Skills
              </Link>
              <Link to="/blog" className="transition-colors hover:text-[#1466E8]">
                Blog
              </Link>
              <Link
                to="/study-abroad?scholarships=true"
                className="transition-colors hover:text-[#1466E8]"
              >
                Scholarships
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setContactOpen(true);
                }}
                className="transition-colors hover:text-[#1466E8]"
              >
                Contact
              </button>
              <Link to="/methodology" className="transition-colors hover:text-[#1466E8]">
                Methodology
              </Link>
              <Link to="/sources" className="transition-colors hover:text-[#1466E8]">
                Sources
              </Link>
              <Link to="/privacy" className="transition-colors hover:text-[#1466E8]">
                Privacy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-[#1466E8]">
                Terms
              </Link>
            </nav>

            {/* Right: Social Media Icons */}
            <div className="flex items-center gap-4 text-[#52627C]">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NAVORA on Instagram"
                className="p-1.5 transition-colors hover:text-[#0B1729]"
              >
                <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NAVORA on YouTube"
                className="p-1.5 transition-colors hover:text-[#0B1729]"
              >
                <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NAVORA on LinkedIn"
                className="p-1.5 transition-colors hover:text-[#0B1729]"
              >
                <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NAVORA on X"
                className="p-1.5 transition-colors hover:text-[#0B1729]"
              >
                <svg className="h-[16px] w-[16px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#E6EDF7] pt-6 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
            <p>Ac 2025 NAVORA. All rights reserved.</p>
            <Link to="/contact" className="font-medium text-[#52627C] hover:text-[#1466E8]">
              Contact page
            </Link>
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

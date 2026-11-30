import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../lib/contact";

export default function Privacy() {
  return (
    <section className="container-content py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-[#1466E8]">Legal &amp; Privacy</p>
        <h1 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#0B1729]">
          Privacy policy
        </h1>
        <p className="mt-2 text-sm text-[#52627C]">Last updated: 30 November 2026</p>

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-[#2A3A55]">
          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              1. What information we collect
            </h2>
            <p>
              When you explore NAVORA as a guest, your assessment answers and results stay inside
              your browser unless you create an account or submit a mentor form. When you register
              or request mentorship, we collect:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Account details: full name, email address, mobile number, and role (student or parent).</li>
              <li>Academic and career inputs: your education stage, course, year, assessment answers, saved careers, saved reports, and roadmap progress.</li>
              <li>Mentor requests: preferred call slots, discussion topics, questions you type, and your chosen email or WhatsApp contact.</li>
              <li>Sign-up consent record: the date and policy version ticked when creating an account.</li>
              <li>AI mentor rate-limit log: for signed-in users, your account ID and timestamp; for guests, a one-way hashed IP address used only to enforce daily limits.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              2. Why we collect it
            </h2>
            <p>
              We use this information solely to generate your career assessment results, sync your
              saved careers and 6-month roadmap across devices, enforce fair AI usage limits, and
              help our human mentors respond to calls or questions you request.
            </p>
            <p className="font-medium text-[#0B1729]">
              NAVORA never sells, rents, or trades student or parent personal data to third-party
              advertisers, brokers, or universities.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              3. Services that process data on our behalf
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-[#0B1729]">Supabase:</strong> handles authentication, user profiles,
                saved reports, mentor requests, and edge-function hosting in PostgreSQL with
                row-level access controls.
              </li>
              <li>
                <strong className="text-[#0B1729]">Google (Gemini API &amp; Google Fonts):</strong> when
                you use the optional AI Career Assistant, your question and a trimmed academic
                summary (stage, stream or degree, goals, specializations, top matched roles, and
                skill gaps — never your name, email, or phone number) are sent to Google’s Gemini
                service to draft the reply. Pages also load the Inter typeface from Google Fonts.
              </li>
              <li>
                <strong className="text-[#0B1729]">Cloudflare:</strong> hosts and delivers the web
                application and provides standard network security routing.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              4. Retention, access, correction, and deletion
            </h2>
            <p>
              We retain your profile, assessments, saved items, and mentor requests for as long as
              your NAVORA account remains active, or until you ask us to remove them. Anonymized
              AI usage timestamps are retained strictly for rate-limit enforcement.
            </p>
            <p>
              You may request access to, correction of, or permanent deletion of your account and
              associated records at any time by writing to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#1466E8] underline">
                {CONTACT_EMAIL}
              </a>{" "}
              from your registered email address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              5. Students under 18 and parental requests
            </h2>
            <p>
              NAVORA is designed for school and college students alongside their families. Anyone
              under 18 must have a parent or legal guardian review and agree to their use of
              NAVORA before creating an account or submitting mentor requests. We do not display
              student profiles publicly or allow cross-user browsing.
            </p>
            <p>
              A parent or guardian may review, withdraw consent for, or request immediate deletion
              of their child’s account and records by emailing{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#1466E8] underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5">
            <h2 className="text-[18px] font-semibold text-[#0B1729]">
              6. Contact &amp; grievance officer
            </h2>
            <p className="text-sm text-[#334663]">
              For privacy questions, deletion requests, or complaints, contact{" "}
              <strong className="text-[#0B1729]">Shahbaz &amp; Azhar (NAVORA Guidance Team)</strong>{" "}
              at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#1466E8] underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="pt-1 text-xs text-[#52627C]">
              See also our{" "}
              <Link to="/terms" className="font-semibold text-[#1466E8] underline">
                Terms of Use
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../lib/contact";

export default function Terms() {
  return (
    <section className="container-content py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-[#1466E8]">Legal &amp; Terms</p>
        <h1 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#0B1729]">
          Terms of use
        </h1>
        <p className="mt-2 text-sm text-[#52627C]">Last updated: 30 November 2026</p>

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-[#2A3A55]">
          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              1. What NAVORA provides
            </h2>
            <p>
              NAVORA is an educational and career-planning platform for school students, college
              students, recent graduates, and parents. It offers structured self-assessments,
              transparent score breakdowns, six-month skill roadmaps, study-abroad country
              summaries, an optional AI Career Assistant, and human mentor request forms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              2. Educational guidance, not a guarantee
            </h2>
            <p>
              All assessment scores, salary bands, course descriptions, scholarship notes, and
              study-abroad visa or cost figures on NAVORA are informational planning aids only.
              NAVORA does not provide legal, immigration, tax, medical, or financial advice, and
              cannot guarantee university admission, visa approval, scholarship awards, job
              placement, or salary levels.
            </p>
            <p>
              Before making financial commitments or submitting applications, you are responsible
              for verifying deadlines, fees, eligibility, and visa requirements directly on the
              linked official government or university portals.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              3. Human mentor calls &amp; written reviews
            </h2>
            <p>
              Free 15-minute introductory mentor calls and written review requests are scheduled
              subject to advisor availability. Submitting a call slot records your preference and
              does not create a binding advisory contract. Please ensure calls are respectful and
              attend at the confirmed time or notify us early if you need to reschedule.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
              4. Accounts, age, and fair use
            </h2>
            <p>
              If you are under 18, your parent or legal guardian must agree to your use of NAVORA.
              You agree not to submit someone else’s contact details without permission, bypass
              rate limits on the AI mentor, or scrape or redistribute site datasets commercially.
            </p>
          </section>

          <section className="space-y-2 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5">
            <h2 className="text-[18px] font-semibold text-[#0B1729]">
              5. Questions about these terms
            </h2>
            <p className="text-sm text-[#334663]">
              Questions regarding these Terms of Use or our{" "}
              <Link to="/privacy" className="font-semibold text-[#1466E8] underline">
                Privacy Policy
              </Link>{" "}
              can be sent to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#1466E8] underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

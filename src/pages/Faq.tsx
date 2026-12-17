import { Link } from "react-router-dom";
import { LinkButton } from "../components/ui";
import { NAVORA_FAQS } from "../lib/faqContent";

export default function Faq() {
  return (
    <section className="container-content py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-[#1466E8]">Help &amp; Clarity</p>
        <h1 className="mt-2 text-[28px] sm:text-[38px] font-semibold leading-[1.16] tracking-[-0.025em] text-[#0B1729]">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-[#334663]">
          Clear answers on how NAVORA helps Class 10, Class 11, Class 12, college students,
          graduates, and parents across India explore courses, careers, skills, and study-abroad pathways.
        </p>

        <div className="mt-8 space-y-5">
          {NAVORA_FAQS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#DCE6F5] bg-white p-6 shadow-[0_6px_20px_-14px_rgba(11,23,41,0.12)]"
            >
              <h2 className="text-[18px] sm:text-[19px] font-semibold leading-snug text-[#0B1729]">
                {item.question}
              </h2>
              <p className="mt-2.5 text-[15px] leading-7 text-[#2A3A55]">{item.answer}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-6">
          <h2 className="text-[18px] font-semibold text-[#0B1729]">Still have a question?</h2>
          <p className="mt-2 text-sm leading-6 text-[#334663]">
            Read our{" "}
            <Link to="/methodology" className="font-semibold text-[#1466E8] underline">
              Methodology
            </Link>
            ,{" "}
            <Link to="/sources" className="font-semibold text-[#1466E8] underline">
              Sources &amp; Accuracy Policy
            </Link>
            , or{" "}
            <Link to="/disclaimer" className="font-semibold text-[#1466E8] underline">
              Educational Guidance Disclaimer
            </Link>
            , or talk with a real human mentor.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <LinkButton to="/assessment" size="sm">
              Start Career Assessment
            </LinkButton>
            <LinkButton to="/mentor" size="sm" variant="secondary">
              Ask a Human Mentor
            </LinkButton>
            <LinkButton to="/contact" size="sm" variant="ghost">
              Contact NAVORA
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

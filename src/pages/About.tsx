import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AppleHeading,
  AppleImageReveal,
  AppleSectionReveal,
  AppleStaggerGroup,
  AppleStaggerItem,
} from "../components/AppleTextReveal";
import { LinkButton } from "../components/ui";
import { InteractiveCard } from "../components/InteractiveCard";

const aboutImages = {
  hero: "/images/about/indian_student_hero_1789576848020.jpg",
  problem: "/images/about/indian_student_mentor_1789576867854.jpg",
  vision: "/images/about/indian_student_campus_1789576886839.jpg",
  mission: "/images/about/indian_students_study_1789576906791.jpg",
};

export default function About() {
  const questions = [
    "What are all the options?",
    "What happens after this degree?",
    "What alternatives do I have?",
    "What skills will I need?",
    "What if my interests change?",
    "Which path makes sense for my situation?",
  ];

  const founders = [
    {
      name: "Shahbaz",
      image: "https://drive.google.com/thumbnail?id=13-ZWTE9G-8lmXZRuFL8-E30gSbUd7da2&sz=w800",
      fallback: "/images/hero-student-hires.jpg",
      education: ["BBA, Osmania University", "MBA, Osmania University"],
      description:
        "His background in business and management contributes to NAVORA's focus on structured decision-making, practical education pathways, and understanding how academic choices connect with real-world opportunities.",
    },
    {
      name: "Azhar",
      image: "https://drive.google.com/thumbnail?id=1NRbaeQgMxuJ4OZc0oOHEJu0EnYfnAVQf&sz=w800",
      fallback: "/images/about/indian_student_laptop_1789576926360.jpg",
      education: [
        "BBA, Osmania University",
        "MS in Business Finance, Riga Technical University",
      ],
      description:
        "His background in business and finance contributes to NAVORA's focus on helping students look beyond the name of a course and consider financial requirements, realistic living costs, and long-term career direction.",
    },
  ];

  return (
    <div className="overflow-hidden bg-paper text-ink">
      <section className="relative flex min-h-[500px] items-center overflow-hidden border-b border-line sm:min-h-[580px] lg:min-h-[620px]">
        <img
          src={aboutImages.hero}
          alt="Indian college student reviewing education pathways in a university library"
          className="absolute inset-0 h-full w-full object-cover object-[65%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1729]/95 via-[#0B1729]/85 to-[#0B1729]/90 sm:bg-gradient-to-r sm:from-[#0B1729]/95 sm:via-[#0B1729]/75 sm:to-[#0B1729]/30" />

        <div className="container-content relative z-10 py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#BFD8F5]">Navigate your future</p>
            <AppleHeading as="h1" immediate className="mt-3 max-w-3xl text-[36px] sm:text-[48px] lg:text-[64px] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Choosing what to study next sounds simple.
              <span className="mt-2 block text-[#BFD8F5]">Until you're the one who has to choose.</span>
            </AppleHeading>
            <div className="mt-6 max-w-2xl space-y-3 text-[16px] leading-relaxed text-white/85 sm:text-[18px]">
              <p>Parents have an opinion. Teachers have advice. Friends have suggestions. The internet has thousands of answers.</p>
              <p className="font-semibold text-white">NAVORA was built to help you make sense of all of it.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 border-t border-white/15 pt-6 text-xs text-white/85">
              {["Free to explore", "No sponsored rankings", "Built by students, for students"].map((item) => (
                <span key={item} className="rounded-full border border-white/20 px-3 py-1.5">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="container-content py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <figure className="lg:col-span-6 lg:order-1">
              <AppleImageReveal className="aspect-[16/11] overflow-hidden rounded-card border border-line bg-paper">
                <img src={aboutImages.problem} alt="A mentor and student discussing future directions" className="h-full w-full object-cover" loading="lazy" />
              </AppleImageReveal>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-mute">
                <strong className="text-ink-soft">Well-intentioned advice rarely shows the whole picture.</strong> Mentors share what worked for them, but every student faces a different context.
              </figcaption>
            </figure>

            <AppleSectionReveal className="lg:col-span-6 lg:order-2">
              <p className="eyebrow text-accent">The advice paradox</p>
              <h2 className="mt-2 text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em]">
                Most students aren't short of advice.
              </h2>
              <p className="mt-2 text-[20px] sm:text-[24px] font-medium text-accent">They're short of clarity.</p>
              <div className="mt-6 space-y-4 leading-7 text-ink-soft">
                <p>When you're deciding what to study, the advice usually comes from people who care about you.</p>
                <div className="my-4 space-y-2.5 rounded-card border border-line bg-paper p-4 text-sm text-ink">
                  {["Your parents may tell you what they believe is safest.", "A teacher may recommend what they know best.", "A friend may tell you what worked for them.", "A senior may share their own experience."].map((item) => (
                    <p key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </p>
                  ))}
                </div>
                <p>None of that advice is necessarily wrong.</p>
                <p className="font-semibold text-ink">The problem is that it is rarely the whole picture.</p>
                <p>That's the gap we wanted NAVORA to address.</p>
              </div>
            </AppleSectionReveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="container-content max-w-4xl py-20 lg:py-28">
          <p className="eyebrow text-accent">The starting point</p>
          <h2 className="mt-3 text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em]">
            We didn't start with an AI idea.
            <span className="mt-1 block text-accent">We started with a problem.</span>
          </h2>
          <div className="mt-8 space-y-5 text-[17px] leading-8 text-ink-soft">
            <p>Before NAVORA, we were students making many of the same decisions ourselves.</p>
            <p>We asked people around us. Parents. Teachers. Friends. Seniors. Relatives. Their advice helped.</p>
            <p className="font-medium text-ink">But we also realised something:</p>
            <blockquote className="border-l-2 border-accent/40 py-1 pl-5 text-[21px] text-ink sm:text-[24px]">
              “Everyone was giving us an answer from their own experience.”
            </blockquote>
            <p>What was missing was a place where we could step back and ask:</p>
          </div>
          <AppleStaggerGroup className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {questions.map((question, index) => (
              <AppleStaggerItem key={question}>
                <div className="flex items-center gap-3 rounded-card border border-line bg-mist p-3.5 text-sm font-medium">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-strong">{index + 1}</span>
                  {question}
                </div>
              </AppleStaggerItem>
            ))}
          </AppleStaggerGroup>
          <p className="mt-9 text-lg font-semibold text-accent">NAVORA began with that question.</p>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="container-content py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <AppleSectionReveal className="lg:col-span-6">
              <p className="eyebrow text-accent">Our vision</p>
              <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.14] tracking-[-0.025em]">
                A world where students choose with understanding, not pressure.
              </h2>
              <div className="mt-6 space-y-4 leading-7 text-ink-soft">
                <p>Education decisions should be based on a clearer understanding of the options in front of you, not simply on what everyone around you says you should do.</p>
                <p>The future will always involve uncertainty.</p>
                <p className="rounded-card border border-accent/20 bg-accent-soft p-4 font-medium text-ink">
                  Our goal isn't to remove that uncertainty. It's to help students enter it better prepared.
                </p>
              </div>
            </AppleSectionReveal>
            <figure className="lg:col-span-6">
              <AppleImageReveal className="aspect-[16/11] overflow-hidden rounded-card border border-line bg-paper">
                <img src={aboutImages.vision} alt="An Indian university student walking across campus" className="h-full w-full object-cover" loading="lazy" />
              </AppleImageReveal>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-mute">
                <strong className="text-ink-soft">Choosing with understanding, not pressure.</strong> Preparation replaces anxiety when options and trade-offs are clear.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="container-content py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <figure className="lg:col-span-6 lg:order-1">
              <AppleImageReveal className="aspect-[16/11] overflow-hidden rounded-card border border-line bg-paper">
                <img src={aboutImages.mission} alt="Indian college students engaged in collaborative study" className="h-full w-full object-cover" loading="lazy" />
              </AppleImageReveal>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-mute">
                <strong className="text-ink-soft">Better questions, clearer options, informed choices.</strong>
              </figcaption>
            </figure>
            <AppleSectionReveal className="lg:col-span-6 lg:order-2">
              <p className="eyebrow text-accent">Our mission</p>
              <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.14] tracking-[-0.025em]">
                Ask better questions. Understand more options. Make better-informed decisions.
              </h2>
              <div className="mt-6 space-y-4 leading-7 text-ink-soft">
                <p>NAVORA brings structured questions, education pathways, career information, and AI-assisted guidance into one place.</p>
                <p>We want students to understand not only what a path is, but where it can lead, what it may require, what alternatives exist, and what they can do next.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {["Structured Questions", "Transparent Pathways", "Realistic Trade-Offs", "Tangible Next Steps"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-mist px-3 py-1.5 text-xs font-medium">
                    <Check className="h-3.5 w-3.5 text-accent" /> {item}
                  </span>
                ))}
              </div>
            </AppleSectionReveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="container-content py-16 text-center sm:py-20">
          <p className="eyebrow text-accent">How it works</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-[32px] font-bold tracking-[-0.03em] sm:text-[40px]">Wondering how NAVORA actually guides you?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-ink-soft">See the thinking framework and the assessment flow, step by step.</p>
          <LinkButton to="/assessment" size="lg" className="mt-7">
            Start the assessment <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="container-content py-20 lg:py-28">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow text-accent">Leadership</p>
            <h2 className="mt-2 text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em]">Two students. One problem we couldn't ignore.</h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-ink-soft">
              We've been on the student side of these decisions. NAVORA is our attempt to make the process clearer for the students coming after us.
            </p>
          </div>
          <AppleStaggerGroup className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {founders.map((founder) => (
              <AppleStaggerItem key={founder.name} className="flex">
                <InteractiveCard
                  as="article"
                  size="large"
                  className="card-interactive flex w-full flex-col overflow-hidden rounded-card"
                >
                  <img
                    src={founder.image}
                    alt={`${founder.name}, Co-Founder of NAVORA`}
                    className="h-[320px] w-full object-cover object-top sm:h-[360px]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(event) => { event.currentTarget.src = founder.fallback; }}
                  />
                  <div className="flex flex-1 flex-col gap-4 p-7">
                    <div>
                      <h3 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em]">{founder.name}</h3>
                      <p className="mt-0.5 text-xs font-medium text-ink-mute">Co-Founder</p>
                    </div>
                    <div className="space-y-1 rounded-control border border-accent/15 bg-accent-soft p-3.5">
                      {founder.education.map((degree) => (
                        <p key={degree} className="text-xs font-semibold">{degree}</p>
                      ))}
                    </div>
                    <p className="text-sm leading-7 text-ink-soft">{founder.description}</p>
                  </div>
                </InteractiveCard>
              </AppleStaggerItem>
            ))}
          </AppleStaggerGroup>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20 lg:py-28">
        <div className="container-content max-w-3xl text-center">
          <p className="eyebrow text-accent">Our philosophy</p>
          <h2 className="mt-3 text-[34px] font-bold leading-tight tracking-[-0.03em] sm:text-[46px]">We don't think there is one perfect career.</h2>
          <div className="mt-8 space-y-2 text-[24px] text-accent sm:text-[30px]">
            <p>There are different paths.</p>
            <p>Different priorities.</p>
            <p>Different circumstances.</p>
            <p className="text-ink">And different versions of you at different stages of life.</p>
          </div>
          <p className="mt-8 text-lg font-medium leading-8 text-ink-soft">NAVORA exists to help you understand those choices before you make them.</p>
        </div>
      </section>

      <section className="bg-[#0B1729] py-20 text-center text-white lg:py-28">
        <div className="container-content max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#BFD8F5]">NAVORA</p>
          <h2 className="mt-4 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em]">Still figuring it out?</h2>
          <div className="mx-auto mt-5 max-w-lg space-y-2 text-[18px] leading-8 text-white/80">
            <p>That's okay.</p>
            <p>You don't need to have your whole future figured out today.</p>
            <p className="font-semibold text-white">You can start with one question.</p>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <LinkButton to="/assessment" size="lg" variant="accent">Start your path <ArrowRight className="h-4 w-4" /></LinkButton>
            <LinkButton to="/mentor" size="lg" variant="inverse">Talk to a Career Mentor</LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}

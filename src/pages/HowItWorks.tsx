import { useState } from "react";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { MentorBookingModal } from "../components/MentorBookingModal";

export default function HowItWorks() {
  const [mentorBookingOpen, setMentorBookingOpen] = useState(false);

  return (
    <div className="bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]">
      <HowItWorksSection
        asPage
        onBookMentor={() => setMentorBookingOpen(true)}
      />
      <MentorBookingModal
        isOpen={mentorBookingOpen}
        onClose={() => setMentorBookingOpen(false)}
      />
    </div>
  );
}

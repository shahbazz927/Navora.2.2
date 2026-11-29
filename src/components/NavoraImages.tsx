type NavoraImageProps = {
  className?: string;
};

export function HeroStudentImage({ className = "" }: NavoraImageProps) {
  return (
    <img
      src="/images/navora-hero-student.webp"
      alt="University student exploring his future"
      className={className}
      loading="eager"
    />
  );
}

export function CareerRoadmapImage({ className = "" }: NavoraImageProps) {
  return (
    <img
      src="/images/navora-career-roadmap.webp"
      alt="NAVORA career roadmap displayed on a laptop"
      className={className}
      loading="lazy"
    />
  );
}

export function HumanMentorImage({ className = "" }: NavoraImageProps) {
  return (
    <img
      src="/images/navora-human-mentor.webp"
      alt="Career counsellor offering personal guidance"
      className={className}
      loading="lazy"
    />
  );
}

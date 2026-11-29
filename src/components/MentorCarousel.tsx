import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, Video, ChevronLeft, ChevronRight } from "lucide-react";

interface MentorCarouselProps {
  onBookCall: () => void;
}

export function MentorCarousel({ onBookCall }: MentorCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slides = [
    {
      id: "call",
      tag: "Free for You",
      title: "Chat with a Mentor",
      description: "Get expert advice in a 15-minute free video call and clear your doubts with a real human counsellor.",
      actionLabel: "Book Your Free Call",
      isModal: true,
      icon: Video,
    },
    {
      id: "chat",
      tag: "Instant Guidance",
      title: "10 Free Chats",
      description: "Ask up to 10 questions to explore your options and test career recommendations instantly.",
      actionLabel: "Start free chat",
      isModal: false,
      href: "/mentor",
      icon: MessageSquare,
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Touch handlers for swipe / touch-friendly sliding
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      // Swiped left -> next
      handleNext();
    } else if (distance < -minSwipeDistance) {
      // Swiped right -> prev
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="relative overflow-hidden w-full">
      {/* Top Controls Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex rounded-full bg-[#1764D8] px-3 py-1 text-xs font-semibold text-white transition-all">
          {slides[currentIndex].tag}
        </span>

        {/* Navigation Arrows & Dots */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#D5E4F5] text-[#0B1729] shadow-sm transition-all hover:bg-[#F0F5FC] active:scale-95"
            aria-label="Previous card"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === idx ? "w-6 bg-[#1764D8]" : "w-2 bg-[#CBD5E1]"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#D5E4F5] text-[#0B1729] shadow-sm transition-all hover:bg-[#F0F5FC] active:scale-95"
            aria-label="Next card"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Swipeable Container */}
      <div
        className="touch-pan-y overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide) => {
            const Icon = slide.icon;
            return (
              <div key={slide.id} className="w-full shrink-0 pr-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1764D8] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-[26px] sm:text-[34px] font-bold leading-tight text-[#0B1729]">
                    {slide.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm sm:text-[16px] leading-relaxed text-[#52627C] max-w-xl">
                  {slide.description}
                </p>

                <div className="mt-6">
                  {slide.isModal ? (
                    <button
                      type="button"
                      onClick={onBookCall}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1729] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#162948] active:scale-[0.98]"
                    >
                      <span>{slide.actionLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      to={slide.href || "/mentor"}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1729] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#162948] active:scale-[0.98]"
                    >
                      <span>{slide.actionLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

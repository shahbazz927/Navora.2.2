import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { AppleSectionReveal } from "./AppleTextReveal";

export interface GlobalCountryItem {
  id: string;
  name: string;
  summary: string;
  image: string;
  alt: string;
}

interface GlobalStudiesShowcaseProps {
  countries: GlobalCountryItem[];
}

export function GlobalStudiesShowcase({ countries }: GlobalStudiesShowcaseProps) {
  const [activeDesktopId, setActiveDesktopId] = useState<string | null>(null);
  const [activeMobileId, setActiveMobileId] = useState<string | null>(null);

  const mobileRowRef = useRef<HTMLDivElement>(null);
  const desktopRowRef = useRef<HTMLDivElement>(null);
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const didScrubRef = useRef(false);

  const findCountryUnderPoint = (
    container: HTMLElement | null,
    clientX: number,
    clientY: number,
  ): string | null => {
    if (!container) return null;
    const rect = container.getBoundingClientRect();
    if (clientX < rect.left || clientX > rect.right) return null;

    const clampedY = Math.min(Math.max(clientY, rect.top + 8), rect.bottom - 8);
    const el = document.elementFromPoint(clientX, clampedY);
    const card = el?.closest<HTMLElement>("[data-country-id]");
    if (!card || !container.contains(card)) return null;
    return card.dataset.countryId ?? null;
  };

  const handleMobileTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
    didScrubRef.current = false;
    const id = findCountryUnderPoint(mobileRowRef.current, touch.clientX, touch.clientY);
    if (id) setActiveMobileId(id);
  };

  const handleMobileTouchMove = (event: ReactTouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    if (touchStartPosRef.current) {
      const dx = Math.abs(touch.clientX - touchStartPosRef.current.x);
      const dy = Math.abs(touch.clientY - touchStartPosRef.current.y);
      if (dx > 8 && dx >= dy) {
        didScrubRef.current = true;
      }
    }
    const id = findCountryUnderPoint(mobileRowRef.current, touch.clientX, touch.clientY);
    if (id) {
      setActiveMobileId(id);
    }
  };

  const handleMobileTouchEnd = () => {
    setActiveMobileId(null);
    touchStartPosRef.current = null;
  };

  const handleMobileCardClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (didScrubRef.current) {
      event.preventDefault();
      didScrubRef.current = false;
    }
  };

  return (
    <section className="bg-white py-9 sm:py-12 lg:py-14">
      <div className="container-content">
        {/* Desktop Layout (lg+) */}
        <AppleSectionReveal className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="col-span-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
              Explore Global Studies
            </h2>
            <p className="mt-2.5 text-[16px] lg:text-[17px] font-normal leading-[1.55] text-[#3A4D6B]">
              Your dream university is closer than you think.
            </p>

            <ul className="mt-5 space-y-2.5">
              {[
                "Top Universities Worldwide",
                "Country-wise Guidance",
                "Application Support",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14px] font-medium text-[#0B1729]"
                >
                  <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#1466E8] text-white">
                    <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/study-abroad?view=explore"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1466E8] bg-white px-5 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#1466E8] transition-[transform,background-color] duration-150 hover:bg-[#F2F7FE] active:scale-[0.97]"
            >
              <span>Explore Countries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Segmented Diagonal 5-Panel Interactive Accordion Showcase */}
          <div className="col-span-8">
            <div
              ref={desktopRowRef}
              onMouseLeave={() => setActiveDesktopId(null)}
              onTouchStart={(event) => {
                const touch = event.touches[0];
                if (!touch) return;
                const id = findCountryUnderPoint(desktopRowRef.current, touch.clientX, touch.clientY);
                if (id) setActiveDesktopId(id);
              }}
              onTouchMove={(event) => {
                const touch = event.touches[0];
                if (!touch) return;
                const id = findCountryUnderPoint(desktopRowRef.current, touch.clientX, touch.clientY);
                if (id) setActiveDesktopId(id);
              }}
              onTouchEnd={() => setActiveDesktopId(null)}
              onTouchCancel={() => setActiveDesktopId(null)}
              className="relative flex h-[290px] touch-pan-y select-none overflow-hidden rounded-[22px] bg-[#E2EAF5] shadow-[0_14px_34px_-16px_rgba(11,23,41,0.22)]"
            >
              {countries.map((country, idx) => {
                const isActive = activeDesktopId === country.id;
                const isDimmed = activeDesktopId !== null && !isActive;

                return (
                  <Link
                    key={country.id}
                    to={`/study-abroad?country=${country.id}`}
                    data-country-id={country.id}
                    onMouseEnter={() => setActiveDesktopId(country.id)}
                    onFocus={() => setActiveDesktopId(country.id)}
                    onBlur={() => setActiveDesktopId(null)}
                    style={{
                      flexGrow: activeDesktopId === null ? 1 : isActive ? 2.6 : 0.65,
                      flexBasis: 0,
                    }}
                    className={`group relative min-w-0 overflow-hidden -skew-x-[13deg] border-r-[3px] border-white transition-[flex-grow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-r-0 ${
                      idx === 0 ? "-ml-8 pl-8" : ""
                    } ${idx === countries.length - 1 ? "-mr-8 pr-8" : ""}`}
                    aria-label={`Explore studying in ${country.name}`}
                  >
                    <img
                      src={country.image}
                      alt={country.alt}
                      className={`pointer-events-none absolute inset-y-0 -inset-x-10 h-full w-[calc(100%+5rem)] max-w-none skew-x-[13deg] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "scale-[1.08]" : "scale-[1.02]"
                      }`}
                      loading="lazy"
                    />
                    <div
                      className={`pointer-events-none absolute inset-y-0 -inset-x-10 skew-x-[13deg] transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-t from-[#071120]/90 via-[#0B1729]/30 to-transparent"
                          : isDimmed
                            ? "bg-gradient-to-t from-[#0B1729]/85 via-[#0B1729]/30 to-[#0B1729]/15"
                            : "bg-gradient-to-t from-[#0B1729]/80 via-[#0B1729]/10 to-transparent"
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute bottom-3.5 inset-x-0 skew-x-[13deg] px-4 text-center text-white transition-all duration-300 ${
                        idx === 0 ? "pl-8" : ""
                      } ${idx === countries.length - 1 ? "pr-8" : ""}`}
                    >
                      <span
                        className={`block font-bold tracking-wide drop-shadow transition-all duration-300 ${
                          isActive ? "text-[17px]" : "text-[13.5px]"
                        }`}
                      >
                        {country.name}
                      </span>
                      <p
                        className={`mx-auto max-w-[200px] overflow-hidden text-[11.5px] leading-snug text-white/90 drop-shadow-sm transition-all duration-300 ${
                          isActive ? "mt-1 max-h-12 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        {country.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </AppleSectionReveal>

        {/* Mobile & Tablet Layout (< lg) — Interactive Finger-Scrub Spotlight */}
        <AppleSectionReveal className="lg:hidden">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
              Explore Global Studies
            </h2>
            <p className="mt-1.5 text-[14px] sm:text-[15px] font-normal leading-[1.45] text-[#3A4D6B]">
              Your dream university is closer than you think.
            </p>
          </div>

          <div
            ref={mobileRowRef}
            onTouchStart={handleMobileTouchStart}
            onTouchMove={handleMobileTouchMove}
            onTouchEnd={handleMobileTouchEnd}
            onTouchCancel={handleMobileTouchEnd}
            onMouseLeave={() => setActiveMobileId(null)}
            className="mt-5 flex h-[188px] w-full touch-pan-y select-none gap-1.5 overflow-hidden sm:h-[235px] sm:gap-2.5"
          >
            {countries.map((country) => {
              const isActive = activeMobileId === country.id;
              const isDimmed = activeMobileId !== null && !isActive;

              return (
                <Link
                  key={country.id}
                  to={`/study-abroad?country=${country.id}`}
                  data-country-id={country.id}
                  onMouseEnter={() => setActiveMobileId(country.id)}
                  onFocus={() => setActiveMobileId(country.id)}
                  onBlur={() => setActiveMobileId(null)}
                  onClick={handleMobileCardClick}
                  style={{
                    flexGrow: activeMobileId === null ? 1 : isActive ? 3.8 : 0.55,
                    flexBasis: 0,
                  }}
                  className={`group relative min-w-0 overflow-hidden rounded-[12px] bg-[#E3E9F2] shadow-xs transition-[flex-grow,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "shadow-md ring-2 ring-[#1466E8]/45" : ""
                  }`}
                  aria-label={`Explore studying in ${country.name}`}
                >
                  <img
                    src={country.image}
                    alt={country.alt}
                    draggable={false}
                    className={`pointer-events-none h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "scale-[1.05]" : "scale-100"
                    }`}
                    loading="lazy"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-t from-[#071120]/90 via-[#0B1729]/30 to-transparent"
                        : isDimmed
                          ? "bg-gradient-to-t from-[#0B1729]/85 via-[#0B1729]/25 to-[#0B1729]/10"
                          : "bg-gradient-to-t from-[#0B1729]/80 via-transparent to-transparent"
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-2 px-2 text-center text-white">
                    <span
                      className={`block truncate font-semibold drop-shadow transition-all duration-300 ${
                        isActive
                          ? "text-[14.5px] font-bold sm:text-[16px]"
                          : isDimmed
                            ? "text-[9.5px] opacity-85 sm:text-[11px]"
                            : "text-[11px] sm:text-[12.5px]"
                      }`}
                    >
                      {country.name}
                    </span>
                    <p
                      className={`mx-auto max-w-[180px] overflow-hidden text-[10px] leading-tight text-white/90 drop-shadow-sm transition-all duration-300 sm:text-[11.5px] ${
                        isActive ? "mt-0.5 max-h-10 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {country.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </AppleSectionReveal>
      </div>
    </section>
  );
}

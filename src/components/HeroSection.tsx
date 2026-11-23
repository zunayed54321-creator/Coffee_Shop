import {useState} from 'react';
import {HERO_IMAGE_SRC} from '../data/cafeData';
import {BrandLogo, TornPaperDivider} from './CafeIcons';

interface HeroSectionProps {
  onOpenReservation: () => void;
}

export function HeroSection({onOpenReservation}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <header className="relative w-full">
      {/* Fixed full-width dark espresso extraction background */}
      {!heroImgFailed ? (
        <img
          src={HERO_IMAGE_SRC}
          alt="Fresh double espresso pouring with golden crema into a dark charcoal ceramic cup"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgFailed(true)}
          className="pointer-events-none fixed top-0 left-0 z-0 h-[640px] w-full object-cover object-center sm:h-[680px] md:h-[720px]"
        />
      ) : (
        <div
          className="pointer-events-none fixed top-0 left-0 z-0 h-[640px] w-full bg-gradient-to-b from-[#231D18] via-[#171310] to-[#0E0B09] sm:h-[680px] md:h-[720px]"
          aria-hidden="true"
        />
      )}

      {/* Measured dark espresso overlay for high contrast across all viewport sizes */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/48 to-black/68"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.58)_100%)]"
        aria-hidden="true"
      />

      {/* Hero foreground content (scrolls upward over the fixed background image) */}
      <div className="relative z-[5] mx-auto flex min-h-[540px] max-w-[1040px] flex-col items-center px-6 pt-7 pb-24 sm:min-h-[600px] sm:pt-9 sm:pb-28 md:min-h-[650px] md:pb-32">
        {/* Top centered navigation */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-center gap-8 sm:gap-12 md:gap-16"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:text-[14px]"
          >
            Menu
          </a>
          <button
            type="button"
            onClick={onOpenReservation}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:text-[14px]"
          >
            Reservation
          </button>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:text-[14px]"
          >
            About Us
          </a>
        </nav>

        {/* Centered brand logo, headline, and CTA */}
        <div className="mt-10 flex flex-1 flex-col items-center justify-center text-center sm:mt-12">
          <BrandLogo variant="light" className="w-[168px] sm:w-[196px] md:w-[214px]" />

          <h1 className="mt-6 max-w-3xl font-serif text-[40px] leading-[1.09] font-light tracking-[0.01em] text-white [text-wrap:balance] sm:mt-7 sm:text-[54px] md:text-[66px]">
            Where Every Sip Feels
            <br />
            Like Home.
          </h1>

          <div className="mt-8 sm:mt-10">
            <button
              type="button"
              onClick={onOpenReservation}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-9 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#1A1A1A] uppercase shadow-sm transition-all duration-150 hover:bg-[#C29967] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:px-11 sm:py-3.5 sm:text-[12px]"
            >
              BOOK A TABLE
            </button>
          </div>
        </div>
      </div>

      {/* Organic torn-paper / brush-stroke white bottom edge */}
      <TornPaperDivider className="absolute inset-x-0 bottom-0 z-[9] -mb-[1px]" />
    </header>
  );
}

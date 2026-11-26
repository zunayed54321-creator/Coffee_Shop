import {useState} from 'react';
import {HERO_IMAGE_SRC} from '../data/cafeData';
import {BrandLogo, TornPaperDivider} from './CafeIcons';

interface HeroSectionProps {
  onNavigateMenu: () => void;
  onNavigateReservation: () => void;
}

export function HeroSection({
  onNavigateMenu,
  onNavigateReservation,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <header className="relative w-full bg-[#0B0907]">
      {/* Fixed full-width dark espresso extraction background */}
      {!heroImgFailed ? (
        <img
          src={HERO_IMAGE_SRC}
          alt="Fresh double espresso pouring with golden crema into a dark charcoal ceramic cup"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgFailed(true)}
          className="pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-full object-cover object-center brightness-[0.72] contrast-[1.15] sm:h-[520px] md:h-[580px]"
        />
      ) : (
        <div
          className="pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-full bg-gradient-to-b from-[#1B1612] via-[#120F0C] to-[#0A0807] sm:h-[520px] md:h-[580px]"
          aria-hidden="true"
        />
      )}

      {/* Clean subtle near-black vignette without milky haze */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-black/25 to-black/55"
        aria-hidden="true"
      />

      {/* Hero foreground content (scrolls upward over the fixed background image) */}
      <div className="relative z-[5] mx-auto flex min-h-[420px] max-w-[1040px] flex-col items-center px-6 pt-4 pb-9 sm:min-h-[470px] sm:pt-7 sm:pb-12 md:min-h-[520px] md:pt-8 md:pb-12">
        {/* Top Navigation Bar (Desktop/Tablet sm+): Logo on Left Corner, Nav Links on Right */}
        <div className="hidden w-full items-center justify-between sm:flex">
          <a
            href="#"
            aria-label="THE Mornings & Mugs CAFE"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E]"
          >
            <BrandLogo variant="light" className="w-[126px] md:w-[142px]" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-8 md:gap-12"
          >
            <a
              href="#/menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMenu();
              }}
              className="whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] md:text-[14px]"
            >
              Menu
            </a>
            <button
              type="button"
              onClick={onNavigateReservation}
              className="cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] md:text-[14px]"
            >
              Reservation
            </button>
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 py-1.5 text-[13px] font-normal tracking-[0.04em] text-white/90 transition-colors duration-150 hover:text-[#D2AC7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] md:text-[14px]"
            >
              About Us
            </a>
          </nav>
        </div>

        {/* Centered brand logo (mobile only), headline, and CTA */}
        <div className="flex w-full flex-1 flex-col items-center text-center sm:justify-center">
          <BrandLogo variant="light" className="my-auto w-[192px] sm:hidden" />

          <div className="flex flex-col items-center sm:mt-10 md:mt-14">
            <h1 className="max-w-3xl font-serif text-[33px] leading-[1.12] font-light tracking-[0.01em] text-white [text-wrap:balance] sm:text-[50px] sm:leading-[1.08] md:text-[62px] lg:text-[68px]">
              Where Every Sip Feels
              <br />
              Like Home.
            </h1>

            <div className="mt-3.5 flex items-center justify-center gap-3 sm:mt-6 md:mt-7">
              <button
                type="button"
                onClick={onNavigateReservation}
                className="inline-block cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] border border-[#D2AC7E] bg-[#D2AC7E] px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#1A1A1A] uppercase shadow-sm transition-all duration-150 hover:border-[#C29967] hover:bg-[#C29967] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:px-9 sm:py-3.5 sm:text-[12px] sm:tracking-[0.2em]"
              >
                BOOK A TABLE
              </button>

              <a
                href="#/menu"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateMenu();
                }}
                className="inline-block cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] border border-white/75 bg-black/25 px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-150 hover:border-[#D2AC7E] hover:text-[#D2AC7E] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AC7E] sm:hidden"
              >
                VIEW MENU
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Organic torn-paper / brush-stroke white bottom edge */}
      <TornPaperDivider className="absolute inset-x-0 bottom-0 z-[9] -mb-[1px]" />
    </header>
  );
}

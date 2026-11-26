import {useState} from 'react';
import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {ABOUT_BG_IMAGE_SRC} from '../data/cafeData';
import {BrandLogo} from './CafeIcons';

interface AboutFooterProps {
  onNavigateMenu: () => void;
  onNavigateReservation: () => void;
}

export function AboutFooter({
  onNavigateMenu,
  onNavigateReservation,
}: AboutFooterProps) {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <>
      {/* Editorial About Us Section with fixed moody roastery backdrop and crisp white/gold typography */}
      <section
        id="about"
        className={`relative scroll-mt-8 overflow-hidden border-t border-[#2E2722] py-12 md:py-16 lg:py-24 ${
          bgFailed
            ? 'bg-gradient-to-br from-[#231C17] via-[#17120F] to-[#0E0B09]'
            : "bg-[#16120F] bg-[url('/src/assets/images/about_roastery_moody_1795443041599.jpg')] bg-cover bg-center md:bg-fixed"
        }`}
      >
        {/* Lightweight image availability probe for zero-broken-background fallback */}
        <img
          src={ABOUT_BG_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="hidden"
        />

        {/* Measured dark espresso overlay for high contrast across bright highlights */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/68 via-black/60 to-black/72"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1040px] px-6">
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#D2AC7E] uppercase">
            About Us
          </p>

          <div className="mt-2.5 grid grid-cols-1 items-start gap-12 md:mt-3 md:grid-cols-12 md:items-stretch md:gap-8 lg:gap-14">
            {/* Left: Cafe Story */}
            <div className="md:col-span-7">
              <h2 className="font-serif text-[27px] leading-[1.15] font-light text-white md:text-[34px] md:leading-[1.12] lg:text-[46px] lg:[text-wrap:balance]">
                Small-Batch Roasting,
                <br className="lg:hidden" />{' '}
                Unhurried Mornings.
              </h2>

              {/* Concise Copy (Mobile & Tablet) */}
              <p className="mt-3.5 font-sans text-[13px] leading-[1.65] tracking-[0.01em] text-white/88 md:mt-4 md:text-[13.5px] md:leading-[1.7] lg:hidden">
                We roast small-batch Arabica beans daily and pull every espresso shot by hand alongside fresh croissants and Turkish coffee.
              </p>
              <p className="mt-2.5 font-sans text-[13px] leading-[1.65] tracking-[0.01em] text-white/88 md:mt-3 md:text-[13.5px] md:leading-[1.7] lg:hidden">
                Stop by for a quick morning cup or linger over weekend brunch—our doors are open to make every sip feel like home.
              </p>

              {/* Full Desktop Copy */}
              <p className="mt-5 hidden font-sans text-[14px] leading-[1.8] tracking-[0.01em] text-white/88 lg:block">
                Founded as a neighborhood refuge for slow conversations and honest coffee, THE Mornings &amp; Mugs CAFE roasts ethically sourced Arabica beans in small daily batches. Every espresso shot is dialed in by hand each morning alongside warm croissants, custard-soaked brioche, and traditional copper-pot Turkish coffee.
              </p>
              <p className="mt-4 hidden font-sans text-[14px] leading-[1.8] tracking-[0.01em] text-white/88 lg:block">
                Whether you stop by for a quick ribbed-sleeve cup on your morning walk or settle into a sunlit window table for weekend brunch, our doors are open to make every sip feel like home.
              </p>
            </div>

            {/* Right: Visit & Hours Ledger (Tablet & Desktop) */}
            <div className="hidden border-t border-white/20 pt-8 md:col-span-5 md:flex md:items-center md:border-t-0 md:border-l md:pt-0 md:pl-7 lg:pl-10">
              <dl className="space-y-4 font-sans text-[13px] lg:space-y-5 lg:text-[13.5px]">
                <div className="flex items-start gap-3 lg:gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D2AC7E]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-semibold text-white">Opening Hours</dt>
                    <dd className="mt-1 space-y-0.5 text-white/85 tabular-nums">
                      <p>Mon – Fri: 7:00 AM – 7:00 PM</p>
                      <p>Sat – Sun: 8:00 AM – 8:00 PM</p>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 lg:gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D2AC7E]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-semibold text-white">Location</dt>
                    <dd className="mt-1 text-white/85">
                      214 Mercer Street, Roastery District
                      <br />
                      Portland, OR 97205
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 lg:gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D2AC7E]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-semibold text-white">Reservations Desk</dt>
                    <dd className="mt-1 text-white/85 tabular-nums">
                      <span>(503) 555-0194</span>
                      <span className="hidden lg:inline"> · </span>
                      <br className="lg:hidden" />
                      <span>hello@morningsandmugs.cafe</span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Minimal Footer */}
      <footer className="border-t border-[#EAE4DC] bg-white py-10 md:py-12">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <a
            href="#"
            aria-label="Back to top — THE Mornings & Mugs CAFE"
            className="hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56] md:block"
          >
            <BrandLogo variant="dark" className="w-[128px]" />
          </a>

          <nav aria-label="Footer navigation" className="hidden items-center gap-8 text-[12.5px] text-[#6B6560] md:flex">
            <a
              href="#/menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMenu();
              }}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1A1A]"
            >
              Menu
            </a>
            <button
              type="button"
              onClick={onNavigateReservation}
              className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1A1A]"
            >
              Reservation
            </button>
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1A1A]"
            >
              About Us
            </a>
          </nav>

          {/* Mobile-only Cafe Details: Opening Hours -> Phone -> Email -> Address */}
          <div className="flex w-full flex-col items-start text-left font-sans text-[13px] text-[#6B6560] md:hidden">
            <div className="mb-2.5 flex flex-col items-start gap-0.5 tabular-nums">
              <span className="inline-flex items-center gap-2 font-medium text-[#1A1A1A]">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#9E7B56]" strokeWidth={1.6} aria-hidden="true" />
                <span>Mon – Fri: 7:00 AM – 7:00 PM</span>
              </span>
              <span className="pl-[22px]">Sat – Sun: 8:00 AM – 8:00 PM</span>
            </div>

            <a
              href="tel:5035550194"
              className="inline-flex items-center gap-2 leading-snug tabular-nums transition-colors hover:text-[#1A1A1A]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#9E7B56]" strokeWidth={1.6} aria-hidden="true" />
              <span>(503) 555-0194</span>
            </a>

            <a
              href="mailto:hello@morningsandmugs.cafe"
              className="inline-flex items-center gap-2 leading-snug transition-colors hover:text-[#1A1A1A]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#9E7B56]" strokeWidth={1.6} aria-hidden="true" />
              <span>hello@morningsandmugs.cafe</span>
            </a>

            <p className="inline-flex items-start gap-2 leading-snug">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E7B56]" strokeWidth={1.6} aria-hidden="true" />
              <span>214 Mercer Street, Roastery District, Portland, OR 97205</span>
            </p>
          </div>

          <p className="w-full border-t border-[#EAE4DC] pt-5 text-center font-sans text-[11.5px] text-[#6B6560] md:w-auto md:border-t-0 md:pt-0">
            &copy; {new Date().getFullYear()} THE Mornings &amp; Mugs CAFE
          </p>
        </div>
      </footer>
    </>
  );
}

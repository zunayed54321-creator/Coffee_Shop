import {useState} from 'react';
import {Clock, MapPin, Phone} from 'lucide-react';
import {ABOUT_BG_IMAGE_SRC} from '../data/cafeData';
import {BrandLogo} from './CafeIcons';

interface AboutFooterProps {
  onOpenReservation: () => void;
}

export function AboutFooter({onOpenReservation}: AboutFooterProps) {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <>
      {/* Editorial About Us Section with fixed moody roastery backdrop and crisp white/gold typography */}
      <section
        id="about"
        className={`relative scroll-mt-8 overflow-hidden border-t border-[#2E2722] py-20 sm:py-24 ${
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
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-14">
            {/* Left: Cafe Story */}
            <div className="md:col-span-7">
              <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#D2AC7E] uppercase">
                About Us
              </p>
              <h2 className="mt-3 font-serif text-[38px] leading-[1.12] font-light text-white [text-wrap:balance] sm:text-[46px]">
                Small-Batch Roasting, Unhurried Mornings.
              </h2>
              <p className="mt-5 font-sans text-[14px] leading-[1.8] tracking-[0.01em] text-white/88">
                Founded as a neighborhood refuge for slow conversations and honest coffee, THE Mornings &amp; Mugs CAFE roasts ethically sourced Arabica beans in small daily batches. Every espresso shot is dialed in by hand each morning alongside warm croissants, custard-soaked brioche, and traditional copper-pot Turkish coffee.
              </p>
              <p className="mt-4 font-sans text-[14px] leading-[1.8] tracking-[0.01em] text-white/88">
                Whether you stop by for a quick ribbed-sleeve cup on your morning walk or settle into a sunlit window table for weekend brunch, our doors are open to make every sip feel like home.
              </p>
            </div>

            {/* Right: Visit & Hours Ledger */}
            <div className="border-t border-white/20 pt-8 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <h3 className="font-serif text-[26px] font-normal text-white">
                Visit the Cafe
              </h3>

              <dl className="mt-6 space-y-5 font-sans text-[13.5px]">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D2AC7E]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-semibold text-white">Opening Hours</dt>
                    <dd className="mt-1 space-y-0.5 text-white/85 tabular-nums">
                      <p>Mon – Fri: 7:00 AM – 7:00 PM</p>
                      <p>Sat – Sun: 8:00 AM – 8:00 PM</p>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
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

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D2AC7E]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-semibold text-white">Reservations Desk</dt>
                    <dd className="mt-1 text-white/85 tabular-nums">
                      (503) 555-0194 · hello@morningsandmugs.cafe
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-8 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#1A1A1A] uppercase transition-colors duration-150 hover:bg-[#C29967] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AC7E]"
                >
                  Book a Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Minimal Footer */}
      <footer className="border-t border-[#EAE4DC] bg-white py-12">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <a
            href="#"
            aria-label="Back to top — THE Mornings & Mugs CAFE"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56]"
          >
            <BrandLogo variant="dark" className="w-[128px]" />
          </a>

          <nav aria-label="Footer navigation" className="flex items-center gap-8 text-[12.5px] text-[#6B6560]">
            <a
              href="#menu"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1A1A]"
            >
              Menu
            </a>
            <button
              type="button"
              onClick={onOpenReservation}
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

          <p className="font-sans text-[11.5px] text-[#6B6560]">
            &copy; {new Date().getFullYear()} THE Mornings &amp; Mugs CAFE
          </p>
        </div>
      </footer>
    </>
  );
}

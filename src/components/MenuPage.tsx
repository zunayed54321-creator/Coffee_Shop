import {useState} from 'react';
import {ArrowLeft, Coffee} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/cafeData';
import {BrandLogo} from './CafeIcons';

interface MenuPageProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
  onNavigateHome: () => void;
  onNavigateReservation: () => void;
}

function MenuCardImage({item}: {item: MenuItem}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative h-[100px] w-full overflow-hidden bg-[#EFE8DE] sm:h-[145px] md:h-[168px]">
      {!imgFailed ? (
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#F3ECE3] to-[#E6DACB] p-4 text-center">
          <Coffee className="h-5 w-5 text-[#9E7B56]" strokeWidth={1.5} />
          <span className="font-serif text-sm text-[#1A1A1A]">{item.name}</span>
        </div>
      )}
    </div>
  );
}

export function MenuPage({
  activeCategory,
  onCategoryChange,
  onNavigateHome,
  onNavigateReservation,
}: MenuPageProps) {
  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF7F3] text-[#1A1A1A]">
      {/* Minimal Top Bar: Arrow Back Button on Left, Brand Logo on Right */}
      <header className="border-b border-[#EAE4DC] bg-[#FAF7F3]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="Back to Home"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1A1A1A] transition-colors duration-150 hover:bg-[#EFE8DE] hover:text-[#9E7B56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="THE Mornings & Mugs CAFE — Return to Home"
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56]"
          >
            <BrandLogo variant="dark" className="w-[106px] sm:w-[122px]" />
          </button>
        </div>
      </header>

      {/* Main Illustrated Menu Content */}
      <main className="mx-auto max-w-[1040px] px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
        <div className="text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#9E7B56] uppercase">
            THE Mornings &amp; Mugs CAFE
          </p>
          <h1 className="mt-2 font-serif text-[40px] leading-[1.08] font-light tracking-[0.01em] text-[#1A1A1A] sm:text-[52px] md:text-[58px]">
            Our Menu
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl font-sans text-[13px] leading-relaxed text-[#6B6560] sm:text-[14px]">
            Small-batch roasts, slow-simmered traditional brews, and warm pastries baked before sunrise.
          </p>
        </div>

        {/* Single-Line Horizontally Scrollable Category Buttons */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-7 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:mt-9 sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] border px-3.5 py-2 font-sans text-[11.5px] font-medium tracking-[0.04em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] sm:px-4 sm:text-[12px] ${
                  isActive
                    ? 'border-[#D2AC7E] bg-[#D2AC7E] text-[#1A1A1A]'
                    : 'border-[#EAE4DC] bg-white text-[#6B6560] hover:border-[#D2AC7E] hover:text-[#1A1A1A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Compact Menu Grid: 2 Columns on Mobile/Tablet, 3 Columns on Desktop */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:gap-6 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[#EAE4DC] bg-white transition-colors duration-150 hover:border-[#D2AC7E]"
            >
              <MenuCardImage item={item} />

              <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-sans text-[12.5px] leading-snug font-semibold tracking-[0.01em] text-[#1A1A1A] sm:text-[14.5px]">
                      {item.name}
                    </h2>
                    <span className="shrink-0 font-sans text-[12px] font-semibold text-[#1A1A1A] tabular-nums sm:text-[14px]">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="mt-0.5 truncate font-sans text-[10px] text-[#9E7B56] sm:mt-1 sm:text-[11.5px]">
                    <span>{item.category}</span>
                    {item.note && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>{item.note}</span>
                      </>
                    )}
                  </div>

                  <p className="mt-1.5 line-clamp-2 font-sans text-[11px] leading-[1.4] text-[#6B6560] sm:mt-2 sm:text-[12px] sm:leading-[1.5]">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Reservation Callout */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-[4px] border border-[#EAE4DC] bg-white px-6 py-8 text-center sm:flex-row sm:px-9 sm:text-left">
          <div>
            <h2 className="font-serif text-[28px] leading-tight font-light text-[#1A1A1A] sm:text-[32px]">
              Join Us for Morning Coffee &amp; Brunch
            </h2>
            <p className="mt-1 font-sans text-[13px] text-[#6B6560]">
              Oat, almond, and lactose-free milk available on request across all espresso and matcha drinks.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateReservation}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-8 py-3.5 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#1A1A1A] uppercase transition-colors duration-150 hover:bg-[#C29967] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56]"
          >
            BOOK A TABLE
          </button>
        </div>
      </main>

      {/* Quiet Cream-White Footer */}
      <footer className="border-t border-[#EAE4DC] bg-white py-8">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <button
            type="button"
            onClick={onNavigateHome}
            className="cursor-pointer font-sans text-[12px] text-[#6B6560] transition-colors hover:text-[#1A1A1A]"
          >
            &larr; Return to Landing Page
          </button>
          <p className="font-sans text-[11.5px] text-[#6B6560]">
            &copy; {new Date().getFullYear()} THE Mornings &amp; Mugs CAFE
          </p>
        </div>
      </footer>
    </div>
  );
}

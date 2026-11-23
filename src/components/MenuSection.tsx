import {MENU_CATEGORIES, MENU_ITEMS, type MenuCategory} from '../data/cafeData';

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
  onOpenReservation: () => void;
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
  onOpenReservation,
}: MenuSectionProps) {
  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="scroll-mt-8 bg-white pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-22">
      <div className="mx-auto max-w-[1040px] px-6">
        {/* Centered thin-serif "Our Menu" heading matching the reference preview */}
        <div className="text-center">
          <h2 className="font-serif text-[42px] leading-[1.1] font-light tracking-[0.01em] text-[#1A1A1A] sm:text-[50px] md:text-[56px]">
            Our Menu
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-sans text-[13px] leading-relaxed text-[#6B6560] sm:text-[14px]">
            Small-batch roasts, slow-simmered traditional brews, and warm pastries baked before sunrise.
          </p>
        </div>

        {/* Clean interactive category filter tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-[#EAE4DC] pb-3 sm:gap-x-9"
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
                className={`relative cursor-pointer whitespace-nowrap shrink-0 pb-2 text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56] sm:text-[12.5px] ${
                  isActive
                    ? 'text-[#1A1A1A]'
                    : 'text-[#6B6560] hover:text-[#1A1A1A]'
                }`}
              >
                {category}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#9E7B56]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Two-column editorial menu ledger */}
        <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-0 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex items-start justify-between gap-6 border-b border-[#EAE4DC] py-5 transition-colors duration-150 hover:bg-[#FAF7F3]/70 sm:px-2"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="font-sans text-[13.5px] font-semibold tracking-[0.02em] text-[#1A1A1A] sm:text-[14px]">
                    {item.name}
                  </h3>
                  {item.note && (
                    <>
                      <span aria-hidden="true" className="text-xs text-[#9E7B56]">
                        ·
                      </span>
                      <span className="font-sans text-[11.5px] font-normal text-[#9E7B56]">
                        {item.note}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 font-sans text-[12.5px] leading-[1.6] text-[#6B6560]">
                  {item.description}
                </p>
              </div>

              <span className="shrink-0 font-sans text-[14px] font-semibold tracking-[0.02em] text-[#1A1A1A] tabular-nums">
                ${item.price.toFixed(2)}
              </span>
            </article>
          ))}
        </div>

        {/* Quiet menu footer prompt */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EAE4DC] pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-[12.5px] text-[#6B6560]">
            Oat, almond, and lactose-free milk available on request. Ask your barista for our seasonal single-origin pour-over.
          </p>
          <button
            type="button"
            onClick={onOpenReservation}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-7 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#1A1A1A] uppercase transition-colors duration-150 hover:bg-[#C29967] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56]"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </section>
  );
}

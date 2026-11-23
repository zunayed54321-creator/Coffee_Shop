import {LEFT_HIGHLIGHTS, RIGHT_HIGHLIGHTS, type HighlightItem, type MenuCategory} from '../data/cafeData';
import {HighlightIcon} from './CafeIcons';
import {TakeawayCupIllustration} from './TakeawayCupIllustration';

interface MenuHighlightsProps {
  onSelectCategory: (category: MenuCategory) => void;
}

function HighlightRow({
  item,
  align,
  onSelect,
}: {
  item: HighlightItem;
  align: 'left-column' | 'right-column';
  onSelect: () => void;
}) {
  const isLeftColumn = align === 'left-column';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer items-center gap-4 rounded-md p-2 text-left transition-colors duration-150 hover:bg-[#FAF7F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] sm:gap-5 ${
        isLeftColumn ? 'md:flex-row md:justify-end md:text-right' : 'flex-row justify-start text-left'
      }`}
    >
      {/* On desktop left column: text first, icon on the right. On mobile: icon left, text right. */}
      <div
        className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          isLeftColumn ? 'order-1 md:order-2' : 'order-1'
        }`}
      >
        <HighlightIcon id={item.id} className="h-11 w-11 sm:h-12 sm:w-12" />
      </div>

      <div className={`max-w-[245px] ${isLeftColumn ? 'order-2 md:order-1' : 'order-2'}`}>
        <h2 className="font-sans text-[12px] font-bold tracking-[0.07em] text-[#1A1A1A] uppercase transition-colors duration-150 group-hover:text-[#9E7B56] sm:text-[13px]">
          {item.title}
        </h2>
        <p className="mt-1.5 font-sans text-[11.5px] leading-[1.55] font-normal text-[#6B6560] sm:text-[12px]">
          {item.description}
        </p>
      </div>
    </button>
  );
}

export function MenuHighlights({onSelectCategory}: MenuHighlightsProps) {
  const handleSelect = (category: MenuCategory) => {
    onSelectCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      aria-label="Cafe signature highlights"
      className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 md:pt-16 md:pb-24"
    >
      <div className="mx-auto max-w-[1040px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_220px_1fr] md:gap-6 lg:grid-cols-[1fr_256px_1fr] lg:gap-10">
          {/* Left Column: Breakfast Favorites (Right-aligned on desktop + brown outline icon) */}
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {LEFT_HIGHLIGHTS.map((item) => (
              <HighlightRow
                key={item.id}
                item={item}
                align="left-column"
                onSelect={() => handleSelect(item.targetCategory)}
              />
            ))}
          </div>

          {/* Center Column: Vector Takeaway Cup with Ribbed Kraft Sleeve */}
          <div className="flex items-center justify-center py-2 md:py-0">
            <TakeawayCupIllustration className="w-[190px] sm:w-[215px] md:w-[228px] lg:w-[244px]" />
          </div>

          {/* Right Column: Coffee Selections (Brown outline icon + left-aligned text) */}
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {RIGHT_HIGHLIGHTS.map((item) => (
              <HighlightRow
                key={item.id}
                item={item}
                align="right-column"
                onSelect={() => handleSelect(item.targetCategory)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

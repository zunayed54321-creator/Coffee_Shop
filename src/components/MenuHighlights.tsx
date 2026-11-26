import {LEFT_HIGHLIGHTS, RIGHT_HIGHLIGHTS, type HighlightItem, type MenuCategory} from '../data/cafeData';
import {HighlightIcon} from './CafeIcons';
import {TakeawayCupIllustration} from './TakeawayCupIllustration';

interface MenuHighlightsProps {
  onSelectCategory: (category: MenuCategory) => void;
}

const FEATURED_HIGHLIGHTS: HighlightItem[] = [
  LEFT_HIGHLIGHTS[0], // Croissant
  LEFT_HIGHLIGHTS[1], // French Toast
  RIGHT_HIGHLIGHTS[0], // Turkish Coffee
  RIGHT_HIGHLIGHTS[2], // Morning Coffee
];

function HighlightRow({
  item,
  align,
  compact = false,
  onSelect,
}: {
  item: HighlightItem;
  align: 'left-column' | 'right-column';
  compact?: boolean;
  onSelect: () => void;
}) {
  const isLeftColumn = align === 'left-column';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer items-start rounded-md text-left transition-colors duration-150 hover:bg-[#FAF7F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] ${
        compact ? 'gap-3 p-1.5' : 'items-center gap-5 p-2'
      } ${
        isLeftColumn ? 'flex-row justify-end text-right' : 'flex-row justify-start text-left'
      }`}
    >
      <div
        className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          isLeftColumn ? 'order-2' : 'order-1'
        }`}
      >
        <HighlightIcon id={item.id} className={compact ? 'h-9 w-9' : 'h-12 w-12'} />
      </div>

      <div className={`${compact ? 'min-w-0 flex-1' : 'max-w-[245px]'} ${isLeftColumn ? 'order-1' : 'order-2'}`}>
        <h2
          className={`font-sans font-bold tracking-[0.07em] text-[#1A1A1A] uppercase transition-colors duration-150 group-hover:text-[#9E7B56] ${
            compact ? 'text-[12px]' : 'text-[13px]'
          }`}
        >
          {item.title}
        </h2>
        <p
          className={`font-sans font-normal text-[#6B6560] ${
            compact ? 'mt-1 text-[11.5px] leading-[1.5]' : 'mt-1.5 text-[12px] leading-[1.55]'
          }`}
        >
          {item.description}
        </p>
      </div>
    </button>
  );
}

export function MenuHighlights({onSelectCategory}: MenuHighlightsProps) {
  const allHighlights = [...LEFT_HIGHLIGHTS, ...RIGHT_HIGHLIGHTS];

  return (
    <section
      aria-label="Cafe signature highlights"
      className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 md:pt-14 md:pb-18 lg:pt-16 lg:pb-24"
    >
      {/* Mobile Layout (< md): Right-floated Takeaway Cup with tapered CSS shape-outside wrap & 4 items on left */}
      <div className="mx-auto max-w-[780px] px-6 md:hidden">
        <div className="flow-root">
          <div className="float-right ml-3.5 mb-2 w-[145px] [shape-margin:10px] [shape-outside:polygon(100%_0%,22%_8%,16%_15%,16%_20%,19%_22%,21%_36%,24%_66%,27%_88%,34%_94%,100%_94%)] sm:ml-6 sm:mb-3 sm:w-[195px] sm:[shape-margin:16px]">
            <TakeawayCupIllustration className="h-auto w-full" />
          </div>

          <div className="space-y-4 sm:space-y-5">
            {FEATURED_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href="#/menu"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(item.targetCategory);
                }}
                className="group block cursor-pointer py-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56]"
              >
                <span className="inline-flex items-center gap-2.5 align-middle">
                  <HighlightIcon
                    id={item.id}
                    className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
                  />
                  <span className="font-sans text-[12px] font-bold tracking-[0.07em] text-[#1A1A1A] uppercase transition-colors duration-150 group-hover:text-[#9E7B56] sm:text-[13px]">
                    {item.title}
                  </span>
                </span>
                <span className="mt-1 block font-sans text-[12px] leading-[1.6] font-normal text-[#6B6560] sm:text-[12.5px]">
                  {item.description}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet & Desktop Container (md+) */}
      <div className="mx-auto hidden max-w-[1040px] px-6 md:block">
        {/* Tablet Layout (md..lg): Cup on Left, 6 Signature Items in Balanced 2-Column Grid on Right */}
        <div className="grid grid-cols-[205px_1fr] items-center gap-8 lg:hidden">
          <div className="flex items-center justify-center">
            <TakeawayCupIllustration className="w-[205px]" />
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-5">
            {allHighlights.map((item) => (
              <HighlightRow
                key={item.id}
                item={item}
                align="right-column"
                compact
                onSelect={() => onSelectCategory(item.targetCategory)}
              />
            ))}
          </div>
        </div>

        {/* Desktop Layout (lg+): Original 3-Column Symmetric Showcase */}
        <div className="hidden grid-cols-[1fr_256px_1fr] items-center gap-10 lg:grid">
          {/* Left Column: Breakfast Favorites (Right-aligned + brown outline icon) */}
          <div className="space-y-10">
            {LEFT_HIGHLIGHTS.map((item) => (
              <HighlightRow
                key={item.id}
                item={item}
                align="left-column"
                onSelect={() => onSelectCategory(item.targetCategory)}
              />
            ))}
          </div>

          {/* Center Column: Vector Takeaway Cup with Ribbed Kraft Sleeve */}
          <div className="flex items-center justify-center">
            <TakeawayCupIllustration className="w-[244px]" />
          </div>

          {/* Right Column: Coffee Selections (Brown outline icon + left-aligned text) */}
          <div className="space-y-10">
            {RIGHT_HIGHLIGHTS.map((item) => (
              <HighlightRow
                key={item.id}
                item={item}
                align="right-column"
                onSelect={() => onSelectCategory(item.targetCategory)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

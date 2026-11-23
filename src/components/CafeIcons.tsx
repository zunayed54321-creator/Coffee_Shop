import type {HighlightIconId} from '../data/cafeData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Custom stacked emblem matching "THE Mornings & Mugs CAFE"
 * with a minimal steaming coffee cup tucked above the right shoulder.
 */
export function BrandLogo({variant = 'light', className = 'w-44'}: BrandLogoProps) {
  const primaryFill = variant === 'light' ? '#FFFFFF' : '#1A1A1A';
  const accentFill = variant === 'light' ? '#D2AC7E' : '#9E7B56';

  return (
    <svg
      viewBox="0 0 220 122"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="THE Mornings & Mugs CAFE"
    >
      {/* Minimal steaming coffee cup icon above right */}
      <g transform="translate(108, 4)">
        {/* Swirling aromatic steam */}
        <path
          d="M20 26C16 20 23 15 19 9C16 5 21 2 24 0C22 5 28 9 25 16C23 20 27 23 24 27"
          stroke={primaryFill}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 24C27 19 32 15 30 10C29 7 32 5 34 4"
          stroke={primaryFill}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Cup silhouette */}
        <path
          d="M10 31H41C41 42 35.5 50 25.5 50C15.5 50 10 42 10 31Z"
          stroke={primaryFill}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner liquid rim crescent */}
        <path
          d="M14.5 34.5C18 36.2 33 36.2 36.5 34.5"
          stroke={primaryFill}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Cup handle */}
        <path
          d="M41 34H46.5C49.5 34 51.5 36.2 51.5 39C51.5 42 49.2 44.5 45.8 44.5H39.5"
          stroke={primaryFill}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Saucer curve */}
        <path
          d="M6 53.5C14 55.8 37 55.8 45 53.5"
          stroke={primaryFill}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Small "THE" above Mornings */}
      <text
        x="48"
        y="61"
        fill={primaryFill}
        fontFamily="Montserrat, sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="2.4"
      >
        THE
      </text>

      {/* "Mornings" display line */}
      <text
        x="110"
        y="83"
        textAnchor="middle"
        fill={primaryFill}
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="800"
        fontSize="31"
        letterSpacing="-0.6"
      >
        Mornings
      </text>

      {/* "& Mugs" display line */}
      <text
        x="108"
        y="107"
        textAnchor="middle"
        fill={primaryFill}
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="-0.5"
      >
        &amp; Mugs
      </text>

      {/* Subtle warm gold "CAFE" tucked bottom right */}
      <text
        x="170"
        y="117"
        textAnchor="middle"
        fill={accentFill}
        fontFamily="Montserrat, sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="2.2"
      >
        CAFE
      </text>
    </svg>
  );
}

/**
 * Organic torn-paper / brush-stroke white divider spanning the full bottom edge of the hero.
 */
export function TornPaperDivider({className = ''}: {className?: string}) {
  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden leading-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[42px] w-full sm:h-[56px] md:h-[70px]"
      >
        {/* Subtle translucent paper fiber shadow edge */}
        <path
          d="M0 57 L26 53 L48 56 L73 51 L98 55 L126 50 L152 57 L180 54 L208 59 L235 55 L264 58 L293 52 L322 50 L351 47 L379 49 L410 46 L442 48 L472 52 L505 49 L536 47 L568 43 L602 45 L635 41 L668 38 L702 40 L738 35 L770 33 L805 31 L840 28 L875 30 L910 27 L946 28 L982 25 L1018 22 L1054 20 L1090 16 L1128 13 L1164 11 L1202 8 L1238 11 L1275 8 L1312 12 L1348 15 L1384 12 L1416 14 L1440 12 L1440 84 L0 84 Z"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />
        {/* Crisp primary torn-paper edge */}
        <path
          d="M0 62 L18 59 L34 61 L51 58 L69 61 L88 57 L107 60 L125 56 L142 62 L160 60 L177 63 L196 59 L214 63 L233 61 L252 63 L272 58 L290 55 L311 56 L332 52 L354 50 L375 53 L398 51 L419 52 L440 54 L463 57 L485 55 L508 52 L532 50 L556 47 L580 49 L604 46 L628 43 L653 42 L678 44 L703 41 L728 38 L754 36 L779 34 L805 33 L831 30 L857 32 L884 31 L910 29 L937 31 L963 28 L990 25 L1016 24 L1044 21 L1071 19 L1098 16 L1126 14 L1154 13 L1182 11 L1210 10 L1238 14 L1266 11 L1294 14 L1322 16 L1350 18 L1378 15 L1406 17 L1428 15 L1440 16 L1440 84 L0 84 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}

/**
 * Six custom inline SVG line-art icons rendered in roasted brown (#9E7B56).
 */
export function HighlightIcon({
  id,
  className = 'w-11 h-11',
}: {
  id: HighlightIconId;
  className?: string;
}) {
  const stroke = '#9E7B56';

  switch (id) {
    case 'croissant':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Outer croissant crescent */}
          <path
            d="M11.5 16.5C15.8 11.2 24.4 10.6 31.6 15.2C38.8 19.8 42.2 28.4 39.2 35.4C37.9 38.4 34.4 39.4 32.1 37.5C30.4 36.1 30.1 33.8 28.8 31.6C26.4 27.6 22.8 24.6 18.2 23.2C15.9 22.5 13.6 22.6 11.8 21.1C10.1 19.8 10.1 18.2 11.5 16.5Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Flaky laminated ridges */}
          <path
            d="M17.5 13.2C16.8 16.6 17.4 20.1 19.2 23.2"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M25.6 13C23.5 17.5 23.6 22.4 25.4 26.8"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M33.2 17.2C29.8 20.6 28.2 25.2 29.2 30.2"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M38.6 24.8C34.8 26.4 32.2 29.4 31.6 33.4"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Subtle curled tips */}
          <path
            d="M11.8 21.1C13.8 19.2 15.8 17.8 17.8 17.4"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'french-toast':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Back slice */}
          <path
            d="M22.5 14.2C23.5 11.6 26.8 10 31.2 10C36.6 10 40.5 12.6 40.5 15.8C40.5 17.4 39.4 18.8 38.2 19.7V32.5C38.2 34.4 36.6 36 34.7 36H30.5"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Front golden brioche slice */}
          <path
            d="M11.2 21.2C9.5 20.2 8.5 18.7 8.5 17C8.5 13.5 13.2 11 19.5 11C25.8 11 30.5 13.5 30.5 17C30.5 18.7 29.5 20.2 27.8 21.2V34.8C27.8 36.8 26.2 38.4 24.2 38.4H14.8C12.8 38.4 11.2 36.8 11.2 34.8V21.2Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner crumb contour */}
          <path
            d="M14.2 20.2C13.2 19.5 12.6 18.6 12.6 17.6C12.6 15.6 15.6 14 19.5 14C23.4 14 26.4 15.6 26.4 17.6C26.4 18.6 25.8 19.5 24.8 20.2V33.6C24.8 34.5 24.1 35.2 23.2 35.2H15.8C14.9 35.2 14.2 34.5 14.2 33.6V20.2Z"
            stroke={stroke}
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          {/* Melted butter / syrup detail */}
          <path
            d="M17.2 24.5L21.8 21.5M17.2 28.8L22.2 25.6"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    case 'pancakes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Butter pat & berry crown */}
          <rect
            x="20.5"
            y="10.5"
            width="7"
            height="4"
            rx="1"
            stroke={stroke}
            strokeWidth="1.4"
          />
          {/* Top pancake with syrup drips */}
          <path
            d="M10.5 18.5C10.5 15.8 16.5 14 24 14C31.5 14 37.5 15.8 37.5 18.5C37.5 21.2 31.5 23 24 23C16.5 23 10.5 21.2 10.5 18.5Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          {/* Syrup wave dripping over edge */}
          <path
            d="M15 20.5C16.5 21.5 17 24.5 18.8 24.5C20.5 24.5 20.8 21.8 22.8 21.8C24.8 21.8 25.2 25.2 27.2 25.2C29.2 25.2 29.4 21.6 31.5 20.8"
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Middle pancake */}
          <path
            d="M10.5 19.5V23.8C10.5 26.5 16.5 28.4 24 28.4C31.5 28.4 37.5 26.5 37.5 23.8V19.5"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          {/* Bottom pancake */}
          <path
            d="M10.5 25V29.5C10.5 32.2 16.5 34.1 24 34.1C31.5 34.1 37.5 32.2 37.5 29.5V25"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          {/* Serving plate */}
          <path
            d="M7 33.2C7 36.6 14.6 39 24 39C33.4 39 41 36.6 41 33.2"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'turkish-coffee':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Rising aroma curls */}
          <path
            d="M15.5 15.5C14.3 13.8 16.6 12.2 15.4 10.2"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M19.8 14.8C18.6 12.8 20.9 11 19.7 8.8"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M24.2 15.5C23 13.8 25.3 12.2 24.1 10.2"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Cezve flared spout & rim */}
          <path
            d="M12.5 19.5H26.5L24.8 23.2H15.2L12.5 19.5Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          {/* Tapered traditional copper body */}
          <path
            d="M15.2 23.2L12.4 37.2C12.2 38.2 13 39 14 39H26C27 39 27.8 38.2 27.6 37.2L24.8 23.2"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Decorative etched band */}
          <path
            d="M13.6 33.5H26.4"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Long angled handle */}
          <path
            d="M25.6 24.8L38.8 18.2C39.8 17.7 41 18.2 41.3 19.1C41.6 20 41.1 21 40.2 21.4L26.2 27.2"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'coffee-to-go':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Snap-on takeaway lid */}
          <path
            d="M15.5 13.5L17.2 10H30.8L32.5 13.5"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="13.5"
            y="13.5"
            width="21"
            height="3.5"
            rx="1.2"
            stroke={stroke}
            strokeWidth="1.45"
          />
          {/* Tapered paper cup */}
          <path
            d="M15.6 17L18.2 38.2C18.3 39 19 39.6 19.8 39.6H28.2C29 39.6 29.7 39 29.8 38.2L32.4 17"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Kraft sleeve lines */}
          <path
            d="M16.5 23H31.5M17.3 32.5H30.7"
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Tiny coffee bean center emblem */}
          <ellipse
            cx="24"
            cy="27.8"
            rx="2.3"
            ry="3"
            transform="rotate(20 24 27.8)"
            stroke={stroke}
            strokeWidth="1.25"
          />
          <path
            d="M24.8 25.1C23.8 26.8 24.1 28.8 23.2 30.4"
            stroke={stroke}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'morning-coffee':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Gentle morning steam */}
          <path
            d="M17 17.5C15.8 15.8 18.2 14.2 17 12.2"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M22.2 16.5C21 14.5 23.4 12.8 22.2 10.6"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M27.4 17.5C26.2 15.8 28.6 14.2 27.4 12.2"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Ceramic mug body */}
          <path
            d="M11.5 21.5H32.5V29.5C32.5 33.4 29.4 36.5 25.5 36.5H18.5C14.6 36.5 11.5 33.4 11.5 29.5V21.5Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Mug handle */}
          <path
            d="M32.5 23.5H36.2C38.3 23.5 40 25.2 40 27.3C40 29.4 38.3 31.1 36.2 31.1H32.5"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Coffee bean mark on mug */}
          <ellipse
            cx="22"
            cy="28.8"
            rx="2.3"
            ry="3"
            transform="rotate(18 22 28.8)"
            stroke={stroke}
            strokeWidth="1.25"
          />
          <path
            d="M22.7 26.2C21.8 27.8 22.1 29.7 21.3 31.3"
            stroke={stroke}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Saucer base */}
          <path
            d="M8.5 38.8C13.5 40.2 30.5 40.2 35.5 38.8"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

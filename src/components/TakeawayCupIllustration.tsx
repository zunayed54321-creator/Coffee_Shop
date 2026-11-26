import {useId} from 'react';

/**
 * Realistic, layered vector illustration of the signature white takeaway coffee cup
 * with a sculpted snap-on white lid, ribbed kraft-paper sleeve, subtle embossed cup shading,
 * centered "THE Mornings & Mugs CAFE" emblem, and soft studio contact shadow.
 */
export function TakeawayCupIllustration({className = 'w-[205px] sm:w-[225px] md:w-[235px]'}: {className?: string}) {
  const uid = useId().replace(/:/g, '');
  const ids = {
    groundShadow: `cupGroundShadow-${uid}`,
    bodyGrad: `cupBodyGrad-${uid}`,
    lidTopGrad: `lidTopGrad-${uid}`,
    lidRimGrad: `lidRimGrad-${uid}`,
    kraftSleeveGrad: `kraftSleeveGrad-${uid}`,
    castShadowGrad: `castShadowGrad-${uid}`,
    kraftSleeveClip: `kraftSleeveClip-${uid}`,
    upperCupClip: `upperCupClip-${uid}`,
  };

  const ribPositions = Array.from({length: 25}, (_, index) => 56 + index * 5.33);

  return (
    <svg
      viewBox="0 0 240 350"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="THE Mornings & Mugs CAFE takeaway coffee cup with ribbed kraft-paper sleeve"
    >
      <defs>
        {/* Studio ground shadow */}
        <radialGradient id={ids.groundShadow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1A1A1A" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#1A1A1A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
        </radialGradient>

        {/* Cylindrical white cup shading */}
        <linearGradient id={ids.bodyGrad} x1="48" y1="0" x2="192" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6D3CE" />
          <stop offset="16%" stopColor="#F2F0EC" />
          <stop offset="36%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F7F5F2" />
          <stop offset="88%" stopColor="#E6E2DC" />
          <stop offset="100%" stopColor="#CEC9C2" />
        </linearGradient>

        {/* Sculpted white lid top shading */}
        <linearGradient id={ids.lidTopGrad} x1="40" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DAD7D2" />
          <stop offset="22%" stopColor="#F7F6F4" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#ECEAE6" />
          <stop offset="100%" stopColor="#CFCBC4" />
        </linearGradient>

        {/* Lid rim band shading */}
        <linearGradient id={ids.lidRimGrad} x1="34" y1="0" x2="206" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C8C4BE" />
          <stop offset="18%" stopColor="#EFECE8" />
          <stop offset="42%" stopColor="#FFFFFF" />
          <stop offset="78%" stopColor="#E5E2DC" />
          <stop offset="100%" stopColor="#C2BDB6" />
        </linearGradient>

        {/* Ribbed kraft-paper sleeve cylindrical gradient */}
        <linearGradient id={ids.kraftSleeveGrad} x1="46" y1="0" x2="194" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#946D46" />
          <stop offset="15%" stopColor="#B88E63" />
          <stop offset="38%" stopColor="#D4AE83" />
          <stop offset="64%" stopColor="#C79F74" />
          <stop offset="86%" stopColor="#A87F56" />
          <stop offset="100%" stopColor="#85603C" />
        </linearGradient>

        {/* Subtle underside cast shadow under lid and sleeve */}
        <linearGradient id={ids.castShadowGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1A1A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
        </linearGradient>

        {/* Clip path for ribbed kraft sleeve */}
        <clipPath id={ids.kraftSleeveClip}>
          <path d="M51 124C92 132.5 148 132.5 189 124L181.5 232C146 240.5 94 240.5 58.5 232L51 124Z" />
        </clipPath>

        {/* Clip path for upper cup embossed coffee motifs */}
        <clipPath id={ids.upperCupClip}>
          <path d="M46 66L53 130C94 138 146 138 187 130L194 66H46Z" />
        </clipPath>
      </defs>

      {/* Soft contact shadow on pure white surface */}
      <ellipse cx="120" cy="316" rx="74" ry="13" fill={`url(#${ids.groundShadow})`} />
      <ellipse cx="120" cy="314" rx="54" ry="6.5" fill="#1A1A1A" fillOpacity="0.12" />

      {/* Main white paper cup body */}
      <path
        d="M46.5 67L66.2 303C66.8 309.5 90.5 315 120 315C149.5 315 173.2 309.5 173.8 303L193.5 67H46.5Z"
        fill={`url(#${ids.bodyGrad})`}
      />

      {/* Subtle embossed white-on-white coffee pattern on upper cup */}
      <g clipPath={`url(#${ids.upperCupClip})`} opacity="0.18">
        <circle cx="84" cy="96" r="14" stroke="#B5AFA6" strokeWidth="1.2" />
        <circle cx="154" cy="98" r="13" stroke="#B5AFA6" strokeWidth="1.2" />
        <path
          d="M112 88C117 82 126 84 128 92C130 100 121 106 114 102C107 98 107 94 112 88Z"
          stroke="#B5AFA6"
          strokeWidth="1.2"
        />
        <path d="M62 114Q72 106 82 114" stroke="#B5AFA6" strokeWidth="1.1" />
        <path d="M162 116Q172 108 182 116" stroke="#B5AFA6" strokeWidth="1.1" />
      </g>

      {/* Soft shadow cast by lid lip onto upper cup */}
      <path
        d="M46.5 67H193.5L192.2 81C150 86.5 90 86.5 47.8 81L46.5 67Z"
        fill={`url(#${ids.castShadowGrad})`}
      />

      {/* Soft shadow cast by kraft sleeve onto lower white cup */}
      <path
        d="M58.5 231C94 239.5 146 239.5 181.5 231L180.4 244.5C145 252.5 95 252.5 59.6 244.5L58.5 231Z"
        fill={`url(#${ids.castShadowGrad})`}
      />

      {/* Lower cup base subtle rim highlight */}
      <path
        d="M66.8 299C92 306.5 148 306.5 173.2 299"
        stroke="#D4CFC8"
        strokeWidth="1.2"
        opacity="0.7"
      />

      {/* Miniature dark emblem near bottom center of white cup (matching reference) */}
      <g transform="translate(105.5, 276) scale(0.132)">
        <g transform="translate(108, 4)">
          <path
            d="M20 26C16 20 23 15 19 9C16 5 21 2 24 0"
            stroke="#3B3530"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M10 31H41C41 42 35.5 50 25.5 50C15.5 50 10 42 10 31Z"
            stroke="#3B3530"
            strokeWidth="3.5"
          />
          <path
            d="M41 34H46.5C49.5 34 51.5 36.2 51.5 39C51.5 42 49.2 44.5 45.8 44.5H39.5"
            stroke="#3B3530"
            strokeWidth="3.5"
          />
        </g>
        <text
          x="110"
          y="83"
          textAnchor="middle"
          fill="#2B2623"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="800"
          fontSize="31"
        >
          Mornings
        </text>
        <text
          x="108"
          y="107"
          textAnchor="middle"
          fill="#2B2623"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="800"
          fontSize="30"
        >
          &amp; Mugs
        </text>
      </g>

      {/* Ribbed Kraft-Paper Sleeve */}
      <g>
        {/* Sleeve base surface */}
        <path
          d="M51 124C92 132.5 148 132.5 189 124L181.5 232C146 240.5 94 240.5 58.5 232L51 124Z"
          fill={`url(#${ids.kraftSleeveGrad})`}
        />

        {/* Corrugated vertical kraft ribs */}
        <g clipPath={`url(#${ids.kraftSleeveClip})`}>
          {ribPositions.map((xPos, i) => {
            const taper = (xPos - 120) * 0.9;
            return (
              <g key={i}>
                <line
                  x1={xPos}
                  y1="120"
                  x2={120 + taper}
                  y2="244"
                  stroke="#6D4B2B"
                  strokeWidth="1.2"
                  strokeOpacity="0.34"
                />
                <line
                  x1={xPos + 1.6}
                  y1="120"
                  x2={120 + taper + 1.6}
                  y2="244"
                  stroke="#F1D7B6"
                  strokeWidth="0.95"
                  strokeOpacity="0.28"
                />
              </g>
            );
          })}

          {/* Subtle top & bottom sleeve edge highlights */}
          <path
            d="M51 124.8C92 133.2 148 133.2 189 124.8"
            stroke="#E9CBA5"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d="M58.5 231.5C94 240 146 240 181.5 231.5"
            stroke="#5D3E21"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
        </g>

        {/* Crisp white "THE Mornings & Mugs CAFE" emblem printed on sleeve */}
        <g transform="translate(76, 154) scale(0.4)">
          {/* Steaming cup above right */}
          <g transform="translate(108, 4)">
            <path
              d="M20 26C16 20 23 15 19 9C16 5 21 2 24 0C22 5 28 9 25 16C23 20 27 23 24 27"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M29 24C27 19 32 15 30 10C29 7 32 5 34 4"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M10 31H41C41 42 35.5 50 25.5 50C15.5 50 10 42 10 31Z"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M41 34H46.5C49.5 34 51.5 36.2 51.5 39C51.5 42 49.2 44.5 45.8 44.5H39.5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M6 53.5C14 55.8 37 55.8 45 53.5"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>
          <text
            x="48"
            y="61"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="2.4"
          >
            THE
          </text>
          <text
            x="110"
            y="83"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Playfair Display', Georgia, serif"
            fontWeight="800"
            fontSize="31"
            letterSpacing="-0.6"
          >
            Mornings
          </text>
          <text
            x="108"
            y="107"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Playfair Display', Georgia, serif"
            fontWeight="800"
            fontSize="30"
            letterSpacing="-0.5"
          >
            &amp; Mugs
          </text>
          <text
            x="170"
            y="117"
            textAnchor="middle"
            fill="#F6E5CF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="2.2"
          >
            CAFE
          </text>
        </g>
      </g>

      {/* Sculpted White Snap-On Takeaway Lid */}
      <g>
        {/* Lid upper crown */}
        <path
          d="M52 38C52 33 82.4 29 120 29C157.6 29 188 33 188 38L192 50C192 55.5 159.8 59.5 120 59.5C80.2 59.5 48 55.5 48 50L52 38Z"
          fill={`url(#${ids.lidTopGrad})`}
        />
        {/* Lid top plateau & subtle recessed inner oval */}
        <ellipse cx="120" cy="36.5" rx="67.5" ry="7.8" fill="#F3F1EE" stroke="#DFDCD7" strokeWidth="1" />
        <ellipse cx="120" cy="36.2" rx="56" ry="5.5" fill="#EBE8E4" stroke="#E0DDD8" strokeWidth="0.9" />
        <ellipse cx="120" cy="35.6" rx="46" ry="3.8" fill="#F8F7F5" />

        {/* Subtle sip hole indentation */}
        <ellipse cx="152" cy="37.2" rx="5.5" ry="1.6" fill="#D5D1CB" />

        {/* Wide snap-on outer lid skirt/rim */}
        <path
          d="M41.5 52.5C41.5 48 76.6 44.5 120 44.5C163.4 44.5 198.5 48 198.5 52.5V65.5C198.5 71 163.4 75 120 75C76.6 75 41.5 71 41.5 65.5V52.5Z"
          fill={`url(#${ids.lidRimGrad})`}
        />
        {/* Crisp top highlight ridge of snap-on rim */}
        <path
          d="M42.5 53.2C76 58.6 164 58.6 197.5 53.2"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeOpacity="0.9"
        />
        {/* Middle lid step groove */}
        <path
          d="M42 60.8C76 66 164 66 198 60.8"
          stroke="#CFCAC3"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        {/* Bottom lip contour */}
        <path
          d="M42 66.2C76 72.2 164 72.2 198 66.2"
          stroke="#B9B4AC"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
      </g>
    </svg>
  );
}

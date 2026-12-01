const INK = '#176131';

/**
 * Small stroke-based candy/patch glyphs used on the homepage hero chips,
 * category cards, and the Patch Bar page. Kept as plain inline SVG (no
 * emoji) so they scale and recolor cleanly at any size.
 * @param {{ fill?: string, size?: number, className?: string }} props
 */
function base(viewBox, children) {
  return function Icon({ fill = 'none', size = 40, className }) {
    return (
      <svg
        viewBox={viewBox}
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
      >
        {children(fill)}
      </svg>
    );
  };
}

// A real magnifying glass. The lollipop that used to sit in this hero slot
// is a circle on a straight stick, which people kept reading as search —
// so the slot became search, with a glyph that actually means it. The angled
// handle is what separates the two shapes at a glance.
export const IconSearch = base('0 0 48 48', (fill) => (
  <>
    <circle
      cx="21"
      cy="21"
      r="13"
      fill={fill === 'none' ? '#fff' : fill}
      stroke={INK}
      strokeWidth="2.5"
    />
    <path
      d="M15 15 A8.5 8.5 0 0 1 21 12.5"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="30.5"
      y1="30.5"
      x2="41"
      y2="41"
      stroke={INK}
      strokeWidth="4"
      strokeLinecap="round"
    />
  </>
));

export const IconLollipop = base('0 0 48 48', (fill) => (
  <>
    <circle cx="24" cy="18" r="14" fill={fill === 'none' ? '#fff' : fill} stroke={INK} strokeWidth="2.5" />
    <path d="M24 6 A9 9 0 0 1 33 15" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <line x1="24" y1="32" x2="24" y2="44" stroke={INK} strokeWidth="3" strokeLinecap="round" />
  </>
));

export const IconStar = base('0 0 48 48', (fill) => (
  <path
    d="M24 4 L29 18 L44 18 L32 27 L37 42 L24 33 L11 42 L16 27 L4 18 L19 18 Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.5"
    strokeLinejoin="round"
  />
));

export const IconHeart = base('0 0 48 48', (fill) => (
  <path
    d="M24 40 C10 30 4 22 4 14.5 C4 8 9 4 14.5 4 C19 4 22 6.5 24 10 C26 6.5 29 4 33.5 4 C39 4 44 8 44 14.5 C44 22 38 30 24 40 Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.5"
    strokeLinejoin="round"
  />
));

export const IconDonut = base('0 0 48 48', (fill) => (
  <>
    <circle cx="24" cy="24" r="17" fill={fill} stroke={INK} strokeWidth="2.5" />
    <circle cx="24" cy="24" r="6" fill={fill === 'none' ? 'none' : '#FFFBF3'} stroke={INK} strokeWidth="2.2" />
    <line x1="16" y1="14" x2="19" y2="17" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <line x1="30" y1="12" x2="27" y2="16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <line x1="34" y1="22" x2="30" y2="24" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </>
));

export const IconRainbow = base('0 0 48 40', (fill) => (
  <>
    <path d="M4 38 A20 20 0 0 1 44 38" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d="M10 38 A14 14 0 0 1 38 38" fill="none" stroke={fill === 'none' ? '#E55A7E' : fill} strokeWidth="4.5" strokeLinecap="round" />
    <path d="M16 38 A8 8 0 0 1 32 38" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
  </>
));

export const IconBear = base('0 0 48 48', (fill) => (
  <>
    <circle cx="16" cy="12" r="5" fill={fill} stroke={INK} strokeWidth="2.2" />
    <circle cx="32" cy="12" r="5" fill={fill} stroke={INK} strokeWidth="2.2" />
    <rect x="12" y="14" width="24" height="26" rx="12" fill={fill} stroke={INK} strokeWidth="2.5" />
    {fill !== 'none' && (
      <>
        <circle cx="19" cy="26" r="1.6" fill={INK} />
        <circle cx="29" cy="26" r="1.6" fill={INK} />
      </>
    )}
  </>
));

export const IconFlower = base('0 0 48 48', (fill) => (
  <>
    <circle cx="24" cy="14" r="8" fill={fill} stroke={INK} strokeWidth="2" />
    <circle cx="34" cy="24" r="8" fill={fill} stroke={INK} strokeWidth="2" />
    <circle cx="24" cy="34" r="8" fill={fill} stroke={INK} strokeWidth="2" />
    <circle cx="14" cy="24" r="8" fill={fill} stroke={INK} strokeWidth="2" />
    <circle cx="24" cy="24" r="7" fill={fill === 'none' ? 'none' : '#E55A7E'} stroke={INK} strokeWidth="2" />
  </>
));

export const IconFlame = base('0 0 48 48', (fill) => (
  <path
    d="M24 4 C14 14 10 20 10 28 A14 14 0 0 0 38 28 C38 22 34 18 30 14 C32 20 28 22 26 20 C24 17 26 12 24 4 Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.5"
    strokeLinejoin="round"
  />
));

export const IconCherries = base('0 0 48 48', (fill) => (
  <>
    <circle cx="16" cy="34" r="8" fill={fill} stroke={INK} strokeWidth="2.2" />
    <circle cx="32" cy="34" r="8" fill={fill} stroke={INK} strokeWidth="2.2" />
    <path d="M16 26 C16 10 24 8 30 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 26 C32 16 30 10 30 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
  </>
));

export const IconRibbon = base('0 0 48 48', (fill) => (
  <>
    <path d="M14 24 L4 16 L4 32 Z" fill={fill} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M34 24 L44 16 L44 32 Z" fill={fill} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <rect x="13" y="15" width="22" height="18" rx="9" fill={fill} stroke={INK} strokeWidth="2.5" />
  </>
));

export const IconMoon = base('0 0 48 48', (fill) => (
  <path
    d="M30 6 A18 18 0 1 0 30 42 A14 14 0 1 1 30 6 Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.5"
    strokeLinejoin="round"
  />
));

export const IconCaterpillar = base('0 0 48 24', (fill) => (
  <>
    <circle cx="8" cy="14" r="7" fill={fill} stroke={INK} strokeWidth="2.2" />
    <circle cx="20" cy="10" r="7" fill={fill} stroke={INK} strokeWidth="2.2" />
    <circle cx="32" cy="14" r="7" fill={fill} stroke={INK} strokeWidth="2.2" />
    <circle cx="42" cy="10" r="6" fill={fill} stroke={INK} strokeWidth="2.2" />
  </>
));

export const IconPatchSquare = base('0 0 48 48', (fill) => (
  <>
    <rect x="10" y="10" width="28" height="28" rx="10" fill={fill} stroke={INK} strokeWidth="2.5" />
    <path d="M18 24 h12 M24 18 v12" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
  </>
));

export const IconTShirt = base('0 0 24 24', () => (
  <path
    d="M8 3 L4 7 L7 10 L7 21 H17 V10 L20 7 L16 3 M8 3 C8 3 9 5 12 5 C15 5 16 3 16 3"
    fill="none"
    stroke={INK}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
));

export const IconCap = base('0 0 24 24', () => (
  <path
    d="M3 13 A9 9 0 0 1 21 13 M3 13 H21 M3 13 V16 A2 2 0 0 0 5 18 H8 V13"
    fill="none"
    stroke={INK}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
));

export const IconSocks = base('0 0 24 24', () => (
  <>
    <path
      d="M8 3 H16 V15 A4 4 0 0 1 12 21 A4 4 0 0 1 8 15 Z"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1="8" y1="9" x2="16" y2="9" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </>
));

export const IconBag = base('0 0 24 24', () => (
  <>
    <path d="M6 8 H18 L19 21 H5 Z" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 8 V6 A3 3 0 0 1 15 6 V8" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </>
));

export const IconPumpkin = base('0 0 48 48', (fill) => (
  <>
    <path
      d="M8 26 C8 17 15 12 24 12 C33 12 40 17 40 26 C40 35 33 42 24 42 C15 42 8 35 8 26 Z"
      fill={fill}
      stroke={INK}
      strokeWidth="2.5"
    />
    <path d="M17 13 C17 20 17 32 17 41" fill="none" stroke={INK} strokeWidth="1.6" />
    <path d="M31 13 C31 20 31 32 31 41" fill="none" stroke={INK} strokeWidth="1.6" />
    <line x1="24" y1="12" x2="24" y2="6" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M24 6 C26 5 27 6 26 8" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </>
));

export const IconFirTree = base('0 0 48 48', (fill) => (
  <>
    <path
      d="M24 4 L33 17 H28 L37 29 H30 L40 41 H8 L18 29 H11 L20 17 H15 Z"
      fill={fill}
      stroke={INK}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="21" y="41" width="6" height="4" rx="1" fill={fill} stroke={INK} strokeWidth="2" />
  </>
));

export const IconLunchbox = base('0 0 48 48', (fill) => (
  <>
    <rect x="8" y="18" width="32" height="22" rx="4" fill={fill} stroke={INK} strokeWidth="2.5" />
    <path d="M16 18 C16 10 32 10 32 18" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="8" y1="27" x2="40" y2="27" stroke={INK} strokeWidth="1.6" />
  </>
));

export const IconPin = base('0 0 24 24', () => (
  <>
    <path
      d="M12 21 C12 21 19 14.5 19 9.5 A7 7 0 0 0 5 9.5 C5 14.5 12 21 12 21 Z"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.5" r="2.5" fill="none" stroke={INK} strokeWidth="2" />
  </>
));

export const IconClock = base('0 0 24 24', () => (
  <>
    <circle cx="12" cy="12" r="9" fill="none" stroke={INK} strokeWidth="2" />
    <path
      d="M12 7 V12 L15.5 14"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
));

export const IconMail = base('0 0 24 24', () => (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke={INK} strokeWidth="2" />
    <path d="M4 7 L12 13 L20 7" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </>
));

export const IconPhone = base('0 0 24 24', () => (
  <path
    d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3z"
    fill="none"
    stroke={INK}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
));

export const IconLightbulb = base('0 0 24 24', () => (
  <path
    d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c.6.5 1 1.3 1 2h4c0-.7.4-1.5 1-2a6 6 0 0 0-3-11z"
    fill="none"
    stroke={INK}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
));

// Origin flags. These two are the only glyphs here drawn in someone else's
// colours rather than the Bonbono palette — a fleur-de-lys that isn't Québec
// blue, or a leaf that isn't flag red, stops being a flag.
const QUEBEC_BLUE = '#0F4C92';
const CANADA_RED = '#D52B1E';

export const IconFleurDeLys = base('0 0 100 100', (fill) => {
  const c = fill === 'none' ? QUEBEC_BLUE : fill;
  return (
    <>
      {/* Lance, two volutes, band, base — the four parts that make the shape
          readable once it is shrunk to a 20px badge. */}
      <path d="M50 4 C44 16 41 28 41 38 C41 45 45 50 50 55 C55 50 59 45 59 38 C59 28 56 16 50 4 Z" fill={c} />
      <path d="M44 50 C36 42 24 38 16 44 C6 51 6 70 18 76 C25 79.5 34 77 38 71
               C30 70 24 65 24 58 C24 52 31 49 38 52 C40 52.8 42.5 51.8 44 50 Z" fill={c} />
      <path d="M56 50 C64 42 76 38 84 44 C94 51 94 70 82 76 C75 79.5 66 77 62 71
               C70 70 76 65 76 58 C76 52 69 49 62 52 C60 52.8 57.5 51.8 56 50 Z" fill={c} />
      <rect x="30" y="69" width="40" height="9" rx="3" fill={c} />
      <path d="M38 78 C40 86 44 92 50 99 C56 92 60 86 62 78 Z" fill={c} />
    </>
  );
});

export const IconMapleLeaf = base('0 0 100 100', (fill) => {
  const c = fill === 'none' ? CANADA_RED : fill;
  return (
    <path
      d="M50 6 L57 20 C58 22 60 22 62 21 L69 17 L66 34 C65.5 36.5 67 37.5 69 35.5
         L78 26 L80 31 C80.7 32.7 82 32.5 83.5 32.2 L93 30 L89.5 42
         C89 44 89.5 44.6 91 45.3 L94 46.7 L72 64 C70 65.6 70.6 67 71.2 69 L73 76
         L53 73 C51.5 72.8 50.6 73.6 50.6 75 L51.6 94 L48.4 94 L49.4 75
         C49.4 73.6 48.5 72.8 47 73 L27 76 L28.8 69 C29.4 67 30 65.6 28 64
         L6 46.7 L9 45.3 C10.5 44.6 11 44 10.5 42 L7 30 L16.5 32.2
         C18 32.5 19.3 32.7 20 31 L22 26 L31 35.5 C33 37.5 34.5 36.5 34 34
         L31 17 L38 21 C40 22 42 22 43 20 Z"
      fill={c}
    />
  );
});

/** Icons cycled through for dynamic, data-driven cards (e.g. Shopify menu categories). */
export const CATEGORY_ICONS = [IconLollipop, IconStar, IconBear, IconPatchSquare, IconHeart];

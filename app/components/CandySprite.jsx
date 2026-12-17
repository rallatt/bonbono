import {CANDY_ART} from '../lib/candyArt';

const VIEW_BOX = '-1 -1 42 42';

/** @param {{id: string}} candy */
const lookId = (candy, look) => `candy-${candy.id}-${look}`;

/**
 * Every candy on the page, drawn once and hidden. Cards and the pail then
 * point at these with <use>, so a full pail costs a hundred tiny tags rather
 * than a hundred drawings.
 * @param {{candies: import('../lib/candyPail').Candy[]}} props
 */
export function CandySprite({candies}) {
  return (
    <svg aria-hidden="true" className="candy-sprite" height="0" width="0">
      <defs>
        <radialGradient
          cx=".5"
          cy=".5"
          fx=".3"
          fy=".2"
          id="candy-gloss"
          r=".75"
        >
          <stop offset="0" stopColor="#fff" stopOpacity=".6" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#3a0a20" stopOpacity=".28" />
        </radialGradient>
        <pattern
          height="11"
          id="candy-sugar"
          patternUnits="userSpaceOnUse"
          width="11"
        >
          <g fill="#fff" fillOpacity=".8">
            <circle cx="2" cy="2" r=".8" />
            <circle cx="6.5" cy="1.500" r=".55" />
            <circle cx="9.500" cy="4.500" r=".8" />
            <circle cx="4" cy="5.500" r=".7" />
            <circle cx="1.200" cy="8.500" r=".55" />
            <circle cx="7" cy="8" r=".85" />
            <circle cx="10" cy="9.800" r=".5" />
          </g>
        </pattern>
      </defs>
      {candies.flatMap((candy) =>
        candy.looks.map((look, index) => (
          <CandySymbol
            id={lookId(candy, index)}
            key={lookId(candy, index)}
            look={look}
            sugared={candy.sugared}
          />
        )),
      )}
    </svg>
  );
}

function CandySymbol({id, look, sugared}) {
  const [shape, ...colors] = look;
  const art = CANDY_ART[shape];
  const body = art.core ? colors.slice(0, -1) : colors;
  const blended = !art.solid && body.length > 1;
  const fill = blended
    ? `url(#${id}-fill)`
    : typeof art.solid === 'string'
      ? art.solid
      : body[0];

  return (
    <symbol id={id} viewBox={VIEW_BOX}>
      {blended && (
        <linearGradient
          id={`${id}-fill`}
          x2={art.flow === 'v' ? 0 : 1}
          y2={art.flow === 'v' ? 1 : 0}
        >
          {gradientStops(
            art.order === 'reverse' ? [...body].reverse() : body,
            art.hard,
          ).map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
      )}
      {art.under && <g dangerouslySetInnerHTML={{__html: art.under(colors)}} />}
      <path d={art.d} fill={fill} fillRule="evenodd" />
      <path
        d={art.d}
        fill="url(#candy-gloss)"
        fillRule="evenodd"
        stroke="#3a0a20"
        strokeOpacity=".28"
        strokeWidth=".8"
      />
      {art.extra && <g dangerouslySetInnerHTML={{__html: art.extra(colors)}} />}
      {sugared && (
        <path d={art.d} fill="url(#candy-sugar)" fillRule="evenodd" />
      )}
    </symbol>
  );
}

/** Colours either meet on a line (`hard`) or fade into each other. */
function gradientStops(colors, hard) {
  const fade = hard ? 0.02 : 0.12;
  return colors.flatMap((color, index) => {
    const edge = (n) =>
      typeof hard === 'number' && colors.length === 2 && n === 1
        ? hard
        : n / colors.length;
    const start = index === 0 ? 0 : edge(index) + fade;
    const end = index === colors.length - 1 ? 1 : edge(index + 1) - fade;
    return [
      [start, color],
      [end, color],
    ];
  });
}

/**
 * One candy from the sprite. Inside another SVG, pass `nested` to get a bare
 * <use>.
 */
export function CandyPiece({candy, look = 0, nested, size = 40}) {
  const use = (
    <use
      height={size}
      href={`#${lookId(candy, look % candy.looks.length)}`}
      width={size}
    />
  );
  return nested ? (
    use
  ) : (
    <svg
      aria-hidden="true"
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      width={size}
    >
      {use}
    </svg>
  );
}

/** A small handful, so mixed candies show more than one of their colours. */
export function CandyIcon({candy}) {
  if (candy.looks.length === 1) return <CandyPiece candy={candy} size={56} />;
  return (
    <svg aria-hidden="true" height="56" viewBox="0 0 56 56" width="56">
      <g transform="translate(20 0)">
        <CandyPiece candy={candy} look={1} nested size={34} />
      </g>
      {candy.looks.length > 2 && (
        <g transform="translate(24 24)">
          <CandyPiece candy={candy} look={2} nested size={31} />
        </g>
      )}
      <g transform="translate(0 14)">
        <CandyPiece candy={candy} nested size={38} />
      </g>
    </svg>
  );
}

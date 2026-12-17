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
      {candies.flatMap((candy) =>
        candy.looks.map((look, index) => (
          <CandySymbol
            id={lookId(candy, index)}
            key={lookId(candy, index)}
            look={look}
          />
        )),
      )}
    </svg>
  );
}

function CandySymbol({id, look}) {
  const [shape, ...colors] = look;
  const art = CANDY_ART[shape];
  const body = art.core ? colors.slice(0, -1) : colors;
  const split = !art.solid && body.length > 1;
  const paint = split
    ? `url(#${id}-fill)`
    : typeof art.solid === 'string'
      ? art.solid
      : body[0];

  return (
    <symbol id={id} viewBox={VIEW_BOX}>
      {split && (
        <linearGradient
          id={`${id}-fill`}
          x2={art.down ? 0 : 1}
          y2={art.down ? 1 : 0}
        >
          {colorStops(body, art.at).map(([offset, color, side]) => (
            <stop key={`${offset}-${side}`} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
      )}
      {art.under && <g dangerouslySetInnerHTML={{__html: art.under(colors)}} />}
      {art.stroke ? (
        <path
          d={art.d}
          fill="none"
          stroke={paint}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={art.stroke}
        />
      ) : (
        <path
          d={art.d}
          fill={paint}
          fillRule={art.holes ? 'evenodd' : undefined}
        />
      )}
      {art.extra && <g dangerouslySetInnerHTML={{__html: art.extra(colors)}} />}
    </symbol>
  );
}

/** Bands of flat colour: each one starts exactly where the last one stops. */
function colorStops(colors, at) {
  const edge = (n) =>
    at && colors.length === 2 && n === 1 ? at : n / colors.length;
  return colors.flatMap((color, index) => [
    [edge(index), color, 'start'],
    [edge(index + 1), color, 'end'],
  ]);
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

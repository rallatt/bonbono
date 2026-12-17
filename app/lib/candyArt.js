/**
 * The candy drawings, on a 40×40 grid. Flat colour and simple shapes, with
 * one or two details to make each candy recognisable: no outlines, gloss or
 * texture.
 *
 * - `d`: the body, filled with the candy's colours. Two colours or more are
 *   split evenly, across by default or down with `down`; `at` moves the line.
 * - `solid`: the body takes the first colour only (or this fixed colour)
 * - `stroke`: the body is a line this thick instead of a filled outline
 * - `holes`: overlapping parts of the body are cut out
 * - `core`: the last colour is the filling, so it stays out of the body
 * - `under(colours)` / `extra(colours)`: details behind / over the body
 */
const DARK = '#0000008c';
const SHADE = '#0000002e';
const LIGHT = '#ffffffa6';

const circle = (x, y, r) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
const ellipse = (x, y, rx, ry) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;

const fill = (color, d) => `<path d="${d}" fill="${color}"/>`;
const dots = (color, ...points) =>
  fill(color, points.map(([x, y, r]) => circle(x, y, r)).join(''));
const line = (color, width, d) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const FACE = dots(DARK, [16.5, 13, 1.6], [23.5, 13, 1.6], [20, 16.5, 1.9]);
const OVAL = ellipse(20, 20, 17, 12);

export const CANDY_ART = {
  skull: {
    d: 'M20 4C10 4 5 11 5 19c0 5 3 8 6 9v5q0 3 3 3h12q3 0 3-3v-5c3-1 6-4 6-9C35 11 30 4 20 4z',
    extra: () =>
      dots('#fff', [13.5, 19, 4], [26.5, 19, 4]) + fill(DARK, 'M20 24l-2 4h4z'),
  },
  oval: {d: OVAL, extra: () => line(LIGHT, 2.5, 'M10 16q4-4 10-4')},
  ovaldown: {
    d: OVAL,
    down: true,
    extra: () => line(LIGHT, 2.5, 'M10 16q4-4 10-4'),
  },
  sour: {
    d: OVAL,
    down: true,
    extra: () =>
      line('#ffffffd9', 2.6, 'M24 15.5c-3-2.5-8-1.5-8 1.5s8 3 8 6-5 4-8 1.5'),
  },
  clock: {
    d: circle(20, 20, 16),
    down: true,
    extra: () => line('#ffffffd9', 2.6, 'M20 11v9l6 4'),
  },
  octagon: {
    d: 'M14 4h12l10 10v12L26 36H14L4 26V14z',
    extra: () => line(LIGHT, 2.5, 'M10 16l6-6h7'),
  },
  ring: {
    d: circle(20, 20, 16) + circle(20, 20, 6),
    holes: true,
    down: true,
    extra: () => line(LIGHT, 2.5, 'M9.5 17q2-6 8-8'),
  },
  kiwi: {
    d: circle(20, 20, 16),
    solid: true,
    extra: ([, core]) =>
      fill(core, ellipse(20, 20, 6, 5)) +
      dots(
        DARK,
        [20, 11.5, 1.1],
        [27, 15, 1.1],
        [28, 23, 1.1],
        [20, 28.5, 1.1],
        [12, 23, 1.1],
        [13, 15, 1.1],
      ),
  },
  dome: {
    d: 'M4 24C4 12 11 5 20 5s16 7 16 19v4q0 6-6 6H10q-6 0-6-6z',
    down: true,
    at: 0.62,
    extra: () => line(LIGHT, 3, 'M11 18q2-6 8-7'),
  },
  tart: {
    d: 'M5 14q0-7 15-7t15 7l-2 14q-1 6-13 6T7 28z',
    down: true,
    at: 0.6,
    extra: () => line(LIGHT, 2.2, 'M20 11v7M12 12.5l2 6M28 12.5l-2 6'),
  },
  cupcake: {
    d: `${circle(20, 14, 11)}M8 19l3 14q.5 3 4 3h10q3.5 0 4-3l3-14z`,
    extra: () =>
      fill(SHADE, 'M8 19h24l-3 14q-.5 3-4 3H15q-3.5 0-4-3z') +
      line(LIGHT, 2.5, 'M13 12q2-4 6-5'),
  },
  bottle: {
    d: 'M16 3h8v9c6 4 7 8 7 12v9q0 4-4 4H13q-4 0-4-4v-9c0-4 1-8 7-12z',
    down: true,
    extra: () => line(LIGHT, 2.5, 'M14 22q0-4 3-6'),
  },
  pearbottle: {
    d: 'M16 3h8c0 8 8 11 8 21 0 8-5 13-12 13S8 32 8 24C8 14 16 11 16 3z',
    extra: () => line(LIGHT, 2.5, 'M13 25q0-5 3-8'),
  },
  rod: {
    d: 'M8 10h23q7 0 7 10t-7 10H8z',
    down: true,
    core: true,
    extra: (colors) => {
      const body = colors.slice(0, -1);
      return (
        fill(body[body.length - 1], ellipse(8, 20, 6, 10)) +
        fill(colors[colors.length - 1], ellipse(8, 20, 4.2, 7.5))
      );
    },
  },
  roll: {
    d: circle(20, 20, 16),
    solid: true,
    extra: ([, stripe]) =>
      line(
        stripe,
        2.6,
        'M20 20c1-3 5-1 4 2-2 5-10 3-10-3 0-8 11-9 15-2 4 9-5 15-13 12',
      ),
  },
  laces: {
    d: 'M5 13q15-10 30 0M5 20q15-10 30 0M5 27q15-10 30 0M5 34q15-10 30 0',
    stroke: 4,
  },
  twist: {
    d: 'M8 32q-3-6 4-7-2-7 5-7-1-7 6-7 1-7 8-5',
    stroke: 9,
    extra: () => line(LIGHT, 2, 'M9 28l5 3M14 21l5 3M20 14l5 3'),
  },
  triangle: {
    d: 'M16.5 6.5q3.5-5 7 0l13 22q3 6-4 6h-25q-7 0-4-6z',
    down: true,
    extra: () => line(LIGHT, 2.5, 'M13 21l5-8.5'),
  },
  pillow: {
    d: 'M10 5q10 4 20 0 6 0 5 6-3 9 0 18 1 6-5 6-10-4-20 0-6 0-5-6 3-9 0-18-1-6 5-6z',
    down: true,
    extra: () => line(LIGHT, 2.5, 'M12 12q4 1 8 0'),
  },
  tongue: {
    d: 'M20 3q10 0 10 10v14q0 10-10 10T10 27V13Q10 3 20 3z',
    down: true,
    extra: () => line(LIGHT, 2.5, 'M15 18v-5q0-4 4-5'),
  },
  twin: {
    d: circle(20, 20, 16),
    extra: () =>
      fill(SHADE, 'M4 20A16 16 0 0 1 36 20q-4-6-10-6Q16 18 4 20z') +
      dots(DARK, [15, 23, 1.8], [25, 23, 1.8]) +
      line(DARK, 2, 'M15 28q5 4 10 0'),
  },
  star: {
    d: 'M20 4l4.7 10.2 11.1 1.3-8.2 7.6 2.2 11L20 28.6l-9.8 5.5 2.2-11-8.2-7.6 11.1-1.3z',
    down: true,
  },
  snowflake: {
    d: 'M20 4v32M6 12l28 16M34 12L6 28M15 6l5 5 5-5M15 34l5-5 5 5M5.5 18l6.5-2-1.5-7M34.5 22l-6.5 2 1.5 7M34.5 18l-6.5-2 1.5-7M5.5 22l6.5 2-1.5 7',
    stroke: 3.4,
  },
  bear: {
    d:
      circle(11.5, 8, 5) +
      circle(28.5, 8, 5) +
      circle(20, 13.5, 9.5) +
      ellipse(20, 28.5, 12, 9),
    extra: () => FACE + fill(LIGHT, ellipse(20, 29, 6, 5)),
  },
  worm: {
    d: 'M6 27c4-16 10-16 14-4s10 8 14-11',
    stroke: 9,
    extra: () => dots(DARK, [33, 12, 1.4]),
  },
  fish: {
    d: 'M3 20C9 9 21 8 28 17l7-7q3-1 2 3l-3 7 3 7q1 4-2 3l-7-7C21 32 9 31 3 20z',
    extra: () =>
      dots(DARK, [10.5, 18, 1.8]) + line(LIGHT, 2.2, 'M17 14q3 6 0 12'),
  },
  dino: {
    d: 'M5 12q0-8 8-7 7 1 7 9 11 0 15 12l2 6-8-1v5h-6v-5h-7v5h-6V25q-1-4-1-7H7q-2-2-2-6z',
    extra: () => dots(DARK, [11, 11, 1.7]) + line(LIGHT, 2.2, 'M22 19q5 1 7 5'),
  },
  pig: {
    d: `${circle(20, 21, 15)}M6 18l9-9L5 6zM34 18l1-12-10 3z`,
    solid: true,
    extra: ([, snout]) =>
      fill(snout, ellipse(20, 25, 7.5, 5.5)) +
      dots(
        DARK,
        [17.3, 25, 1.4],
        [22.7, 25, 1.4],
        [13.5, 17, 1.7],
        [26.5, 17, 1.7],
      ),
  },
  cow: {
    d: 'M5 13q0-4 4-4h3q3 0 3 3h14q8 0 8 8v13q0 2-2 2h-3q-2 0-2-2v-6H18v6q0 2-2 2h-3q-2 0-2-2V20H8q-3-1-3-7z',
    solid: true,
    extra: ([, spots]) =>
      fill(
        spots,
        ellipse(22, 17, 4, 3) + ellipse(32, 23, 3, 4) + ellipse(14, 24, 2.5, 3),
      ) + dots(DARK, [9, 13.5, 1.3]),
  },
  gubbe: {
    d: 'M20 18v7M8 19q12-3 24 0M20 24l-6 10M20 24l6 10M20 9v1',
    stroke: 7,
    extra: ([color]) =>
      dots(color, [20, 9, 6]) + dots(DARK, [18, 8.5, 1], [22, 8.5, 1]),
  },
  gingerbread: {
    d: 'M20 17v9M9 19q11 2 22 0M20 26l-6 7M20 26l6 7',
    stroke: 9,
    extra: ([color]) =>
      dots(color, [20, 9.5, 7]) +
      dots(DARK, [17.5, 8.5, 1.1], [22.5, 8.5, 1.1]) +
      dots(LIGHT, [20, 19, 1.4], [20, 24, 1.4]),
  },
  car: {
    d: 'M3 22q0-4 4-5l4-1 3-5q1.5-2 4-2h7q3 0 5 3l3 5q4 1 4 5v5q0 2-2 2H5q-2 0-2-2z',
    extra: () =>
      fill(LIGHT, 'M15 16l2.5-4H21v4zM23.5 12H26l3 4h-5.5z') +
      dots(DARK, [11, 29, 3.6], [29, 29, 3.6]),
  },
  brick: {
    d: 'M4 15l16-7 16 7v12l-16 8-16-8z',
    extra: () =>
      fill(SHADE, 'M20 22v13l16-8V15z') +
      fill(
        LIGHT,
        ellipse(13.5, 14.5, 4, 2.2) +
          ellipse(20, 11.5, 4, 2.2) +
          ellipse(20, 17.5, 4, 2.2) +
          ellipse(26.5, 14.5, 4, 2.2),
      ),
  },
  caramel: {
    d: 'M5 13l15-7 15 7v15l-15 7-15-7z',
    extra: () =>
      fill(LIGHT, 'M5 13l15 7 15-7-15-7z') + fill(SHADE, 'M20 20v15l15-7V13z'),
  },
  mint: {
    d: circle(20, 20, 16),
    solid: '#ffffff',
    extra: ([color]) =>
      [0, 72, 144, 216, 288]
        .map(
          (angle) =>
            `<g transform="rotate(${angle} 20 20)">${fill(color, 'M20 20Q21 10 30.3 7.7A16 16 0 0 0 20 4Q14 12 20 20z')}</g>`,
        )
        .join(''),
  },
  bean: {
    d: 'M15 12q10 12 13 13',
    stroke: 17,
    extra: () => line(LIGHT, 3, 'M11 12q1-3 4-4'),
  },
  mango: {
    d: 'M7 10c6-7 15-3 18 3 2 3 5 2 8 3 6 2 5 10 1 14-6 7-17 7-24 0C4 25 2 16 7 10z',
    extra: () => line(LIGHT, 3, 'M9 18q0-5 5-6.5'),
  },
  slice: {
    d: 'M3 13h34c0 12-8 19-17 19S3 25 3 13z',
    solid: true,
    extra: ([, flesh]) =>
      fill(flesh, 'M7 13h26c0 9-6 15-13 15S7 22 7 13z') +
      line(LIGHT, 2, 'M20 15v11M19 15l-7 8M21 15l7 8'),
  },
  melon: {
    d: 'M3 12h34c0 13-8 21-17 21S3 25 3 12z',
    solid: '#ffffff',
    extra: ([flesh, rind]) =>
      fill(
        rind,
        'M3 12c0 13 8 21 17 21s17-8 17-21h-3.5c0 11-6 17-13.5 17S6.5 23 6.5 12z',
      ) +
      fill(flesh, 'M8.5 12h23c0 10-5 15-11.5 15S8.5 22 8.5 12z') +
      dots(DARK, [15, 17, 1.2], [20, 21, 1.2], [25, 17, 1.2]),
  },
  lemon: {
    d: `${ellipse(20, 20, 14, 11)}M3 20q4 5 8 5V15q-4 0-8 5zM37 20q-4-5-8-5v10q4 0 8-5z`,
    extra: () => line(LIGHT, 3, 'M12 17q3-4 8-4'),
  },
  berry: {
    d:
      circle(20, 11, 7) +
      circle(12, 17, 7) +
      circle(28, 17, 7) +
      circle(14, 26, 7) +
      circle(26, 26, 7) +
      circle(20, 30, 6) +
      circle(20, 20, 8),
    extra: () =>
      dots(
        LIGHT,
        [18, 9, 1.8],
        [10, 15, 1.8],
        [26, 15, 1.8],
        [18, 19, 1.8],
        [12, 25, 1.8],
        [24, 25, 1.8],
      ),
  },
  strawberry: {
    d: 'M20 37C8 30 4 20 7 13q13-7 26 0c3 7-1 17-13 24z',
    solid: true,
    extra: ([, leaf]) =>
      fill(leaf, 'M20 3l3 5 9-1-5 8H13L8 7l9 1z') +
      dots(
        LIGHT,
        [13.5, 20, 1.4],
        [20, 22, 1.4],
        [26.5, 20, 1.4],
        [17, 28, 1.4],
        [23, 28, 1.4],
      ),
  },
  cherry: {
    d: circle(12, 28, 8) + circle(29, 28, 8),
    under: () => line('#4c9a2a', 3, 'M12 25Q16 10 27 4q0 10 2 20'),
    extra: () => line(LIGHT, 2.5, 'M8 27q1-3 4-3.5M25 27q1-3 4-3.5'),
  },
  pepper: {
    d: 'M18 12q14-3 13 7C29 30 19 37 6 36q-3-1 0-3c8-4 9-12 12-21z',
    solid: true,
    extra: ([, stem]) =>
      line(stem, 4, 'M26 11q1-4 5-7') +
      fill(stem, 'M17 13q1-5 8-5t7 7q-7-4-15-2z') +
      line(LIGHT, 2.5, 'M22 18q-1 5-4 9'),
  },
  pickle: {
    d: 'M11 29L29 11',
    stroke: 15,
    extra: () =>
      dots(
        LIGHT,
        [12, 24, 1.5],
        [18, 18, 1.5],
        [25, 11, 1.5],
        [18, 27, 1.5],
        [24, 20, 1.5],
        [30, 14, 1.5],
      ),
  },
  banana: {
    d: 'M8 5c0 16 10 24 27 22 1 5-4 9-12 8C9 33 2 20 4 6q2-3 4-1z',
    extra: () => line(LIGHT, 2.5, 'M8 16c2 7 6 11 12 13'),
  },
  pineapple: {
    d: ellipse(20, 25, 11, 12),
    solid: true,
    extra: ([, leaf]) =>
      fill(leaf, 'M20 15l-9-6 6 0-2-6 5 4 5-4-2 6 6 0z') +
      line(SHADE, 1.8, 'M12 20l14 14M18 15l12 12M28 20L14 34M22 15L10 27'),
  },
  mushroom: {
    d: 'M3 22C3 10 11 4 20 4s17 6 17 18q-17 5-34 0z',
    solid: true,
    under: ([, stem]) => fill(stem, 'M14 19h12l2 15q-8 5-16 0z'),
    extra: () => line(LIGHT, 3, 'M10 14q3-5 8-5.5'),
  },
  flower: {
    d:
      circle(20, 9.5, 7) +
      circle(30, 17, 7) +
      circle(26, 29, 7) +
      circle(14, 29, 7) +
      circle(10, 17, 7) +
      circle(20, 20, 8),
    solid: true,
    extra: ([, heart]) => dots(heart, [20, 20, 6.5]),
  },
  heart: {
    d: 'M20 36C-2 20 5 5 14 6q4 0 6 5 2-5 6-5c9-1 16 14-6 30z',
    extra: () => line(LIGHT, 3, 'M10 16q0-4 4-5'),
  },
  egg: {
    d: 'M9 9c8-7 22-4 26 5 4 8-3 20-15 20S2 21 9 9z',
    solid: true,
    extra: ([, yolk]) =>
      dots(yolk, [20, 20, 8]) + line(LIGHT, 2.5, 'M15.5 19q1-3 4-3.5'),
  },
  mitten: {
    d: 'M14 4h9q8 0 8 9v15H11V17l-5-1q-3-5 2-6l3 1q0-7 3-7z',
    extra: ([color]) =>
      fill(color, 'M9 27h24v6q0 3-3 3H12q-3 0-3-3z') +
      fill(LIGHT, 'M9 27h24v6q0 3-3 3H12q-3 0-3-3z'),
  },
  ball: {
    d: circle(20, 20, 14),
    extra: () => fill(SHADE, 'M32 13a14 14 0 1 1-20 19.5A14 14 0 0 0 32 13z'),
  },
  ornament: {
    d: circle(20, 23, 14),
    under: () => fill('#e0a92e', 'M16 4h8v7h-8z'),
    extra: () => line(LIGHT, 3, 'M11 21q1-5 6-7'),
  },
  tree: {
    d: 'M20 2l9 11h-4l8 10h-5l7 10H5l7-10H7l8-10h-4z',
    under: () => fill('#8a5a33', 'M17 32h6v6h-6z'),
    extra: () =>
      dots(
        LIGHT,
        [20, 12, 1.5],
        [16, 20, 1.5],
        [24, 21, 1.5],
        [14, 28, 1.5],
        [22, 28, 1.5],
      ),
  },
  bat: {
    d: 'M15 9l5 4 5-4v7q8-6 13-5-3 5-2 12-5-2-8 1-3-1-8 7-5-8-8-7-3-3-8-1 1-7-2-12 5-1 13 5z',
    extra: () => dots('#ffd02e', [17.7, 17, 1.4], [22.3, 17, 1.4]),
  },
  pumpkin: {
    d: ellipse(12, 23, 9, 12) + ellipse(28, 23, 9, 12) + ellipse(20, 23, 9, 13),
    under: () => line('#4c9a2a', 4, 'M20 11q0-4 3-6'),
    extra: () =>
      fill(
        DARK,
        'M11 21l3.5-5 3.5 5zM22 21l3.5-5 3.5 5zM11 26h18q-3 6-9 6t-9-6z',
      ),
  },
  bone: {
    d: 'M13 27L27 13',
    stroke: 7,
    extra: ([color]) =>
      dots(color, [9, 26, 5], [14, 31, 5], [26, 9, 5], [31, 14, 5]),
  },
};

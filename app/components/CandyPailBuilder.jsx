import {useId, useState} from 'react';
import {CANDY_SHAPES, GRAMS_PER_PICK, picksFor} from '../lib/candyPail';
import {t} from '../i18n/index.js';

const FILTERS = ['all', 'swedish', 'vegan', 'sour'];

const price = new Intl.NumberFormat('fr-CA', {
  style: 'currency',
  currency: 'CAD',
});

/** Accent-insensitive, so "peche" finds "pêche". */
const fold = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/**
 * Pick a size, fill every 100 g slot with a different candy. The price depends
 * on the size only. Test version: the last button previews the order line
 * instead of adding to the cart, since the product doesn't exist yet.
 * @param {{
 *   candies: import('../lib/candyPail').Candy[],
 *   sizes: Array<{grams: number, price: number}>,
 * }} props
 */
export function CandyPailBuilder({candies, sizes}) {
  const [size, setSize] = useState(sizes[0]);
  const [picks, setPicks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [term, setTerm] = useState('');
  const [preview, setPreview] = useState(false);

  const slots = picksFor(size);
  const left = slots - picks.length;
  const shown = candies.filter(
    (candy) =>
      (filter === 'all' || candy[filter]) &&
      fold(candy.name).includes(fold(term.trim())),
  );

  const changePicks = (next) => {
    setPicks(next);
    setPreview(false);
  };

  const toggle = (candy) => {
    if (picks.includes(candy)) {
      changePicks(picks.filter((pick) => pick !== candy));
    } else if (left > 0) {
      changePicks([...picks, candy]);
    }
  };

  const surprise = () => {
    const rest = shown.filter((candy) => !picks.includes(candy));
    const next = [...picks];
    while (next.length < slots && rest.length) {
      next.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
    }
    changePicks(next);
  };

  return (
    <div className="pail-page">
      <p className="pail-test-note">{t('pail.test_note')}</p>
      <div className="page-title-band">
        <h1>{t('pail.title')}</h1>
        <p>{t('pail.intro', {grams: GRAMS_PER_PICK})}</p>
      </div>

      <div className="pail-sizes" role="group" aria-label={t('pail.size')}>
        {sizes.map((option) => (
          <button
            aria-pressed={option === size}
            className="pail-size"
            key={option.grams}
            onClick={() => {
              setSize(option);
              changePicks(picks.slice(0, picksFor(option)));
            }}
            type="button"
          >
            <strong>{option.grams} g</strong>
            <span>{t('pail.picks', {count: picksFor(option)})}</span>
            <span>{price.format(option.price)}</span>
          </button>
        ))}
      </div>

      <div className="pail-layout">
        <section className="pail-side">
          <PailPicture grams={size.grams} picks={picks} slots={slots} />
          <p className="pail-status" aria-live="polite">
            {left === 0
              ? t('pail.full')
              : t(left === 1 ? 'pail.left_one' : 'pail.left', {count: left})}
          </p>
          <ol className="pail-picks">
            {picks.map((candy) => (
              <li key={candy.id}>
                <CandyShape candy={candy} />
                <span>{candy.name}</span>
                <button
                  aria-label={t('pail.remove_aria', {name: candy.name})}
                  onClick={() => toggle(candy)}
                  type="button"
                >
                  {t('pail.remove')}
                </button>
              </li>
            ))}
          </ol>
          <button
            className="pail-cta"
            disabled={left > 0}
            onClick={() => setPreview(true)}
            type="button"
          >
            {t('pail.add', {price: price.format(size.price)})}
          </button>
          {preview && (
            <div className="pail-preview" role="status">
              <strong>{t('pail.preview.title')}</strong>
              <p>{t('pail.preview.line', {grams: size.grams})}</p>
              <ul>
                {picks.map((candy, index) => (
                  <li key={candy.id}>
                    {t('pail.preview.pick', {
                      number: index + 1,
                      name: candy.name,
                    })}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="pail-chooser">
          <input
            aria-label={t('pail.search')}
            onChange={(event) => setTerm(event.target.value)}
            placeholder={t('pail.search')}
            type="search"
            value={term}
          />
          <div
            className="pail-filters"
            role="group"
            aria-label={t('pail.filter')}
          >
            {FILTERS.map((key) => (
              <button
                aria-pressed={filter === key}
                key={key}
                onClick={() => setFilter(key)}
                type="button"
              >
                {t(`pail.filter.${key}`)}
              </button>
            ))}
            <button disabled={left === 0} onClick={surprise} type="button">
              {t('pail.surprise')}
            </button>
          </div>
          <ul className="pail-candies">
            {shown.map((candy) => {
              const picked = picks.includes(candy);
              return (
                <li key={candy.id}>
                  <button
                    aria-pressed={picked}
                    disabled={!picked && left === 0}
                    onClick={() => toggle(candy)}
                    type="button"
                  >
                    <CandyShape candy={candy} />
                    <span>{candy.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {shown.length === 0 && <p>{t('pail.none')}</p>}
          <p className="pail-allergens">{t('pail.allergens')}</p>
        </section>
      </div>
    </div>
  );
}

/** @param {{candy: import('../lib/candyPail').Candy}} props */
function CandyShape({candy}) {
  return (
    <svg
      aria-hidden="true"
      color={candy.color}
      fill="currentColor"
      height="36"
      viewBox="0 0 40 40"
      width="36"
      // Constant markup from candyPail.js, never user input.
      dangerouslySetInnerHTML={{__html: CANDY_SHAPES[candy.shape]}}
    />
  );
}

/** Fixed scatter, so server and browser draw the same pail. */
const jitter = (n) => (((n * 7919) % 97) / 97) * 2 - 1;

const TOP = 82;
const BOTTOM = 318;

function PailPicture({grams, picks, slots}) {
  const clip = useId();
  const height = (BOTTOM - TOP) / slots;
  const candySize = Math.max(34, Math.min(46, height * 1.05));

  return (
    <svg
      aria-label={t('pail.picture', {grams, count: picks.length})}
      className="pail-picture"
      role="img"
      viewBox="0 0 320 340"
    >
      <clipPath id={clip}>
        <path d="M32 66H288L262 312Q261 322 250 322H70Q59 322 58 312z" />
      </clipPath>
      <path
        d="M30 68C40 -18 280 -18 290 68"
        fill="none"
        stroke="#176131"
        strokeWidth="6"
      />
      <rect x="130" y="-3" width="60" height="14" rx="7" fill="#E55A7E" />
      <g clipPath={`url(#${clip})`}>
        <rect width="320" height="340" fill="#fff" />
        {Array.from({length: slots}, (_, slot) => {
          const y = BOTTOM - height * (slot + 1);
          const candy = picks[slot];
          if (!candy) {
            return (
              <path
                d={`M30 ${y}H290`}
                key={slot}
                stroke="#176131"
                strokeDasharray="6 6"
                strokeOpacity=".35"
                strokeWidth="2"
              />
            );
          }
          return (
            <g color={candy.color} fill="currentColor" key={slot}>
              {Array.from({length: 16}, (__, i) => {
                const n = slot * 16 + i + 1;
                const x = 30 + (i % 8) * 32 + jitter(n) * 7;
                const top =
                  y + (i < 8 ? 0 : height * 0.48) + jitter(n + 31) * 4;
                return (
                  <g
                    dangerouslySetInnerHTML={{
                      __html: CANDY_SHAPES[candy.shape],
                    }}
                    key={i}
                    transform={`translate(${x.toFixed(1)} ${top.toFixed(1)}) rotate(${(jitter(n + 57) * 35).toFixed(0)} ${candySize / 2} ${candySize / 2}) scale(${(candySize / 40).toFixed(3)})`}
                  />
                );
              })}
            </g>
          );
        })}
        <path d="M44 66H70L84 322H66z" fill="#fff" fillOpacity=".35" />
      </g>
      <path
        d="M32 66H288L262 312Q261 322 250 322H70Q59 322 58 312z"
        fill="none"
        stroke="#176131"
        strokeWidth="5"
      />
      <rect
        x="22"
        y="56"
        width="276"
        height="18"
        rx="9"
        fill="#F8DAE7"
        stroke="#176131"
        strokeWidth="4"
      />
      <rect
        x="107"
        y="178"
        width="106"
        height="50"
        rx="25"
        fill="#fff"
        stroke="#176131"
        strokeWidth="4"
      />
      <text
        x="160"
        y="211"
        fill="#B3345A"
        fontFamily="'Paytone One', cursive"
        fontSize="23"
        textAnchor="middle"
      >
        {grams} g
      </text>
    </svg>
  );
}

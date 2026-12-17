import {useId, useRef, useState} from 'react';
import {GRAMS_PER_PICK, picksFor} from '../lib/candyPail';
import {CandyPiece, CandySprite} from './CandySprite';
import {t} from '../i18n/index.js';

const TRAITS = ['swedish', 'vegan', 'sour'];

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

/** @template T @param {T[]} list @param {number} count */
function sample(list, count) {
  const rest = [...list];
  const picked = [];
  while (picked.length < count && rest.length) {
    picked.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
  }
  return picked;
}

/**
 * Pick a size, fill every 100 g slot with a different candy. The price depends
 * on the size only. Test version: confirming previews the order line instead
 * of adding to the cart, since the product doesn't exist yet.
 * @param {{
 *   candies: import('../lib/candyPail').Candy[],
 *   sizes: Array<{grams: number, price: number}>,
 * }} props
 */
export function CandyPailBuilder({candies, sizes}) {
  const [size, setSize] = useState(sizes[0]);
  const [picks, setPicks] = useState([]);
  // Changes with every mix, so the whole pail pours again even when a candy
  // happens to be in both mixes.
  const [pour, setPour] = useState(0);
  // Traits the candies must all have: picking two narrows the list.
  const [filters, setFilters] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [term, setTerm] = useState('');
  const [preview, setPreview] = useState(false);
  const swapDialog = useRef(null);

  const slots = picksFor(size);
  const left = slots - picks.length;
  const matching = candies.filter((candy) =>
    filters.every((trait) => candy[trait]),
  );
  const shown = matching.filter((candy) =>
    fold(`${candy.name} ${candy.about}`).includes(fold(term.trim())),
  );
  const swedish = matching.filter((candy) => candy.swedish);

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

  const mix = (from) => {
    changePicks(sample(from, slots));
    setPour(pour + 1);
  };

  return (
    <div className="pail-page">
      <CandySprite candies={candies} />
      <div className="pail-inner">
        <header className="pail-header">
          <Floaters candies={candies} />
          <h1>{t('pail.title')}</h1>
          <p>{t('pail.intro', {grams: GRAMS_PER_PICK})}</p>
        </header>

        <div className="pail-layout">
          <section className="pail-side">
            <div
              className="pail-sizes"
              role="group"
              aria-label={t('pail.size')}
            >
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
            <PailPicture
              grams={size.grams}
              picks={picks}
              pour={pour}
              slots={slots}
            />
            <p className="pail-status" aria-live="polite">
              {left === 0
                ? t('pail.full')
                : t(left === 1 ? 'pail.left_one' : 'pail.left', {count: left})}
            </p>
            <div className="pail-mixes" role="group" aria-label={t('pail.mix')}>
              <button
                disabled={matching.length === 0}
                onClick={() => mix(matching)}
                type="button"
              >
                {t('pail.mix.surprise')}
              </button>
              <button
                disabled={swedish.length === 0}
                onClick={() => mix(swedish)}
                type="button"
              >
                {t('pail.mix.swedish')}
              </button>
              <button
                disabled={picks.length === 0}
                onClick={() => changePicks([])}
                type="button"
              >
                {t('pail.empty')}
              </button>
            </div>
            <PickSlots onRemove={toggle} picks={picks} slots={slots} />
            <button
              className="pail-cta"
              disabled={left > 0}
              onClick={() => swapDialog.current?.showModal()}
              type="button"
            >
              {t('pail.add', {price: price.format(size.price)})}
            </button>
            {preview && <OrderPreview grams={size.grams} picks={picks} />}
          </section>

          <section className="pail-chooser">
            <div className="pail-tools">
              <input
                aria-label={t('pail.search')}
                onChange={(event) => setTerm(event.target.value)}
                placeholder={t('pail.search_in', {count: matching.length})}
                type="search"
                value={term}
              />
              <div
                className="pail-filters"
                role="group"
                aria-label={t('pail.filter')}
              >
                <button
                  aria-pressed={filters.length === 0}
                  onClick={() => setFilters([])}
                  type="button"
                >
                  {t('pail.filter.all')}
                </button>
                {TRAITS.map((trait) => (
                  <button
                    aria-pressed={filters.includes(trait)}
                    key={trait}
                    onClick={() =>
                      setFilters(
                        filters.includes(trait)
                          ? filters.filter((other) => other !== trait)
                          : [...filters, trait],
                      )
                    }
                    type="button"
                  >
                    {t(`pail.filter.${trait}`)}
                  </button>
                ))}
              </div>
              <span aria-live="polite" className="sr-only">
                {t('pail.count', {count: shown.length})}
              </span>
            </div>
            <ul className="pail-candies">
              {shown.map((candy) => (
                <CandyCard
                  candy={candy}
                  full={left === 0}
                  key={candy.id}
                  onOpen={() =>
                    setOpenId(openId === candy.id ? null : candy.id)
                  }
                  onToggle={() => toggle(candy)}
                  open={openId === candy.id}
                  picked={picks.includes(candy)}
                />
              ))}
            </ul>
            {shown.length === 0 && <p>{t('pail.none')}</p>}
            <p className="pail-small">{t('pail.illustration')}</p>
            <p className="pail-small">{t('pail.allergens')}</p>
          </section>

          {/* On a phone the pail scrolls away, so the picks follow along. */}
          <div className="pail-bar">
            <PickSlots onRemove={toggle} picks={picks} slots={slots} />
          </div>
        </div>
      </div>
      <SwapDialog dialogRef={swapDialog} onConfirm={() => setPreview(true)} />
    </div>
  );
}

/** The pail's contents at a glance: one tile per pick, tap to take it out. */
function PickSlots({onRemove, picks, slots}) {
  return (
    <ol className="pail-slots">
      {Array.from({length: slots}, (_, slot) => {
        const candy = picks[slot];
        return (
          <li key={candy?.id ?? `free-${slots - slot}`}>
            {candy && (
              <button
                aria-label={t('pail.remove_aria', {name: candy.name})}
                onClick={() => onRemove(candy)}
                title={t('pail.remove_aria', {name: candy.name})}
                type="button"
              >
                <CandyPiece candy={candy} size={32} />
                <span aria-hidden="true">×</span>
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Tap the candy to read about it, tap the round button to add it. */
function CandyCard({candy, full, onOpen, onToggle, open, picked}) {
  const aboutId = useId();
  const traits = TRAITS.filter((trait) => candy[trait]);

  return (
    <li className={picked ? 'is-picked' : undefined}>
      <div className="pail-card-row">
        <button
          aria-controls={aboutId}
          aria-expanded={open}
          className="pail-card-name"
          onClick={onOpen}
          type="button"
        >
          <span className="pail-icon">
            <CandyPiece candy={candy} size={42} />
          </span>
          {candy.name}
        </button>
        <button
          aria-label={t(picked ? 'pail.remove_aria' : 'pail.pick_aria', {
            name: candy.name,
          })}
          className="pail-card-add"
          disabled={full && !picked}
          onClick={onToggle}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3"
            viewBox="0 0 18 18"
            width="18"
          >
            <path d={picked ? 'M3 9.5l4 4 8-9' : 'M9 3v12M3 9h12'} />
          </svg>
        </button>
      </div>
      <div className="pail-card-about" hidden={!open} id={aboutId}>
        <p>{candy.about}</p>
        {traits.length > 0 && (
          <p className="pail-traits">
            {traits.map((trait) => t(`pail.trait.${trait}`)).join(' · ')}
          </p>
        )}
      </div>
    </li>
  );
}

/** Agreed to before anything goes in the cart: missing candies get swapped. */
function SwapDialog({dialogRef, onConfirm}) {
  return (
    <dialog
      aria-labelledby="pail-swap-title"
      className="pail-dialog"
      ref={dialogRef}
    >
      <h2 id="pail-swap-title">{t('pail.swap.title')}</h2>
      <p>{t('pail.swap.body')}</p>
      <p>{t('pail.swap.allergy')}</p>
      <form method="dialog">
        <button className="pail-cta" onClick={onConfirm} type="submit">
          {t('pail.swap.confirm')}
        </button>
        <button className="pail-back" type="submit">
          {t('pail.swap.back')}
        </button>
      </form>
    </dialog>
  );
}

function OrderPreview({grams, picks}) {
  return (
    <div className="pail-preview" role="status">
      <strong>{t('pail.preview.title')}</strong>
      <p>{t('pail.preview.line', {grams})}</p>
      <ul>
        {picks.map((candy, index) => (
          <li key={candy.id}>
            {t('pail.preview.pick', {number: index + 1, name: candy.name})}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A few candies drifting beside the title. Decoration only. */
function Floaters({candies}) {
  const step = Math.floor(candies.length / 6);
  return (
    <div aria-hidden="true" className="pail-floaters">
      {Array.from({length: 6}, (_, index) => (
        <span key={candies[index * step].id}>
          <CandyPiece candy={candies[index * step]} size={52} />
        </span>
      ))}
    </div>
  );
}

/** Fixed scatter, so server and browser draw the same pail. */
const jitter = (n) => (((n * 7919) % 97) / 97) * 2 - 1;

const TOP = 84;
const BOTTOM = 322;
const PER_ROW = 8;
const PIECES = PER_ROW * 2;
const PAIL = 'M32 66H288L262 312Q261 322 250 322H70Q59 322 58 312z';

function PailPicture({grams, picks, pour, slots}) {
  const clip = useId();
  const height = (BOTTOM - TOP) / slots;
  const full = picks.length === slots;

  return (
    <svg
      aria-label={t('pail.picture', {grams, count: picks.length})}
      className={`pail-picture${full ? ' is-full' : ''}`}
      role="img"
      viewBox="0 -14 320 350"
    >
      <clipPath id={clip}>
        <path d={PAIL} />
      </clipPath>
      {/* Re-keyed when the pail fills, which replays the wiggle. */}
      <g className="pail-body" key={full ? `full-${pour}` : 'filling'}>
        <path
          d="M30 68C40 -18 280 -18 290 68"
          fill="none"
          stroke="#176131"
          strokeWidth="6"
        />
        <rect x="130" y="-3" width="60" height="14" rx="7" fill="#E55A7E" />
        <path d={PAIL} fill="#FCE6EE" />
        <g clipPath={`url(#${clip})`}>
          {Array.from({length: slots - picks.length}, (_, index) => {
            const y = BOTTOM - height * (picks.length + index + 1);
            return (
              <path
                d={`M30 ${y}H290`}
                key={y}
                stroke="#176131"
                strokeDasharray="6 6"
                strokeOpacity=".3"
                strokeWidth="2"
              />
            );
          })}
        </g>
      </g>
      <g clipPath={`url(#${clip})`}>
        {picks.map((candy, slot) => (
          <Layer
            candy={candy}
            height={height}
            key={`${candy.id}-${pour}`}
            slot={slot}
          />
        ))}
        <path d="M44 66H66L82 322H66z" fill="#fff" fillOpacity=".35" />
      </g>
      <path d={PAIL} fill="none" stroke="#176131" strokeWidth="5" />
      <rect
        x="22"
        y="56"
        width="276"
        height="18"
        rx="9"
        fill="#E55A7E"
        stroke="#176131"
        strokeWidth="4"
      />
      <rect
        x="112"
        y="180"
        width="96"
        height="44"
        rx="22"
        fill="#fff"
        stroke="#176131"
        strokeWidth="4"
      />
      <text
        x="160"
        y="210"
        fill="#B3345A"
        fontFamily="'Paytone One', cursive"
        fontSize="21"
        textAnchor="middle"
      >
        {grams} g
      </text>
    </svg>
  );
}

/** One pick: two loose rows that drop into place. */
function Layer({candy, height, slot}) {
  const size = Math.max(36, Math.min(46, height * 1.1));
  // Fixed when the layer is added, so removing a lower one doesn't replay it.
  const [arrival] = useState(slot);
  const y = BOTTOM - height * (slot + 1);

  return (
    <g style={{transform: `translateY(${y}px)`}} className="pail-layer">
      {Array.from({length: PIECES}, (_, i) => {
        const n = arrival * PIECES + i + 1;
        const x = 24 + (i % PER_ROW) * 33 + jitter(n) * 6 - size / 4;
        const top =
          (i < PER_ROW ? 0 : height * 0.5) + jitter(n + 31) * 4 - size * 0.12;
        const turn = Math.round(jitter(n + 57) * 35);
        return (
          <g
            key={i}
            transform={`translate(${x.toFixed(1)} ${top.toFixed(1)}) rotate(${turn} ${(size / 2).toFixed(1)} ${(size / 2).toFixed(1)})`}
          >
            <g
              className="pail-drop"
              style={{animationDelay: `${((n * 37) % 11) * 22}ms`}}
            >
              <CandyPiece
                candy={candy}
                look={i * 3 + (i >> 2)}
                nested
                size={size}
              />
            </g>
          </g>
        );
      })}
    </g>
  );
}

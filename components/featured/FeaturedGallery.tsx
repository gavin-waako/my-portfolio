'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons';
import type { FeaturedCategory, FeaturedMoment } from '../../data/featured';

type Filter = 'All' | FeaturedCategory;

const wrap = (i: number, n: number) => (i + n) % n;

// Swipe left/right on touch screens. Returns handlers to spread on an element.
function useSwipe(onSwipe: (dir: 1 | -1) => void) {
  const startX = useRef<number | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (startX.current === null) return;
      const dx = e.changedTouches[0].clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 40) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

// Sliding row of images with arrows and dots. Arrows and dots only appear when there are 2+ images.
function Slider({
  moment,
  index,
  onStep,
  onJump,
  onImageClick,
  large = false,
}: {
  moment: FeaturedMoment;
  index: number;
  onStep: (dir: 1 | -1) => void;
  onJump: (i: number) => void;
  onImageClick?: () => void;
  large?: boolean;
}) {
  const { images } = moment;
  const multi = images.length > 1;
  const swipe = useSwipe(onStep);
  const arrow = `absolute top-1/2 z-10 flex ${large ? 'h-9 w-9' : 'h-7 w-7'} -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-accent`;

  return (
    <div className={`relative w-full overflow-hidden ${large ? 'rounded-2xl bg-black' : 'aspect-[3/2] bg-black-100'}`} {...swipe}>
      <div
        className={`flex transition-transform duration-500 ease-out motion-reduce:transition-none ${large ? 'h-full' : 'absolute inset-0'}`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => {
          const el = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? undefined : 'lazy'}
              draggable={false}
              className={
                large
                  ? 'mx-auto max-h-[70vh] w-full object-contain'
                  : 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
              }
            />
          );
          return (
            <div key={img.src + i} className={`h-full w-full flex-none ${large ? 'flex items-center' : ''}`} aria-hidden={i !== index}>
              {onImageClick ? (
                <button
                  type="button"
                  onClick={onImageClick}
                  tabIndex={i === index ? 0 : -1}
                  aria-label={`Open photo ${i + 1} of ${images.length}: ${moment.title}`}
                  className="block h-full w-full cursor-zoom-in"
                >
                  {el}
                </button>
              ) : (
                el
              )}
            </div>
          );
        })}
      </div>

      {multi && (
        <>
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className={`${arrow} left-2`}>
            <ChevronLeftIcon />
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className={`${arrow} right-2`}>
            <ChevronRightIcon />
          </button>
          <span className="absolute right-2 top-2 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            {index + 1} / {images.length}
          </span>
          <div className="absolute bottom-2 left-0 right-0 z-10 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onJump(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`proj-dot ${i === index ? 'active' : ''}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// One event card: its own slider on top, text below.
function MomentCard({ moment, onOpen }: { moment: FeaturedMoment; onOpen: (imageIndex: number) => void }) {
  const [index, setIndex] = useState(0);
  const n = moment.images.length;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-tertiary transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(145,94,255,.5)]">
      <Slider
        moment={moment}
        index={index}
        onStep={(dir) => setIndex((i) => wrap(i + dir, n))}
        onJump={setIndex}
        onImageClick={() => onOpen(index)}
      />
      <div className="flex flex-1 flex-col p-4">
        <p className="truncate text-[12px] font-semibold text-accent">
          {moment.date}
          {n > 1 && <span className="ml-2 font-normal text-secondary">· {n} photos</span>}
        </p>
        <h3 className="mt-0.5 truncate text-[16px] font-bold leading-snug text-white" title={moment.title}>{moment.title}</h3>
        <p className="mt-1.5 line-clamp-2 min-h-[40px] text-[13px] leading-[20px] text-secondary">{moment.caption}</p>
      </div>
    </article>
  );
}

// Filterable grid of event cards. Clicking a photo opens that event full size;
// arrows / arrow keys / swipe move through that event's photos, Esc closes.
export default function FeaturedGallery({
  moments,
  categories,
}: {
  moments: FeaturedMoment[];
  categories: FeaturedCategory[];
}) {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<{ moment: FeaturedMoment; index: number } | null>(null);

  // Only show tabs for categories that have at least one event.
  const tabs: Filter[] = ['All', ...categories.filter((c) => moments.some((m) => m.category === c))];
  const shown = (filter === 'All' ? moments : moments.filter((m) => m.category === filter)).filter(
    (m) => m.images.length > 0
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((o) => (o ? { ...o, index: wrap(o.index + dir, o.moment.images.length) } : o)),
    []
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  return (
    <>
      {/* Filter tabs */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter events">
        {tabs.map((tab) => {
          const active = tab === filter;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`rounded-full border px-3 py-1 text-[13px] font-medium transition ${
                active
                  ? 'border-accent bg-accent text-white'
                  : 'border-white/10 bg-tertiary text-secondary hover:border-accent/60 hover:text-white'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Grid of events */}
      <ul className="mt-6 grid list-none auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m) => (
          <li key={`${m.title}-${m.date}`} className="h-full">
            <MomentCard moment={m} onOpen={(index) => setOpen({ moment: m, index })} />
          </li>
        ))}
      </ul>

      {/* Lightbox */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.moment.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-accent"
            >
              ×
            </button>
            <Slider
              moment={open.moment}
              index={open.index}
              onStep={step}
              onJump={(i) => setOpen((o) => (o ? { ...o, index: i } : o))}
              large
            />
            <div className="mt-4 rounded-2xl bg-tertiary p-5">
              <p className="text-sm font-semibold text-accent">{open.moment.date}</p>
              <h3 className="mt-1 text-[22px] font-bold text-white">{open.moment.title}</h3>
              <p className="mt-2 text-[15px] text-secondary">{open.moment.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

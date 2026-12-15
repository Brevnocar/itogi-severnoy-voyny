import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  GALLERY_ORDER,
  IMAGES,
  imageSrcSet,
  imageUrl,
  type ImageCategory,
} from '../data/images';
import type { ImageKey } from '../data/imageManifest';
import { useLockBodyScroll } from '../lib/hooks';
import { Kicker, Reveal, cx } from './ui';

const FILTERS: (ImageCategory | 'all')[] = ['all', 'battle', 'map', 'portrait', 'document', 'army'];
const FEATURED: ImageKey = 'nystad-signing';

function GalleryCard({ imageKey, onOpen, delay = 0 }: { imageKey: ImageKey; onOpen: (key: ImageKey) => void; delay?: number }) {
  const img = IMAGES[imageKey];
  return (
    <Reveal className="mb-5 break-inside-avoid sm:mb-6" delay={delay} y={20}>
      <figure className="group">
        <button
          type="button"
          onClick={() => onOpen(imageKey)}
          className="relative block w-full overflow-hidden border border-paper-100/12 bg-ink-900 text-left shadow-deep transition-colors duration-300 hover:border-gold-300/45"
          aria-label={`Открыть изображение: ${img.title}`}
        >
          <img
            src={imageUrl(imageKey, 800)}
            srcSet={imageSrcSet(imageKey)}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, (max-width: 1600px) 31vw, 23vw"
            alt={img.alt}
            className="h-auto w-full transition-transform duration-[1100ms] ease-out group-hover:scale-[1.035]"
            loading="lazy"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1.5 items-center gap-1.5 border border-gold-300/45 bg-ink-950/82 px-2.5 py-1.5 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-gold-200 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Expand className="size-3" aria-hidden="true" /> увеличить
          </span>
        </button>
        <figcaption className="mt-3">
          <p className="font-display text-[1.22rem] font-semibold leading-[1.16] text-paper-50">{img.title}</p>
          <p className="mt-1 text-[0.8rem] leading-snug text-paper-100/58">
            {img.author} · {img.date}
          </p>
          <p className="mt-1.5 font-mono text-[0.54rem] uppercase tracking-[0.13em] text-gold-300/60">{CATEGORY_LABELS[img.category]}</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}

function Lightbox({
  list,
  currentKey,
  onClose,
  onNavigate,
}: {
  list: ImageKey[];
  currentKey: ImageKey | null;
  onClose: () => void;
  onNavigate: (key: ImageKey) => void;
}) {
  const reduce = useReducedMotion();
  const open = currentKey !== null;
  useLockBodyScroll(open);

  const idx = currentKey ? list.indexOf(currentKey) : -1;
  const img = currentKey ? IMAGES[currentKey] : null;

  const step = useCallback(
    (delta: number) => {
      if (!currentKey || list.length === 0) return;
      const i = list.indexOf(currentKey);
      const next = (i + delta + list.length) % list.length;
      onNavigate(list[next]);
    },
    [currentKey, list, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, step]);

  return (
    <AnimatePresence>
      {open && img && currentKey && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col bg-ink-950/97 text-paper-50 backdrop-blur-md"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр изображения: ${img.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-paper-100/10 px-4 py-3.5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold-300/85">
                {CATEGORY_LABELS[img.category]}
              </span>
              <span className="h-3.5 w-px bg-paper-100/20" />
              <span className="font-mono text-[0.62rem] tracking-[0.14em] text-paper-100/55">
                {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="inline-flex items-center gap-2 border border-paper-100/20 px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-50 transition-colors hover:border-gold-300 hover:text-gold-300"
            >
              <X className="size-4" aria-hidden="true" /> Закрыть
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-16 sm:py-6" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Предыдущее изображение"
              className="absolute left-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center border border-paper-100/20 bg-ink-950/70 text-paper-50 backdrop-blur-sm transition-colors hover:border-gold-300 hover:text-gold-300 sm:left-4 sm:size-12"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={currentKey}
                initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-6xl flex-col items-center"
              >
                <img
                  src={imageUrl(currentKey, 1600)}
                  srcSet={imageSrcSet(currentKey)}
                  sizes="(max-width: 1024px) 94vw, 1000px"
                  alt={img.alt}
                  className="max-h-[56vh] w-auto max-w-full border border-paper-100/15 object-contain shadow-deep sm:max-h-[62vh]"
                />
              </motion.figure>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Следующее изображение"
              className="absolute right-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center border border-paper-100/20 bg-ink-950/70 text-paper-50 backdrop-blur-sm transition-colors hover:border-gold-300 hover:text-gold-300 sm:right-4 sm:size-12"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="border-t border-paper-100/10 bg-ink-950/85 px-4 py-4 sm:px-8 sm:py-5">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="min-w-0">
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-paper-50 sm:text-[1.7rem]">{img.title}</h3>
                <p className="mt-1 text-[0.84rem] text-paper-100/72">
                  {img.author} · {img.date} · {img.collection}
                </p>
                <p className="mt-2 max-w-3xl text-[0.8rem] leading-relaxed text-paper-100/58">{img.note}</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-gold-300/70">{img.license}</span>
                <a
                  href={img.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link !text-[0.58rem]"
                >
                  Источник в Wikimedia Commons <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
                <span className="hidden font-mono text-[0.52rem] uppercase tracking-[0.14em] text-paper-200/35 md:inline">
                  ← → — листать · Esc — закрыть
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<ImageCategory | 'all'>('all');
  const [lightboxKey, setLightboxKey] = useState<ImageKey | null>(null);

  const list = useMemo(
    () => (filter === 'all' ? GALLERY_ORDER : GALLERY_ORDER.filter((k) => IMAGES[k].category === filter)),
    [filter],
  );
  const masonryList = useMemo(
    () => (filter === 'all' ? list.filter((k) => k !== FEATURED) : list),
    [filter, list],
  );

  const openLightbox = (key: ImageKey) => setLightboxKey(key);
  const featured = IMAGES[FEATURED];

  return (
    <section id="gallery" className="graphite-surface on-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer grain-layer-light" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      <div className="container-wide content-layer">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker>Экспозиция · 19 образов</Kicker>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5.4vw,5rem)] font-semibold leading-[0.94] tracking-[-0.02em] text-paper-50">
              Галерея исторических <span className="italic text-gold-300">образов</span>
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] leading-relaxed text-paper-100/62">
            Картины, гравюры, карты, медали, документы и портреты. Нажмите на изображение, чтобы рассмотреть его и
            прочитать полную подпись с автором, датой, собранием и лицензией.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-7 border-l-2 border-gold-400/55 pl-4 text-[0.82rem] leading-relaxed text-paper-100/58">
          Батальные полотна XIX века — позднее историческое искусство, а не репортаж с места события. Старинные гравюры
          и планы тоже условны. Все файлы скачаны локально из Wikimedia Commons; ссылки ведут на страницы оригиналов.
        </Reveal>

        {/* Filters */}
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Фильтр галереи по типу экспоната">
          {FILTERS.map((f) => {
            const count = f === 'all' ? GALLERY_ORDER.length : GALLERY_ORDER.filter((k) => IMAGES[k].category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setLightboxKey(null);
                }}
                aria-pressed={active}
                className={cx(
                  'inline-flex items-center gap-2 border px-3.5 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-all',
                  active
                    ? 'border-gold-300 bg-gold-300 text-ink-950'
                    : 'border-paper-100/16 text-paper-100/65 hover:border-gold-300/55 hover:text-paper-50',
                )}
              >
                {CATEGORY_LABELS[f]}
                <span className={cx('text-[0.54rem]', active ? 'text-ink-950/60' : 'text-paper-200/38')}>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        {/* Featured */}
        {filter === 'all' && (
          <Reveal className="mt-9">
            <figure className="grid overflow-hidden border border-gold-300/22 bg-ink-950/70 shadow-deep lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <button
                type="button"
                onClick={() => openLightbox(FEATURED)}
                className="group relative block overflow-hidden bg-ink-900 text-left"
                aria-label={`Открыть изображение: ${featured.title}`}
              >
                <img
                  src={imageUrl(FEATURED, 1280)}
                  srcSet={imageSrcSet(FEATURED)}
                  sizes="(max-width: 1024px) 94vw, 800px"
                  alt={featured.alt}
                  className="aspect-[5/4] size-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="pointer-events-none absolute left-4 top-4 border border-gold-300/45 bg-ink-950/80 px-3 py-2 font-mono text-[0.54rem] uppercase tracking-[0.18em] text-gold-200 backdrop-blur-sm">
                  Центральный экспонат
                </span>
              </button>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/80">
                    Документ · гравюра 1721 года
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.04] text-paper-50">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-paper-100/62">
                    {featured.author} · {featured.date}
                  </p>
                  <p className="mt-5 text-[0.93rem] leading-[1.74] text-paper-100/74">
                    Гравюра запечатлела момент подписания договора в Ништадте. Уполномоченные сидят за столом с текстом
                    мира; надписи на латыни и нидерландском прославляют окончание двадцатиоднолетней войны.
                  </p>
                </div>
                <div className="mt-7">
                  <p className="border-t border-paper-100/10 pt-4 text-[0.8rem] leading-relaxed text-paper-100/55">{featured.note}</p>
                  <button
                    type="button"
                    onClick={() => openLightbox(FEATURED)}
                    className="mt-4 inline-flex items-center gap-2.5 border border-gold-300/45 px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper-50 transition-colors hover:bg-gold-400/10 hover:text-gold-300"
                  >
                    <Expand className="size-4" aria-hidden="true" /> Рассмотреть
                  </button>
                </div>
              </div>
            </figure>
          </Reveal>
        )}

        {/* Masonry */}
        <div key={filter} className="mt-9 columns-1 gap-5 md:columns-2 xl:columns-3 xl:gap-6 2xl:columns-4">
          {masonryList.map((key, i) => (
            <GalleryCard key={key} imageKey={key} onOpen={openLightbox} delay={Math.min(i, 6) * 0.035} />
          ))}
        </div>

        <p className="mt-4 border-t border-paper-100/10 pt-5 text-[0.78rem] leading-relaxed text-paper-100/48">
          Все изображения находятся в общественном достоянии или распространяются по свободным лицензиям (CC0, CC BY
          4.0); подробности — в подписях и в разделе «Источники и литература». Схемы сражений и интерактивная карта —
          авторские учебные реконструкции, а не старинные карты.
        </p>
      </div>

      <Lightbox list={list} currentKey={lightboxKey} onClose={() => setLightboxKey(null)} onNavigate={setLightboxKey} />
    </section>
  );
}

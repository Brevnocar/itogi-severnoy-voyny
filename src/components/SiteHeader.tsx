import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { List, X } from 'lucide-react';
import { CHAPTERS } from '../data/content';
import { useLockBodyScroll, useScrollSpy } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import { cx, Kicker } from './ui';

const NAV_IDS = CHAPTERS.map((c) => c.id);

export function BrandMark({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex items-center gap-3 text-left"
      aria-label="Итоги Северной войны — к началу страницы"
    >
      <span className="relative grid size-10 shrink-0 place-items-center border border-gold-400/50 text-gold-300 transition-colors group-hover:border-gold-300 sm:size-11">
        <svg viewBox="0 0 40 40" className="size-7" fill="none" aria-hidden="true">
          <path d="M20 4v32M4 20h32" stroke="currentColor" strokeOpacity=".35" />
          <path d="M20 7l4.5 8.5L33 20l-8.5 4.5L20 33l-4.5-8.5L7 20l8.5-4.5L20 7Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M20 7v13l13 0-13 0" fill="currentColor" fillOpacity=".25" />
          <circle cx="20" cy="20" r="2.4" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.03rem] font-semibold uppercase tracking-[0.1em] text-paper-50 sm:text-[1.12rem]">
          Итоги Северной войны
        </span>
        {!compact && (
          <span className="mt-1.5 hidden font-mono text-[0.56rem] uppercase tracking-[0.24em] text-paper-200/55 sm:block">
            1700–1721 · исторический архив
          </span>
        )}
      </span>
    </a>
  );
}

export function SiteHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(NAV_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-paper-100/10 bg-ink-950/88 backdrop-blur-xl supports-[backdrop-filter]:bg-ink-950/72'
          : 'border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent',
      )}
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-wine-400"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <div className="container-wide flex h-[70px] items-center justify-between gap-4 lg:h-[78px]">
        <BrandMark />

        <nav aria-label="Разделы реферата" className="hidden items-center gap-7 xl:flex">
          {CHAPTERS.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="nav-link" data-active={active === c.id}>
              {c.nav}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#quiz"
            className="hidden border border-paper-100/18 px-4 py-2.5 font-mono text-[0.63rem] uppercase tracking-[0.18em] text-paper-100/80 transition-colors hover:border-gold-300/60 hover:text-gold-300 lg:inline-flex"
          >
            Пройти тест
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            className="group inline-flex items-center gap-2.5 border border-gold-400/45 bg-ink-950/30 px-3.5 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-paper-50 transition-colors hover:border-gold-300 hover:bg-gold-400/10 sm:px-4"
            aria-label="Открыть оглавление"
          >
            <List className="size-4 text-gold-300" aria-hidden="true" />
            <span className="hidden sm:inline">Оглавление</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function ChapterMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const go = (id: string) => {
    onClose();
    window.setTimeout(() => scrollToId(id), 80);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-ink-950 text-paper-50"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Оглавление сайта"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_600px_at_82%_8%,rgba(46,102,121,0.35),transparent_62%),radial-gradient(700px_500px_at_4%_96%,rgba(109,28,41,0.28),transparent_68%)]" />
          <div className="grain-layer grain-layer-light" />

          <div className="content-layer flex items-center justify-between border-b border-paper-100/10 px-5 py-4 sm:px-8 lg:px-14">
            <BrandMark compact onClick={onClose} />
            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.22em] text-paper-200/45 sm:inline">
                Навигация по выставке
              </span>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="inline-flex items-center gap-2 border border-paper-100/20 px-4 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-paper-50 transition-colors hover:border-gold-300 hover:text-gold-300"
              >
                <X className="size-4" aria-hidden="true" />
                Закрыть
              </button>
            </div>
          </div>

          <div className="content-layer grid flex-1 gap-8 overflow-y-auto px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16 lg:overflow-hidden lg:px-14 lg:py-10">
            <motion.div
              className="flex flex-col justify-between"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <Kicker>Содержание</Kicker>
                <p className="mt-4 font-display text-[clamp(3.2rem,7vw,6.8rem)] font-semibold leading-[0.86] tracking-[-0.03em]">
                  Огла<span className="italic text-gold-300">вление</span>
                </p>
                <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper-100/70">
                  Пять разделов, две схемы морских сражений, интерактивная карта Балтики, галерея и тест.
                  Выберите главу или перейдите сразу к нужному разделу.
                </p>
              </div>
              <div className="mt-10 hidden border-t border-paper-100/12 pt-6 lg:block">
                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  {[
                    { id: 'gallery', label: 'Галерея' },
                    { id: 'quiz', label: 'Тест' },
                    { id: 'sources', label: 'Источники' },
                    { id: 'prologue', label: 'К началу' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => go(l.id)}
                      className="text-link !border-gold-300/30 !text-gold-300 hover:!border-paper-50 hover:!text-paper-50"
                    >
                      {l.label} <span aria-hidden="true">→</span>
                    </button>
                  ))}
                </div>
                <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-200/35">
                  Учебный проект · 8В · Иван Демидов · 2026
                </p>
              </div>
            </motion.div>

            <nav aria-label="Оглавление" className="flex flex-col lg:overflow-y-auto lg:pr-4">
              {CHAPTERS.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={reduce ? false : { opacity: 0, x: 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.045, duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  className="group border-t border-paper-100/12 last:border-b"
                >
                  <button
                    type="button"
                    onClick={() => go(c.id)}
                    className="grid w-full grid-cols-[3.15rem_1fr_auto] items-baseline gap-3 py-4 text-left transition-colors hover:text-gold-300 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-5 sm:py-5"
                  >
                    <span className="font-display text-[1.7rem] font-medium leading-none text-gold-400/70 sm:text-[2.2rem]">
                      {c.roman}
                    </span>
                    <span>
                      <span className="block font-display text-[clamp(1.45rem,2.5vw,2.3rem)] font-semibold leading-[1.02] tracking-[-0.01em]">
                        {c.title}
                      </span>
                      <span className="mt-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-paper-200/45">
                        {c.year} · {c.subtitle}
                      </span>
                    </span>
                    <span className="font-mono text-sm text-paper-200/35 transition-all group-hover:translate-x-1 group-hover:text-gold-300" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 pb-4 pl-[3.6rem] sm:pb-5 sm:pl-[6.15rem]">
                    {c.toc.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => go(t.id)}
                        className="font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper-200/50 transition-colors hover:text-gold-300"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 lg:hidden">
                {[
                  { id: 'gallery', label: 'Галерея' },
                  { id: 'quiz', label: 'Тест' },
                  { id: 'sources', label: 'Источники' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => go(l.id)}
                    className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-gold-300"
                  >
                    {l.label} →
                  </button>
                ))}
              </div>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

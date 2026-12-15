import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Anchor, ArrowLeft, ArrowRight, Landmark, Map as MapIcon, ScrollText, Swords } from 'lucide-react';
import { TIMELINE_KIND_LABEL, WAR_TIMELINE, type TimelineKind } from '../data/timeline';
import { cx, Kicker } from './ui';

const KIND_COLOR: Record<TimelineKind, string> = {
  battle: '#e38b6a',
  naval: '#e9c987',
  politics: '#a9b7d0',
  territory: '#7fbcb0',
  peace: '#df7a86',
};

const KIND_ICON = {
  battle: Swords,
  naval: Anchor,
  politics: Landmark,
  territory: MapIcon,
  peace: ScrollText,
} as const;

const KIND_ORDER: TimelineKind[] = ['battle', 'naval', 'territory', 'politics', 'peace'];

export function WarTimeline() {
  const [selected, setSelected] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();
  const event = WAR_TIMELINE[selected];
  const Icon = KIND_ICON[event.kind];

  useEffect(() => {
    const rail = railRef.current;
    const node = nodeRefs.current[selected];
    if (!rail || !node) return;
    const left = node.offsetLeft - rail.clientWidth / 2 + node.clientWidth / 2;
    rail.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }, [selected, reduce]);

  const move = (delta: number) => {
    setSelected((s) => Math.min(WAR_TIMELINE.length - 1, Math.max(0, s + delta)));
  };

  return (
    <div className="on-dark">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        {KIND_ORDER.map((k) => (
          <span key={k} className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper-100/58">
            <span className="size-2 rounded-full" style={{ background: KIND_COLOR[k] }} aria-hidden="true" />
            {TIMELINE_KIND_LABEL[k]}
          </span>
        ))}
      </div>

      {/* Rail */}
      <div className="relative mt-7">
        <div ref={railRef} className="no-scrollbar relative overflow-x-auto" role="tablist" aria-label="События Северной войны 1700–1721">
          <div className="relative flex min-w-max px-1 pb-2">
            <div className="pointer-events-none absolute left-[75px] right-[75px] top-[75px] h-px bg-gradient-to-r from-transparent via-paper-100/25 to-transparent" aria-hidden="true" />
            {WAR_TIMELINE.map((e, i) => {
              const active = i === selected;
              return (
                <button
                  key={e.id}
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(i)}
                  className={cx(
                    'group relative w-[148px] shrink-0 px-3 pb-3 pt-2 text-center transition-colors sm:w-[160px]',
                    active ? 'text-paper-50' : 'text-paper-100/58 hover:text-paper-50',
                  )}
                >
                  <span
                    className={cx(
                      'block font-display text-[1.45rem] font-semibold leading-none transition-colors sm:text-[1.6rem]',
                      active ? 'text-gold-300' : 'text-paper-100/68 group-hover:text-paper-50',
                    )}
                  >
                    {e.year}
                  </span>
                  <span className="mt-2 flex h-7 items-center justify-center">
                    <span
                      className={cx(
                        'relative z-[1] grid place-items-center rounded-full border-2 transition-all duration-300',
                        active ? 'size-5 border-gold-300 bg-gold-300 shadow-[0_0_0_5px_rgba(228,195,134,0.16)]' : 'size-3.5 border-paper-100/45 bg-ink-950 group-hover:border-gold-300/80',
                      )}
                      style={active ? { borderColor: KIND_COLOR[e.kind], background: KIND_COLOR[e.kind] } : undefined}
                    >
                      {active && <span className="size-1.5 rounded-full bg-ink-950" />}
                    </span>
                  </span>
                  <span className={cx('mt-2 block text-[0.76rem] leading-[1.3] transition-colors', active ? 'font-medium text-paper-50' : 'text-paper-100/55')}>
                    {e.title}
                  </span>
                  {active && (
                    <motion.span layoutId="timeline-active-bar" className="absolute inset-x-4 top-0 h-[2px] bg-gold-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-1 flex items-center justify-between gap-4 border-t border-paper-100/10 pt-3">
          <span className="hidden font-mono text-[0.56rem] uppercase tracking-[0.17em] text-paper-200/38 sm:inline">
            Нажимайте на годы или используйте стрелки · лента прокручивается
          </span>
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.17em] text-paper-200/38 sm:hidden">
            Лента прокручивается вбок
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={selected === 0}
              aria-label="Предыдущее событие"
              className="grid size-9 place-items-center border border-paper-100/18 text-paper-100/70 transition-colors hover:border-gold-300/70 hover:text-gold-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={selected === WAR_TIMELINE.length - 1}
              aria-label="Следующее событие"
              className="grid size-9 place-items-center border border-paper-100/18 text-paper-100/70 transition-colors hover:border-gold-300/70 hover:text-gold-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail panel */}
      <div className="relative mt-6 overflow-hidden border border-gold-300/20 bg-ink-950/75">
        <div className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[11rem] font-semibold leading-none text-paper-50/[0.035] sm:text-[15rem]" aria-hidden="true">
          {event.year}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={event.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10"
          >
            <div className="lg:col-span-3">
              <div className="flex items-center gap-2.5" style={{ color: KIND_COLOR[event.kind] }}>
                <Icon className="size-4" aria-hidden="true" />
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.17em]">{TIMELINE_KIND_LABEL[event.kind]}</span>
              </div>
              <p className="mt-4 font-display text-[clamp(3.2rem,5vw,4.8rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-paper-50">
                {event.year}
              </p>
              <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-300/80">{event.date}</p>
              <p className="mt-2 text-[0.82rem] leading-snug text-paper-100/55">{event.place}</p>
              <div className="mt-5 flex items-center gap-2">
                <span className="font-mono text-[0.58rem] tracking-[0.15em] text-paper-200/40">
                  {String(selected + 1).padStart(2, '0')} / {WAR_TIMELINE.length}
                </span>
                <div className="h-px flex-1 bg-paper-100/12">
                  <div className="h-px bg-gold-300/80 transition-all duration-300" style={{ width: `${((selected + 1) / WAR_TIMELINE.length) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-[clamp(1.9rem,3.1vw,2.8rem)] font-semibold leading-[1.03] text-paper-50">{event.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-[1.76] text-paper-100/78">{event.text}</p>
            </div>

            <div className="border-t border-paper-100/12 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <Kicker tone="gold">Значение</Kicker>
              <p className="mt-3 font-display text-[1.28rem] font-medium italic leading-[1.35] text-paper-50/92">{event.result}</p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}

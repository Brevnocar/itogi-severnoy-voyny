import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SOURCE_NUMBER } from '../data/sources';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Small superscript reference that jumps to the bibliography entry. */
export function Ref({ id, ids }: { id?: string; ids?: string[] }) {
  const list = ids ?? (id ? [id] : []);
  if (!list.length) return null;
  return (
    <sup className="ref-sup" aria-label="Ссылка на источник">
      [
      {list.map((item, i) => (
        <span key={item}>
          {i > 0 && ', '}
          <a href={`#source-${item}`}>{SOURCE_NUMBER[item] ?? '?'}</a>
        </span>
      ))}
      ]
    </sup>
  );
}

export function Kicker({
  children,
  className,
  tone = 'gold',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'gold' | 'ink' | 'paper' | 'wine';
}) {
  const tones = {
    gold: 'text-gold-400',
    ink: 'text-ink-700',
    paper: 'text-paper-200/80',
    wine: 'text-wine-600',
  } as const;
  return (
    <p className={cx('font-mono text-[0.665rem] font-medium uppercase tracking-[0.24em] sm:text-[0.72rem]', tones[tone], className)}>
      {children}
    </p>
  );
}

export function ChapterHeader({
  roman,
  chapter,
  year,
  title,
  subtitle,
  tone = 'dark',
  align = 'left',
  className,
}: {
  roman: string;
  chapter: string;
  year: string;
  title: string;
  subtitle: string;
  tone?: 'dark' | 'paper';
  align?: 'left' | 'center';
  className?: string;
}) {
  const isDark = tone === 'dark';
  return (
    <header className={cx('relative', align === 'center' && 'text-center', className)}>
      <div className={cx('flex items-end gap-5 sm:gap-7', align === 'center' && 'justify-center')}>
        <span
          className={cx(
            'chapter-roman font-display leading-[0.75]',
            isDark ? 'text-gold-400/90' : 'text-wine-600',
          )}
          aria-hidden="true"
        >
          {roman}
        </span>
        <div className={cx('pb-1 sm:pb-2', align === 'center' && 'text-left')}>
          <Kicker tone={isDark ? 'gold' : 'wine'}>Раздел {roman}</Kicker>
          <p
            className={cx(
              'mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.22em]',
              isDark ? 'text-paper-200/45' : 'text-ink-800/55',
            )}
          >
            {chapter} · {year}
          </p>
        </div>
      </div>

      <h2
        className={cx(
          'mt-6 font-display font-semibold leading-[0.95] tracking-[-0.015em] text-balance sm:mt-8',
          isDark ? 'text-paper-50' : 'text-ink-950',
          'text-[clamp(2.35rem,5.2vw,5.25rem)]',
        )}
      >
        {title}
      </h2>
      <p
        className={cx(
          'mt-4 max-w-3xl font-display text-[clamp(1.25rem,2vw,1.8rem)] italic leading-[1.25]',
          align === 'center' && 'mx-auto',
          isDark ? 'text-gold-300/90' : 'text-ink-800/75',
        )}
      >
        {subtitle}
      </p>
    </header>
  );
}

export function GoldRule({ className, tone = 'gold' }: { className?: string; tone?: 'gold' | 'ink' | 'paper' }) {
  const color = tone === 'gold' ? 'via-gold-400/70' : tone === 'ink' ? 'via-ink-900/30' : 'via-paper-100/30';
  return <div className={cx('h-px w-full bg-gradient-to-r from-transparent to-transparent', color, className)} />;
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  onClick,
  icon = 'arrow',
  className,
  ariaLabel,
}: {
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ink' | 'ghost';
  onClick?: () => void;
  icon?: 'arrow' | 'down' | 'none' | 'external';
  className?: string;
  ariaLabel?: string;
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4';
  const variants = {
    primary: 'bg-wine-600 text-paper-50 hover:bg-wine-500 shadow-[0_14px_36px_-16px_rgba(111,26,39,0.9)]',
    outline: 'border border-paper-100/25 text-paper-50 hover:border-gold-400/70 hover:bg-gold-400/10 hover:text-gold-300',
    ink: 'bg-ink-950 text-paper-50 hover:bg-ink-800 shadow-[0_14px_34px_-18px_rgba(4,16,25,0.8)]',
    ghost: 'px-0 py-1 text-ink-900 hover:text-wine-600',
  } as const;
  const iconNode =
    icon === 'arrow' ? (
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    ) : icon === 'down' ? (
      <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">
        ↓
      </span>
    ) : icon === 'external' ? (
      <ExternalLink className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    ) : null;
  const content = (
    <>
      {children}
      {iconNode}
    </>
  );
  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={cx(base, variants[variant], className)}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cx(base, variants[variant], className)} aria-label={ariaLabel}>
      {content}
    </button>
  );
}

export function Ornament({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 240 24" className={cx('h-6 w-60', className)} fill="none" aria-hidden="true" style={style}>
      <path d="M2 12h82" stroke="currentColor" strokeOpacity=".55" />
      <path d="M156 12h82" stroke="currentColor" strokeOpacity=".55" />
      <path d="M120 3l9 9-9 9-9-9 9-9Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M120 7.5l4.5 4.5-4.5 4.5-4.5-4.5 4.5-4.5Z" fill="currentColor" />
      <circle cx="100" cy="12" r="2.2" fill="currentColor" />
      <circle cx="140" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function CompassRose({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeOpacity=".35" />
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeOpacity=".22" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="54" stroke="currentColor" strokeOpacity=".28" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="100"
          y1="100"
          x2="100"
          y2={deg % 90 === 0 ? 4 : 32}
          stroke="currentColor"
          strokeOpacity={deg % 90 === 0 ? 0.55 : 0.3}
          strokeWidth={deg % 90 === 0 ? 1.2 : 1}
          transform={`rotate(${deg} 100 100)`}
        />
      ))}
      <path d="M100 22l11 68 56 10-56 10-11 68-11-68-56-10 56-10 11-68Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeOpacity=".7" />
      <path d="M100 22l0 78 56 10-56-10V22Z" fill="currentColor" fillOpacity=".78" />
      <circle cx="100" cy="100" r="5" fill="var(--color-ink-950)" stroke="currentColor" />
    </svg>
  );
}

export function PaperEdge({ position = 'top', tone = 'paper' }: { position?: 'top' | 'bottom'; tone?: 'paper' | 'ink' }) {
  const fill = tone === 'paper' ? 'var(--color-paper-50)' : 'var(--color-ink-950)';
  return (
    <div className={cx('pointer-events-none absolute inset-x-0 z-10 h-8 overflow-hidden sm:h-12', position === 'top' ? 'top-0' : 'bottom-0 rotate-180')} aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 0h1440v12c-96 16-168-8-270 6-98 13-160 20-268 6-110-14-188 9-292 2-110-8-168-18-282-3C214 36 144 18 72 25 42 28 18 19 0 12V0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

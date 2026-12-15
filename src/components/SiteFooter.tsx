import { ArrowUp } from 'lucide-react';
import { CHAPTERS } from '../data/content';
import { scrollToId } from '../lib/scroll';
import { BrandMark } from './SiteHeader';
import { Ornament } from './ui';

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-400/25 bg-[#030c13] text-paper-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_360px_at_50%_0%,rgba(46,102,121,0.24),transparent_70%)]" />
      <div className="container-wide content-layer py-12 sm:py-16">
        <div className="flex flex-col items-center text-center">
          <Ornament className="text-gold-300/65" />
          <p className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.015em] text-paper-50">
            Итоги Северной войны
          </p>
          <p className="mt-2 font-display text-[1.15rem] italic text-gold-300/80">
            От морских побед Петра I до Ништадтского мира 1721 года
          </p>
        </div>

        <nav aria-label="Навигация в подвале" className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 border-y border-paper-100/10 py-5">
          {CHAPTERS.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-100/60 transition-colors hover:text-gold-300">
              {c.nav}
            </a>
          ))}
          <a href="#gallery" className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-100/60 transition-colors hover:text-gold-300">
            Галерея
          </a>
          <a href="#quiz" className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-100/60 transition-colors hover:text-gold-300">
            Тест
          </a>
          <a href="#sources" className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-100/60 transition-colors hover:text-gold-300">
            Источники
          </a>
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row sm:items-center">
          <BrandMark compact />
          <button
            type="button"
            onClick={() => scrollToId('top')}
            className="inline-flex items-center gap-2 border border-paper-100/18 px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.17em] text-paper-100/70 transition-colors hover:border-gold-300/60 hover:text-gold-300"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" /> Наверх
          </button>
        </div>

        <div className="mt-8 border-t border-paper-100/10 pt-5 text-center">
          <p className="font-mono text-[0.68rem] tracking-[0.08em] text-paper-100/75">
            © 2026 · Итоги Северной войны · Учебный проект · 8В · Иван Демидов
          </p>
          <p className="mt-2 text-[0.76rem] leading-relaxed text-paper-200/38">
            Изображения — Wikimedia Commons (общественное достояние и свободные лицензии). Схемы сражений и карта —
            авторские учебные реконструкции. Сайт не использует внешние шрифты, аналитику и сторонние виджеты.
          </p>
        </div>
      </div>
    </footer>
  );
}

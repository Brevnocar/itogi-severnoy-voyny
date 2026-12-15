import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, MousePointer2 } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';
import { ActionLink, CompassRose, Kicker } from './ui';

const HERO_FACTS = [
  { value: '21', unit: 'год', label: 'длилась Северная война' },
  { value: '2', unit: 'победы', label: 'на море: Гангут и Гренгам' },
  { value: '1721', unit: '', label: 'Ништадтский мир · 10 сентября' },
  { value: 'I', unit: 'империя', label: 'Россия провозглашена империей' },
];

export function Hero({ onOpenMenu }: { onOpenMenu: () => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.18 } },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 34 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section ref={ref} id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-ink-950 text-paper-50">
      {/* Cover painting */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: bgY, scale: bgScale }}>
        <img
          src={imageUrl('bogolyubov-gangut', 1920)}
          srcSet={imageSrcSet('bogolyubov-gangut')}
          sizes="100vw"
          alt="А. П. Боголюбов. Сражение при Гангуте 27 июля 1714 года (1877): русские галеры атакуют шведские корабли в шхерах"
          className="size-full object-cover object-[62%_50%] opacity-95 [filter:saturate(0.96)_contrast(1.04)_brightness(1.05)]"
          fetchPriority="high"
        />
      </motion.div>

      {/* Atmosphere */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,17,26,0.97)_0%,rgba(4,17,26,0.92)_24%,rgba(4,17,26,0.62)_46%,rgba(4,17,26,0.08)_76%,rgba(4,17,26,0.36)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(4,17,26,0.9)_0%,rgba(4,17,26,0.66)_34%,rgba(4,17,26,0.72)_64%,rgba(4,17,26,0.97)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,17,26,0.72)_0%,transparent_22%,transparent_70%,rgba(4,17,26,0.96)_100%)]" />
      <div className="grain-layer grain-layer-light -z-10" />

      {/* Decorative cartography */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16] [background-image:linear-gradient(rgba(228,195,134,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(228,195,134,0.5)_1px,transparent_1px)] [background-size:120px_120px] [mask-image:linear-gradient(90deg,black,transparent_60%)]" />
      <CompassRose className="spin-slow pointer-events-none absolute right-[4%] top-[13%] -z-10 hidden w-[22rem] text-gold-300/25 xl:block" />

      {/* Content */}
      <div className="container-wide flex min-h-[100svh] flex-col justify-between pb-6 pt-24 sm:pb-8 sm:pt-28 lg:pt-32">
        <motion.div
          className="flex items-center justify-between gap-4"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <Kicker className="!tracking-[0.26em] text-gold-300/90">
            Учебный исторический проект <span className="mx-2 text-gold-300/45">/</span> 8В
          </Kicker>
          <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper-100/55 md:block">
            Северная война · 1700–1721
          </span>
        </motion.div>

        <motion.div
          className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-12 lg:py-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="lg:col-span-8 xl:col-span-7">
            <motion.div variants={item} className="mb-5 flex items-center gap-3 sm:mb-7">
              <span className="h-px w-10 bg-gold-400/70 sm:w-16" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-gold-300/90 sm:text-[0.68rem]">
                Морские победы · Ништадтский мир · 1721
              </span>
            </motion.div>

            <h1 className="hero-title text-shadow-deep">
              <motion.span variants={item} className="block text-paper-50">
                Итоги
              </motion.span>
              <motion.span variants={item} className="block pl-[0.04em] italic text-gold-300">
                Северной
              </motion.span>
              <motion.span variants={item} className="block">
                войны
              </motion.span>
            </h1>

            <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:mt-9">
              <span className="font-display text-2xl font-medium tracking-[0.06em] text-paper-100 sm:text-3xl">
                1700 <span className="mx-1 text-gold-400">—</span> 1721
              </span>
              <span className="hidden h-5 w-px bg-paper-100/25 sm:block" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-200/60">
                от Нарвы до Ништадта
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl font-display text-[clamp(1.3rem,2vw,1.85rem)] font-medium italic leading-[1.3] text-paper-100/92 sm:mt-7"
            >
              От морских побед Петра I до Ништадтского мира 1721 года.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <ActionLink href="#prologue" variant="primary" icon="down">
                Начать путешествие
              </ActionLink>
              <ActionLink href="#gangut" variant="outline" icon="arrow">
                К Гангутскому сражению
              </ActionLink>
              <button
                type="button"
                onClick={onOpenMenu}
                className="hidden items-center gap-2 px-2 py-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-paper-200/70 transition-colors hover:text-gold-300 2xl:inline-flex"
              >
                <MousePointer2 className="size-3.5" aria-hidden="true" />
                Все разделы
              </button>
            </motion.div>
          </div>

          {/* Museum label over the painting */}
          <motion.div variants={item} className="hidden justify-end self-end pb-2 lg:col-span-4 lg:flex xl:col-span-5">
            <a
              href="#gallery"
              className="group block max-w-[18.5rem] border-l border-gold-300/55 bg-ink-950/42 px-5 py-4 backdrop-blur-md transition-colors hover:bg-ink-950/62"
            >
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-gold-300/85">
                На обложке · 1877
              </span>
              <span className="mt-2 block font-display text-[1.22rem] font-medium italic leading-tight text-paper-50">
                «Сражение при Гангуте 27 июля 1714 года»
              </span>
              <span className="mt-2 block text-[0.78rem] leading-snug text-paper-100/65">
                Алексей Боголюбов. Позднее историческое искусство, холст, масло.
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.17em] text-gold-300/80 transition-colors group-hover:text-paper-50">
                Открыть галерею <span aria-hidden="true">→</span>
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-paper-100/16 pt-5 sm:pt-6"
        >
          <div className="grid grid-cols-2 gap-x-5 gap-y-5 md:grid-cols-4 md:gap-x-8">
            {HERO_FACTS.map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <span className="font-display text-[2.1rem] font-medium leading-[0.9] text-gold-300 sm:text-[2.6rem]">
                  {f.value}
                </span>
                <span className="pt-0.5">
                  {f.unit && (
                    <span className="block font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold-200/70">
                      {f.unit}
                    </span>
                  )}
                  <span className="mt-1 block max-w-[11rem] text-[0.78rem] leading-snug text-paper-100/68">
                    {f.label}
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 hidden items-center justify-between sm:flex">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-paper-200/38">
              Листайте вниз · раздел I — Гангутское сражение
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-paper-200/45">
              <ArrowDown className="scroll-cue size-3.5" aria-hidden="true" />
              scroll
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

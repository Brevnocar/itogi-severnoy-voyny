import { ArrowUpRight, BookOpen, Compass, FileCheck2, GalleryVerticalEnd } from 'lucide-react';
import { CHAPTERS } from '../data/content';
import { imageSrcSet, imageUrl } from '../data/images';
import { GoldRule, Kicker, Ref, Reveal } from './ui';

const EXTRA_LINKS = [
  { href: '#gallery', title: 'Галерея', meta: '19 экспонатов', text: 'Картины, гравюры, карты, медали и портреты с подписями и ссылками на собрания.', icon: GalleryVerticalEnd },
  { href: '#quiz', title: 'Проверь себя', meta: '10 вопросов', text: 'Тест по материалу реферата: Гангут, Гренгам, баланс сил и Ништадтский мир.', icon: FileCheck2 },
  { href: '#sources', title: 'Источники', meta: '26 позиций', text: 'Энциклопедии, текст договора, исследования, карты и принципы работы с фактами.', icon: BookOpen },
];

export function Prologue() {
  return (
    <section id="prologue" className="paper-surface relative overflow-hidden pb-20 pt-20 sm:pb-28 sm:pt-24 lg:pb-36 lg:pt-32">
      <div className="grain-layer" />
      <div className="pointer-events-none absolute -right-24 top-10 select-none font-display text-[26vw] font-semibold leading-none tracking-[-0.08em] text-ink-950/[0.035] lg:text-[21rem]">
        1721
      </div>

      <div className="container-wide content-layer">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Lead */}
          <div className="lg:col-span-7 xl:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-wine-600">Пролог</span>
                <span className="h-px w-14 bg-wine-600/45" />
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-800/50">1700 — 1721</span>
              </div>
              <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.35rem,5.1vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ink-950 text-balance">
                Двадцать один год войны — и один договор, изменивший{' '}
                <span className="italic text-wine-600">карту Северной Европы</span>.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 grid gap-7 md:grid-cols-2">
              <div>
                <p className="dropcap text-[1.02rem] leading-[1.72] text-ink-900/88">
                  Северная война началась в 1700 году как спор за выход к Балтийскому морю и закончилась в 1721 году
                  договором, который перекроил границы на востоке Балтики. Для России это был путь от тяжёлого поражения
                  под Нарвой до победы, закрепившей за ней новое место в европейской политике.
                  <Ref ids={['bre-war', 'wiki-war']} />
                </p>
                <p className="mt-4 text-[0.98rem] leading-[1.72] text-ink-900/78">
                  Но итог войны решали не только сражения. За победой стояли рекрутская армия, построенный с нуля
                  Балтийский флот, Урал и тульские заводы, дипломатия и способность учиться на собственных ошибках.
                </p>
              </div>
              <div>
                <p className="text-[0.98rem] leading-[1.72] text-ink-900/80">
                  Этот сайт — небольшой исторический музей. В пяти разделах мы разберём две морские победы — при
                  Гангуте (1714) и Гренгаме (1720), сравним силы России и Швеции, прочитаем условия Ништадтского мира и
                  посмотрим на карту территориальных изменений.
                </p>
                <div className="mt-6 border-l-2 border-wine-600/55 pl-4">
                  <p className="font-display text-[1.25rem] italic leading-snug text-ink-900">
                    «В совершенное непрекословное вечное владение и собственность» — так договор 1721 года определял
                    переход прибалтийских земель к России.
                  </p>
                  <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.17em] text-ink-800/50">
                    Ништадтский мирный договор, ст. IV <Ref id="treaty" />
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink-950/12 pt-5">
              <span className="inline-flex items-center gap-2 text-[0.8rem] text-ink-900/72">
                <Compass className="size-4 text-wine-600" aria-hidden="true" /> 5 разделов и 2 авторские схемы
              </span>
              <span className="inline-flex items-center gap-2 text-[0.8rem] text-ink-900/72">
                <GalleryVerticalEnd className="size-4 text-wine-600" aria-hidden="true" /> 19 исторических изображений
              </span>
              <span className="inline-flex items-center gap-2 text-[0.8rem] text-ink-900/72">
                <FileCheck2 className="size-4 text-wine-600" aria-hidden="true" /> тест из 10 вопросов
              </span>
            </Reveal>
          </div>

          {/* Archive card */}
          <Reveal delay={0.1} className="lg:col-span-5 xl:col-span-5">
            <div className="relative mx-auto max-w-[30rem] lg:ml-auto lg:mr-0">
              <div className="absolute -left-4 -top-4 hidden h-full w-full border border-ink-950/15 sm:block" aria-hidden="true" />
              <figure className="paper-frame relative overflow-hidden p-4 sm:p-5">
                <div className="relative overflow-hidden bg-ink-950 p-5 sm:p-7">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(207,166,101,0.26),transparent_62%)]" />
                  <div className="pointer-events-none absolute inset-3 border border-gold-400/22" />
                  <img
                    src={imageUrl('nystad-medal', 800)}
                    srcSet={imageSrcSet('nystad-medal')}
                    sizes="(max-width: 1024px) 90vw, 420px"
                    alt="Медаль в память Ништадского мира 1721 года: ковчег на волнах, надпись «Союзом мира связуемы»"
                    className="relative mx-auto aspect-square w-[82%] rounded-full object-cover shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)] ring-1 ring-gold-300/35"
                    loading="lazy"
                  />
                  <div className="relative mt-5 flex items-end justify-between gap-4 border-t border-gold-300/20 pt-4 text-paper-50">
                    <div>
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-gold-300/80">Экспонат · 1721</p>
                      <p className="mt-1.5 font-display text-[1.35rem] font-medium leading-tight">
                        Медаль в память Ништадского мира
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-4xl font-semibold italic leading-none text-gold-300">
                      1721
                    </span>
                  </div>
                </div>
                <figcaption className="flex flex-wrap items-start justify-between gap-3 px-1 pb-1 pt-4">
                  <p className="max-w-[21rem] text-[0.78rem] leading-snug text-ink-900/68">
                    Надпись на медали: «Союзом мира связуемы». Фотография: Александр Сигачёв, Музей Выборгского замка, CC0.
                  </p>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Vyborg_Castle_Museum_-_p416.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link !text-[0.58rem]"
                  >
                    Wikimedia Commons <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
              <div className="absolute -bottom-5 -left-3 hidden rotate-[-4deg] border border-wine-600/40 bg-paper-50 px-4 py-2 shadow-paper sm:block">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-wine-600">Архив · дело № 1721</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Route / contents */}
        <div className="mt-24 sm:mt-28 lg:mt-36">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker tone="wine">Маршрут выставки</Kicker>
              <h3 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.7rem)] font-semibold leading-none tracking-[-0.015em] text-ink-950">
                Содержание
              </h3>
            </div>
            <p className="max-w-md text-[0.9rem] leading-relaxed text-ink-900/68">
              Разделы можно читать по порядку или выбрать нужный. Номера соответствуют структуре реферата.
            </p>
          </Reveal>

          <div className="mt-8 border-t border-ink-950/18">
            {CHAPTERS.map((c, i) => (
              <Reveal key={c.id} delay={0.03 * i} y={18}>
                <a
                  href={`#${c.id}`}
                  className="group grid grid-cols-[2.8rem_1fr_auto] items-center gap-x-4 gap-y-3 border-b border-ink-950/14 py-5 transition-colors hover:bg-ink-950/[0.035] sm:grid-cols-[4.5rem_5.5rem_minmax(0,1.15fr)_minmax(0,1fr)_5.5rem] sm:gap-x-5 sm:py-6 lg:grid-cols-[6rem_7rem_minmax(0,1.1fr)_minmax(0,1fr)_7rem] lg:py-7"
                >
                  <span className="font-display text-[2.3rem] font-medium leading-none text-wine-600/80 transition-all duration-300 group-hover:translate-x-1 group-hover:text-wine-600 sm:text-[3.1rem] lg:text-[3.8rem]">
                    {c.roman}
                  </span>
                  <span className="font-display text-[1.7rem] font-semibold leading-none text-ink-950 sm:text-[2.15rem] lg:text-[2.55rem]">
                    {c.nav}
                  </span>
                  <span className="col-span-3 sm:col-span-1">
                    <span className="block font-display text-[1.25rem] font-semibold leading-tight text-ink-950 lg:text-[1.5rem]">
                      {c.title}
                    </span>
                    <span className="mt-1 block font-mono text-[0.57rem] uppercase tracking-[0.16em] text-wine-600/80">
                      {c.subtitle}
                    </span>
                  </span>
                  <span className="col-span-3 text-[0.86rem] leading-relaxed text-ink-900/65 sm:col-span-1">{c.teaser}</span>
                  <span className="col-start-3 row-start-1 flex items-center justify-end gap-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-ink-900/55 sm:col-span-1 sm:col-start-auto sm:row-start-auto">
                    <span className="hidden lg:inline">{c.year}</span>
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-ink-950/14 bg-ink-950/14 md:grid-cols-3">
            {EXTRA_LINKS.map((l, i) => (
              <Reveal key={l.href} delay={0.05 * i} className="bg-paper-50/55">
                <a href={l.href} className="group flex h-full flex-col justify-between gap-5 p-6 transition-colors hover:bg-paper-50 lg:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <l.icon className="size-5 text-wine-600" aria-hidden="true" />
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-800/45">{l.meta}</span>
                  </div>
                  <div>
                    <h4 className="font-display text-[1.75rem] font-semibold leading-none text-ink-950">{l.title}</h4>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-900/65">{l.text}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.17em] text-wine-600 transition-all group-hover:gap-3">
                    Перейти <span aria-hidden="true">→</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <GoldRule tone="ink" className="mt-12" />
        </div>
      </div>
    </section>
  );
}

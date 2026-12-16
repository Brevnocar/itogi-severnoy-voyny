import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Anchor, BookOpen, Compass, Expand, ExternalLink, Quote, ShieldCheck, Swords, X } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';
import { DETAIL_PLATES, MUSEUM_PLATES, type MuseumPlate } from '../data/gangutMuseum';
import { useLockBodyScroll } from '../lib/hooks';
import { GangutScheme } from './GangutScheme';
import { ChapterHeader, Kicker, Ref, Reveal, cx } from './ui';

const STAGES = [
  {
    n: '01',
    label: 'Замысел',
    date: 'до 26 июля',
    text: 'Русский гребной флот стоит у Тверминне на востоке полуострова. Шведские линейные корабли Ваттранга блокируют путь вокруг мыса Гангут. Пётр I задумывает перетащить галеры через узкий перешеек, а Ваттранг посылает в бухту Риилахти отряд Нильса Эреншёльда, чтобы помешать переволоке.',
  },
  {
    n: '02',
    label: 'Прорыв',
    date: '26 июля (6 августа)',
    text: 'Наступает безветрие, и тяжёлые шведские парусники теряют ход. Авангард Матвея Змаевича (20 галер) на вёслах обходит полуостров вдоль берега; за ним идут ещё 15 галер. Одна галера «Конфай» садится на мель и достаётся шведам. Ваттранг отзывает часть кораблей, а отряд Эреншёльда оказывается отрезан в бухте.',
  },
  {
    n: '03',
    label: 'Атака',
    date: '27 июля · около 14:00',
    text: 'Главные силы Апраксина прорываются вслед за авангардом. В бухте Риилахти русские галеры атакуют отряд Эреншёльда: удар с фронта, охват флангов у островов и абордаж. Шведы сражаются упорно, но не могут использовать артиллерию так же эффективно, как в открытом море. Пётр I лично участвует в атаке.',
  },
  {
    n: '04',
    label: 'Итог',
    date: '27 июля — 1 августа',
    text: 'Весь отряд Эреншёльда — 10 судов, включая прам «Элефант», — захвачен. Шведский флот уходит на запад, к Аландским островам. 1 августа русские галеры направляются к Або, а затем к Аландам: путь для действий у берегов Швеции открыт.',
  },
];

const CHRONICLE = [
  {
    time: 'Конец июня',
    title: 'Флот у Тверминне',
    text: '99 галер, скампавей и вспомогательных судов с десантом сосредоточены у восточного берега полуострова. Цель — выйти к Або и Аландским островам, но путь закрывает флот Ваттранга.',
  },
  {
    time: '26 июля',
    title: 'Безветрие и прорыв',
    text: 'Шведские парусники не могут маневрировать. 20 галер Змаевича, а затем ещё 15 проходят вдоль берега на вёслах. Шведы пытаются буксировать корабли шлюпками, но безуспешно.',
  },
  {
    time: 'Ночь на 27 июля',
    title: 'Отряд Эреншёльда отрезан',
    text: 'Корабли Ваттранга оттягиваются мористее, а главные силы Апраксина проходят прибрежным фарватером. В бухте Риилахти отряд Эреншёльда (прам «Элефант», 6 галер, шхерботы) оказывается между русскими галерами и берегом.',
  },
  {
    time: '27 июля, 14:00',
    title: 'Абордаж в бухте Риилахти',
    text: 'Шведы выстраивают суда между островами. Русские галеры атакуют с фронта и охватывают фланги. После упорного боя «Элефант» спускает флаг; Эреншёльд взят в плен.',
  },
  {
    time: 'После боя',
    title: 'Дорога на Аланды открыта',
    text: 'Русский флот потерял 127 человек убитыми и 342 ранеными, шведы — 361 убитым; 580 человек попали в плен. Через несколько дней галеры ушли к Аландским островам.',
  },
];

const MEANING = [
  {
    icon: Anchor,
    title: 'Флот доказал, что существует',
    text: 'Созданный лишь в 1703 году Балтийский флот впервые одержал крупную победу над флотом великой морской державы. Гребные суда оказались сильнее там, где линейные корабли были беспомощны, — в шхерах и при безветрии.',
  },
  {
    icon: Compass,
    title: 'Открыт путь в шведские воды',
    text: 'Победа обеспечила русскому флоту свободу действий в Финском и Ботническом заливах. Русские галеры вышли к Аландским островам, а затем к берегам Швеции; угроза десанта стала реальной.',
  },
  {
    icon: ShieldCheck,
    title: 'Первая крупная победа регулярного флота',
    text: 'Гангут стал первой крупной победой именно регулярного русского флота на Балтике. Пётр I получил чин вице-адмирала, а 27 июля стало праздником русского флота. В честь победы отчеканили медаль.',
  },
];

type LegendSwatch =
  | 'galley'
  | 'frigate'
  | 'flagship'
  | 'skerry'
  | 'route'
  | 'route-dashed'
  | 'attack'
  | 'portage'
  | 'retreat'
  | 'zone'
  | 'loss';

const STAGE_LEGENDS: { swatch: LegendSwatch; text: string }[][] = [
  [
    { swatch: 'galley', text: 'Русские галеры и скампавеи' },
    { swatch: 'frigate', text: 'Шведские линейные корабли и фрегаты' },
    { swatch: 'flagship', text: 'Отряд Н. Эреншёльда: прам «Элефант»' },
    { swatch: 'portage', text: 'Переволока через перешеек (≈ 2,5 км)' },
  ],
  [
    { swatch: 'galley', text: 'Авангард М. Х. Змаевича (20 галер)' },
    { swatch: 'route', text: 'Путь на вёслах вокруг мыса Гангут' },
    { swatch: 'loss', text: 'Потерянная скампавея «Конфай»' },
    { swatch: 'frigate', text: 'Шведы в безветрии; отряд Эреншёльда' },
  ],
  [
    { swatch: 'galley', text: 'Главные силы Ф. М. Апраксина' },
    { swatch: 'route', text: 'Путь вокруг мыса и вход в бухту' },
    { swatch: 'attack', text: 'Удар с фронта и охват флангов' },
    { swatch: 'flagship', text: 'Отряд Н. Эреншёльда в бухте' },
  ],
  [
    { swatch: 'zone', text: 'Район захвата отряда Эреншёльда' },
    { swatch: 'route', text: 'Путь к Аландским островам открыт' },
    { swatch: 'galley', text: 'Русские галеры у бухты Риилахти' },
    { swatch: 'retreat', text: 'Отход шведского флота на запад' },
  ],
];

function LegendSwatchIcon({ kind }: { kind: LegendSwatch }) {
  const common = { width: 36, height: 16, viewBox: '0 0 36 16', 'aria-hidden': true, className: 'block' } as const;
  switch (kind) {
    case 'galley':
      return (
        <svg {...common}>
          <path d="M4 11h24l4-2-3 3.4H8Z" fill="#9a4c30" />
          <path d="M8 12l-2 3M14 12l-2 3M20 12l-2 3M26 12l-2 3" stroke="#9a4c30" strokeWidth="1" strokeLinecap="round" />
          <path d="M19 10V3.5L25 8Z" fill="#9a4c30" fillOpacity=".6" stroke="#9a4c30" strokeWidth=".6" />
        </svg>
      );
    case 'frigate':
      return (
        <svg {...common}>
          <path d="M4 11h24l4-2-3 3.4H8Z" fill="#3f667b" />
          <path d="M12 10V4l5.5 6ZM19.5 10V2.5L25 10Z" fill="#3f667b" fillOpacity=".65" stroke="#3f667b" strokeWidth=".5" />
        </svg>
      );
    case 'flagship':
      return (
        <svg {...common}>
          <path d="M3 11h25l5-2-3 3.6H7Z" fill="#3f667b" stroke="#9a4c30" strokeWidth=".9" />
          <path d="M11 10V4l5.5 6ZM19 10V2.5L24.5 10Z" fill="#3f667b" fillOpacity=".7" />
          <path d="M3 7L1 8.6 3 10Z" fill="#9a4c30" />
        </svg>
      );
    case 'skerry':
      return (
        <svg {...common}>
          <path d="M8 11h18l4-2-3 3.4H11Z" fill="#3f667b" />
          <path d="M19 10V4l5 6Z" fill="#3f667b" fillOpacity=".65" />
        </svg>
      );
    case 'route':
      return (
        <svg {...common}>
          <path d="M2 8H27" stroke="#9a4c30" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 4l8 4-8 4 2.2-4Z" fill="#9a4c30" />
        </svg>
      );
    case 'route-dashed':
      return (
        <svg {...common}>
          <path d="M2 8H27" stroke="#9a4c30" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" />
          <path d="M26 4l8 4-8 4 2.2-4Z" fill="#9a4c30" />
        </svg>
      );
    case 'attack':
      return (
        <svg {...common}>
          <path d="M2 11C10 11 16 7 25 7" fill="none" stroke="#a3422a" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="6 3.5" />
          <path d="M25 3l8 4-8 4 2.2-4Z" fill="#a3422a" />
        </svg>
      );
    case 'portage':
      return (
        <svg {...common}>
          <path d="M3 8H27" stroke="#9a4c30" strokeWidth="2" strokeDasharray="2 3.5" strokeLinecap="round" />
          {[9, 15, 21].map((x) => (
            <line key={x} x1={x} y1="4.5" x2={x} y2="11.5" stroke="#9a4c30" strokeWidth="1" />
          ))}
          <path d="M26 4l8 4-8 4 2.2-4Z" fill="#9a4c30" />
        </svg>
      );
    case 'retreat':
      return (
        <svg {...common}>
          <path d="M34 8H9" stroke="#3f667b" strokeWidth="2.2" strokeDasharray="6 4" strokeLinecap="round" />
          <path d="M10 4L2 8l8 4-2.2-4Z" fill="#3f667b" />
        </svg>
      );
    case 'zone':
      return (
        <svg {...common}>
          <ellipse cx="18" cy="8" rx="13" ry="5.5" fill="#9a4c30" fillOpacity=".08" stroke="#9a4c30" strokeWidth="1.4" strokeDasharray="3.5 2.5" />
          <path d="M14 5l8 6M22 5l-8 6" stroke="#a3422a" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'loss':
      return (
        <svg {...common}>
          <circle cx="18" cy="8" r="6" fill="#7a3036" stroke="#8a3438" strokeWidth="1.3" />
          <path d="M15.6 5.6l4.8 4.8M20.4 5.6l-4.8 4.8" stroke="#f7f1e5" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

function MuseumPlateDialog({
  plate,
  onClose,
}: {
  plate: MuseumPlate | null;
  onClose: () => void;
}) {
  useLockBodyScroll(plate !== null);

  useEffect(() => {
    if (!plate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [plate, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {plate && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-[#0d1417]/94 px-3 py-4 text-paper-50 backdrop-blur-md sm:px-6 sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Исторический экспонат: ${plate.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl overflow-hidden border border-[#d6c5a7]/35 bg-[#f7f1e5] text-[#2f2a23] shadow-deep"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#8b7b64]/25 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#8e4a2f]">
                  {plate.kicker}
                </span>
                <span className="hidden h-3.5 w-px bg-[#8b7b64]/30 sm:block" />
                <span className="hidden truncate font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#62584a] sm:block">
                  {plate.license}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="inline-flex shrink-0 items-center gap-2 border border-[#8b7b64]/35 px-3 py-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[#2f2a23] transition-colors hover:border-[#9a4c30] hover:text-[#8e4a2f]"
              >
                <X className="size-4" aria-hidden="true" /> Закрыть
              </button>
            </div>
            <div className="bg-[#ebe3d5] p-3 sm:p-5">
              <img
                src={plate.image}
                srcSet={plate.srcSet}
                sizes="(max-width: 1100px) 96vw, 1050px"
                alt={plate.alt}
                className="mx-auto max-h-[66vh] w-auto max-w-full border border-[#8b7b64]/25 object-contain shadow-[0_18px_40px_rgba(47,42,35,0.18)]"
              />
            </div>
            <figcaption className="grid gap-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-[#2f2a23] sm:text-[1.65rem]">
                  {plate.title}
                </h3>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-[#62584a]">
                  {plate.author} · {plate.date} · {plate.collection}
                </p>
                <p className="mt-2 max-w-3xl text-[0.78rem] leading-relaxed text-[#62584a]/90">{plate.note}</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <span className="font-mono text-[0.54rem] uppercase tracking-[0.15em] text-[#8e4a2f]">
                  {plate.license}
                </span>
                <a
                  href={plate.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#8b7b64]/35 bg-[#fbf7ee] px-3.5 py-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-[#2f2a23] transition-colors hover:border-[#9a4c30] hover:text-[#8e4a2f]"
                >
                  {plate.sourceLabel} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function SectionGangut() {
  const [stage, setStage] = useState(0);
  const [plate, setPlate] = useState<MuseumPlate | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const active = STAGES[stage];
  const nudgeMap = (dx: number) => mapRef.current?.scrollBy({ left: dx, behavior: 'smooth' });

  return (
    <section id="gangut" className="dark-surface on-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer grain-layer-light" />
      <div className="pointer-events-none absolute right-[-3rem] top-10 select-none font-display text-[31vw] font-semibold italic leading-none text-paper-50/[0.032] lg:text-[25rem]" aria-hidden="true">
        I
      </div>

      <div className="container-wide content-layer">
        <Reveal>
          <ChapterHeader
            roman="I"
            chapter="Гангутское морское сражение"
            year="1714"
            title="Гангутское сражение"
            subtitle="Первая крупная победа русского регулярного флота"
          />
        </Reveal>

        {/* Lead + ledger */}
        <div className="mt-10 grid gap-10 border-t border-paper-100/12 pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-12 lg:pt-10">
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <p className="reading-wide font-display text-[clamp(1.45rem,2.4vw,2.15rem)] font-medium leading-[1.32] text-paper-50/95">
              К 1714 году Россия уже владела Ингрией, Прибалтикой и большей частью Финляндии. Оставалось главное —
              сломить господство шведского флота на Балтике и заставить Швецию считаться с русской морской силой.
            </p>
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-[1.75] text-paper-100/72">
              Гангутское сражение стало ответом на этот вызов. Оно произошло 27 июля (7 августа) 1714 года у полуострова
              Ханко — в бухте Риилахти, куда русские галеры заманили и блокировали отряд шведского контр-адмирала
              Нильса Эреншёльда. <Ref ids={['bre-gangut', 'wiki-gangut']} />
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 xl:col-span-4">
            <dl className="divide-y divide-paper-100/12 border-y border-paper-100/14">
              {[
                ['Дата', '27 июля (7 августа) 1714 года'],
                ['Место', 'Бухта Риилахти, к северу от полуострова Ханко (Гангут), Финляндия'],
                ['Русский флот', '99 галер, скампавей и вспомогательных судов; около 15 тыс. человек десанта'],
                ['Шведский отряд', 'Прам «Элефант», 6 галер, шхерботы — 10 судов, 941 человек'],
                ['Итог', 'Победа России; все 10 судов отряда захвачены'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold-300/80">{k}</dt>
                  <dd className="text-[0.88rem] leading-snug text-paper-100/82">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.74rem] leading-relaxed text-paper-200/45">
              Численность сторон — по русским ведомостям и данным энциклопедий; в литературе встречаются небольшие
              расхождения. <Ref ids={['wiki-gangut', 'wiki-en-gangut']} />
            </p>
          </Reveal>
        </div>

        {/* Feature painting */}
        <Reveal className="mt-14 lg:mt-20">
          <figure className="group relative">
            <div className="relative overflow-hidden border border-gold-300/20 bg-ink-900 shadow-deep">
              <img
                src={imageUrl('bogolyubov-gangut', 1600)}
                srcSet={imageSrcSet('bogolyubov-gangut')}
                sizes="(max-width: 1600px) 94vw, 1460px"
                alt="Картина А. П. Боголюбова «Сражение при Гангуте 27 июля 1714 года»: русские галеры атакуют шведские корабли в шхерах"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.025] sm:aspect-[16/8.4]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,26,0.3)_0%,transparent_25%,transparent_72%,rgba(4,17,26,0.68)_100%)]" />
              <div className="absolute left-4 top-4 border border-gold-300/40 bg-ink-950/72 px-4 py-2.5 backdrop-blur-sm sm:left-6 sm:top-6">
                <span className="block font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold-300/85">27 июля 1714</span>
                <span className="mt-0.5 block font-display text-[1.35rem] font-semibold leading-none text-paper-50 sm:text-[1.7rem]">
                  Гангут
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 hidden items-end justify-between gap-4 sm:flex">
                <span className="max-w-md font-display text-[1.05rem] italic leading-snug text-paper-50/88">
                  «Сражение при Гангуте 27 июля 1714 года». Холст, масло.
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.17em] text-paper-100/60">
                  А. П. Боголюбов · 1877
                </span>
              </div>
            </div>
            <figcaption className="mt-4 flex flex-col justify-between gap-2 text-[0.8rem] leading-relaxed text-paper-100/58 sm:flex-row sm:items-start sm:gap-8">
              <span className="max-w-3xl">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/75">Илл. 1 · </span>
                Алексей Боголюбов, «Сражение при Гангуте 27 июля 1714 года», 1877. Позднее историческое искусство:
                картина написана через 163 года после события и не является документом эпохи.
              </span>
              <a
                href="https://commons.wikimedia.org/wiki/File:Bogolyubov_SrazhPriGangCVMM.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-300/70 underline decoration-gold-300/30 underline-offset-4 transition-colors hover:text-paper-50"
              >
                Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        </Reveal>

        {/* Story */}
        <div id="gangut-story" className="mt-20 grid scroll-mt-28 gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <Kicker>Обстановка перед сражением</Kicker>
              <h3 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.015em] text-paper-50">
                Балтика как ключ к победе
              </h3>
            </Reveal>
            <Reveal delay={0.06} className="mt-6 space-y-4 text-[0.98rem] leading-[1.78] text-paper-100/78">
              <p className="dropcap">
                К весне 1714 года русские войска под командованием Михаила Голицына занимали южную и почти всю
                центральную Финляндию. Армия нуждалась в снабжении и подкреплениях, а для удара по самой Швеции
                требовалось перебросить войска через море. Но шведский флот под командованием адмирала Густава
                Ваттранга ещё с апреля блокировал выход из Финского залива у полуострова Ханко. <Ref ids={['wiki-gangut', 'wiki-en-gangut']} />
              </p>
              <p>
                Пётр I понимал: пока Швеция господствует на море, она может затягивать войну, получать помощь от
                европейских держав и угрожать русским коммуникациям. Русский план состоял в том, чтобы провести гребной
                флот с десантом к Або (Турку) и далее к Аландским островам — то есть создать прямую угрозу Стокгольму.
                Для этого нужно было либо обойти шведскую блокаду, либо прорвать её.
              </p>
              <p>
                В конце июня 1714 года к Тверминне на восточном берегу полуострова подошли 99 галер, скампавей и
                вспомогательных судов с примерно 15-тысячным десантом. Общее командование осуществлял генерал-адмирал
                Фёдор Апраксин; царь находился при флоте в чине шаутбенахта (контр-адмирала) под именем Петра Михайлова.
                Шведский флот превосходил русский в парусных линейных кораблях и артиллерии, но уступал в численности
                гребных судов и не мог действовать среди мелководных шхер так же свободно, как в открытом море.
              </p>
              <p>
                Сначала Пётр приказал построить настил-переволоку через перешеек полуострова и перетащить часть галер на
                северную сторону. Узнав об этом, Ваттранг направил в бухту Риилахти отряд контр-адмирала Нильса
                Эреншёльда — прам «Элефант», шесть галер и шхерботы, всего 10 судов. Именно этот отряд и стал главной
                целью русских галер.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 border-l-2 border-gold-400/60 bg-paper-50/[0.045] px-5 py-5 sm:px-6">
              <Quote className="size-5 text-gold-300/80" aria-hidden="true" />
              <p className="mt-3 font-display text-[1.35rem] italic leading-snug text-paper-50/92 sm:text-[1.5rem]">
                «…По многодарованным победам на земли, ныне и на море венчати благоволил…»
              </p>
              <p className="mt-3 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.16em] text-paper-200/48">
                Пётр I — Екатерине Алексеевне, 27 июля 1714 г. Орфография упрощена. <Ref id="wiki-gangut" />
              </p>
            </Reveal>
          </div>

          {/* Commanders + forces */}
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker>Силы и командующие</Kicker>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {[
                  {
                    key: 'apraksin',
                    name: 'Фёдор Апраксин',
                    role: 'Генерал-адмирал, командующий гребным флотом',
                    img: imageUrl('apraksin', 480),
                    srcSet: imageSrcSet('apraksin'),
                    pos: 'center 18%',
                  },
                  {
                    key: 'peter-nattier',
                    name: 'Пётр I',
                    role: 'Шаутбенахт «Пётр Михайлов», участник абордажа',
                    img: imageUrl('peter-nattier', 480),
                    srcSet: imageSrcSet('peter-nattier'),
                    pos: 'center 18%',
                  },
                ].map((p) => (
                  <figure key={p.key} className="group">
                    <div className="aspect-[4/5] overflow-hidden border border-gold-300/20 bg-ink-900">
                      <img
                        src={p.img}
                        srcSet={p.srcSet}
                        sizes="(max-width: 1024px) 42vw, 220px"
                        alt={`Портрет: ${p.name}`}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        style={{ objectPosition: p.pos }}
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <span className="block font-display text-[1.18rem] font-semibold leading-none text-paper-50">{p.name}</span>
                      <span className="mt-1.5 block text-[0.74rem] leading-snug text-paper-100/58">{p.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-9">
              <div className="border-t border-gold-400/40 pt-5">
                <h4 className="font-display text-[1.65rem] font-semibold text-paper-50">Расклад сил при Гангуте</h4>
                <div className="mt-5 grid grid-cols-2 gap-5">
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold-300/85">Россия</p>
                    <ul className="mt-3 space-y-2 text-[0.86rem] leading-snug text-paper-100/78">
                      <li><strong className="font-semibold text-paper-50">99</strong> галер, скампавей и вспомогательных судов</li>
                      <li><strong className="font-semibold text-paper-50">≈ 15 000</strong> человек десанта</li>
                      <li>Гребной флот; к месту боя подошли 23 галеры авангарда и главные силы</li>
                      <li>Потери: 127 убитых, 342 раненых, 232 пленных (экипаж «Конфай»)</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-steel-300">Швеция</p>
                    <ul className="mt-3 space-y-2 text-[0.86rem] leading-snug text-paper-100/78">
                      <li><strong className="font-semibold text-paper-50">10</strong> судов отряда Эреншёльда: прам «Элефант», 6 галер, шхерботы</li>
                      <li><strong className="font-semibold text-paper-50">941</strong> человек, 116 орудий</li>
                      <li>Главные силы Ваттранга не успели вмешаться в бой</li>
                      <li>Потери: 361 убитый, 580 пленных; все суда захвачены</li>
                    </ul>
                  </div>
                </div>
                <p className="mt-4 text-[0.74rem] leading-relaxed text-paper-200/45">
                  Потери и численность — по русским ведомостям; шведские источники дают иные оценки. Число атак в ходе
                  боя — предмет историографической дискуссии (см. ниже). <Ref ids={['wiki-gangut', 'bre-gangut']} />
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Chronicle */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-paper-100/14 pb-5">
            <div>
              <Kicker>Хроника сражения</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-none text-paper-50">
                Пять эпизодов Гангута
              </h3>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-paper-100/55">
              Даты — по старому стилю; в скобках, где важно, указан новый стиль. Схема событий следует основной
              исторической канве.
            </p>
          </Reveal>

          <div className="mt-2">
            {CHRONICLE.map((c, i) => (
              <Reveal key={c.title} delay={0.03 * i} y={18}>
                <div className="grid grid-cols-[3.3rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-paper-100/10 py-5 sm:grid-cols-[7rem_9rem_minmax(0,1fr)] sm:gap-x-6 sm:py-6 lg:grid-cols-[8rem_13rem_minmax(0,1fr)]">
                  <span className="font-display text-[2.1rem] font-medium leading-none text-gold-300/80 sm:text-[2.4rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-1 font-mono text-[0.62rem] uppercase tracking-[0.17em] text-gold-300/85">{c.time}</span>
                  <div className="col-start-2 sm:col-start-3">
                    <h4 className="font-display text-[1.45rem] font-semibold leading-tight text-paper-50 sm:text-[1.65rem]">{c.title}</h4>
                    <p className="mt-1.5 max-w-3xl text-[0.92rem] leading-relaxed text-paper-100/70">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Why first + discussion */}
        <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="border border-gold-300/22 bg-paper-50/[0.04] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <BookOpen className="size-5 text-gold-300" aria-hidden="true" />
                <Kicker>Историческая дискуссия</Kicker>
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-paper-50">
                Три атаки или одна?
              </h3>
              <div className="mt-4 grid gap-5 text-[0.92rem] leading-[1.72] text-paper-100/76 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.17em] text-gold-300/75">Традиционная версия</p>
                  <p className="mt-2">
                    Долгое время рассказывали, что шведы отбили две первые атаки, и лишь третья, поддержанная
                    подкреплениями, завершилась абордажем. Эта картина восходит к шведским описаниям и стала
                    хрестоматийной.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.17em] text-gold-300/75">По документам П. А. Кротова</p>
                  <p className="mt-2">
                    Исследователь архивных документов П. А. Кротов показал, что русские предприняли одну массированную
                    атаку, в которой участвовало 23 галеры; шведские данные о потерях русских завышены. Часть галер
                    атаковала с тыла. <Ref ids={['krotov-gangut', 'wiki-en-gangut']} />
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-paper-100/10 pt-4 text-[0.84rem] leading-relaxed text-paper-200/55">
                В реферате мы приводим обе версии: традиционную — как историографическую традицию, и уточнённую — как
                результат работы с документами. На исход сражения это не влияет, но показывает, как историки проверяют
                привычные рассказы.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border-t-2 border-wine-400/80 bg-wine-800/20 p-6 sm:p-8">
              <div>
                <Swords className="size-6 text-gold-300" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-[1.08] text-paper-50">
                  Почему Гангут — первая крупная победа регулярного флота?
                </h3>
              </div>
              <p className="mt-5 text-[0.95rem] leading-[1.75] text-paper-100/78">
                У России уже были отдельные морские успехи — например, в Азовских походах и в боях на Балтике в
                1700-е годы. Но именно при Гангуте регулярный флот, созданный Петром I, впервые в крупном сражении
                разгромил флот Швеции — державы с давними морскими традициями. Победа была одержана не числом линейных
                кораблей, а умелым использованием гребных судов, шхер и взаимодействием с армией.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Meaning */}
        <div id="gangut-meaning" className="mt-16 scroll-mt-28 lg:mt-24">
          <Reveal>
            <Kicker>Результат и историческое значение</Kicker>
            <h3 className="mt-2 max-w-4xl font-display text-[clamp(2rem,3.8vw,3.4rem)] font-semibold leading-[1.02] text-paper-50">
              Победа, которая открыла русскому флоту Балтику
            </h3>
          </Reveal>
          <div className="mt-7 grid gap-px overflow-hidden border border-paper-100/12 bg-paper-100/12 md:grid-cols-3">
            {MEANING.map((m, i) => (
              <Reveal key={m.title} delay={0.05 * i} className="bg-ink-950/80">
                <div className="flex h-full flex-col p-6 lg:p-7">
                  <div className="flex items-center justify-between">
                    <m.icon className="size-5 text-gold-300" aria-hidden="true" />
                    <span className="font-display text-[2rem] font-medium leading-none text-paper-100/22">0{i + 1}</span>
                  </div>
                  <h4 className="mt-6 font-display text-[1.55rem] font-semibold leading-tight text-paper-50">{m.title}</h4>
                  <p className="mt-3 text-[0.9rem] leading-[1.7] text-paper-100/70">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interactive scheme */}
        <div id="gangut-plan" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 border-t border-gold-400/35 pt-7">
              <div>
                <Kicker>Схема 01 · интерактивная реконструкция</Kicker>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.7rem)] font-semibold leading-none text-paper-50">
                  Гангутское сражение <span className="font-medium italic text-gold-300">на карте</span>
                </h3>
              </div>
              <p className="max-w-md text-[0.84rem] leading-relaxed text-paper-100/58">
                Нажимайте на этапы, чтобы увидеть, как менялось положение флотов. Береговая линия — реальная география
                полуострова Ханко (OpenStreetMap), стоянки и маршруты — учебная реконструкция. Под картой — подлинная
                гравюра эпохи, исторический план и музейный рисунок.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="mt-7">
            <div id="gangut-map-card" className="overflow-hidden border border-[#d1be9d]/40 bg-[#f5efe2] text-[#2f2a23] shadow-deep">
              {/* Stage tabs — museum wall labels above the light sheet */}
              <div className="grid grid-cols-2 border-b border-[#8b7b64]/25 bg-[#ece4d5] sm:grid-cols-4" role="tablist" aria-label="Этапы Гангутского сражения">
                {STAGES.map((s, i) => (
                  <button
                    key={s.n}
                    type="button"
                    role="tab"
                    aria-selected={stage === i}
                    onClick={() => setStage(i)}
                    className={cx(
                      'relative flex items-center gap-3 border-b border-r border-[#8b7b64]/20 px-4 py-3.5 text-left transition-colors last:border-r-0 sm:px-5',
                      stage === i ? 'bg-[#faf6ed] text-[#2f2a23]' : 'text-[#62584a] hover:bg-[#f7f1e5] hover:text-[#2f2a23]',
                    )}
                  >
                    {stage === i && (
                      <motion.span layoutId="gangut-stage-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9a4c30]" />
                    )}
                    <span className={cx('font-display text-[1.65rem] font-medium leading-none', stage === i ? 'text-[#9a4c30]' : 'text-[#8b7b64]/55')}>
                      {s.n}
                    </span>
                    <span>
                      <span className="block font-display text-[1.15rem] font-semibold leading-none">{s.label}</span>
                      <span className="mt-1 block font-mono text-[0.52rem] uppercase tracking-[0.13em] opacity-70">{s.date}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid xl:grid-cols-[minmax(0,1fr)_22rem]">
                {/* Map */}
                <div className="relative min-w-0 border-b border-[#8b7b64]/25 xl:border-b-0 xl:border-r">
                  <div ref={mapRef} className="map-scroll no-scrollbar bg-[#f7f1e5]">
                    <GangutScheme stage={stage} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#8b7b64]/20 bg-[#f0e9db] px-4 py-2 lg:hidden">
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-[#62584a]">
                      Схему можно листать вбок
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => nudgeMap(-240)}
                        aria-label="Прокрутить схему влево"
                        className="grid size-8 place-items-center border border-[#8b7b64]/35 text-[#2f2a23] active:border-[#9a4c30] active:text-[#9a4c30]"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => nudgeMap(240)}
                        aria-label="Прокрутить схему вправо"
                        className="grid size-8 place-items-center border border-[#8b7b64]/35 text-[#2f2a23] active:border-[#9a4c30] active:text-[#9a4c30]"
                      >
                        →
                      </button>
                    </div>
                  </div>
                  {/* Museum caption strip under the map on wide screens */}
                  <div className="hidden items-start justify-between gap-6 border-t border-[#8b7b64]/20 bg-[#f0e9db] px-4 py-3 xl:flex">
                    <p className="max-w-lg text-[0.68rem] leading-[1.55] text-[#62584a]">
                      Тверминне — стоянка русского флота; мыс Гангут — оконечность полуострова; Риилахти — бухта к северу
                      от него. Переволока показана в самом узком месте перешейка.
                    </p>
                    <p className="max-w-[19rem] text-right text-[0.6rem] leading-[1.55] text-[#62584a]/80">
                      © OpenStreetMap contributors (ODbL) · гравюра: М. Бакуа, Рейксмузеум (CC0) · карта и корабли — SVG
                    </p>
                  </div>
                </div>

                {/* Explanation & legend — catalogue page on warm paper */}
                <aside className="flex flex-col justify-between bg-[#f1eadc] p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#8e4a2f]">
                        Этап {active.n} из 04
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setStage((s) => (s - 1 + STAGES.length) % STAGES.length)}
                          className="grid size-8 place-items-center border border-[#8b7b64]/35 text-[#2f2a23] transition-colors hover:border-[#9a4c30] hover:text-[#9a4c30]"
                          aria-label="Предыдущий этап"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => setStage((s) => (s + 1) % STAGES.length)}
                          className="grid size-8 place-items-center border border-[#8b7b64]/35 text-[#2f2a23] transition-colors hover:border-[#9a4c30] hover:text-[#9a4c30]"
                          aria-label="Следующий этап"
                        >
                          →
                        </button>
                      </div>
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={stage}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                      >
                        <h4 className="mt-2.5 font-display text-[1.7rem] font-semibold leading-[1.05] text-[#2f2a23]">
                          {active.label}
                        </h4>
                        <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[#8e4a2f]">{active.date}</p>
                        <p className="mt-2.5 text-[0.83rem] leading-[1.62] text-[#4d453a]">{active.text}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 border-t border-[#8b7b64]/25 pt-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#62584a]">Легенда</p>
                      <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-[#8e4a2f]/80">
                        этап {active.n} из 04
                      </span>
                    </div>

                    {/* Real engraved ship fragments instead of generated vignettes */}
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {(['galleys', 'swedish'] as const).map((detailKey) => {
                        const detail = DETAIL_PLATES[detailKey];
                        return (
                          <button
                            key={detail.id}
                            type="button"
                            onClick={() => setPlate(detail)}
                            aria-haspopup="dialog"
                            aria-label={`Увеличить фрагмент гравюры: ${detail.title}`}
                            className="group border border-[#8b7b64]/30 bg-[#fbf7ee] text-left transition-colors hover:border-[#9a4c30]"
                          >
                            <span className="block h-24 overflow-hidden border-b border-[#8b7b64]/20 bg-[#eee5d6]">
                              <img
                                src={detail.image}
                                alt={detail.alt}
                                loading="lazy"
                                className={cx(
                                  'h-full w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.05]',
                                  detailKey === 'galleys' ? 'object-[center_55%]' : 'object-[center_45%]',
                                )}
                              />
                            </span>
                            <span className="block px-2 py-1.5 font-mono text-[0.46rem] uppercase leading-[1.45] tracking-[0.1em] text-[#62584a]">
                              {detailKey === 'galleys' ? 'Русские галеры' : 'Шведские суда'}
                              <span className="mt-0.5 block text-[#8e4a2f]">увеличить ↗</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div key={stage} className="mt-3 space-y-2">
                      {STAGE_LEGENDS[stage].map((item) => (
                        <div key={item.text} className="flex items-start gap-2.5 text-[0.8rem] leading-snug text-[#4d453a]">
                          <span className="mt-0.5 flex h-4 w-9 shrink-0 items-center justify-center">
                            <LegendSwatchIcon kind={item.swatch} />
                          </span>
                          <span>{item.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 xl:hidden">
                      <p className="text-[0.68rem] leading-[1.55] text-[#62584a]">
                        Тверминне — стоянка русского флота; мыс Гангут — оконечность полуострова; Риилахти — бухта к
                        северу от него. Переволока показана в самом узком месте перешейка.
                      </p>
                      <p className="mt-1.5 text-[0.58rem] leading-[1.5] text-[#62584a]/80">
                        © OpenStreetMap contributors (ODbL) · гравюра: М. Бакуа, Рейксмузеум (CC0) · карта и корабли — SVG
                      </p>
                    </div>
                  </div>
                </aside>
              </div>

              {/* Historical materials — real archive images, not AI textures */}
              <div className="border-t border-[#8b7b64]/25 bg-[#f7f1e5] px-4 py-5 sm:px-6 sm:py-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#8e4a2f]">
                      Архивные материалы
                    </p>
                    <h4 className="mt-1 font-display text-[1.5rem] font-semibold leading-tight text-[#2f2a23] sm:text-[1.75rem]">
                      Гравюра, исторический план и музейный рисунок
                    </h4>
                  </div>
                  <p className="max-w-md text-[0.76rem] leading-relaxed text-[#62584a]">
                    Подлинные изображения из музейных и архивных собраний. Нажмите на карточку, чтобы увеличить,
                    прочитать атрибуцию и перейти к оригиналу.
                  </p>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {MUSEUM_PLATES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPlate(item)}
                      aria-haspopup="dialog"
                      aria-label={`Открыть исторический материал: ${item.title}`}
                      className="group flex flex-col border border-[#8b7b64]/30 bg-[#fbf7ee] text-left transition-colors hover:border-[#9a4c30]"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden border-b border-[#8b7b64]/20 bg-[#e9e1d2]">
                        <img
                          src={item.image}
                          srcSet={item.srcSet}
                          sizes={item.sizes}
                          alt={item.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                        />
                        <span className="absolute left-2.5 top-2.5 border border-[#8b7b64]/35 bg-[#f7f1e5]/92 px-2 py-1 font-mono text-[0.46rem] uppercase tracking-[0.13em] text-[#8e4a2f]">
                          {item.kicker}
                        </span>
                      </span>
                      <span className="flex flex-1 flex-col px-3 py-3">
                        <span className="font-display text-[1.08rem] font-semibold leading-tight text-[#2f2a23]">
                          {item.title}
                        </span>
                        <span className="mt-1 text-[0.7rem] leading-snug text-[#62584a]">
                          {item.author} · {item.date}
                        </span>
                        <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#8e4a2f]">
                          Рассмотреть <Expand className="size-3" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                <p className="mt-3.5 text-[0.64rem] leading-relaxed text-[#62584a]/85">
                  Интерактивная карта остаётся учебной SVG-реконструкцией на реальной береговой линии OpenStreetMap:
                  исторический план Сытина используется как справочный ориентир, а не как точная лоция. Лицензии и
                  ссылки на оригиналы — в подписях к экспонатам и в README.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <MuseumPlateDialog plate={plate} onClose={() => setPlate(null)} />
      </div>
    </section>
  );
}

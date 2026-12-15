import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Coins, Feather, Handshake, Landmark, MapPin, RotateCcw, ScrollText, Ship, X } from 'lucide-react';
import { MAP_REGIONS, type MapRegion, type MapRegionId } from '../data/content';
import { imageSrcSet, imageUrl } from '../data/images';
import { BalticMap, MAP_FILL } from './BalticMap';
import { ChapterHeader, Kicker, Ref, Reveal, cx } from './ui';

const ARTICLES = [
  {
    n: 'Ст. 1',
    title: 'Вечный мир и амнистия',
    text: 'Договор устанавливал «вечный, истинный и ненарушимый мир» между Россией и Швецией. Военные действия прекращались, обе стороны объявляли общую амнистию (кроме казаков, ушедших с Мазепой) и обязывались вернуть пленных.',
  },
  {
    n: 'Ст. 4',
    title: 'Земли, уступленные России',
    text: 'Швеция уступала России Лифляндию, Эстляндию (включая острова Эзель и Даго), Ингерманландию, часть Карелии — Выборгский лен и южную часть Кексгольмского уезда — «в совершенное непрекословное вечное владение и собственность».',
  },
  {
    n: 'Ст. 5',
    title: 'Финляндия возвращается Швеции',
    text: 'Россия возвращала Швеции занятое Великое княжество Финляндское, кроме отошедшей части Карелии, и обязывалась не предъявлять на него прав вовеки. Русские войска выводились с этой территории.',
  },
  {
    n: 'Ст. 5 и сепаратный артикул',
    title: 'Компенсация в 2 миллиона ефимков',
    text: 'За приобретения Россия уплачивала Швеции 2 млн ефимков (серебряных талеров) в установленные сроки через банки Гамбурга, Лондона и Амстердама. В литературе эта сумма оценивается примерно в 1,3 млн рублей.',
  },
  {
    n: 'Ст. 9–10',
    title: 'Вера, язык и привилегии',
    text: 'В уступленных землях сохранялись евангелическо-лютеранская вера, существующие законы, суд, самоуправление и сословные привилегии остзейского дворянства и городов. Немецкий язык и привычный уклад жизни не отменялись.',
  },
  {
    n: 'Ст. 6, 7, 14, 16, 23',
    title: 'Торговля, границы и пленные',
    text: 'Восстанавливались свободная торговля и судоходство (ст. 16) и торговые дома шведских подданных (ст. 17). Швеция получала право ежегодно беспошлинно вывозить хлеб из Лифляндии, Эстляндии и Ингрии на 50 тыс. рублей (ст. 6). Россия обязывалась не вмешиваться в дела шведской короны и престолонаследия (ст. 7); предусматривались обмен пленными (ст. 14) и возвращение беженцев (ст. 23).',
  },
];

function StatusIcon({ status }: { status: string }) {
  if (status === 'accepted') return <Check className="size-3.5" aria-hidden="true" />;
  if (status === 'returned') return <RotateCcw className="size-3.5" aria-hidden="true" />;
  if (status === 'not-russia') return <X className="size-3.5" aria-hidden="true" />;
  return <Landmark className="size-3.5" aria-hidden="true" />;
}

// Approximate centres of historical regions in the 734×593 SVG coordinate space.
const MAP_FOCUS: Record<MapRegionId, [number, number]> = {
  estonia: [368, 332],
  livonia: [372, 404],
  ingria: [480, 320],
  karelia: [458, 254],
  osel: [277, 346],
  finland: [402, 190],
  sweden: [135, 226],
  courland: [300, 472],
  latgale: [418, 462],
  russia: [590, 370],
};

function RegionDetail({ region, fill }: { region: MapRegion; fill: string }) {
  return (
    <div className="overflow-hidden bg-ink-950 text-paper-50 shadow-deep">
      <div className="h-1.5 w-full transition-colors duration-300" style={{ background: fill }} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={region.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/80">Территория · 1721</span>
            <span className="grid size-8 place-items-center rounded-full border border-paper-100/20" style={{ color: fill }}>
              <StatusIcon status={region.status} />
            </span>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.15em]" style={{ borderColor: `${fill}80`, color: fill }}>
            {region.outcome}
          </p>
          <h4 className="mt-4 font-display text-[clamp(2rem,3.2vw,2.8rem)] font-semibold leading-[0.98] text-paper-50">
            {region.label}
          </h4>
          <p className="mt-2 font-display text-[1.18rem] italic leading-snug text-gold-300/85">{region.subtitle}</p>
          <p className="mt-4 text-[0.92rem] leading-[1.74] text-paper-100/78">{region.text}</p>

          <div className="mt-6 border-t border-paper-100/12 pt-4">
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.17em] text-paper-200/45">Города и земли</p>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-paper-50/88">{region.places}</p>
          </div>
          <p className="mt-4 border-l-2 border-gold-400/55 pl-3.5 text-[0.8rem] leading-[1.62] text-paper-100/62">
            {region.note}
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="border-t border-paper-100/10 bg-paper-50/[0.035] px-6 py-3.5 sm:px-7">
        <p className="font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.15em] text-paper-200/42">
          Ст. IV договора · «в совершенное непрекословное вечное владение и собственность»
        </p>
      </div>
    </div>
  );
}

export function SectionNystad() {
  const [selected, setSelected] = useState<MapRegionId>('estonia');
  const mapScrollRef = useRef<HTMLDivElement | null>(null);
  const region = MAP_REGIONS.find((r) => r.id === selected) ?? MAP_REGIONS[0];
  const selectedFill = MAP_FILL[region.id];

  // On narrow screens the atlas plate scrolls horizontally. Keep the selected
  // territory in view without moving the page vertically.
  useEffect(() => {
    const el = mapScrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 8) return;
    const [cx] = MAP_FOCUS[selected];
    const left = (cx / 734) * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [selected]);

  const nudgeMap = (dx: number) => mapScrollRef.current?.scrollBy({ left: dx, behavior: 'smooth' });

  return (
    <section id="nystad" className="paper-surface relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer" />
      <div className="pointer-events-none absolute right-[-2rem] top-16 select-none font-display text-[29vw] font-semibold italic leading-none text-wine-600/[0.045] lg:text-[23rem]" aria-hidden="true">
        IV
      </div>

      <div className="container-wide content-layer">
        <Reveal>
          <ChapterHeader
            roman="IV"
            chapter="Ништадтский мир"
            year="1721"
            title="Ништадтский мир"
            subtitle="Договор, закрепивший новую карту Балтики"
            tone="paper"
          />
        </Reveal>

        {/* Lead + engraving */}
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-medium leading-[1.28] text-ink-950">
                30 августа (10 сентября) 1721 года в небольшом финском городке Ништадт — по-шведски Нюстад, по-фински
                Уусикаупунки — Россия и Швеция подписали договор, завершивший двадцать один год войны.
              </p>
              <p className="mt-5 max-w-2xl text-[0.97rem] leading-[1.78] text-ink-900/80">
                Для России это был главный дипломатический итог войны: Швеция признала её владения на восточном берегу
                Балтики. Для Швеции — вынужденное признание того, что эпоха её великодержавия закончилась. Договор
                состоял из преамбулы, 24 статей и сепаратного артикула и был составлен на шведском и немецком языках.
                <Ref ids={['treaty', 'bre-nystad', 'wiki-nystad']} />
              </p>
            </Reveal>

            <Reveal delay={0.07} className="mt-8">
              <Kicker tone="wine">Почему Швеция согласилась на мир</Kicker>
              <div className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {[
                  {
                    icon: Ship,
                    title: 'Военное истощение',
                    text: 'Главная армия погибла под Полтавой, флот уступил господство, а русские десанты 1719–1720 годов разоряли шведское побережье. Война шла уже на территории Швеции.',
                  },
                  {
                    icon: Coins,
                    title: 'Финансовый кризис',
                    text: 'Казна была истощена, людские резервы — на исходе. Английская и французская помощь не покрывала расходов и не приносила военного перелома.',
                  },
                  {
                    icon: Handshake,
                    title: 'Крах внешних расчётов',
                    text: 'Аландский конгресс 1718–1719 годов провалился. Великобритания не стала воевать за Швецию, а Дания, Пруссия и Ганновер уже заключили с ней отдельные договоры (1719–1720).',
                  },
                  {
                    icon: Feather,
                    title: 'Смена власти и усталость',
                    text: 'После гибели Карла XII в 1718 году новая власть искала мира, но тянула время. Гренгам и новые русские десанты показали, что дальнейшее сопротивление лишь ухудшит условия.',
                  },
                ].map((r) => (
                  <div key={r.title} className="border-t border-ink-950/15 pt-4">
                    <r.icon className="size-5 text-wine-600" aria-hidden="true" />
                    <h4 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-ink-950">{r.title}</h4>
                    <p className="mt-1.5 text-[0.88rem] leading-[1.68] text-ink-900/72">{r.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[0.76rem] leading-relaxed text-ink-900/50">
                <Ref ids={['prlib-nystad', 'prlib-grengam', 'wiki-nystad', 'bre-nystad']} />
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.06} className="lg:col-span-5">
            <figure className="relative lg:sticky lg:top-28">
              <div className="relative overflow-hidden border-[10px] border-ink-950 bg-ink-950 shadow-paper">
                <img
                  src={imageUrl('nystad-signing', 1280)}
                  srcSet={imageSrcSet('nystad-signing')}
                  sizes="(max-width: 1024px) 92vw, 520px"
                  alt="Гравюра Петера Шенка: подписание Ништадтского мирного договора 30 августа 1721 года"
                  className="aspect-[5/4] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-4 top-4 border border-gold-300/40 bg-ink-950/80 px-3 py-2 backdrop-blur-sm">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold-300/85">Ништадт · 30 августа 1721</span>
                </div>
              </div>
              <figcaption className="mt-4 text-[0.8rem] leading-relaxed text-ink-900/66">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-wine-600">Илл. 5 · </span>
                Петер Шенк Старший (мастерская), «Подписание Ништадтского мира 30 августа 1721 года», гравюра 1721 года.
                Государственный Эрмитаж; оцифровка — CC BY 4.0. Уполномоченные сидят за столом с текстом договора.
              </figcaption>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="warm-chip"><ScrollText className="size-3.5 text-wine-600" aria-hidden="true" /> 24 статьи</span>
                <span className="warm-chip"><Feather className="size-3.5 text-wine-600" aria-hidden="true" /> 2 языка: шведский и немецкий</span>
                <span className="warm-chip"><MapPin className="size-3.5 text-wine-600" aria-hidden="true" /> Ништадт · Уусикаупунки</span>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* Delegations */}
        <div className="mt-16 grid gap-8 border-t border-ink-950/16 pt-8 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <Kicker tone="wine">Участники переговоров</Kicker>
            <h3 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.03] text-ink-950">
              Кто поставил подписи?
            </h3>
            <p className="mt-4 text-[0.95rem] leading-[1.76] text-ink-900/76">
              Переговоры возобновились в Ништадте в мае 1721 года и шли четыре месяца. Российскую делегацию представляли
              Яков Брюс и Андрей Остерман, шведскую — Юхан Лилиенштедт и Отто Рейнхольд Стрёмфельдт. Договор был
              ратифицирован в сентябре 1721 года. <Ref ids={['wiki-nystad', 'bre-nystad', 'prlib-nystad']} />
            </p>
            <div className="mt-6 grid grid-cols-2 gap-px border border-ink-950/14 bg-ink-950/14">
              <div className="bg-paper-50/55 p-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-wine-600">Россия</p>
                <ul className="mt-3 space-y-3">
                  <li>
                    <span className="block font-display text-[1.3rem] font-semibold leading-tight text-ink-950">Яков Брюс</span>
                    <span className="text-[0.8rem] leading-snug text-ink-900/62">Генерал-фельдмаршал, сподвижник Петра I</span>
                  </li>
                  <li>
                    <span className="block font-display text-[1.3rem] font-semibold leading-tight text-ink-950">Андрей Остерман</span>
                    <span className="text-[0.8rem] leading-snug text-ink-900/62">Дипломат, будущий вице-канцлер</span>
                  </li>
                </ul>
              </div>
              <div className="bg-paper-50/55 p-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-sea-700">Швеция</p>
                <ul className="mt-3 space-y-3">
                  <li>
                    <span className="block font-display text-[1.3rem] font-semibold leading-tight text-ink-950">Юхан Лилиенштедт</span>
                    <span className="text-[0.8rem] leading-snug text-ink-900/62">Шведский государственный деятель</span>
                  </li>
                  <li>
                    <span className="block font-display text-[1.3rem] font-semibold leading-tight text-ink-950">Отто Рейнхольд Стрёмфельдт</span>
                    <span className="text-[0.8rem] leading-snug text-ink-900/62">Шведский дипломат</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.07} className="lg:col-span-7">
            <figure className="grid h-full gap-0 overflow-hidden border border-ink-950/16 bg-ink-950 text-paper-50 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="relative overflow-hidden bg-ink-900">
                <img
                  src={imageUrl('treaty-page', 800)}
                  srcSet={imageSrcSet('treaty-page')}
                  sizes="(max-width: 640px) 90vw, 310px"
                  alt="Последняя страница Ништадтского мирного договора на немецком языке с подписями и печатями"
                  className="size-full min-h-[260px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <Kicker tone="gold">Документ</Kicker>
                  <h4 className="mt-3 font-display text-[1.7rem] font-semibold leading-[1.05] text-paper-50">
                    Последняя страница договора
                  </h4>
                  <p className="mt-3 text-[0.88rem] leading-[1.7] text-paper-100/72">
                    На немецком экземпляре видны подписи всех четырёх уполномоченных и восковые печати. Оригинал хранится
                    в Российском государственном архиве древних актов (РГАДА).
                  </p>
                </div>
                <p className="mt-5 border-t border-paper-100/12 pt-4 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.15em] text-paper-200/45">
                  РГАДА · публикация: «Историк», 2022, № 6 · Wikimedia Commons
                </p>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* Terms */}
        <div id="nystad-terms" className="mt-20 scroll-mt-28 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-5 border-b border-ink-950/16 pb-5">
            <div>
              <Kicker tone="wine">Условия договора</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-none text-ink-950">
                Что было записано в <span className="italic text-wine-600">24 статьях</span>
              </h3>
            </div>
            <p className="max-w-md text-[0.86rem] leading-relaxed text-ink-900/64">
              Ниже — главные положения, изложенные современным языком. Полный текст договора опубликован в сборнике
              «Под стягом России» (1992) и в электронных библиотеках. <Ref ids={['treaty', 'bre-nystad']} />
            </p>
          </Reveal>

          <div className="mt-2 grid md:grid-cols-2">
            {ARTICLES.map((a, i) => (
              <Reveal key={a.title} delay={0.03 * i} y={18}>
                <article className="flex h-full gap-5 border-b border-ink-950/13 py-6 md:odd:pr-8 md:even:border-l md:even:border-l-ink-950/13 md:even:pl-8">
                  <span className="w-[4.6rem] shrink-0 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.13em] text-wine-600/85">
                    {a.n}
                  </span>
                  <div>
                    <h4 className="font-display text-[1.5rem] font-semibold leading-[1.1] text-ink-950">{a.title}</h4>
                    <p className="mt-2 text-[0.92rem] leading-[1.72] text-ink-900/76">{a.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 grid gap-5 border-l-[3px] border-wine-600/65 bg-wine-600/[0.05] px-5 py-5 sm:grid-cols-3 sm:px-7">
            {[
              ['2 000 000', 'ефимков — компенсация Швеции (около 1,3 млн рублей)'],
              ['50 000', 'рублей в год — беспошлинный вывоз хлеба Швецией из Лифляндии, Эстляндии и Ингрии'],
              ['4 недели', 'срок возврата Финляндии Швеции после обмена ратификациями'],
            ].map(([v, t]) => (
              <div key={v}>
                <p className="font-display text-[2.2rem] font-semibold leading-none text-wine-700">{v}</p>
                <p className="mt-2 text-[0.82rem] leading-[1.6] text-ink-900/70">{t}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-900/50">
            Сумма и сроки выплат оговорены в ст. 5 и сепаратном артикуле; хлебная торговля — в ст. 6; возврат Финляндии —
            в ст. 5. <Ref ids={['treaty', 'prlib-nystad', 'navalmuseum']} />
          </p>
        </div>

        {/* Interactive map */}
        <div id="nystad-map" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker tone="wine">Территориальные изменения · интерактивная карта</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2.2rem,4.2vw,3.8rem)] font-semibold leading-none text-ink-950">
                Новая карта <span className="italic text-wine-600">Балтики</span>
              </h3>
            </div>
            <p className="max-w-md text-[0.86rem] leading-relaxed text-ink-900/64">
              Нажмите на территорию на карте или на её название под картой. Появится справка: статус, города и условие
              договора (на широком экране — справа, на узком — сразу под списком земель).
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <div className="grid gap-6 xl:grid-cols-12 xl:gap-8">
              <div className="min-w-0 xl:col-span-8">
                <div className="atlas-frame relative bg-paper-100 p-2 shadow-paper sm:p-3">
                  <div ref={mapScrollRef} className="atlas-scroll no-scrollbar relative overflow-x-auto bg-[#e9dfca]">
                    <BalticMap selected={selected} onSelect={setSelected} />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 text-[0.72rem] text-ink-900/52 xl:hidden">
                  <span>Карта листается вбок · выбранная земля — в центре</span>
                  <div className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      onClick={() => nudgeMap(-200)}
                      aria-label="Прокрутить карту влево"
                      className="grid size-8 place-items-center border border-ink-950/22 text-ink-900/75 active:border-wine-600 active:text-wine-600"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => nudgeMap(200)}
                      aria-label="Прокрутить карту вправо"
                      className="grid size-8 place-items-center border border-ink-950/22 text-ink-900/75 active:border-wine-600 active:text-wine-600"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* Region chips */}
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Территории на карте">
                  {MAP_REGIONS.map((r) => {
                    const active = selected === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelected(r.id)}
                        aria-pressed={active}
                        className={cx(
                          'inline-flex items-center gap-2 border px-3 py-2 text-left font-mono text-[0.6rem] uppercase tracking-[0.1em] transition-all',
                          active
                            ? 'border-ink-950 bg-ink-950 text-paper-50 shadow-paper'
                            : 'border-ink-950/18 bg-paper-50/50 text-ink-900/75 hover:border-ink-950/50 hover:bg-paper-50',
                        )}
                      >
                        <span className="size-2.5 shrink-0 rounded-sm border border-ink-950/25" style={{ background: MAP_FILL[r.id] }} aria-hidden="true" />
                        {r.label}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile detail panel, right under the chips */}
                <div className="mt-5 xl:hidden">
                  <RegionDetail region={region} fill={selectedFill} />
                </div>

                {/* Legend */}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-ink-950/14 pt-4">
                  {[
                    ['#d7a241', 'Отошло России (тёплые цвета)'],
                    ['#8caebf', 'Швеция и возвращённая ей Финляндия'],
                    ['#b3a0b3', 'Речь Посполитая: Курляндия и Латгалия'],
                    ['#a7b8a1', 'Россия до 1721 года'],
                  ].map(([c, t]) => (
                    <span key={t} className="inline-flex items-center gap-2 text-[0.78rem] leading-snug text-ink-900/68">
                      <span className="size-3 shrink-0 rounded-sm border border-ink-950/25" style={{ background: c }} aria-hidden="true" />
                      {t}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-2 text-[0.78rem] leading-snug text-ink-900/68">
                    <span className="grid size-3.5 place-items-center text-wine-700" aria-hidden="true">✦</span>
                    Ништадт — место подписания договора
                  </span>
                </div>
                <p className="mt-3 text-[0.74rem] leading-relaxed text-ink-900/48">
                  Карта — современная учебная реконструкция на основе береговой линии Natural Earth 1:10m. Исторические
                  границы и площадь владений показаны условно: это не точная карта-1721 и не документ о демаркации.
                  Границы Лифляндии и Эстляндии проведены по историческим областям, а не по современным государственным
                  границам. <Ref ids={['natural-earth', 'wiki-en-livonia', 'kirilov-map']} />
                </p>
              </div>

              {/* Detail panel (desktop) */}
              <aside className="hidden xl:col-span-4 xl:block">
                <div className="sticky top-28">
                  <RegionDetail region={region} fill={selectedFill} />
                </div>
              </aside>
            </div>
          </Reveal>

          {/* Acquisitions summary */}
          <div className="mt-14 grid gap-px overflow-hidden border border-ink-950/16 bg-ink-950/14 lg:grid-cols-3">
            {[
              {
                icon: Check,
                tone: 'wine',
                title: 'Что Россия получила',
                items: ['Эстляндию с Ревелем и Нарвой', 'Лифляндию с Ригой, Дерптом и Перновом', 'Ингрию — Ижорскую землю с Санкт-Петербургом', 'Часть Карелии: Выборгский лен и юг Кексгольмского уезда', 'Острова Эзель (Сааремаа) и Даго (Хийумаа)'],
              },
              {
                icon: RotateCcw,
                tone: 'sea',
                title: 'Что Россия вернула Швеции',
                items: ['Большую часть занятой Финляндии — Великое княжество Финляндское', 'Обязательство не предъявлять на неё прав вовеки', 'Вывод русских войск с возвращённой территории'],
              },
              {
                icon: X,
                tone: 'ink',
                title: 'Что России не досталось',
                items: ['Курляндия и Семигалия — вассальное герцогство Речи Посполитой', 'Латгалия (Инфлянты) — владение Речи Посполитой', 'Коренные земли Швеции и большая часть Финляндии'],
              },
            ].map((col) => (
              <Reveal key={col.title} className="bg-paper-50/55">
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span
                      className={cx(
                        'grid size-9 place-items-center border',
                        col.tone === 'wine' && 'border-wine-600/40 text-wine-600',
                        col.tone === 'sea' && 'border-sea-700/40 text-sea-700',
                        col.tone === 'ink' && 'border-ink-950/30 text-ink-900/70',
                      )}
                    >
                      <col.icon className="size-4" aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-[1.5rem] font-semibold leading-none text-ink-950">{col.title}</h4>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {col.items.map((t) => (
                      <li key={t} className="flex gap-3 text-[0.89rem] leading-[1.62] text-ink-900/78">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-wine-600/70" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-4 text-[0.78rem] leading-relaxed text-ink-900/55">
            Главное, что важно не перепутать: Финляндия была возвращена Швеции, а не присоединена к России; Курляндия и
            Латгалия в 1721 году в состав России не входили. Россия получила восточное побережье Балтики от Нарвы и
            Выборга до Риги и островов Моонзунда. <Ref ids={['treaty', 'prlib-nystad', 'wiki-en-courland', 'wiki-en-oldfinland']} />
          </Reveal>
        </div>

        {/* Empire teaser */}
        <Reveal className="mt-20 lg:mt-28">
          <div className="relative grid overflow-hidden border border-ink-950/20 bg-ink-950 text-paper-50 shadow-deep md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="relative z-10 p-7 sm:p-10 lg:p-12">
              <Kicker>Через шесть недель после мира</Kicker>
              <h3 className="mt-3 max-w-2xl font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.02] text-paper-50">
                22 октября (2 ноября) 1721 года Россия становится <span className="italic text-gold-300">империей</span>
              </h3>
              <p className="mt-4 max-w-2xl text-[0.95rem] leading-[1.76] text-paper-100/74">
                Сенат поднёс Петру I титул «Отец Отечества, Император Всероссийский, Пётр Великий». Победа в Северной
                войне была закреплена не только договором, но и новым статусом государства. <Ref id="prlib-nystad" />
              </p>
              <a href="#results" className="text-link mt-7 !text-[0.64rem]">
                К общим итогам войны <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="relative hidden md:block">
              <img
                src={imageUrl('peter-nattier', 800)}
                srcSet={imageSrcSet('peter-nattier')}
                sizes="(max-width: 1024px) 240px, 288px"
                alt="Портрет Петра I в доспехах и горностаевой мантии"
                className="absolute inset-0 size-full object-cover object-[50%_16%] opacity-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#04111a_0%,rgba(4,17,26,0.35)_38%,rgba(4,17,26,0.05)_100%)]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

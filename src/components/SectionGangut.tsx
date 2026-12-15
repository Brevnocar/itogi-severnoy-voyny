import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Anchor, BookOpen, Compass, Quote, ShieldCheck, Swords } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';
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

function LegendRow({ color, dashed, children }: { color: string; dashed?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-[0.82rem] leading-snug text-paper-100/78">
      <span className="mt-2 flex h-0 w-9 shrink-0 items-center" aria-hidden="true">
        <span
          className="block h-[3px] w-full"
          style={{
            background: dashed ? `repeating-linear-gradient(90deg, ${color} 0 5px, transparent 5px 9px)` : color,
          }}
        />
      </span>
      <span>{children}</span>
    </div>
  );
}

export function SectionGangut() {
  const [stage, setStage] = useState(0);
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
                Нажимайте на этапы, чтобы увидеть, как менялось положение флотов. Схема авторская, учебная: она
                показывает последовательность событий, а не точные расстояния и очертания берегов.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="mt-7">
            <div className="border border-gold-300/20 bg-ink-950/70 shadow-deep">
              {/* Stage tabs */}
              <div className="grid grid-cols-2 border-b border-paper-100/10 sm:grid-cols-4" role="tablist" aria-label="Этапы Гангутского сражения">
                {STAGES.map((s, i) => (
                  <button
                    key={s.n}
                    type="button"
                    role="tab"
                    aria-selected={stage === i}
                    onClick={() => setStage(i)}
                    className={cx(
                      'relative flex items-center gap-3 border-b border-r border-paper-100/10 px-4 py-3.5 text-left transition-colors last:border-r-0 sm:px-5',
                      stage === i ? 'bg-gold-400/12 text-paper-50' : 'text-paper-100/58 hover:bg-paper-50/[0.04] hover:text-paper-50',
                    )}
                  >
                    {stage === i && (
                      <motion.span layoutId="gangut-stage-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-300" />
                    )}
                    <span className={cx('font-display text-[1.65rem] font-medium leading-none', stage === i ? 'text-gold-300' : 'text-paper-200/35')}>
                      {s.n}
                    </span>
                    <span>
                      <span className="block font-display text-[1.15rem] font-semibold leading-none">{s.label}</span>
                      <span className="mt-1 block font-mono text-[0.52rem] uppercase tracking-[0.13em] opacity-60">{s.date}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid xl:grid-cols-[minmax(0,1fr)_21rem]">
                {/* Map */}
                <div className="relative min-w-0 border-b border-paper-100/10 xl:border-b-0 xl:border-r">
                  <div ref={mapRef} className="map-scroll no-scrollbar">
                    <GangutScheme stage={stage} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-paper-100/10 px-4 py-2 lg:hidden">
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-paper-200/50">
                      Схему можно листать вбок
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => nudgeMap(-240)}
                        aria-label="Прокрутить схему влево"
                        className="grid size-8 place-items-center border border-paper-100/18 text-paper-100/75 active:border-gold-300 active:text-gold-300"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => nudgeMap(240)}
                        aria-label="Прокрутить схему вправо"
                        className="grid size-8 place-items-center border border-paper-100/18 text-paper-100/75 active:border-gold-300 active:text-gold-300"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Explanation & legend */}
                <aside className="flex flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/80">
                        Этап {active.n} из 04
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setStage((s) => (s - 1 + STAGES.length) % STAGES.length)}
                          className="grid size-8 place-items-center border border-paper-100/16 text-paper-100/65 transition-colors hover:border-gold-300/60 hover:text-gold-300"
                          aria-label="Предыдущий этап"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => setStage((s) => (s + 1) % STAGES.length)}
                          className="grid size-8 place-items-center border border-paper-100/16 text-paper-100/65 transition-colors hover:border-gold-300/60 hover:text-gold-300"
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
                        <h4 className="mt-3 font-display text-[1.75rem] font-semibold leading-[1.05] text-paper-50">
                          {active.label}
                        </h4>
                        <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-300/70">{active.date}</p>
                        <p className="mt-3 text-[0.87rem] leading-[1.7] text-paper-100/76">{active.text}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-7 border-t border-paper-100/12 pt-5">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper-200/50">Легенда</p>
                    <div className="mt-3.5 space-y-2.5">
                      <LegendRow color="#e9c987">Русские галеры и скампавеи</LegendRow>
                      <LegendRow color="#9cc0d8">Шведские суда отряда Эреншёльда</LegendRow>
                      <LegendRow color="#9cc0d8" dashed>Главные силы шведского флота</LegendRow>
                      <LegendRow color="#e9c987">Движение русских гребных судов</LegendRow>
                      <LegendRow color="#6d99b6" dashed>Отход шведского флота</LegendRow>
                      <div className="flex items-start gap-3 text-[0.82rem] leading-snug text-paper-100/78">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-wine-400 text-[0.7rem] text-paper-50" aria-hidden="true">×</span>
                        <span>Потерянная галера «Конфай»; пунктирный овал — район захвата отряда</span>
                      </div>
                    </div>
                    <p className="mt-4 text-[0.7rem] leading-relaxed text-paper-200/42">
                      Ориентиры: Тверминне — стоянка русского флота; мыс Гангут — западная оконечность полуострова;
                      Риилахти — бухта к северу от полуострова, где произошёл бой. Схема не в масштабе.
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

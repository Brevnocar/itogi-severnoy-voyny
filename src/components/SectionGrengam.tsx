import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Anchor, ArrowRight, Flag, Scale, Waves } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';
import { GrengamScheme } from './GrengamScheme';
import { ChapterHeader, Kicker, Ref, Reveal, cx } from './ui';

const STAGES = [
  {
    n: '01',
    label: 'Позиция',
    date: '26 июля (6 августа)',
    text: 'Русский гребной флот М. М. Голицына (61 галера и 29 лодок) подходит к Аландским островам. Шведская эскадра вице-адмирала Карла Георга Шёблада замечена между Лемландом и Фритсбергом. Из-за сильного ветра Голицын не атакует, а занимает позицию у острова Гренгам, в узком мелководном проливе.',
  },
  {
    n: '02',
    label: 'Атака шведов',
    date: '27 июля (7 августа), утро',
    text: 'Шведская эскадра — линейный корабль «Поммерн», четыре фрегата и малые суда — идёт в атаку. Голицын приказывает галерам отходить, заманивая тяжёлые парусники в тесный пролив, где много мелей и камней. Шведы увлекаются преследованием и входят в мелководье.',
  },
  {
    n: '03',
    label: 'Контратака',
    date: '27 июля, день',
    text: 'Два шведских фрегата садятся на мель и теряют возможность маневрировать. Голицын переходит от отступления к атаке: галеры на вёслах подходят с нескольких направлений, часть выходит в тыл. После ожесточённой артиллерийской и ружейной перестрелки русские берут четыре фрегата на абордаж.',
  },
  {
    n: '04',
    label: 'Итог',
    date: '27 июля, вечер',
    text: 'Захвачены «Стор-Феникс» (34 пушки), «Венкер» (30), «Кискин» (22) и «Данск-Эрн» (18) — всего 104 орудия и 407 пленных. Линейный корабль «Поммерн» и часть малых судов вырываются из боя. Вскоре русский флот оставляет Аландские острова и отходит к своим базам.',
  },
];

const COURSE = [
  {
    time: '26 июля',
    title: 'Гонка за выгодной позицией',
    text: 'Сильный ветер мешает атаковать шведов в открытом проливе. Голицын уводит галеры к Гренгаму, рассчитывая использовать шхеры и мелководье как укрытие и ловушку.',
  },
  {
    time: '27 июля, утро',
    title: 'Шведы атакуют первыми',
    text: 'Эскадра Шёблада входит в Ледусунд. По донесению Голицына, шведы «на парусах шли к нам в пролив». Русские галеры начинают отходить, не принимая боя на невыгодных условиях.',
  },
  {
    time: '27 июля, день',
    title: 'Мель, абордаж, перелом',
    text: 'Фрегаты садятся на мель. Голицын подаёт сигнал к контратаке: галеры подходят на вёслах, окружают шведские корабли и берут их на абордаж. В бою израсходовано более 31 тысячи ружейных патронов и около 24 тысяч картечных зарядов.',
  },
  {
    time: 'После боя',
    title: 'Победа с оговорками',
    text: 'Четыре фрегата стали трофеями, но 43 русские галеры получили повреждения, а одна — «Вальфиш» — затонула у берега и была сожжена. Шведский флагман «Поммерн» ушёл. Вскоре русский флот оставил Аландские острова.',
  },
];

const REASONS = [
  {
    n: '01',
    title: 'Надежда на внешнюю помощь',
    text: 'После Полтавы Швеция искала поддержки у Великобритании, Голландии и Франции. В 1719 году Лондон и Стокгольм пошли на сближение, а английская эскадра адмирала Норриса появилась в Балтике. Шведы рассчитывали, что дипломатия и чужие корабли заставят Петра I смягчить условия.',
  },
  {
    n: '02',
    title: 'Нежелание терять великую державу',
    text: 'Мир означал юридическое признание утраты Прибалтики и превращение Швеции из великой державы в региональное королевство. После гибели Карла XII в 1718 году новая власть не решилась сразу пойти на уступки и продолжила войну.',
  },
  {
    n: '03',
    title: 'Расчёт на истощение России',
    text: 'Швеция надеялась затянуть войну и дождаться усталости России или помощи союзников. Аландский конгресс 1718–1719 годов не дал мира. В ответ Пётр I перенёс боевые действия на шведское побережье: десанты 1719–1720 годов должны были показать, что война будет продолжаться, пока Швеция не сядет за стол переговоров.',
  },
];

function SchemeLegend({ color, dashed, children }: { color: string; dashed?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-[0.82rem] leading-snug text-paper-100/78">
      <span className="mt-2 flex h-0 w-9 shrink-0 items-center" aria-hidden="true">
        <span
          className="block h-[3px] w-full"
          style={{ background: dashed ? `repeating-linear-gradient(90deg, ${color} 0 5px, transparent 5px 9px)` : color }}
        />
      </span>
      <span>{children}</span>
    </div>
  );
}

export function SectionGrengam() {
  const [stage, setStage] = useState(0);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const active = STAGES[stage];
  const nudgeMap = (dx: number) => mapRef.current?.scrollBy({ left: dx, behavior: 'smooth' });

  return (
    <section id="grengam" className="paper-cool relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer" />
      <div className="pointer-events-none absolute left-[-2rem] top-24 select-none font-display text-[27vw] font-semibold italic leading-none text-sea-700/[0.05] lg:text-[22rem]" aria-hidden="true">
        1720
      </div>

      <div className="container-wide content-layer">
        <Reveal>
          <ChapterHeader
            roman="II"
            chapter="Гренгамское морское сражение"
            year="1720"
            title="Гренгамское сражение"
            subtitle="Последняя крупная победа русского флота в Северной войне"
            tone="paper"
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Painting plate */}
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div className="absolute -left-3 -top-3 hidden h-full w-full border border-ink-950/18 sm:block" aria-hidden="true" />
              <div className="relative overflow-hidden border-[10px] border-ink-950 bg-ink-950 shadow-paper">
                <img
                  src={imageUrl('grengam-perrot', 1280)}
                  srcSet={imageSrcSet('grengam-perrot')}
                  sizes="(max-width: 1024px) 92vw, 500px"
                  alt="Картина Ф. В. Перро «Сражение при Гренгаме 27 июля 1720 года»: русская галера сближается со шведскими фрегатами"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-4 top-4 border border-gold-300/40 bg-ink-950/78 px-3 py-2 backdrop-blur-sm">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold-300/85">27 июля 1720</span>
                </div>
              </div>
              <figcaption className="mt-4 text-[0.8rem] leading-relaxed text-ink-900/66">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-wine-600">Илл. 2 · </span>
                Фердинанд Виктор Перро, «Сражение при Гренгаме 27 июля 1720 года», 1841. Позднее историческое
                искусство: написано через 121 год после боя. Центральный военно-морской музей (по данным Wikimedia
                Commons).
              </figcaption>
              <div className="mt-5 hidden rotate-[-2deg] border border-wine-600/40 bg-paper-50/80 px-4 py-2.5 sm:inline-block">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-wine-600">
                  Гренгам · 1720 · последняя крупная морская победа
                </span>
              </div>
            </figure>
          </Reveal>

          {/* Lead */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-medium leading-[1.26] text-ink-950">
                К 1720 году война длилась уже двадцатый год. Швеция была истощена, но не шла на мир — и тогда Пётр I
                снова перенёс удар на море.
              </p>
              <div className="mt-6 border-l-[3px] border-wine-600 bg-wine-600/[0.055] px-5 py-4 sm:px-6">
                <p className="font-display text-[1.3rem] font-semibold italic leading-snug text-wine-700 sm:text-[1.5rem]">
                  Гренгамское сражение произошло в 1720 году — через шесть лет после Гангута — и стало одной из
                  последних крупных побед русского флота в Северной войне.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.07} className="mt-7 space-y-4 text-[0.97rem] leading-[1.78] text-ink-900/82">
              <p className="dropcap">
                27 июля (7 августа) 1720 года русский гребной флот под командованием генерала Михаила Михайловича
                Голицына встретился со шведской эскадрой вице-адмирала Карла Георга Шёблада у острова Гренгам в южной
                группе Аландских островов. В ходе боя русские галеры заманили шведские парусные корабли в мелководный
                пролив и захватили четыре фрегата. <Ref ids={['wiki-grengam', 'prlib-grengam']} />
              </p>
              <p>
                В отличие от Гангута, где русские прорывались мимо главных сил шведского флота и атаковали отряд
                Эреншёльда, здесь противник сам пошёл в атаку — и был побеждён в шхерах, где парусные корабли теряли
                своё главное преимущество: свободу манёвра и мощь бортовой артиллерии.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 grid gap-8 border-t border-ink-950/14 pt-6 sm:grid-cols-[1fr_auto]">
              <dl className="grid gap-x-6 gap-y-3 text-[0.86rem] sm:grid-cols-[7rem_1fr]">
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-wine-600/85">Место</dt>
                <dd className="text-ink-900/82">О. Гренгам (Гранхамн), пролив Ледусунд между Фёглё и Лемландом, Аландские острова</dd>
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-wine-600/85">Россия</dt>
                <dd className="text-ink-900/82">61 галера и 29 лодок; генерал М. М. Голицын</dd>
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-wine-600/85">Швеция</dt>
                <dd className="text-ink-900/82">Линейный корабль «Поммерн», 4 фрегата, галеры и малые суда; вице-адмирал К. Г. Шёблад</dd>
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-wine-600/85">Трофеи</dt>
                <dd className="text-ink-900/82">4 фрегата, 104 орудия, 407 пленных (по русской ведомости)</dd>
              </dl>
              <figure className="hidden w-[7.5rem] shrink-0 sm:block">
                <div className="aspect-[4/5] overflow-hidden border border-ink-950/20 bg-ink-950">
                  <img
                    src={imageUrl('golitsyn', 480)}
                    srcSet={imageSrcSet('golitsyn')}
                    sizes="120px"
                    alt="Портрет М. М. Голицына"
                    className="size-full object-cover object-[50%_20%]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-[0.7rem] leading-snug text-ink-900/62">
                  <strong className="font-semibold text-ink-950">М. М. Голицын</strong> (1675–1730)
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Why Sweden continued */}
        <div id="grengam-story" className="mt-20 scroll-mt-28 lg:mt-28">
          <Reveal className="max-w-4xl">
            <Kicker tone="wine">Заключительный период войны</Kicker>
            <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.015em] text-ink-950">
              Почему Швеция продолжала сопротивление?
            </h3>
            <p className="mt-4 text-[0.96rem] leading-[1.75] text-ink-900/74">
              После Полтавы и занятия Финляндии Швеция уже не могла вернуть потерянное военной силой. Но мир означал бы
              признание новой реальности, поэтому Стокгольм тянул время и искал внешнюю поддержку.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden border border-ink-950/14 bg-ink-950/14 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal key={r.n} delay={0.05 * i} className="bg-paper-50/55">
                <div className="flex h-full flex-col p-6 lg:p-7">
                  <span className="font-display text-[3.4rem] font-medium leading-none text-wine-600/42">{r.n}</span>
                  <h4 className="mt-5 font-display text-[1.55rem] font-semibold leading-[1.1] text-ink-950">{r.title}</h4>
                  <p className="mt-3 text-[0.9rem] leading-[1.72] text-ink-900/72">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.78rem] text-ink-900/55">
            <span>Хронология переговоров и десантов:</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink-900/72">
              Аландский конгресс 1718–1719 → десанты 1719–1720 → Гренгам 1720 → Ништадт 1721
            </span>
            <Ref ids={['wiki-grengam', 'prlib-grengam', 'wiki-nystad']} />
          </Reveal>
        </div>

        {/* Geography + course */}
        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker tone="wine">География</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.05rem)] font-semibold leading-[1.03] text-ink-950">
                Где находится остров Гренгам?
              </h3>
            </Reveal>
            <Reveal delay={0.05} className="mt-5 space-y-4 text-[0.96rem] leading-[1.76] text-ink-900/80">
              <p>
                Гренгам — русское название острова <strong className="font-semibold text-ink-950">Гранхамн</strong>{' '}
                («Еловая гавань») в южной группе Аландских островов. Он лежит в проливе{' '}
                <strong className="font-semibold text-ink-950">Ледусунд</strong>, который разделяет островные общины
                Фёглё и Лемланд. Ближайший крупный остров — Флисё, часть Фёглё. <Ref ids={['wiki-en-grengam', 'wiki-grengam']} />
              </p>
              <p>
                В шведской историографии бой называют сражением при Ледунде или при Фёглёфьярдене, в финской — сражением
                при Флисё. Это один и тот же бой 27 июля (7 августа) 1720 года. Не путайте его с Гангутским сражением
                1714 года: они разделены шестью годами и происходили в разных частях Балтики.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-7">
              <figure className="paper-frame p-3">
                <div className="overflow-hidden bg-paper-100">
                  <img
                    src={imageUrl('grengam-plan-1912', 800)}
                    srcSet={imageSrcSet('grengam-plan-1912')}
                    sizes="(max-width: 1024px) 90vw, 420px"
                    alt="Исторический план сражения при Гренгаме с подписями островов Гренгам, Флисё, Фёглё, Лемланд"
                    className="aspect-[5/4] w-full object-cover mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-1 pb-1 pt-3 text-[0.78rem] leading-relaxed text-ink-900/65">
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.17em] text-wine-600">Илл. 3 · </span>
                  План сражения при Гренгаме из «Военной энциклопедии» И. Д. Сытина (1912). Хорошо видны острова
                  Гренгам, Флисё, Фёглё, Лемланд и линия движения судов.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-950/14 pb-4">
              <div>
                <Kicker tone="wine">Ход сражения</Kicker>
                <h3 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.05rem)] font-semibold leading-none text-ink-950">
                  Ловушка в шхерах
                </h3>
              </div>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-ink-900/45">27 июля (7 августа) 1720</span>
            </Reveal>

            <div className="mt-2">
              {COURSE.map((c, i) => (
                <Reveal key={c.title} delay={0.04 * i} y={18}>
                  <div className="grid grid-cols-[2.8rem_1fr] gap-x-4 border-b border-ink-950/12 py-5 sm:grid-cols-[6.5rem_2.8rem_1fr] sm:gap-x-5">
                    <span className="hidden pt-1 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.15em] text-wine-600/80 sm:block">
                      {c.time}
                    </span>
                    <span className="font-display text-[2.1rem] font-medium leading-none text-wine-600/48">
                      0{i + 1}
                    </span>
                    <div>
                      <span className="mb-1 block font-mono text-[0.6rem] uppercase tracking-[0.15em] text-wine-600/80 sm:hidden">
                        {c.time}
                      </span>
                      <h4 className="font-display text-[1.5rem] font-semibold leading-tight text-ink-950">{c.title}</h4>
                      <p className="mt-1.5 text-[0.92rem] leading-[1.72] text-ink-900/74">{c.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.06} className="mt-8">
              <figure className="relative bg-ink-950 p-3 shadow-paper sm:p-4">
                <img
                  src={imageUrl('grengam-zubov', 1280)}
                  srcSet={imageSrcSet('grengam-zubov')}
                  sizes="(max-width: 1024px) 90vw, 640px"
                  alt="Гравюра Алексея Зубова «Баталия при Гренгаме» 1721 года"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="mt-3 flex flex-col gap-1.5 px-1 pb-1 text-paper-100/75 sm:flex-row sm:justify-between sm:gap-5">
                  <span className="max-w-xl text-[0.8rem] leading-relaxed">
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.17em] text-gold-300/80">Илл. 4 · </span>
                    Алексей Зубов, «Баталия при Гренгаме», гравюра 1721 года. Современное событию изображение: галеры
                    окружают шведские фрегаты в шхерах.
                  </span>
                  <span className="shrink-0 font-mono text-[0.56rem] uppercase tracking-[0.15em] text-gold-300/65">
                    1721 · гравюра
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Galley vs frigate + role */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="max-w-4xl">
            <Kicker tone="wine">Тактика</Kicker>
            <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.02] text-ink-950">
              Гребной флот против парусного
            </h3>
          </Reveal>

          <div className="mt-8 grid overflow-hidden border border-ink-950/16 lg:grid-cols-2">
            <Reveal className="bg-ink-950 p-7 text-paper-50 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-300/85">Русская галера</span>
                <Waves className="size-5 text-gold-300" aria-hidden="true" />
              </div>
              <h4 className="mt-5 font-display text-[clamp(2rem,3.3vw,2.8rem)] font-semibold leading-none">
                Ходит на <span className="italic text-gold-300">вёслах</span>
              </h4>
              <ul className="mt-6 space-y-3.5 text-[0.92rem] leading-[1.65] text-paper-100/78">
                {[
                  'Малая осадка: может заходить в мелководные шхеры и узкие проливы, где парусник рискует сесть на мель.',
                  'Не зависит от ветра: в безветрие сохраняет ход, тогда как парусные корабли почти неподвижны.',
                  'Много гребцов и солдат: удобна для перевозки десанта и абордажного боя.',
                  'Слабее в артиллерии: обычно несла 1–2 небольших орудия на носу, поэтому победу приносил абордаж и численный перевес.',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-300" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.07} className="bg-paper-50/55 p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-sea-700">Шведский фрегат</span>
                <Anchor className="size-5 text-sea-700" aria-hidden="true" />
              </div>
              <h4 className="mt-5 font-display text-[clamp(2rem,3.3vw,2.8rem)] font-semibold leading-none text-ink-950">
                Силён <span className="italic text-wine-600">артиллерией</span>
              </h4>
              <ul className="mt-6 space-y-3.5 text-[0.92rem] leading-[1.65] text-ink-900/78">
                {[
                  'Мощная бортовая артиллерия: 18–34 орудия на захваченных фрегатах; линейный корабль «Поммерн» был ещё сильнее.',
                  'Большая осадка: в мелководном проливе и среди камней корабль теряет ход и не может развернуться для залпа.',
                  'Зависит от ветра: штиль или неудачный манёвр в узости сводят на нет преимущество в парусах.',
                  'Малочисленный экипаж для абордажа: против сотен солдат на галерах устоять в рукопашной схватке трудно.',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sea-600" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.08} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8rem] leading-relaxed text-ink-900/60">
            <span className="inline-flex items-center gap-2">
              <Scale className="size-4 text-wine-600" aria-hidden="true" />
              Вывод: в шхерах преимущество парусника оборачивается слабостью.
            </span>
            <Ref ids={['prlib-grengam', 'wiki-en-grengam', 'wiki-grengam']} />
          </Reveal>
        </div>

        {/* Meaning + dispute */}
        <div id="grengam-meaning" className="mt-20 grid scroll-mt-28 gap-8 lg:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Kicker tone="wine">Итог и значение</Kicker>
            <h3 className="mt-2 font-display text-[clamp(2.1rem,3.9vw,3.4rem)] font-semibold leading-[1.02] text-ink-950">
              Победа, которая приблизила мир
            </h3>
            <div className="mt-5 space-y-4 text-[0.96rem] leading-[1.76] text-ink-900/80">
              <p>
                Гренгамское сражение произошло в 1720 году и стало последним крупным морским сражением Северной войны.
                Оно показало, что русский гребной флот умеет не только прорываться, но и побеждать в шхерах, навязывая
                бой превосходящему в артиллерии противнику. <Ref ids={['wiki-grengam', 'prlib-grengam']} />
              </p>
              <p>
                Победа не прекратила войну сама по себе: зимой 1720/21 года русские отряды ещё действовали у шведских
                берегов, а переговоры возобновились только в мае 1721 года. Но вместе с десантами 1719–1720 годов она
                показала Стокгольму, что продолжение войны будет только разорять Швецию. Через тринадцать месяцев
                после Гренгама был подписан Ништадтский мир.
              </p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Flag, title: '4 фрегата', text: '«Стор-Феникс», «Венкер», «Кискин», «Данск-Эрн» — 104 орудия' },
                { icon: Anchor, title: 'Гребной флот', text: 'Доказал способность побеждать парусные корабли в шхерах' },
                { icon: ArrowRight, title: 'Дорога к миру', text: 'Ускорила возобновление переговоров и Ништадтский мир' },
              ].map((x) => (
                <div key={x.title} className="border-t-2 border-wine-600/65 pt-4">
                  <x.icon className="size-5 text-wine-600" aria-hidden="true" />
                  <p className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-ink-950">{x.title}</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-900/68">{x.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative h-full border border-wine-600/30 bg-paper-50/45 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <AlertCircle className="size-5 text-wine-600" aria-hidden="true" />
                <Kicker tone="wine">Историографический спор</Kicker>
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.45rem)] font-semibold leading-[1.08] text-ink-950">
                Сколько галер потеряли русские?
              </h3>
              <div className="mt-4 space-y-3.5 text-[0.9rem] leading-[1.72] text-ink-900/78">
                <p>
                  <strong className="font-semibold text-ink-950">Шведская версия.</strong> Считалось, что 43 из 61 русской
                  галеры были потоплены или сожжены, а потери русских — огромны. Эта оценка восходит к XIX веку
                  (Ф. Ф. Веселаго) и была повторена шведским историком Э. Хорнборгом в 1944 году.
                </p>
                <p>
                  <strong className="font-semibold text-ink-950">Уточнение П. А. Кротова.</strong> В современной бою
                  русской ведомости 43 галеры значатся <em>повреждёнными</em>, а не уничтоженными; отдельно указана лишь
                  затонувшая и сожжённая галера «Вальфиш». Официальные русские потери — 82 убитых, 203 раненых и 43
                  «опалено»; в позднейшей литературе последних иногда прибавляют к раненым. <Ref ids={['krotov-grengam', 'wiki-grengam']} />
                </p>
                <p className="border-t border-ink-950/12 pt-3.5 text-[0.84rem] text-ink-900/62">
                  Итог боя при этом не оспаривается: четыре шведских фрегата действительно были захвачены русскими
                  моряками. Спор идёт о цене победы и о том, насколько она ограничила дальнейшие операции русского флота.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive scheme */}
        <div id="grengam-plan" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 border-t border-ink-950/20 pt-7">
              <div>
                <Kicker tone="wine">Схема 02 · интерактивная реконструкция</Kicker>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.7rem)] font-semibold leading-none text-ink-950">
                  Гренгамское сражение <span className="italic text-wine-600">на карте</span>
                </h3>
              </div>
              <p className="max-w-md text-[0.84rem] leading-relaxed text-ink-900/62">
                Та же условная манера, что и у схемы Гангута, но другой ракурс: взгляд на пролив Ледусунд с юго-запада.
                Переключайте этапы, чтобы проследить манёвр Голицына.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="mt-7">
            <div className="overflow-hidden border border-ink-950/25 bg-ink-950 text-paper-50 shadow-deep">
              <div className="grid grid-cols-2 border-b border-paper-100/10 sm:grid-cols-4" role="tablist" aria-label="Этапы Гренгамского сражения">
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
                      <motion.span layoutId="grengam-stage-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-300" />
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
                <div className="relative min-w-0 border-b border-paper-100/10 xl:border-b-0 xl:border-r">
                  <div ref={mapRef} className="map-scroll no-scrollbar">
                    <GrengamScheme stage={stage} />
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
                      <SchemeLegend color="#e9c987">Русские галеры и лодки</SchemeLegend>
                      <SchemeLegend color="#9cc0d8">Шведские корабли</SchemeLegend>
                      <SchemeLegend color="#e9c987" dashed>Отход русских галер (ложное отступление)</SchemeLegend>
                      <SchemeLegend color="#e9c987">Атака и абордаж</SchemeLegend>
                      <SchemeLegend color="#9cc0d8" dashed>Путь шведской эскадры / отход «Поммерна»</SchemeLegend>
                      <div className="flex items-start gap-3 text-[0.82rem] leading-snug text-paper-100/78">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-wine-400 text-[0.7rem] text-paper-50" aria-hidden="true">×</span>
                        <span>Фрегаты, севшие на мель; номера 1–4 — захваченные суда</span>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-paper-100/12 pt-3.5">
                      <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-gold-300/70">Захваченные фрегаты</p>
                      <ol className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[0.76rem] leading-snug text-paper-100/72">
                        <li>1 · «Стор-Феникс», 34 пушки</li>
                        <li>2 · «Венкер», 30 пушек</li>
                        <li>3 · «Кискин», 22 пушки</li>
                        <li>4 · «Данск-Эрн», 18 пушек</li>
                      </ol>
                    </div>
                    <p className="mt-4 text-[0.7rem] leading-relaxed text-paper-200/42">
                      Схема авторская и учебная: расстояния, очертания островов и число показанных судов условны. Бой
                      происходил в проливе Ледусунд у острова Гренгам (Гранхамн).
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

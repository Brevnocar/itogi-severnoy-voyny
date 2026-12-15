import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ShieldAlert, TrendingUp } from 'lucide-react';
import { EPOCHS, WIN_FACTORS } from '../data/content';
import { ForcesTable } from './ForcesTable';
import { WarTimeline } from './WarTimeline';
import { ChapterHeader, Kicker, Ref, Reveal, cx } from './ui';

function BalanceScale({ advantage }: { advantage: number }) {
  const reduce = useReducedMotion();
  const angle = advantage * 0.14;
  const russiaHeavier = advantage > 12;
  const swedenHeavier = advantage < -12;

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div className="relative h-[292px] sm:h-[314px]" aria-hidden="true">
        {/* Stand */}
        <div className="absolute bottom-[36px] left-1/2 h-[4px] w-44 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
        <div className="absolute bottom-[40px] left-1/2 h-[178px] w-px -translate-x-1/2 bg-gradient-to-t from-gold-400/20 via-gold-400/55 to-gold-300/80" />
        <div className="absolute bottom-[34px] left-1/2 h-9 w-16 -translate-x-1/2 rounded-t-full border border-gold-400/30 bg-ink-950/60" />

        {/* Beam + pans */}
        <motion.div
          className="absolute left-[14%] right-[14%] top-[72px] z-10"
          animate={{ rotate: angle }}
          initial={false}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0.5, originY: 1.5 }}
        >
          <div className="h-[3px] w-full rounded-full bg-gradient-to-r from-steel-300 via-gold-300 to-gold-200 shadow-[0_0_18px_rgba(228,195,134,0.25)]" />
          <div className="absolute left-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-200" />
          <div className="absolute right-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-200" />

          {/* Left pan: Sweden */}
          <motion.div
            className="absolute left-0 top-[3px] flex w-[104px] -translate-x-1/2 flex-col items-center sm:w-[136px]"
            animate={{ rotate: -angle }}
            initial={false}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0.5, originY: 0 }}
          >
            <div className="flex w-full justify-between px-3 sm:px-5">
              <span className="h-[60px] w-px rotate-[14deg] bg-steel-300/50 sm:h-[66px]" />
              <span className="h-[60px] w-px -rotate-[14deg] bg-steel-300/50 sm:h-[66px]" />
            </div>
            <div className="relative w-full -translate-y-1 border border-steel-300/35 bg-ink-950/88 px-2 py-2.5 text-center shadow-deep backdrop-blur-sm sm:px-3 sm:py-3">
              <span className="mx-auto block size-1.5 rounded-full bg-steel-300" />
              <span className="mt-1.5 block font-display text-[1.08rem] font-semibold leading-none text-steel-300 sm:text-[1.32rem]">
                Швеция
              </span>
              <span className="mt-1.5 block font-mono text-[0.48rem] uppercase tracking-[0.13em] text-paper-200/48 sm:text-[0.52rem]">
                армия · флот · Балтика
              </span>
              <span
                className={cx(
                  'mt-2 inline-block border px-1.5 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] transition-opacity sm:text-[0.52rem]',
                  swedenHeavier ? 'border-steel-300/50 text-steel-300 opacity-100' : 'border-transparent text-transparent opacity-0',
                )}
              >
                перевес
              </span>
            </div>
          </motion.div>

          {/* Right pan: Russia */}
          <motion.div
            className="absolute right-0 top-[3px] flex w-[104px] translate-x-1/2 flex-col items-center sm:w-[136px]"
            animate={{ rotate: -angle }}
            initial={false}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0.5, originY: 0 }}
          >
            <div className="flex w-full justify-between px-3 sm:px-5">
              <span className="h-[60px] w-px rotate-[-14deg] bg-gold-300/55 sm:h-[66px]" />
              <span className="h-[60px] w-px rotate-[14deg] bg-gold-300/55 sm:h-[66px]" />
            </div>
            <div className="relative w-full -translate-y-1 border border-gold-300/40 bg-ink-950/88 px-2 py-2.5 text-center shadow-deep backdrop-blur-sm sm:px-3 sm:py-3">
              <span className="mx-auto block size-1.5 rounded-full bg-gold-300" />
              <span className="mt-1.5 block font-display text-[1.08rem] font-semibold leading-none text-gold-200 sm:text-[1.32rem]">
                Россия
              </span>
              <span className="mt-1.5 block font-mono text-[0.48rem] uppercase tracking-[0.13em] text-paper-200/48 sm:text-[0.52rem]">
                реформы · ресурсы · флот
              </span>
              <span
                className={cx(
                  'mt-2 inline-block border px-1.5 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] transition-opacity sm:text-[0.52rem]',
                  russiaHeavier ? 'border-gold-300/55 text-gold-200 opacity-100' : 'border-transparent text-transparent opacity-0',
                )}
              >
                перевес
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Pivot cap */}
        <div className="absolute left-1/2 top-[64px] z-20 grid size-6 -translate-x-1/2 place-items-center rounded-full border border-gold-300/80 bg-ink-950">
          <span className="size-1.5 rounded-full bg-gold-300" />
        </div>
      </div>
      <p className="mt-1 text-center font-mono text-[0.56rem] uppercase tracking-[0.17em] text-paper-200/42">
        Качественная оценка · не числовой рейтинг
      </p>
    </div>
  );
}

export function SectionBalance() {
  const [epochIndex, setEpochIndex] = useState(0);
  const epoch = EPOCHS[epochIndex];
  const reduce = useReducedMotion();

  return (
    <section id="balance" className="graphite-surface on-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer grain-layer-light" />
      <div className="pointer-events-none absolute right-[-1rem] top-16 select-none font-display text-[30vw] font-semibold italic leading-none text-paper-50/[0.03] lg:text-[23rem]" aria-hidden="true">
        III
      </div>

      <div className="container-wide content-layer">
        <Reveal>
          <ChapterHeader
            roman="III"
            chapter="Соотношение сил России и Швеции"
            year="1700–1721"
            title="Соотношение сил"
            subtitle="Как менялся баланс: от Нарвы до Ништадта"
          />
        </Reveal>

        <div className="mt-9 grid gap-8 border-t border-paper-100/12 pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-14 lg:pt-10">
          <Reveal className="lg:col-span-7">
            <p className="reading-wide font-display text-[clamp(1.5rem,2.5vw,2.2rem)] font-medium leading-[1.3] text-paper-50/95">
              В 1700 году Швеция входила в войну как великая держава с лучшей армией Севера Европы. К 1721 году она
              уступила России господство на Балтике. Этот перелом не был предопределён заранее.
            </p>
          </Reveal>
          <Reveal delay={0.07} className="lg:col-span-5">
            <p className="text-[0.94rem] leading-[1.76] text-paper-100/70">
              Сила государства складывается из многих величин: численности и качества армии, флота, экономики,
              дипломатии и способности власти мобилизовать ресурсы. Ниже — три эпохи войны и сравнительная таблица.
              Мы сознательно не выставляем «баллы могущества»: там, где приводятся числа, указаны год, контекст и
              источник. <Ref ids={['bre-war', 'bre-reforms']} />
            </p>
          </Reveal>
        </div>

        {/* Three epochs */}
        <div id="balance-epochs" className="mt-20 scroll-mt-28 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker>Три эпохи</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-none text-paper-50">
                Баланс сил <span className="italic text-gold-300">меняется</span>
              </h3>
            </div>
            <p className="max-w-md text-[0.84rem] leading-relaxed text-paper-100/58">
              Выберите период. Чаши весов показывают качественный перевес: в 1700 году он на стороне Швеции, к 1721
              году — на стороне России.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-7">
            <div className="border border-paper-100/14 bg-ink-950/55 shadow-deep">
              <div className="grid border-b border-paper-100/10 sm:grid-cols-3" role="tablist" aria-label="Периоды войны">
                {EPOCHS.map((e, i) => (
                  <button
                    key={e.id}
                    type="button"
                    role="tab"
                    aria-selected={epochIndex === i}
                    onClick={() => setEpochIndex(i)}
                    className={cx(
                      'relative border-b border-paper-100/10 px-5 py-4 text-left transition-colors last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-6',
                      epochIndex === i ? 'bg-gold-400/10 text-paper-50' : 'text-paper-100/55 hover:bg-paper-50/[0.035] hover:text-paper-50',
                    )}
                  >
                    {epochIndex === i && (
                      <motion.span layoutId="epoch-tab-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-300" />
                    )}
                    <span className="flex items-center gap-3">
                      <span className={cx('font-display text-[1.7rem] font-medium leading-none', epochIndex === i ? 'text-gold-300' : 'text-paper-200/35')}>
                        {e.id === '1700' ? 'I' : e.id === '1709' ? 'II' : 'III'}
                      </span>
                      <span className="font-display text-[1.3rem] font-semibold leading-none">{e.tab}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={epoch.id}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h4 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-semibold leading-[1.06] text-paper-50">
                        {epoch.title}
                      </h4>
                      <p className="mt-4 max-w-2xl text-[0.94rem] leading-[1.75] text-paper-100/74">{epoch.summary}</p>

                      <div className="mt-7 grid gap-6 sm:grid-cols-2">
                        <div>
                          <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold-300/85">
                            <span className="size-1.5 rounded-full bg-gold-300" aria-hidden="true" /> Россия
                          </p>
                          <ul className="mt-3.5 space-y-3">
                            {epoch.russia.map((t) => (
                              <li key={t} className="flex gap-3 text-[0.86rem] leading-[1.65] text-paper-100/76">
                                <span className="mt-2 h-px w-3 shrink-0 bg-gold-300/70" aria-hidden="true" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-steel-300">
                            <span className="size-1.5 rounded-full bg-steel-300" aria-hidden="true" /> Швеция
                          </p>
                          <ul className="mt-3.5 space-y-3">
                            {epoch.sweden.map((t) => (
                              <li key={t} className="flex gap-3 text-[0.86rem] leading-[1.65] text-paper-100/76">
                                <span className="mt-2 h-px w-3 shrink-0 bg-steel-300/70" aria-hidden="true" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-col justify-center border-t border-paper-100/10 pt-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
                  <BalanceScale advantage={epoch.advantage} />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={epoch.id}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-5 text-center"
                    >
                      <span
                        className={cx(
                          'inline-flex items-center gap-2 border px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.17em]',
                          epoch.advantage > 0 ? 'border-gold-300/45 text-gold-200' : 'border-steel-300/45 text-steel-300',
                        )}
                      >
                        {epoch.advantage > 0 ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <ArrowDown className="size-3.5" aria-hidden="true" />}
                        {epoch.verdict}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-x-4 gap-y-2 border-t border-paper-100/10 px-6 py-4 text-[0.76rem] leading-relaxed text-paper-200/48 sm:px-8 lg:px-10">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-gold-300/70" aria-hidden="true" />
                <p className="max-w-4xl">
                  Положение чаш — авторская качественная оценка для наглядности. Она не является подсчётом дивизий,
                  пушек или кораблей. Численность сторон в тексте приводится только с указанием даты и контекста.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Table on parchment sheet */}
        <div id="balance-table" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal className="paper-surface relative overflow-hidden p-5 shadow-deep sm:p-8 lg:p-12">
            <div className="grain-layer" />
            <div className="pointer-events-none absolute right-6 top-5 hidden font-mono text-[0.58rem] uppercase tracking-[0.2em] text-ink-900/35 sm:block">
              Штабная сводка · лист 1
            </div>
            <div className="relative">
              <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink-950/16 pb-6">
                <div>
                  <Kicker tone="wine">Сравнительная таблица</Kicker>
                  <h3 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.3rem)] font-semibold leading-none text-ink-950">
                    Две державы: <span className="italic text-wine-600">1700 и 1721</span>
                  </h3>
                </div>
                <p className="max-w-md text-[0.86rem] leading-relaxed text-ink-900/65">
                  Шесть линий сравнения. Слева — какой Россия и Швеция вступили в войну, справа — с чем подошли к
                  Ништадтскому миру.
                </p>
              </div>
              <div className="mt-7">
                <ForcesTable />
              </div>
              <div className="mt-7 grid gap-5 border-t border-ink-950/14 pt-6 md:grid-cols-3">
                {[
                  {
                    t: 'Почему цифры разные',
                    d: 'Историки по-разному считают нестроевых, гарнизоны, иррегулярные войска и корабли на стапелях. Поэтому в тексте — диапазоны и даты, а не одна «точная» цифра на все случаи.',
                  },
                  {
                    t: 'Что сравнивать нельзя',
                    d: 'Нельзя сопоставлять армию 1700 года с флотом 1721 года или русские силы под Гангутом со всей шведской армией. У каждой цифры — свой момент времени и свой театр войны.',
                  },
                  {
                    t: 'Что важнее чисел',
                    d: 'Организация, обучение, снабжение, качество командования и способность государства выдерживать войну. Именно здесь к 1721 году преимущество России стало решающим.',
                  },
                ].map((x) => (
                  <div key={x.t}>
                    <h4 className="font-display text-[1.3rem] font-semibold leading-tight text-ink-950">{x.t}</h4>
                    <p className="mt-2 text-[0.83rem] leading-[1.68] text-ink-900/68">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <div id="war-timeline" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-5 border-t border-paper-100/14 pt-7">
            <div>
              <Kicker>Хронология Северной войны</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.6rem)] font-semibold leading-none text-paper-50">
                Пятнадцать поворотов <span className="italic text-gold-300">войны</span>
              </h3>
            </div>
            <p className="max-w-md text-[0.84rem] leading-relaxed text-paper-100/58">
              От Нарвы 1700 года до провозглашения империи в 1721 году. Выберите событие на ленте, чтобы прочитать
              подробности и его значение.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-7">
            <WarTimeline />
          </Reveal>
        </div>

        {/* Conclusion */}
        <div id="balance-conclusion" className="mt-20 scroll-mt-24 lg:mt-28">
          <Reveal className="grid gap-8 border-t border-gold-400/35 pt-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Kicker>Аналитический вывод</Kicker>
              <h3 className="mt-2 font-display text-[clamp(2.3rem,4.2vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-paper-50">
                За счёт чего Россия <span className="italic text-gold-300">победила?</span>
              </h3>
              <p className="mt-5 text-[0.94rem] leading-[1.75] text-paper-100/68">
                Не существует одной причины. Победа сложилась из реформ, ресурсов, морской тактики и дипломатии — и
                из ошибок противника. Вот пять взаимосвязанных факторов.
              </p>
              <div className="mt-7 border-l-2 border-wine-400/70 pl-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/75">Цена победы</p>
                <p className="mt-2 text-[0.87rem] leading-[1.7] text-paper-100/65">
                  Рекрутские наборы, рост налогов, подушная подать, десятки тысяч погибших, разорённые земли и
                  строительство флота и новой столицы. Победа была оплачена тяжёлым трудом и потерями населения.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
                {WIN_FACTORS.map((f, i) => (
                  <Reveal
                    key={f.n}
                    delay={0.04 * i}
                    className={cx('border-t border-paper-100/13 py-6', i === 4 && 'md:col-span-2')}
                  >
                    <div className={cx('flex gap-5', i === 4 && 'md:gap-8')}>
                      <span className="font-display text-[2.6rem] font-medium leading-[0.8] text-gold-300/55">{f.n}</span>
                      <div className={cx(i === 4 && 'md:grid md:flex-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-8')}>
                        <h4 className="font-display text-[1.5rem] font-semibold leading-[1.1] text-paper-50">{f.title}</h4>
                        <p className="mt-2 text-[0.9rem] leading-[1.72] text-paper-100/70 md:mt-0">{f.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-2 flex flex-col gap-4 border-t border-gold-400/35 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl font-display text-[clamp(1.3rem,2.1vw,1.75rem)] font-medium italic leading-[1.35] text-paper-50/92">
                  Россия победила потому, что сумела превратить поражение в реформы, а свои огромные ресурсы — в
                  регулярную армию, флот и дипломатическую устойчивость.
                </p>
                <a href="#nystad" className="text-link shrink-0 self-start !text-[0.64rem] sm:self-auto">
                  К Ништадтскому миру <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

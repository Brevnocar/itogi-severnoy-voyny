import { Anchor, ArrowRight, Coins, Compass, Crown, Globe2, Landmark, Shield, Swords } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';
import { ChapterHeader, CompassRose, GoldRule, Kicker, Ornament, Ref, Reveal } from './ui';

const MILITARY = [
  'Россия одержала победу в двадцатиоднолетней войне и завершила длительное противостояние со Швецией.',
  'Регулярная армия и Балтийский флот прошли проверку боем и стали постоянным инструментом государственной политики.',
  'Победы при Гангуте и Гренгаме закрепили за русским флотом господство в Финском заливе и на Балтике.',
];

const TERRITORIAL = [
  'Россия получила надёжный выход к Балтийскому морю и закрепила его юридически, «на вечные времена».',
  'К ней отошли Эстляндия, Лифляндия, Ингрия, часть Карелии с Выборгом, острова Эзель и Даго.',
  'Финляндия была возвращена Швеции, а Курляндия и Латгалия остались вне России — это важно помнить.',
];

const ECONOMIC = [
  'Новые порты — Санкт-Петербург, Рига, Ревель, Выборг — включили Россию в балтийскую торговлю.',
  'Флот, верфи, каналы и мануфактуры связали экономику с военными и морскими задачами государства.',
  'Северо-западные границы и выход к морю укрепили стратегическое положение страны.',
];

const HISTORICAL = [
  {
    who: 'Для России',
    text: 'Победа ускорила превращение России в великую европейскую державу. Были созданы регулярная армия, флот, новая столица и административный аппарат, определившие развитие страны на десятилетия вперёд.',
  },
  {
    who: 'Для Швеции',
    text: 'Швеция лишилась владений на восточном берегу Балтики и статуса великой державы. Начался «век свободы» — период сословного правления, но реваншистские попытки XVIII века не вернули утраченного.',
  },
  {
    who: 'Для Северной Европы',
    text: 'Баланс сил изменился: на смену шведскому господству на Балтике пришёл русский перевес. Это вызвало беспокойство Великобритании и других держав и сделало Россию участником большой европейской политики.',
  },
];

export function SectionResults() {
  return (
    <section id="results" className="dark-surface on-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer grain-layer-light" />
      <CompassRose className="spin-slow pointer-events-none absolute right-[-6rem] top-24 hidden w-[30rem] text-gold-300/[0.12] lg:block" />
      <div className="pointer-events-none absolute left-[-2rem] top-16 select-none font-display text-[29vw] font-semibold italic leading-none text-paper-50/[0.03] lg:text-[23rem]" aria-hidden="true">
        V
      </div>

      <div className="container-wide content-layer">
        <Reveal>
          <ChapterHeader
            roman="V"
            chapter="Общие итоги Северной войны"
            year="1700–1721"
            title="Общие итоги Северной войны"
            subtitle="Что изменилось для России, Швеции и Северной Европы"
          />
        </Reveal>

        {/* Monumental opening */}
        <div className="mt-10 grid gap-8 border-t border-paper-100/12 pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-12 lg:pt-10">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-[clamp(5.5rem,14vw,13rem)] font-semibold leading-[0.78] tracking-[-0.055em] text-gold-300">
              1721
            </p>
            <p className="relative z-10 mt-10 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper-200/48 sm:mt-12">
              год, когда закончилась одна эпоха и началась другая
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-medium leading-[1.3] text-paper-50/95">
              Северная война превратила Россию в морскую державу и одну из великих держав Европы. Но её итоги не
              сводятся к присоединённым землям: изменились армия и флот, экономика, столица, управление и само место
              России в европейской политике.
            </p>
            <p className="mt-5 max-w-2xl text-[0.96rem] leading-[1.76] text-paper-100/68">
              Подведём итоги по пяти направлениям. В каждом из них победа имела две стороны: достижения и высокую цену,
              которую заплатили государство и его люди. <Ref ids={['bre-war', 'bre-nystad', 'prlib-nystad']} />
            </p>
          </Reveal>
        </div>

        {/* Pillars */}
        <div id="results-pillars" className="mt-20 scroll-mt-28 lg:mt-28">
          {/* 01 + 02 */}
          <div className="grid gap-px overflow-hidden border border-paper-100/12 bg-paper-100/12 lg:grid-cols-2">
            <Reveal className="bg-ink-950/85">
              <div className="flex h-full flex-col p-6 sm:p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-gold-300/35 text-gold-300">
                    <Swords className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[3.4rem] font-medium leading-none text-paper-100/15">01</span>
                </div>
                <Kicker className="mt-6">Военные итоги</Kicker>
                <h3 className="mt-2 font-display text-[clamp(2rem,3.3vw,2.85rem)] font-semibold leading-[1.02] text-paper-50">
                  Победа и утверждение флота на Балтике
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {MILITARY.map((t) => (
                    <li key={t} className="flex gap-3 text-[0.92rem] leading-[1.68] text-paper-100/76">
                      <span className="mt-2 h-px w-3.5 shrink-0 bg-gold-300/75" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2 border-t border-paper-100/10 pt-4">
                  {['Гангут · 1714', 'Эзель · 1719', 'Гренгам · 1720'].map((t) => (
                    <span key={t} className="border border-gold-300/25 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.15em] text-gold-300/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="bg-ink-950/85">
              <div className="flex h-full flex-col p-6 sm:p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-gold-300/35 text-gold-300">
                    <Globe2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[3.4rem] font-medium leading-none text-paper-100/15">02</span>
                </div>
                <Kicker className="mt-6">Территориальные итоги</Kicker>
                <h3 className="mt-2 font-display text-[clamp(2rem,3.3vw,2.85rem)] font-semibold leading-[1.02] text-paper-50">
                  Выход к Балтийскому морю
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {TERRITORIAL.map((t) => (
                    <li key={t} className="flex gap-3 text-[0.92rem] leading-[1.68] text-paper-100/76">
                      <span className="mt-2 h-px w-3.5 shrink-0 bg-gold-300/75" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2 border-t border-paper-100/10 pt-4">
                  {['Эстляндия', 'Лифляндия', 'Ингрия', 'Карелия с Выборгом', 'Эзель и Даго'].map((t) => (
                    <span key={t} className="border border-paper-100/16 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-paper-100/65">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* 03 Political — highlighted */}
          <Reveal className="mt-6">
            <div className="relative grid overflow-hidden border border-gold-300/30 bg-[linear-gradient(105deg,rgba(81,21,32,0.72)_0%,rgba(58,16,24,0.42)_48%,rgba(4,17,26,0.7)_100%)] shadow-deep lg:grid-cols-12">
              <div className="relative z-10 p-6 sm:p-8 lg:col-span-8 lg:p-10">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center border border-gold-300/45 text-gold-300">
                    <Crown className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-300/85">03 · Политические итоги</span>
                </div>
                <h3 className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.0] text-paper-50">
                  Россия становится <span className="italic text-gold-300">империей</span> и великой державой
                </h3>
                <div className="mt-5 grid gap-5 text-[0.93rem] leading-[1.72] text-paper-100/80 sm:grid-cols-2">
                  <p>
                    22 октября (2 ноября) 1721 года Сенат поднёс Петру I титул «Отец Отечества, Император Всероссийский,
                    Пётр Великий». Русское государство официально стало Российской империей.
                  </p>
                  <p>
                    Международное положение России укрепилось: с ней считались ведущие державы Европы, а её участие в
                    европейской политике стало постоянным. Победа над Швецией изменила сам баланс сил на севере
                    континента.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper-100/14 pt-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-200/75">
                  <span>Отец Отечества</span>
                  <span>Император Всероссийский</span>
                  <span>Пётр Великий</span>
                  <span>2 ноября 1721</span>
                </div>
              </div>
              <div className="relative hidden min-h-[300px] lg:col-span-4 lg:block">
                <img
                  src={imageUrl('peter-nattier', 800)}
                  srcSet={imageSrcSet('peter-nattier')}
                  sizes="(max-width: 1024px) 30vw, 430px"
                  alt="Парадный портрет Петра I"
                  className="absolute inset-0 size-full object-cover object-[50%_14%]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,#2a0e15_0%,rgba(42,14,21,0.45)_28%,rgba(4,17,26,0.05)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent px-5 pb-4 pt-12 text-right">
                  <span className="font-display text-[1rem] italic text-paper-50/80">Пётр I. Портрет 1717 года. Эрмитаж</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 04 + 05 */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Reveal className="border border-paper-100/12 bg-ink-950/70 lg:col-span-5">
              <div className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-gold-300/35 text-gold-300">
                    <Coins className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[3.2rem] font-medium leading-none text-paper-100/15">04</span>
                </div>
                <Kicker className="mt-6">Экономические и стратегические итоги</Kicker>
                <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.65rem)] font-semibold leading-[1.04] text-paper-50">
                  Море, порты и новый масштаб экономики
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {ECONOMIC.map((t) => (
                    <li key={t} className="flex gap-3 text-[0.92rem] leading-[1.68] text-paper-100/76">
                      <span className="mt-2 h-px w-3.5 shrink-0 bg-gold-300/75" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-paper-100/10 pt-4">
                  {[
                    { icon: Anchor, t: 'Порты' },
                    { icon: Compass, t: 'Флот' },
                    { icon: Shield, t: 'Границы' },
                  ].map((x) => (
                    <span key={x.t} className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-paper-100/60">
                      <x.icon className="size-4 text-gold-300/80" aria-hidden="true" /> {x.t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.07} className="border border-paper-100/12 bg-ink-950/70 lg:col-span-7">
              <div className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-gold-300/35 text-gold-300">
                    <Landmark className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[3.2rem] font-medium leading-none text-paper-100/15">05</span>
                </div>
                <Kicker className="mt-6">Историческое значение</Kicker>
                <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.65rem)] font-semibold leading-[1.04] text-paper-50">
                  Новый баланс сил в Северной Европе
                </h3>
                <div className="mt-5 space-y-4">
                  {HISTORICAL.map((h) => (
                    <div key={h.who} className="grid gap-1.5 border-t border-paper-100/11 pt-3.5 sm:grid-cols-[7.5rem_1fr] sm:gap-5">
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold-300/85">{h.who}</span>
                      <p className="text-[0.9rem] leading-[1.68] text-paper-100/76">{h.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Balance before/after */}
        <Reveal className="mt-14">
          <div className="grid items-stretch gap-px overflow-hidden border border-paper-100/12 bg-paper-100/12 md:grid-cols-[1fr_auto_1fr]">
            <div className="bg-ink-950/70 p-6 sm:p-7">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-steel-300/80">До войны · 1700</p>
              <p className="mt-2 font-display text-[1.6rem] font-semibold leading-tight text-paper-50">Швеция — главная сила Балтики</p>
              <p className="mt-2 text-[0.87rem] leading-relaxed text-paper-100/65">
                Лучшая армия Севера Европы, сильный флот, владения в Прибалтике, Финляндии и Ингрии. Россия не имеет
                регулярной армии и Балтийского флота.
              </p>
            </div>
            <div className="grid place-items-center bg-ink-950/70 px-6 py-4 text-gold-300">
              <ArrowRight className="size-6 rotate-90 md:rotate-0" aria-hidden="true" />
            </div>
            <div className="bg-gold-400/[0.08] p-6 sm:p-7">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/85">После войны · 1721</p>
              <p className="mt-2 font-display text-[1.6rem] font-semibold leading-tight text-paper-50">Россия — ведущая держава региона</p>
              <p className="mt-2 text-[0.87rem] leading-relaxed text-paper-100/70">
                Выход к Балтике закреплён договором, армия и флот доказали силу, Россия — империя. Швеция сохранила
                Финляндию и коренные земли, но утратила великодержавный статус.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Final conclusion */}
        <Reveal className="mt-20 text-center lg:mt-28">
          <Ornament className="mx-auto text-gold-300/70" />
          <Kicker className="mt-6">Главный вывод</Kicker>
          <p className="mx-auto mt-5 max-w-5xl font-display text-[clamp(1.8rem,3.7vw,3.35rem)] font-medium leading-[1.22] tracking-[-0.01em] text-paper-50 text-balance">
            Северная война изменила не только границы, но и само место России в мире. Победа была блестящей — но её
            цена оказалась тяжёлой.
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-[0.96rem] leading-[1.8] text-paper-100/68">
            Из тяжёлого поражения под Нарвой Россия вышла с новой армией и флотом, завоевала право быть на Балтике и
            стала империей. Однако величие державы строилось на рекрутских наборах, налогах и потерях, а Швеция на
            десятилетия осталась страной с усечёнными амбициями. Именно этот сложный, двойственный итог и делает
            Северную войну одним из ключевых событий русской и европейской истории XVIII века.
          </p>
          <div className="mx-auto mt-8 flex max-w-xs items-center gap-4 text-gold-300/70">
            <span className="h-px flex-1 bg-current opacity-40" />
            <span className="font-display text-2xl italic">1721</span>
            <span className="h-px flex-1 bg-current opacity-40" />
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#gallery" className="inline-flex items-center gap-2.5 border border-gold-300/50 px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-paper-50 transition-colors hover:bg-gold-400/10 hover:text-gold-300">
              Смотреть галерею <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#quiz" className="inline-flex items-center gap-2.5 bg-wine-600 px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-paper-50 transition-colors hover:bg-wine-500">
              Пройти тест <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <GoldRule className="mt-16" />
      </div>
    </section>
  );
}

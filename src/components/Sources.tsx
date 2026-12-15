import { ArrowUpRight, BookOpen, ExternalLink, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { GALLERY_ORDER, IMAGES } from '../data/images';
import { ADDITIONAL_READING, SOURCE_GROUPS, SOURCES } from '../data/sources';
import { Kicker, Reveal } from './ui';

const PRINCIPLES = [
  {
    title: 'Даты — по старому и новому стилю',
    text: 'В России до 1918 года действовал юлианский календарь. Там, где это важно, мы указываем обе даты: например, 27 июля (7 августа) 1714 года. Учебные схемы и подписи следуют этой практике.',
  },
  {
    title: 'Числа — только с контекстом',
    text: 'Численность сторон, потери и количество кораблей зависят от того, что именно считали источники. Мы указываем дату, театр военных действий и источник, а расхождения оговариваем отдельно.',
  },
  {
    title: 'Факт, оценка и гипотеза различаются',
    text: 'Например, число атак при Гангуте или масштаб русских потерь при Гренгаме — предмет историографической дискуссии. Такие места прямо отмечены в тексте.',
  },
  {
    title: 'Изображения не выдаются за документ',
    text: 'Картины XIX века (Боголюбов, Перро) — позднее историческое искусство. Старинные гравюры и планы условны. Наши схемы и карта — современные учебные реконструкции.',
  },
  {
    title: 'Проверяем по нескольким источникам',
    text: 'Энциклопедические статьи сверяются с текстом договора, материалами Президентской библиотеки, ЦВММ и исследованиями. Сетевые энциклопедии используются как вспомогательный ориентир, а не как единственная опора.',
  },
];

export function Sources() {
  const groups = SOURCE_GROUPS.map((g) => ({
    ...g,
    items: SOURCES.map((s, i) => ({ ...s, n: i + 1 })).filter((s) => s.group === g.id),
  }));

  return (
    <section id="sources" className="dark-surface on-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer grain-layer-light" />
      <div className="container-wide content-layer">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-paper-100/13 pb-8">
          <div>
            <Kicker>Библиография · 26 позиций</Kicker>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5.2vw,4.9rem)] font-semibold leading-[0.94] tracking-[-0.02em] text-paper-50">
              Источники и <span className="italic text-gold-300">литература</span>
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] leading-relaxed text-paper-100/62">
            Материалы, на которые опирается реферат: энциклопедии, текст Ништадтского договора, музейные и
            библиотечные публикации, исследования, карты и изображения. Ссылки проверялись в декабре 2026 года.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Principles */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 text-gold-300" aria-hidden="true" />
                <Kicker>Принципы работы с материалом</Kicker>
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[1.03] text-paper-50">
                Как мы проверяли факты
              </h3>
              <div className="mt-6 space-y-5">
                {PRINCIPLES.map((p, i) => (
                  <div key={p.title} className="grid grid-cols-[1.8rem_1fr] gap-3 border-t border-paper-100/11 pt-4">
                    <span className="font-display text-[1.35rem] font-medium leading-none text-gold-300/70">0{i + 1}</span>
                    <div>
                      <h4 className="font-display text-[1.25rem] font-semibold leading-tight text-paper-50">{p.title}</h4>
                      <p className="mt-1.5 text-[0.84rem] leading-[1.7] text-paper-100/65">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-l-2 border-gold-400/55 pl-4 text-[0.8rem] leading-relaxed text-paper-100/55">
                Реферат учебный и не претендует на исчерпывающий разбор историографии. Часть специализированных работ
                указана для углублённого чтения; выводы П. А. Кротова использованы по их развёрнутому изложению в
                энциклопедических статьях со ссылками на оригиналы.
              </p>
            </div>
          </aside>

          {/* Sources list */}
          <div className="lg:col-span-8">
            {groups.map((g) => (
              <div key={g.id} className="mb-12 last:mb-0">
                <Reveal className="flex flex-wrap items-baseline justify-between gap-3 border-b border-gold-400/35 pb-3">
                  <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-semibold leading-none text-paper-50">{g.label}</h3>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-300/65">
                    {g.items.length} {g.items.length === 1 ? 'позиция' : g.items.length < 5 ? 'позиции' : 'позиций'}
                  </span>
                </Reveal>
                <p className="mt-3 text-[0.84rem] text-paper-100/52">{g.lead}</p>
                <ol className="mt-2">
                  {g.items.map((s) => (
                    <li key={s.id} id={`source-${s.id}`} className="scroll-mt-28 border-b border-paper-100/10 py-5">
                      <div className="grid grid-cols-[2.4rem_1fr] gap-3 sm:grid-cols-[3rem_1fr] sm:gap-4">
                        <span className="font-mono text-[0.68rem] font-medium leading-relaxed tracking-[0.08em] text-gold-300/70">
                          {String(s.n).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[0.96rem] font-medium leading-[1.5] text-paper-50">
                            {s.author ? <span className="text-paper-100/75">{s.author}. </span> : null}
                            {s.title}
                            {s.meta ? <span className="font-normal text-paper-100/55"> — {s.meta}</span> : null}
                          </p>
                          <p className="mt-1.5 text-[0.83rem] leading-[1.65] text-paper-100/58">{s.note}</p>
                          {s.url && (
                            <a
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex max-w-full items-start gap-1.5 break-all font-mono text-[0.66rem] leading-relaxed text-gold-300/80 underline decoration-gold-300/25 underline-offset-4 transition-colors hover:text-paper-50"
                            >
                              <span className="break-all">{s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                              <ArrowUpRight className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            {/* Additional reading */}
            <Reveal className="mb-12">
              <div className="flex items-center gap-3 border-b border-paper-100/15 pb-3">
                <BookOpen className="size-5 text-gold-300" aria-hidden="true" />
                <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-semibold leading-none text-paper-50">Дополнительное чтение</h3>
              </div>
              <p className="mt-3 text-[0.84rem] leading-relaxed text-paper-100/52">
                Книги, рекомендованные для более глубокого изучения темы; в тексте реферата они напрямую не цитируются.
              </p>
              <ul className="mt-3 divide-y divide-paper-100/10 border-b border-paper-100/10">
                {ADDITIONAL_READING.map((b) => (
                  <li key={b.title} className="py-4 text-[0.9rem] leading-[1.6] text-paper-100/75">
                    <span className="text-paper-50">{b.author}</span> {b.title}. — <span className="text-paper-100/50">{b.meta}.</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Image credits */}
            <Reveal>
              <details className="group border border-paper-100/13 bg-ink-950/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <span className="flex items-center gap-3">
                    <ImageIcon className="size-5 text-gold-300" aria-hidden="true" />
                    <span>
                      <span className="block font-display text-[1.5rem] font-semibold leading-none text-paper-50">Источники изображений</span>
                      <span className="mt-1 block font-mono text-[0.56rem] uppercase tracking-[0.15em] text-paper-200/45">
                        19 экспонатов · автор, дата, собрание, лицензия, ссылка
                      </span>
                    </span>
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-gold-300/75 transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
                </summary>
                <ul className="border-t border-paper-100/10 px-5 py-2 sm:px-6">
                  {GALLERY_ORDER.map((key) => {
                    const img = IMAGES[key];
                    return (
                      <li key={key} className="grid gap-1 border-b border-paper-100/8 py-3.5 text-[0.82rem] leading-[1.6] last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-5">
                        <div>
                          <p className="text-paper-50">{img.title}</p>
                          <p className="mt-0.5 text-paper-100/55">{img.author} · {img.date} · {img.collection}</p>
                        </div>
                        <a
                          href={img.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.13em] text-gold-300/70 transition-colors hover:text-paper-50 sm:justify-end"
                        >
                          {img.license} <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

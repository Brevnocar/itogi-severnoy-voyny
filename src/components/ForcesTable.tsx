import { useState } from 'react';
import { motion } from 'framer-motion';
import { FORCE_ROWS } from '../data/content';
import { cx, Ref } from './ui';

function EraBadge({ children, tone }: { children: React.ReactNode; tone: 'ru' | 'se' }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.16em]',
        tone === 'ru' ? 'text-wine-600' : 'text-steel-600',
      )}
    >
      <span className={cx('size-1.5 rounded-full', tone === 'ru' ? 'bg-wine-600' : 'bg-steel-600')} aria-hidden="true" />
      {children}
    </span>
  );
}

export function ForcesTable() {
  const [period, setPeriod] = useState<'1700' | '1721'>('1700');

  return (
    <div>
      {/* Desktop / large tablet table */}
      <div className="hidden overflow-hidden border border-ink-950/15 lg:block">
        <table className="forces-table">
          <caption className="sr-only">
            Сравнение России и Швеции в 1700 и 1721 годах по шести линиям: армия, флот, экономика, дипломатия,
            управление и стратегическое положение.
          </caption>
          <thead>
            <tr className="bg-ink-950 text-paper-50">
              <th scope="col" className="w-[15%] px-5 py-4 align-bottom">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/80">Линия сравнения</span>
              </th>
              <th scope="colgroup" colSpan={2} className="border-l border-paper-100/12 px-5 py-3">
                <span className="font-display text-[1.35rem] font-semibold">К 1700 году</span>
                <span className="ml-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-paper-200/50">начало войны</span>
              </th>
              <th scope="colgroup" colSpan={2} className="border-l border-paper-100/12 bg-gold-400/[0.08] px-5 py-3">
                <span className="font-display text-[1.35rem] font-semibold text-gold-200">К 1721 году</span>
                <span className="ml-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-paper-200/50">итог войны</span>
              </th>
            </tr>
            <tr className="border-t border-paper-100/10 bg-ink-900 text-paper-50">
              <th scope="col" className="px-5 py-2.5" />
              {(['ru', 'se', 'ru', 'se'] as const).map((tone, i) => (
                <th
                  key={i}
                  scope="col"
                  className={cx(
                    'px-5 py-2.5 text-left font-mono text-[0.62rem] font-medium uppercase tracking-[0.17em]',
                    i >= 2 && 'bg-gold-400/[0.05]',
                    i === 2 && 'border-l border-paper-100/12',
                    tone === 'ru' ? 'text-gold-200' : 'text-steel-300',
                  )}
                >
                  {tone === 'ru' ? 'Россия' : 'Швеция'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FORCE_ROWS.map((row, idx) => (
              <tr key={row.criterion} className={cx('border-t border-ink-950/12 align-top', idx % 2 === 0 ? 'bg-paper-50/35' : 'bg-paper-50/10')}>
                <th scope="row" className="px-5 py-5 align-top">
                  <span className="block font-display text-[1.22rem] font-semibold leading-[1.12] text-ink-950">
                    {row.criterion}
                  </span>
                  <span className="mt-2 block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-900/38">
                    0{idx + 1} / 06
                  </span>
                </th>
                <td className="px-5 py-5 text-[0.84rem] leading-[1.62] text-ink-900/82">{row.russia1700}</td>
                <td className="px-5 py-5 text-[0.84rem] leading-[1.62] text-ink-900/82">{row.sweden1700}</td>
                <td className="border-l border-ink-950/10 bg-gold-400/[0.06] px-5 py-5 text-[0.84rem] leading-[1.62] text-ink-900/86">
                  {row.russia1721}
                </td>
                <td className="bg-gold-400/[0.03] px-5 py-5 text-[0.84rem] leading-[1.62] text-ink-900/82">{row.sweden1721}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile / tablet: period toggle + two columns */}
      <div className="lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-950/15 pb-4">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-900/55">Показать срез на</span>
          <div className="inline-flex border border-ink-950/20 bg-paper-50/50 p-1" role="group" aria-label="Выбор года для сравнения">
            {(['1700', '1721'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                aria-pressed={period === p}
                className={cx(
                  'relative px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] transition-colors',
                  period === p ? 'text-paper-50' : 'text-ink-900/65 hover:text-ink-950',
                )}
              >
                {period === p && (
                  <motion.span layoutId="forces-period-pill" className="absolute inset-0 bg-ink-950" transition={{ duration: 0.25 }} />
                )}
                <span className="relative">{p === '1700' ? '1700 · начало' : '1721 · итог'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2">
          {FORCE_ROWS.map((row, idx) => (
            <div key={row.criterion} className="border-b border-ink-950/12 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-display text-[1.4rem] font-semibold leading-tight text-ink-950">{row.criterion}</h4>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-900/35">0{idx + 1}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-4">
                <motion.div key={`${row.criterion}-ru-${period}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
                  <EraBadge tone="ru">Россия · {period}</EraBadge>
                  <p className="mt-2 border-l-2 border-wine-600/50 pl-3 text-[0.84rem] leading-[1.62] text-ink-900/82">
                    {period === '1700' ? row.russia1700 : row.russia1721}
                  </p>
                </motion.div>
                <motion.div key={`${row.criterion}-se-${period}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.04 }}>
                  <EraBadge tone="se">Швеция · {period}</EraBadge>
                  <p className="mt-2 border-l-2 border-steel-600/50 pl-3 text-[0.84rem] leading-[1.62] text-ink-900/82">
                    {period === '1700' ? row.sweden1700 : row.sweden1721}
                  </p>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.74rem] leading-relaxed text-ink-900/50">
          На узком экране таблица показана по периодам. На большом экране открываются сразу все четыре колонки.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-3 text-[0.76rem] leading-relaxed text-ink-900/55">
        <p className="max-w-3xl">
          Таблица сопоставляет качественные характеристики, а не «очки могущества». Оценка численности русской и
          шведской армий к 1708 г. (около 100 тыс. и до 110 тыс. человек соответственно) приводится по БРЭ и относится
          к разным по составу силам, включая гарнизоны и войска на других театрах.
        </p>
        <span className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ink-900/45">
          Источники: <Ref ids={['bre-war', 'bre-reforms', 'bre-navy']} />
        </span>
      </div>
    </div>
  );
}

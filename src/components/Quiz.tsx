import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, RefreshCw, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { imageUrl } from '../data/images';
import { Kicker, Reveal, cx } from './ui';

const LETTERS = ['А', 'Б', 'В', 'Г'];

function scoreVerdict(score: number): { title: string; text: string } {
  if (score >= 9) {
    return {
      title: 'Блестящий результат!',
      text: 'Вы уверенно ориентируетесь в событиях 1714–1721 годов: помните и ход сражений, и условия Ништадтского мира.',
    };
  }
  if (score >= 7) {
    return {
      title: 'Хороший результат',
      text: 'Основное содержание усвоено. Загляните в разбор ошибок — и можно двигаться дальше.',
    };
  }
  if (score >= 5) {
    return {
      title: 'Неплохо, но есть пробелы',
      text: 'Половина материала уже отложилась в памяти. Повторите разделы о схемах сражений и условиях договора.',
    };
  }
  return {
    title: 'Стоит повторить материал',
    text: 'Не расстраивайтесь: вернитесь к разделам I–IV, обратите внимание на даты и географию — и попробуйте снова.',
  };
}

export function Quiz() {
  const [answers, setAnswers] = useState<Array<number | null>>(() => QUIZ_QUESTIONS.map(() => null));
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const reduce = useReducedMotion();

  const total = QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[current];
  const picked = answers[current];
  const answered = picked !== null;
  const answeredCount = answers.filter((a) => a !== null).length;
  const score = answers.reduce<number>((acc, a, i) => acc + (a === QUIZ_QUESTIONS[i].correct ? 1 : 0), 0);

  const choose = (option: number) => {
    if (answers[current] !== null) return;
    setAnswers((prev) => prev.map((v, i) => (i === current ? option : v)));
  };

  const next = () => {
    if (!answered) return;
    if (current === total - 1) setFinished(true);
    else setCurrent((c) => Math.min(total - 1, c + 1));
  };

  const restart = () => {
    setAnswers(QUIZ_QUESTIONS.map(() => null));
    setCurrent(0);
    setFinished(false);
  };

  const progress = finished ? 100 : ((current + (answered ? 0.5 : 0)) / total) * 100;
  const verdict = scoreVerdict(score);
  const percent = Math.round((score / total) * 100);
  const ringCircumference = 2 * Math.PI * 52;

  return (
    <section id="quiz" className="paper-surface relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="grain-layer" />
      <div className="pointer-events-none absolute -right-10 top-10 select-none font-display text-[30vw] font-semibold italic leading-none text-wine-600/[0.04] lg:text-[22rem]" aria-hidden="true">
        ?
      </div>

      <div className="container-wide content-layer">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-4">
            <Reveal>
              <Kicker tone="wine">Проверка знаний</Kicker>
              <h2 className="mt-3 font-display text-[clamp(2.7rem,5.4vw,5rem)] font-semibold leading-[0.93] tracking-[-0.025em] text-ink-950">
                Проверь <span className="italic text-wine-600">себя</span>
              </h2>
              <p className="mt-5 max-w-md font-display text-[1.4rem] font-medium italic leading-[1.32] text-ink-900/80">
                Десять вопросов о Гангуте, Гренгаме, балансе сил и Ништадтском мире.
              </p>
              <p className="mt-4 max-w-md text-[0.92rem] leading-[1.74] text-ink-900/70">
                У каждого вопроса один правильный ответ из четырёх. После выбора вы сразу увидите пояснение — почему
                ответ верный или ошибочный. В конце — результат и разбор всех вопросов.
              </p>
            </Reveal>

            {/* Progress block */}
            <Reveal delay={0.06} className="mt-8 border border-ink-950/15 bg-paper-50/55 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-900/55">
                  {finished ? 'Тест завершён' : `Вопрос ${current + 1} из ${total}`}
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-wine-600">
                  {answeredCount} / {total} отвечено
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden bg-ink-950/12">
                <motion.div
                  className="h-full bg-gradient-to-r from-wine-600 to-gold-500"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-5 flex items-center gap-4">
                <div className="grid size-16 shrink-0 place-items-center rounded-full border border-wine-600/30 bg-ink-950 text-paper-50">
                  <img
                    src={imageUrl('gangut-medal', 480)}
                    alt="Медаль «На победу при Гангуте» 1714 года"
                    className="size-14 rounded-full object-cover p-1"
                    loading="lazy"
                  />
                </div>
                <p className="text-[0.8rem] leading-relaxed text-ink-900/62">
                  <strong className="font-semibold text-ink-950">Медаль «На победу при Гангуте»</strong>, 1714.
                  Надпись: «Прилежание и верность превосходит силно».
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-5 hidden lg:block">
              <p className="text-[0.78rem] leading-relaxed text-ink-900/50">
                Тест составлен по тексту этого сайта. Вопросы о датах, географии, тактике и условиях договора.
              </p>
            </Reveal>
          </div>

          {/* Right column: quiz card / results */}
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <div className="paper-frame relative min-h-[31rem] overflow-hidden p-5 sm:p-8 lg:p-10">
                <AnimatePresence mode="wait" initial={false}>
                  {!finished ? (
                    <motion.div
                      key={`q-${current}`}
                      initial={reduce ? false : { opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? undefined : { opacity: 0, x: -16 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-display text-[2.2rem] font-medium leading-none text-wine-600/55">
                          {String(current + 1).padStart(2, '0')}
                          <span className="ml-1 font-body text-[0.72rem] font-medium text-ink-900/40">/ {total}</span>
                        </span>
                        <span className="border border-ink-950/18 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ink-900/65">
                          {q.topic}
                        </span>
                      </div>

                      <h3 id="quiz-question" className="mt-5 font-display text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.1] text-ink-950">
                        {q.question}
                      </h3>

                      <div className="mt-7 grid gap-2.5" role="group" aria-labelledby="quiz-question">
                        {q.options.map((opt, i) => {
                          const isCorrect = i === q.correct;
                          const isPicked = picked === i;
                          const showCorrect = answered && isCorrect;
                          const showWrong = answered && isPicked && !isCorrect;
                          return (
                            <button
                              key={opt}
                              type="button"
                              data-testid={`quiz-option-${i}`}
                              onClick={() => choose(i)}
                              disabled={answered}
                              aria-pressed={isPicked}
                              className={cx(
                                'group flex w-full items-start gap-4 border px-4 py-3.5 text-left transition-all duration-200 sm:px-5 sm:py-4',
                                !answered && 'border-ink-950/16 bg-paper-50/45 hover:border-wine-600/55 hover:bg-paper-50',
                                answered && !showCorrect && !showWrong && 'border-ink-950/10 bg-paper-50/25 text-ink-900/45',
                                showCorrect && 'border-wine-600/65 bg-wine-600/[0.075] text-ink-950',
                                showWrong && 'border-ink-950/45 bg-ink-950/[0.055] text-ink-950',
                              )}
                            >
                              <span
                                className={cx(
                                  'grid size-7 shrink-0 place-items-center border font-mono text-[0.66rem] font-medium',
                                  !answered && 'border-ink-950/25 text-ink-900/70 group-hover:border-wine-600 group-hover:text-wine-600',
                                  answered && !showCorrect && !showWrong && 'border-ink-950/12 text-ink-900/35',
                                  showCorrect && 'border-wine-600 bg-wine-600 text-paper-50',
                                  showWrong && 'border-ink-950 bg-ink-950 text-paper-50',
                                )}
                              >
                                {showCorrect ? <Check className="size-3.5" aria-hidden="true" /> : showWrong ? <X className="size-3.5" aria-hidden="true" /> : LETTERS[i]}
                              </span>
                              <span className="pt-0.5 text-[0.94rem] leading-[1.55] sm:text-[0.98rem]">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div aria-live="polite" className="mt-5">
                        {answered && (
                          <motion.div
                            initial={reduce ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={cx(
                              'border-l-[3px] px-4 py-4 sm:px-5',
                              picked === q.correct ? 'border-wine-600 bg-wine-600/[0.055]' : 'border-ink-950/55 bg-ink-950/[0.045]',
                            )}
                          >
                            <p className={cx('font-mono text-[0.6rem] uppercase tracking-[0.17em]', picked === q.correct ? 'text-wine-700' : 'text-ink-900/65')}>
                              {picked === q.correct ? 'Верно' : 'Не совсем'}
                            </p>
                            <p className="mt-1.5 text-[0.9rem] leading-[1.7] text-ink-900/82">{q.explanation}</p>
                          </motion.div>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-950/12 pt-5">
                        <span className="text-[0.78rem] text-ink-900/48">
                          {answered ? 'Можно переходить к следующему вопросу' : 'Выберите один из вариантов ответа'}
                        </span>
                        <button
                          type="button"
                          data-testid="quiz-next"
                          onClick={next}
                          disabled={!answered}
                          className={cx(
                            'inline-flex items-center gap-2.5 px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] transition-all',
                            answered
                              ? 'bg-wine-600 text-paper-50 hover:bg-wine-500'
                              : 'cursor-not-allowed border border-ink-950/15 text-ink-900/30',
                          )}
                        >
                          {current === total - 1 ? 'Показать результат' : 'Следующий вопрос'}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="grid items-center gap-7 border-b border-ink-950/14 pb-7 sm:grid-cols-[auto_1fr] sm:gap-9">
                        <div className="relative mx-auto size-36 sm:mx-0">
                          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(7,26,39,0.12)" strokeWidth="8" />
                            <motion.circle
                              cx="60"
                              cy="60"
                              r="52"
                              fill="none"
                              stroke="#6d1c29"
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={ringCircumference}
                              initial={reduce ? false : { strokeDashoffset: ringCircumference }}
                              animate={{ strokeDashoffset: ringCircumference * (1 - score / total) }}
                              transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                            />
                          </svg>
                          <div className="absolute inset-0 grid place-items-center text-center">
                            <div>
                              <span className="block font-display text-[2.8rem] font-semibold leading-none text-ink-950">
                                {score}
                                <span className="text-[1.5rem] text-ink-900/40">/{total}</span>
                              </span>
                              <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-ink-900/50">{percent}%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Kicker tone="wine">Результат теста</Kicker>
                          <h3 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.02] text-ink-950">
                            {verdict.title}
                          </h3>
                          <p className="mt-3 max-w-xl text-[0.93rem] leading-[1.72] text-ink-900/75">{verdict.text}</p>
                          <div className="mt-5 flex flex-wrap gap-3">
                            <button
                              type="button"
                              data-testid="quiz-restart"
                              onClick={restart}
                              className="inline-flex items-center gap-2.5 bg-ink-950 px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.17em] text-paper-50 transition-colors hover:bg-ink-800"
                            >
                              <RefreshCw className="size-3.5" aria-hidden="true" /> Пройти заново
                            </button>
                            <a href="#gangut" className="inline-flex items-center gap-2 border border-ink-950/20 px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.17em] text-ink-900/75 transition-colors hover:border-wine-600 hover:text-wine-600">
                              Повторить разделы
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-900/50">Разбор всех вопросов</p>
                        <ol className="mt-3 divide-y divide-ink-950/10 border-y border-ink-950/12">
                          {QUIZ_QUESTIONS.map((item, i) => {
                            const userAnswer = answers[i];
                            const ok = userAnswer === item.correct;
                            return (
                              <li key={item.id} className="grid grid-cols-[2.2rem_1fr] gap-3 py-4 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-4">
                                <span className={cx('grid size-7 place-items-center rounded-full border font-mono text-[0.62rem]', ok ? 'border-wine-600 bg-wine-600 text-paper-50' : 'border-ink-950/45 text-ink-900/65')}>
                                  {ok ? <Check className="size-3.5" aria-hidden="true" /> : <X className="size-3.5" aria-hidden="true" />}
                                </span>
                                <div>
                                  <p className="text-[0.9rem] font-medium leading-snug text-ink-950">{item.question}</p>
                                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-900/66">
                                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-wine-600/85">Верно: </span>
                                    {item.options[item.correct]}
                                  </p>
                                  {!ok && userAnswer !== null && (
                                    <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-900/55">
                                      Ваш ответ: {item.options[userAnswer]}
                                    </p>
                                  )}
                                </div>
                                <span className="col-start-2 font-mono text-[0.55rem] uppercase tracking-[0.13em] text-ink-900/40 sm:col-start-auto sm:pt-1">
                                  {item.topic}
                                </span>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

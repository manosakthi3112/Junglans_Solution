import React, { useEffect, useState } from 'react';

// Made-up figures for a small café. The page says so.
const questions = [
  {
    ask: 'Which day is busiest?',
    sql: 'SELECT day, COUNT(*) FROM orders GROUP BY day',
    answer: 'Saturday, with 96 orders.',
    rows: [['Mon', 41], ['Tue', 38], ['Wed', 47], ['Thu', 52], ['Fri', 74], ['Sat', 96], ['Sun', 83]]
  },
  {
    ask: 'What sells best?',
    sql: 'SELECT item, SUM(quantity) FROM sales GROUP BY item',
    answer: 'Filter coffee, with 312 sold.',
    rows: [['Coffee', 312], ['Tea', 245], ['Dosa', 198], ['Vada', 164], ['Juice', 87]]
  },
  {
    ask: 'Are we growing?',
    sql: 'SELECT month, COUNT(*) FROM orders GROUP BY month',
    answer: 'Yes. Orders rose from 1,120 in July to 1,690 in December.',
    rows: [['Jul', 1120], ['Aug', 1185], ['Sep', 1240], ['Oct', 1410], ['Nov', 1525], ['Dec', 1690]]
  }
];

export default function AskDataDemo() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(questions[0].sql.length);
  const q = questions[active];
  const done = typed >= q.sql.length;
  const top = Math.max(...q.rows.map((r) => r[1]));

  useEffect(() => {
    if (done) return undefined;
    const timer = setTimeout(() => setTyped((n) => n + 2), 22);
    return () => clearTimeout(timer);
  }, [typed, done]);

  const ask = (i) => {
    setActive(i);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTyped(still ? questions[i].sql.length : 0);
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Choose a question">
        {questions.map((item, i) => (
          <button
            key={item.ask}
            type="button"
            aria-pressed={i === active}
            onClick={() => ask(i)}
            className={`press min-h-12 px-5 rounded-full text-base font-medium cursor-pointer ${
              i === active ? 'bg-primary-deep text-white' : 'bg-surface-card text-primary-deep hover:bg-surface-strong'
            }`}
          >
            {item.ask}
          </button>
        ))}
      </div>

      <p aria-hidden="true" className="mt-8 font-mono text-sm text-muted min-h-11 sm:min-h-6 break-words">
        {q.sql.slice(0, typed)}
        {!done && <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-primary" />}
      </p>

      <div role="img" aria-label={q.rows.map(([k, v]) => `${k}: ${v}`).join(', ')} className="mt-4 h-60 sm:h-80 flex items-end gap-2 sm:gap-4">
        {q.rows.map(([name, value], i) => (
          <div key={`${active}-${name}`} className="flex-1 min-w-0 h-full flex flex-col justify-end text-center">
            <span className={`text-sm font-medium text-ink transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>{value.toLocaleString('en-IN')}</span>
            <div
              className={`mt-1.5 rounded-t-lg origin-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${value === top ? 'bg-primary-deep' : 'bg-hairline'}`}
              style={{ height: `${(value / top) * 76}%`, transform: done ? 'scaleY(1)' : 'scaleY(0)', transitionDelay: `${i * 45}ms` }}
            />
            <span className="mt-2 text-sm text-body truncate">{name}</span>
          </div>
        ))}
      </div>

      <p role="status" className="mt-6 text-xl sm:text-2xl font-heading text-ink min-h-16 sm:min-h-8">{done ? q.answer : ''}</p>
    </div>
  );
}

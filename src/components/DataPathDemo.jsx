import React, { useEffect, useRef, useState } from 'react';
import { pillClass } from './ServiceLayout';

const options = [
  { name: 'Hosted AI service', place: 'The AI provider', data: 'To the AI provider, under its terms', internet: 'Always needed', cost: 'Low to start, then charged by use', fit: 'Trying an idea, or data that isn’t sensitive' },
  { name: 'Your private cloud', place: 'Your cloud account', data: 'Stays in your cloud account', internet: 'Needed to reach your cloud', cost: 'Monthly cost for GPU servers', fit: 'Teams that already work in the cloud' },
  { name: 'Your own servers', place: null, data: 'Stays inside your building or network', internet: 'Not needed once installed', cost: 'Hardware up front, then steadier costs', fit: 'Sensitive data or strict internal rules' }
];

const rows = [
  ['data', 'Where your data goes'],
  ['internet', 'Internet connection'],
  ['cost', 'Cost'],
  ['fit', 'Best for']
];

const node = 'rounded-2xl px-5 py-4 text-base sm:text-lg font-semibold text-center';

export default function DataPathDemo() {
  const [picked, setPicked] = useState(2);
  const [asked, setAsked] = useState(0);
  const area = useRef(null);
  const team = useRef(null);
  const model = useRef(null);
  const dot = useRef(null);
  const option = options[picked];

  // The dot travels from your team to wherever the AI runs, waits, and comes back.
  useEffect(() => {
    if (!asked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const base = area.current.getBoundingClientRect();
    const at = (el) => {
      const b = el.getBoundingClientRect();
      return `translate(${b.left - base.left + b.width / 2 - 10}px, ${b.top - base.top - 10}px)`;
    };
    const from = at(team.current);
    const to = at(model.current);
    const trip = dot.current.animate(
      [
        { transform: from, opacity: 0 },
        { transform: from, opacity: 1, offset: 0.08, easing: 'ease-in-out' },
        { transform: to, opacity: 1, offset: 0.45 },
        { transform: to, opacity: 1, offset: 0.55, easing: 'ease-in-out' },
        { transform: from, opacity: 1, offset: 0.92 },
        { transform: from, opacity: 0 }
      ],
      { duration: 2400 }
    );
    return () => trip.cancel();
  }, [asked, picked]);

  const pick = (i) => {
    setPicked(i);
    setAsked(asked + 1);
  };

  const ai = <p ref={model} className={`${node} bg-primary-deep text-white`}>AI model</p>;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-9">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose where the AI runs">
        {options.map((o, i) => (
          <button key={o.name} type="button" aria-pressed={picked === i} onClick={() => pick(i)} className={pillClass(picked === i)}>{o.name}</button>
        ))}
      </div>

      <div ref={area} className="relative mt-8 grid sm:grid-cols-2 gap-4">
        <div className="rounded-3xl border-2 border-primary-deep p-5 sm:min-h-64 flex flex-col">
          <p className="text-base font-medium text-primary-deep">Your building</p>
          <div className="mt-5 flex-1 flex flex-col justify-around gap-6">
            <p ref={team} className={`${node} bg-surface-strong text-ink`}>Your team</p>
            {!option.place && ai}
          </div>
        </div>
        <div className="rounded-3xl border-2 border-dashed border-hairline p-5 sm:min-h-64 flex flex-col">
          <p className="text-base font-medium text-muted">{option.place || 'Outside'}</p>
          <div className="mt-5 flex-1 flex flex-col justify-center">
            {option.place ? ai : <p className="py-4 text-center text-base text-muted">Nothing is sent here</p>}
          </div>
        </div>
        <span ref={dot} aria-hidden="true" className="absolute left-0 top-0 w-5 h-5 rounded-full bg-[#34D399] ring-4 ring-white opacity-0 pointer-events-none" />
      </div>

      <button type="button" onClick={() => setAsked(asked + 1)} className="btn btn-secondary mt-5">Send a question</button>

      <dl aria-live="polite" className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
        {rows.map(([key, label]) => (
          <div key={key} className="sm:min-h-20">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-lg font-medium text-ink leading-snug">{option[key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

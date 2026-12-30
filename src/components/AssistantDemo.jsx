import React, { useEffect, useState } from 'react';
import { pillClass } from './ServiceLayout';

// A scripted example: no AI model is called and nothing is sent.
const requests = [
  {
    name: 'Move a delivery',
    message: 'Can you bring my order on Friday instead?',
    steps: ['Found order 1042, due on Wednesday', 'Checked Friday: there’s a free slot'],
    ask: 'Move it to Friday and tell the customer?',
    yes: 'Moved to Friday, and the customer has been told.'
  },
  {
    name: 'Refund an order',
    message: 'My lamp arrived with a cracked base. Can I have my money back?',
    steps: ['Found order 1037, paid ₹1,850', 'Read the refund rules: damaged items qualify'],
    ask: 'Refund ₹1,850?',
    yes: '₹1,850 refunded, and the customer has been told.'
  },
  {
    name: 'Answer a question',
    message: 'Are you open on Sundays?',
    steps: ['Found the answer on your opening hours page'],
    yes: 'Replied: “Yes, from 10 am to 4 pm.” Simple answers don’t need your approval.'
  }
];

export default function AssistantDemo() {
  const [picked, setPicked] = useState(0);
  const [shown, setShown] = useState(requests[0].steps.length);
  const [choice, setChoice] = useState(null);

  const request = requests[picked];
  const finished = shown >= request.steps.length;

  useEffect(() => {
    if (finished) return undefined;
    const timer = setTimeout(() => setShown(shown + 1), 800);
    return () => clearTimeout(timer);
  }, [finished, shown, picked]);

  const pick = (i) => {
    setPicked(i);
    setShown(0);
    setChoice(null);
  };

  let result = '';
  if (finished && (!request.ask || choice === 'yes')) result = request.yes;
  if (choice === 'no') result = 'Nothing was changed. It’s back with your team.';

  return (
    <figure>
      <div className="bg-white rounded-3xl p-5 sm:p-9">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a customer message">
          {requests.map((r, i) => (
            <button key={r.name} type="button" aria-pressed={picked === i} onClick={() => pick(i)} className={pillClass(picked === i)}>{r.name}</button>
          ))}
        </div>

        <div className="mt-8 sm:min-h-[21rem]">
          <p className="w-fit max-w-md rounded-3xl rounded-bl-md bg-surface-card px-5 py-4 text-lg text-ink leading-snug">
            <span className="sr-only">Customer: </span>{request.message}
          </p>
          <ul className="mt-6 space-y-3">
            {request.steps.slice(0, shown).map((step) => (
              <li key={step} className="demo-in flex gap-3 text-base sm:text-lg text-body">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 w-5 h-5 flex-shrink-0 text-primary-deep" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>
                {step}
              </li>
            ))}
            {!finished && <li className="text-base sm:text-lg text-muted">Working on it…</li>}
          </ul>

          {finished && request.ask && !choice && (
            <div className="demo-in mt-7">
              <p className="font-heading text-2xl sm:text-3xl leading-[1.15] text-ink">{request.ask}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={() => setChoice('yes')} className="btn btn-primary">Approve</button>
                <button type="button" onClick={() => setChoice('no')} className="btn btn-secondary">Don’t do it</button>
              </div>
            </div>
          )}
          <p role="status" className={result ? 'demo-in mt-7 font-heading text-2xl sm:text-3xl leading-[1.15] text-primary-deep' : ''}>{result}</p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">A scripted example with made-up orders.</figcaption>
    </figure>
  );
}

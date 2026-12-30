import React, { useState } from 'react';

const START = [
  { id: 1, text: 'Visited the Pollachi site', synced: true },
  { id: 2, text: 'Customer asked for a new quote', synced: true }
];

// A simplified illustration held in memory: nothing here is stored or sent.
export default function OfflineDemo() {
  const [online, setOnline] = useState(true);
  const [notes, setNotes] = useState(START);
  const [text, setText] = useState('');

  const waiting = notes.filter((n) => !n.synced).length;

  const toggle = () => {
    const next = !online;
    setOnline(next);
    if (next) setNotes(notes.map((n) => ({ ...n, synced: true })));
  };

  const add = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setNotes([...notes, { id: notes.length + 1, text: value, synced: online }].slice(-5));
    setText('');
  };

  return (
    <figure>
      <div className="bg-white rounded-3xl p-5 sm:p-9">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-hairline">
          <span id="offline-demo-label" className="font-heading text-2xl sm:text-3xl text-ink">Internet {online ? 'on' : 'off'}</span>
          <button
            type="button"
            role="switch"
            aria-checked={online}
            aria-label="Internet connection"
            onClick={toggle}
            className={`relative w-16 h-9 rounded-full cursor-pointer transition-colors ${online ? 'bg-primary-deep' : 'bg-muted-soft'}`}
          >
            <span className={`absolute top-1 left-1 w-7 h-7 rounded-full bg-white transition-transform ${online ? 'translate-x-7' : ''}`} />
          </button>
        </div>
        <ul>
          {notes.map((n) => (
            <li key={n.id} className="flex items-baseline justify-between gap-4 py-3 border-b border-hairline-soft text-base">
              <span className="text-ink break-words min-w-0">{n.text}</span>
              <span className={`flex-shrink-0 text-sm font-medium ${n.synced ? 'text-primary-deep' : 'text-muted'}`}>{n.synced ? 'Synced' : 'Waiting to sync'}</span>
            </li>
          ))}
        </ul>
        <form onSubmit={add} className="mt-5 flex gap-3">
          <input
            type="text"
            aria-label="New note"
            placeholder="Add a note"
            maxLength={60}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="editorial-input flex-1 min-w-0 h-12 px-3.5 text-base"
          />
          <button type="submit" className="btn btn-secondary btn-compact">Add</button>
        </form>
        <p role="status" className="mt-4 text-sm text-muted">
          {online ? 'All notes are up to date.' : `You’re offline and can still add notes. ${waiting} waiting to sync.`}
        </p>
      </div>
      <figcaption className="mt-3 text-sm text-muted">A simplified demo. Switch the internet off, add a note, then switch it back on.</figcaption>
    </figure>
  );
}

import React, { useState } from 'react';

export default function PackageCodeSnippet({ tabs, label }) {
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState('');
  const current = tabs[active] || tabs[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed');
    }
    setTimeout(() => setStatus(''), 2000);
  };

  return (
    <div className="min-w-0 rounded-xl border border-hairline bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-hairline bg-surface-card px-3 py-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={label}>
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => { setActive(i); setStatus(''); }}
              className={`h-10 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                i === active ? 'bg-primary-deep text-white' : 'text-body hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} className="flex-shrink-0 self-start h-10 px-3 rounded-md text-sm font-medium text-primary-deep hover:bg-white cursor-pointer">
          <span aria-live="polite">{status || 'Copy'}</span>
        </button>
      </div>
      <pre tabIndex={0} aria-label={current.filename || `${current.label} code`} className="m-0 overflow-x-auto p-4 sm:p-6 font-mono text-sm leading-relaxed text-ink"><code>{current.code}</code></pre>
    </div>
  );
}

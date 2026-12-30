import React from 'react';

export default function FaqSection({ items, heading = 'Frequently asked questions', intro }) {
  return (
    <section id="faq" className="grid lg:grid-cols-12 gap-8 lg:gap-12 py-12 sm:py-16">
      <div className="lg:col-span-4">
        <h2 className="text-3xl sm:text-4xl leading-[1.1] text-ink">{heading}</h2>
        {intro && <p className="mt-4 text-base text-body leading-relaxed max-w-md">{intro}</p>}
      </div>
      <div className="lg:col-span-8 border-t border-hairline">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-hairline">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-6 py-5 text-base sm:text-lg font-medium text-ink hover:text-primary-deep transition-colors">
              <span>{item.q}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="flex-shrink-0 text-primary-deep transition-transform duration-200 group-open:rotate-45">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </summary>
            <p className="pb-6 pr-10 text-base text-body leading-relaxed max-w-2xl">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

import React from 'react';

export default function FaqSection({ items, heading = 'Frequently Asked Questions', intro }) {
  return (
    <section className="rounded-xl p-6 sm:p-8 md:p-10 mb-10 sm:mb-14 bg-white border border-[#A7F3D0] shadow-sm">
      <div className="font-mono text-xs text-[#059669] mb-2 font-medium uppercase tracking-widest">
        FAQ // KNOWLEDGE BASE
      </div>
      <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c] mb-3 tracking-[-0.02em]">
        {heading}
      </h2>
      {intro && (
        <p className="font-body text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed mb-6">
          {intro}
        </p>
      )}
      <div className="space-y-3">
        {items.map((item, idx) => (
          <details
            key={idx}
            className="group bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl overflow-hidden"
            open={idx === 0}
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-body font-medium text-sm sm:text-base text-[#08090c] hover:text-[#059669] transition">
              <span>{item.q}</span>
              <span className="text-[#10B981] font-mono text-lg transition-transform group-open:rotate-45 flex-shrink-0">+</span>
            </summary>
            <p className="px-5 pb-5 font-body text-sm text-slate-600 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

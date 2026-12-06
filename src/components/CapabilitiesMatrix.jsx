import React, { useState } from 'react';
import { allCapabilitiesList } from '../data/packagesData';

export default function CapabilitiesMatrix() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const totalCapabilities = allCapabilitiesList.reduce((acc, cat) => acc + cat.count, 0);

  const filteredCategories = allCapabilitiesList
    .map((cat) => {
      const matchesCategory = activeCategory === 'all' || cat.category === activeCategory;
      if (!matchesCategory) return null;

      const filteredItems = cat.items.filter((item) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      });

      if (filteredItems.length === 0) return null;

      return { ...cat, items: filteredItems };
    })
    .filter(Boolean);

  return (
    <div className="rounded-xl border border-[#A7F3D0] bg-white p-5 sm:p-8 text-left my-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#A7F3D0]/60 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="font-mono text-xs text-[#059669] font-medium uppercase tracking-wider">
              104 Built-in Capabilities
            </span>
          </div>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl text-[#08090c]">
            Junglans Trail Capabilities Taxonomy
          </h3>
          <p className="font-body text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            A comprehensive, modular suite of analytics, heatmap, telemetry, and diagnostic features running directly in your SQLite engine with zero third-party cloud dependence.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-2.5 rounded-xl text-center">
            <div className="font-heading font-normal text-2xl text-[#059669]">{totalCapabilities}</div>
            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Total Features</div>
          </div>
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-2.5 rounded-xl text-center">
            <div className="font-heading font-normal text-2xl text-[#10B981]">10</div>
            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Categories</div>
          </div>
        </div>
      </div>

      <div className="my-6 space-y-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search across all 104 capabilities (e.g. 'rage clicks', 'heatmap', 'LCP', 'GDPR', 'revenue')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full editorial-input text-xs sm:text-sm py-3 pl-10 pr-4 font-body placeholder:text-slate-400"
          />
          <svg
            className="absolute left-3.5 top-3.5 text-slate-400"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-[#08090c] font-mono"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 rounded-lg font-body text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
              activeCategory === 'all'
                ? 'bg-[#10B981] text-white border-[#10B981]'
                : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] hover:bg-[#D1FAE5]'
            }`}
          >
            <span>All Categories</span>
            <span className="text-[10px] opacity-80">({totalCapabilities})</span>
          </button>

          {allCapabilitiesList.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`px-3 py-2 rounded-lg font-body text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                activeCategory === cat.category
                  ? 'bg-[#10B981] text-white border-[#10B981]'
                  : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] hover:bg-[#D1FAE5]'
              }`}
            >
              <span>{cat.category}</span>
              <span className="text-[10px] opacity-80">({cat.count})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filteredCategories.length === 0 ? (
          <div className="p-8 text-center bg-[#F4FBF7] rounded-xl border border-dashed border-[#A7F3D0]">
            <p className="text-slate-500 text-sm font-mono">
              No capabilities found matching &quot;{searchQuery}&quot;. Try searching for another term.
            </p>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div key={cat.category} className="p-5 sm:p-6 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]/80">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-[#A7F3D0]/60 gap-2">
                <div>
                  <h4 className="font-body font-medium text-lg text-[#08090c] flex items-center gap-2">
                    <span>{cat.category}</span>
                    <span className="font-mono text-xs text-[#059669] bg-white px-2.5 py-0.5 rounded-full border border-[#A7F3D0] font-medium">
                      {cat.count} features
                    </span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-body">{cat.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-white border border-[#A7F3D0]/70 hover:border-[#10B981] transition-all group"
                  >
                    <div className="font-body font-medium text-xs text-[#08090c] group-hover:text-[#059669] transition flex items-center justify-between mb-1">
                      <span>{item.name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-body">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

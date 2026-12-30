import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

export default function ProductComparisonMatrix() {
  const [ids, setIds] = useState(['project-0', 'project-2']);

  return (
    <section className="py-10 sm:py-14">
      <h2 className="text-3xl sm:text-4xl leading-[1.1] text-ink">Compare two products</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-12">
        {ids.map((id, slot) => {
          const product = projectsData.find((p) => p.id === id);
          return (
            <div key={slot}>
              <label htmlFor={`compare-${slot}`} className="block text-sm font-medium text-ink mb-1.5">
                {slot === 0 ? 'First product' : 'Second product'}
              </label>
              <select
                id={`compare-${slot}`}
                value={id}
                onChange={(e) => setIds(ids.map((v, i) => (i === slot ? e.target.value : v)))}
                className="editorial-input w-full h-12 px-3.5 text-base"
              >
                {projectsData.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <p className="mt-5 text-base text-body leading-relaxed">{product.summary}</p>
              <ul className="mt-5 border-t border-hairline">
                {product.highlights.map((h) => (
                  <li key={h} className="border-b border-hairline py-3 text-base text-ink">{h}</li>
                ))}
              </ul>
              <Link to={`/product/${product.slug}`} className="btn btn-secondary mt-6">View {product.name}</Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

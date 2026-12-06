import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

export default function ProductComparisonMatrix() {
  const [project1Id, setProject1Id] = useState('project-0');
  const [project2Id, setProject2Id] = useState('project-2');

  const project1 = projectsData.find((p) => p.id === project1Id) || projectsData[0];
  const project2 = projectsData.find((p) => p.id === project2Id) || projectsData[2];

  return (
    <div className="rounded-xl p-6 sm:p-8 md:p-10 bg-white border border-[#A7F3D0] my-10 sm:my-16 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="font-mono text-xs text-[#059669] font-medium uppercase tracking-widest">
            INTERACTIVE COMPARISON ENGINE
          </div>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl text-[#08090c] mt-1">
            Side-by-Side Solution Comparison
          </h3>
        </div>
        <div className="font-mono text-xs text-[#059669] bg-[#ECFDF5] px-3.5 py-1.5 rounded-full border border-[#A7F3D0] font-medium w-fit">
          20 SOLUTIONS COMPARATOR
        </div>
      </div>

      {/* Select Pickers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div>
          <label className="block font-mono text-xs font-medium text-slate-700 mb-2">Select First Solution:</label>
          <select
            value={project1Id}
            onChange={(e) => setProject1Id(e.target.value)}
            className="w-full editorial-input px-4 py-2.5 h-10 text-xs font-mono font-medium text-[#08090c]"
          >
            {projectsData.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.badge})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-mono text-xs font-medium text-slate-700 mb-2">Select Second Solution:</label>
          <select
            value={project2Id}
            onChange={(e) => setProject2Id(e.target.value)}
            className="w-full editorial-input px-4 py-2.5 h-10 text-xs font-mono font-medium text-[#08090c]"
          >
            {projectsData.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.badge})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
        {[project1, project2].map((proj, idx) => (
          <div key={proj.id + '-' + idx} className="p-5 sm:p-6 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0] space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                  style={{ backgroundColor: proj.color }}
                  dangerouslySetInnerHTML={{ __html: proj.iconSvg }}
                />
                <div>
                  <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                    {proj.badge}
                  </span>
                  <div className="font-body text-lg sm:text-xl font-medium text-[#08090c] mt-1">{proj.name}</div>
                </div>
              </div>

              <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed">{proj.summary}</p>

              <div className="space-y-2 border-t border-[#A7F3D0]/60 pt-4">
                <div className="text-slate-500 font-medium">KEY METRICS:</div>
                {proj.metrics.map((m, i) => (
                  <div key={i} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="truncate mr-2 text-slate-700">{m.label}:</span>
                    <span className="font-medium text-[#059669] flex-shrink-0">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to={`/project/${proj.id}`}
              className="block font-body text-center bg-[#10B981] hover:bg-[#059669] text-white py-2.5 rounded-lg font-medium transition"
            >
              Open {proj.name} Page →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

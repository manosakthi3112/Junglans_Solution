import React, { useState } from 'react';

export default function EnterpriseCalculator() {
  const [workforceSize, setWorkforceSize] = useState(580);
  const [selectedSuite, setSelectedSuite] = useState('full-suite');

  const multiplier = selectedSuite === 'full-suite' ? 24.5 : 12.0;
  const hoursSavedPerYear = Math.round(workforceSize * multiplier * 12);
  const calculateRupees = (hoursSavedPerYear * 75).toLocaleString('en-IN');

  return (
    <div className="rounded-xl p-6 sm:p-8 md:p-12 bg-white border border-[#A7F3D0] my-10 sm:my-16 shadow-sm">
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest">
          INTERACTIVE ENTERPRISE CALCULATOR
        </div>
        <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c] tracking-[-0.02em]">
          Calculate Enterprise Productivity Savings
        </h2>
        <p className="font-body text-sm sm:text-base text-slate-600 mt-2">
          See how deploying Junglans Solutions tools transforms enterprise productivity across 20 software applications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex justify-between font-mono text-xs font-medium text-slate-700 mb-2">
              <span>Workforce / Team Size:</span>
              <span className="text-[#059669]">{workforceSize} Team Members</span>
            </div>
            <input
              type="range"
              min="10"
              max="2000"
              step="10"
              value={workforceSize}
              onChange={(e) => setWorkforceSize(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#10B981]"
            />
          </div>

          <div>
            <div className="font-mono text-xs font-medium text-slate-700 mb-2">Select Solution Bundle:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-xs sm:text-sm">
              <button
                onClick={() => setSelectedSuite('full-suite')}
                className={`p-3 rounded-lg border text-center font-medium cursor-pointer transition ${
                  selectedSuite === 'full-suite'
                    ? 'bg-[#10B981] text-white border-[#10B981]'
                    : 'bg-[#F4FBF7] text-[#08090c] border-[#A7F3D0] hover:bg-[#ECFDF5]'
                }`}
              >
                All 20 Solutions Suite
              </button>
              <button
                onClick={() => setSelectedSuite('flagship-suite')}
                className={`p-3 rounded-lg border text-center font-medium cursor-pointer transition ${
                  selectedSuite === 'flagship-suite'
                    ? 'bg-[#10B981] text-white border-[#10B981]'
                    : 'bg-[#F4FBF7] text-[#08090c] border-[#A7F3D0] hover:bg-[#ECFDF5]'
                }`}
              >
                Main 5 Flagships
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 bg-[#ECFDF5] rounded-xl border border-[#A7F3D0] text-center">
            <div className="font-mono text-[10px] text-[#059669] font-medium uppercase mb-2 tracking-wider">
              ANNUAL HOURS SAVED
            </div>
            <div className="font-heading text-3xl sm:text-4xl font-normal text-[#08090c]">
              {hoursSavedPerYear.toLocaleString('en-IN')} hrs
            </div>
          </div>
          <div className="p-6 bg-[#ECFDF5] rounded-xl border border-[#A7F3D0] text-center">
            <div className="font-mono text-[10px] text-[#059669] font-medium uppercase mb-2 tracking-wider">
              ANNUAL VALUE GENERATED
            </div>
            <div className="font-heading text-3xl sm:text-4xl font-normal text-[#059669] break-all sm:break-normal">
              ₹{calculateRupees}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

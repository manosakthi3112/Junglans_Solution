import React, { useState } from 'react';

export default function InteractiveTerminal() {
  const [activeCommand, setActiveCommand] = useState('scan');
  const [terminalOutput, setTerminalOutput] = useState([
    'JUNGLANS_CLI v4.2.0 // ENTERPRISE INFRASTRUCTURE TOOL',
    'Type or click a command below to simulate enterprise tools:',
    '-------------------------------------------------------'
  ]);
  const [isRunning, setIsRunning] = useState(false);

  const runCommand = (cmdKey) => {
    setActiveCommand(cmdKey);
    setIsRunning(true);

    let newLogs = [];
    if (cmdKey === 'scan') {
      newLogs = [
        '$ junglans scan --all-projects',
        '-> Initializing local repository scanner...',
        '-> Scanned 20 project repositories (120 feature modules verified).',
        '-> Duplicate Code Detected: 0% (Fully Refactored)',
        '-> Health Index: 99.8% | Telemetry Risk: 0.00%',
        '✔ COMPLETE: All 20 projects verified in 0.42 seconds.'
      ];
    } else if (cmdKey === 'sidecar') {
      newLogs = [
        '$ junglans sidecar --audit-lineage',
        '-> Connecting to local version control sidecar (jung PyPI)...',
        '-> 1,420 AI prompts matched to resulting commit diffs.',
        '-> Human vs AI Attribution Ratio: 42% Human / 58% AI Assisted.',
        '-> Total Token Expenditure Logged: ₹350',
        '✔ ATTRIBUTION AUDIT PASSED: 100% commit traceability.'
      ];
    } else if (cmdKey === 'ide') {
      newLogs = [
        '$ junglans ide --orchestrate-agents',
        '-> Launching 4-stage multi-agent developer pipeline...',
        '-> Stage 1 [Understanding]: Scope verified.',
        '-> Stage 2 [Decomposer]: Feature split into 3 atomic modules.',
        '-> Stage 3 [Optimizer]: Execution path performance optimized.',
        '-> Stage 4 [Coder]: Code patch generated & waiting for human review.',
        '✔ ORCHESTRATION COMPLETE: Feature ready for 1-click apply.'
      ];
    } else if (cmdKey === 'talktodb') {
      newLogs = [
        '$ junglans talktodb --execute "Show Q3 enterprise revenue"',
        '-> Parsing natural language voice/text query...',
        '-> SQL Guardrail Check: READ-ONLY [PASSED]',
        '-> Executed query against target database in 0.38ms.',
        '-> Generated 3 visual chart representations (Bar, Line, Pie).',
        '✔ QUERY COMPLETE: Q3 Revenue ₹4.82 Crores (Up +14.2% YoY).'
      ];
    } else if (cmdKey === 'trail') {
      newLogs = [
        '$ junglans trail --audit-telemetry',
        '-> Connecting to SQLite WAL telemetry engine (/api/jungtrail)...',
        '-> 104 native capabilities active & verified.',
        '-> Zero external third-party tracker connections detected [PASSED]',
        '-> Database size: 8.4 MB | Write latency: 0.38ms',
        '✔ LOCAL-FIRST AUDIT COMPLETE: 100% data sovereignty guaranteed.'
      ];
    }

    setTimeout(() => {
      setTerminalOutput(newLogs);
      setIsRunning(false);
    }, 300);
  };

  return (
    <div className="rounded-xl p-6 sm:p-8 bg-white text-[#08090c] border border-[#A7F3D0] shadow-sm my-10 sm:my-16 text-left">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="font-mono text-xs text-[#047857] font-medium uppercase tracking-widest">
            INTERACTIVE DEMO WIDGET
          </div>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl text-[#08090c] mt-1">
            Live Enterprise CLI Terminal Simulator
          </h3>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-[#047857] bg-[#ECFDF5] px-3.5 py-1.5 rounded-full border border-[#A7F3D0] w-fit">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
          <span className="font-medium">LOCAL-FIRST CLI</span>
        </div>
      </div>

      {/* Preset Command Buttons */}
      <div className="flex flex-wrap gap-2 mb-5 font-mono text-[11px] sm:text-xs">
        {[
          { key: 'scan', label: '▶ junglans scan' },
          { key: 'sidecar', label: '▶ junglans sidecar' },
          { key: 'ide', label: '▶ junglans ide' },
          { key: 'talktodb', label: '▶ junglans talktodb' },
          { key: 'trail', label: '▶ junglans trail' }
        ].map((cmd) => (
          <button
            key={cmd.key}
            onClick={() => runCommand(cmd.key)}
            className={`px-3.5 py-2 rounded-lg font-medium border transition cursor-pointer ${
              activeCommand === cmd.key
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-[#F4FBF7] text-slate-700 border-[#A7F3D0] hover:bg-[#ECFDF5] hover:text-[#047857]'
            }`}
          >
            {cmd.label}
          </button>
        ))}
      </div>

      {/* Light Terminal Window Card Container */}
      <div className="bg-[#F4FBF7] text-slate-800 rounded-xl p-4 sm:p-6 font-mono text-xs border border-[#A7F3D0] min-h-[220px] overflow-x-auto">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#A7F3D0]/60 text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block"></span>
            <span className="ml-2 text-[10px] sm:text-[11px] text-slate-600 font-medium truncate max-w-[140px] sm:max-w-none font-mono">
              bash — junglans-cli
            </span>
          </div>
          <span className="text-[10px] text-[#047857] font-medium bg-[#ECFDF5] px-2.5 py-0.5 rounded-full border border-[#A7F3D0]">
            LOCAL-FIRST EXECUTION
          </span>
        </div>

        {/* Console Logs */}
        <div className="space-y-1.5 whitespace-pre-wrap break-all sm:break-normal font-mono leading-relaxed text-[13px]">
          {isRunning ? (
            <div className="text-amber-600 font-medium animate-pulse">Executing command across local workspace...</div>
          ) : (
            terminalOutput.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.startsWith('✔')
                    ? 'text-[#047857] font-medium'
                    : line.startsWith('$')
                    ? 'text-[#047857] font-medium'
                    : line.startsWith('->')
                    ? 'text-slate-700'
                    : 'text-slate-600'
                }
              >
                {line}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

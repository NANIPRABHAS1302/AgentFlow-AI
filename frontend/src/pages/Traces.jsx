import React, { useState, useRef, useEffect } from 'react';
import TraceTimeline from '../components/TraceTimeline';
import LogFeed from '../components/LogFeed';
import { useWorkflow } from '../context/WorkflowContext';
import { Download, Filter, ChevronDown } from 'lucide-react';

const LEVEL_FILTERS = ['All', 'INFO', 'DEBUG', 'ERROR'];

const Traces = () => {
  const { traces, logs, activeWorkflow, isExecuting } = useWorkflow();
  const [levelFilter, setLevelFilter] = useState('All');
  const [agentFilter, setAgentFilter] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const logEndRef = useRef(null);
  const filterRef = useRef(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Close filter dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (filterRef.current && !filterRef.current.contains(e.target)) setFilterOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Unique agent names from traces for filter
  const agentNames = ['All', ...new Set(traces.map((t) => t.agent))];

  const filteredLogs = logs.filter(
    (log) => levelFilter === 'All' || log.level === levelFilter
  );

  const filteredTraces = traces.filter(
    (t) => agentFilter === 'All' || t.agent === agentFilter
  );

  // Export logs as plain text
  const handleExport = () => {
    if (logs.length === 0) return;
    const content = logs.map((l) => `[${l.time}] [${l.level}] ${l.message}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agentflow-logs-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 h-full flex flex-col pb-6">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">Execution Traces</h2>
          <p className="text-slate-400 text-sm mt-1">
            {activeWorkflow ? `Viewing traces for: ${activeWorkflow.name}` : 'Live monitoring of agent activities and system logs.'}
          </p>
        </div>
        <div className="flex space-x-3 items-center">
          {/* Filter Dropdown */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="px-4 py-2 bg-dark-800 text-slate-300 rounded-lg border border-dark-700 hover:bg-dark-700 transition-colors text-sm font-medium flex items-center"
            >
              <Filter size={16} className="mr-2" /> Filter
              <ChevronDown size={14} className={`ml-2 transition-transform ${filterOpen ? 'rotate-180' : ''}`} />
            </button>
            {filterOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-dark-800 border border-dark-700 rounded-xl shadow-xl z-20 p-4 space-y-4 fade-in">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Log Level</p>
                  <div className="flex flex-wrap gap-2">
                    {LEVEL_FILTERS.map((f) => (
                      <button
                        key={f}
                        onClick={() => setLevelFilter(f)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors border ${
                          levelFilter === f
                            ? 'bg-primary-600/20 text-primary-400 border-primary-500/40'
                            : 'bg-dark-900 text-slate-400 border-dark-700 hover:text-slate-200'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Agent</p>
                  <div className="flex flex-wrap gap-2">
                    {agentNames.map((a) => (
                      <button
                        key={a}
                        onClick={() => setAgentFilter(a)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors border ${
                          agentFilter === a
                            ? 'bg-primary-600/20 text-primary-400 border-primary-500/40'
                            : 'bg-dark-900 text-slate-400 border-dark-700 hover:text-slate-200'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            disabled={logs.length === 0}
            className="px-4 py-2 bg-dark-800 text-slate-300 rounded-lg border border-dark-700 hover:bg-dark-700 transition-colors text-sm font-medium flex items-center disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download size={16} className="mr-2" /> Export Logs
          </button>

          {/* Live indicator */}
          <div className="px-4 py-2 bg-dark-800 rounded-lg border border-dark-700 flex items-center">
            <span className={`h-2 w-2 rounded-full mr-2 ${isExecuting ? 'bg-primary-500 animate-pulse' : 'bg-slate-500'}`}></span>
            <span className="text-sm font-medium text-slate-300">{isExecuting ? 'Live' : 'Paused'}</span>
          </div>
        </div>
      </div>

      {/* Main panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[500px]">
        {/* Event Timeline */}
        <div className="bg-dark-800 border border-dark-700 rounded-xl flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-dark-700 bg-dark-900 shrink-0 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-100">Event Timeline</h3>
            {agentFilter !== 'All' && (
              <span className="text-xs px-2 py-0.5 bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full">
                {agentFilter}
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            {filteredTraces.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-500 text-sm">
                {traces.length === 0 ? 'No traces to display. Run a workflow to see events.' : 'No traces match the current filter.'}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredTraces.map((trace, index) => (
                  <TraceTimeline key={trace.id} trace={trace} isLast={index === filteredTraces.length - 1} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Console Logs */}
        <div className="bg-[#0D1117] border border-dark-700 rounded-xl flex flex-col overflow-hidden font-mono text-sm">
          <div className="px-6 py-3 border-b border-dark-700 bg-dark-900 shrink-0 flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center">
              <span className="mr-2 text-primary-500">&gt;_</span> System Logs
            </h3>
            <div className="flex items-center space-x-2">
              {levelFilter !== 'All' && (
                <span className="text-xs px-2 py-0.5 bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full">
                  {levelFilter}
                </span>
              )}
              <span className="text-xs text-slate-500">Auto-scrolling</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
            {filteredLogs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-600">
                {logs.length === 0 ? 'Waiting for logs...' : 'No logs match current filter.'}
              </div>
            ) : (
              <div className="space-y-1">
                {filteredLogs.map((log, i) => (
                  <LogFeed key={i} log={log} />
                ))}
                <div ref={logEndRef} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Final AI Report */}
      {activeWorkflow?.status === 'completed' && activeWorkflow.final_report && (
        <div className="bg-dark-800 border border-dark-700 rounded-xl flex flex-col overflow-hidden shrink-0">
          <div className="px-6 py-4 border-b border-dark-700 bg-dark-900 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-slate-100">Final AI Report</h3>
            <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-500 rounded-full border border-green-500/20">Task Complete</span>
          </div>
          <div className="p-6 font-mono text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap">
            {activeWorkflow.final_report}
          </div>
        </div>
      )}
    </div>
  );
};

export default Traces;

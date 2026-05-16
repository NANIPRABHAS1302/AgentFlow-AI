import React, { useState } from 'react';
import MetricCard from '../components/MetricCard';
import WorkflowRow from '../components/WorkflowRow';
import AgentCard from '../components/AgentCard';
import { agentsData } from '../data/agents';
import { useWorkflow } from '../context/WorkflowContext';
import { Activity, Users, Zap, CheckCircle2, Play, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [taskInput, setTaskInput] = useState('');
  const { runWorkflow, isExecuting, error, activeWorkflow, workflows, retryWorkflow } = useWorkflow();

  const handleRunWorkflow = () => {
    if (!taskInput.trim()) return;
    runWorkflow(taskInput);
    setTaskInput('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-100 whitespace-nowrap">Overview</h2>
        
        {/* Inline Task Input Field */}
        <div className="flex w-full max-w-2xl bg-dark-800 rounded-lg border border-dark-700 p-1">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            disabled={isExecuting}
            placeholder="E.g., Analyze latest AI startup trends..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-200 px-4 placeholder-slate-500 disabled:opacity-50"
            onKeyDown={(e) => e.key === 'Enter' && handleRunWorkflow()}
          />
          <button 
            onClick={handleRunWorkflow}
            disabled={isExecuting || !taskInput.trim()}
            className={`px-6 py-2 rounded-md text-sm font-medium text-white flex items-center transition-all ${
              isExecuting ? 'bg-primary-600/50 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-500 glow-blue'
            }`}
          >
            {isExecuting ? (
              <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
            ) : (
              <Play size={16} className="mr-2" />
            )}
            {isExecuting ? 'Running...' : 'Run Workflow'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center justify-between slide-up">
          <div className="flex items-center text-red-400">
            <AlertCircle size={20} className="mr-3 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
          <button 
            onClick={retryWorkflow}
            disabled={isExecuting}
            className="px-4 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-md text-sm font-medium transition-colors"
          >
            Retry Workflow
          </button>
        </div>
      )}

      {/* Dynamic Report Display */}
      {activeWorkflow?.status === 'completed' && activeWorkflow.final_report && (
        <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 slide-up glow-purple">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-primary-400">AI Generated Report</h3>
            <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-500 rounded-full border border-green-500/20">Success</span>
          </div>
          <div className="bg-dark-900 rounded-lg p-5 font-mono text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap border border-dark-700">
            {activeWorkflow.final_report}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Active Workflows" value={workflows.filter(w => w.status === 'in-progress').length.toString()} icon={Activity} />
        <MetricCard title="Total Agents" value="4" icon={Users} trend={{ value: 'Stable', isPositive: true }} />
        <MetricCard title="Tasks Completed" value={workflows.filter(w => w.status === 'completed').length.toString()} icon={CheckCircle2} />
        <MetricCard title="API Requests" value={(workflows.length * 4).toString()} icon={Zap} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-dark-700 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-100">Recent Workflows</h3>
            </div>
            <div className="divide-y divide-dark-700">
              {workflows.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">No workflows executed yet.</div>
              ) : (
                workflows.slice(0, 3).map(wf => (
                  <WorkflowRow key={wf.id} workflow={wf} />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-slate-100">Active Agents</h3>
              <span className="text-xs px-2 py-1 bg-primary-500/10 text-primary-500 rounded-md">Live</span>
            </div>
            <div className="space-y-4">
              {agentsData.slice(0, 3).map(agent => (
                <AgentCard key={agent.id} agent={{...agent, status: isExecuting ? 'active' : 'idle'}} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

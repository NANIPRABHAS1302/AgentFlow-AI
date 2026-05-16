import React, { useState } from 'react';
import { MoreVertical, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const WorkflowRow = ({ workflow }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'completed':
        return { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'Completed' };
      case 'failed':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'Failed' };
      case 'in-progress':
        return { icon: Clock, color: 'text-primary-500', bg: 'bg-primary-500/10', border: 'border-primary-500/20', text: 'In Progress' };
      default:
        return { icon: Clock, color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20', text: 'Unknown' };
    }
  };

  const config = getStatusConfig(workflow.status);
  const Icon = config.icon;

  return (
    <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-dark-700/50 transition-colors group">
      <div className="col-span-4 flex flex-col">
        <span className="text-sm font-medium text-slate-200">{workflow.name}</span>
        <span className="text-xs text-slate-500 font-mono mt-1">{workflow.id}</span>
      </div>
      
      <div className="col-span-3 flex items-center justify-end pr-6">
        <div className="w-full max-w-[120px]">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-400">Progress</span>
            <span className="text-slate-300 font-medium">{workflow.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${workflow.status === 'failed' ? 'bg-red-500' : 'bg-primary-500'}`}
              style={{ width: `${workflow.progress}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <div className="col-span-2">
        <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.color} ${config.border}`}>
          <Icon size={14} className="mr-1.5" />
          {config.text}
        </div>
      </div>
      
      <div className="col-span-2 flex items-center">
        <div className="flex -space-x-2">
          {[...Array(workflow.agents || 4)].map((_, i) => (
            <div key={i} className="h-6 w-6 rounded-full bg-dark-600 border border-dark-800 flex items-center justify-center text-[10px] text-slate-400">
              A{i+1}
            </div>
          ))}
        </div>
      </div>
      
      <div className="col-span-1 flex justify-end">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-all p-1 rounded hover:bg-dark-600"
        >
          <MoreVertical size={18} />
        </button>
      </div>
      
      {/* Expanded Report View */}
      {isExpanded && workflow.final_report && (
        <div className="col-span-12 mt-4 bg-dark-900 border border-dark-700 rounded-lg p-4 font-mono text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap">
          <div className="text-xs font-semibold text-primary-500 mb-2 uppercase tracking-wider">Generated Report:</div>
          {workflow.final_report}
        </div>
      )}
    </div>
  );
};

export default WorkflowRow;

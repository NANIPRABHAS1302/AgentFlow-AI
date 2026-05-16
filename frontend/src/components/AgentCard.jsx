import StatusBadge from './StatusBadge';
import { Bot, Clock, Cpu } from 'lucide-react';

const AgentCard = ({ agent }) => {
  return (
    <div className="bg-dark-800 p-5 rounded-xl border border-dark-700 hover:border-primary-500/50 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-lg bg-primary-600/20 flex items-center justify-center border border-primary-500/30 mr-3">
            <Bot className="text-primary-500" size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100">{agent.name}</h3>
            <p className="text-xs text-slate-400">{agent.role}</p>
          </div>
        </div>
        <StatusBadge status={agent.status} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center text-xs text-slate-400">
          <Cpu size={14} className="mr-2" />
          <span>Model: <span className="text-slate-300">{agent.model || 'Gemini 3.1 Pro'}</span></span>
        </div>
        <div className="flex items-center text-xs text-slate-400">
          <Clock size={14} className="mr-2" />
          <span>Last active: <span className="text-slate-300">{agent.lastActive}</span></span>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;

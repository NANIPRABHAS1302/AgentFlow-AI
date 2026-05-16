import React, { useState, useMemo } from 'react';
import AgentCard from '../components/AgentCard';
import { agentsData } from '../data/agents';
import { Search, Plus, Filter, X, CheckCircle2, Rocket } from 'lucide-react';

// ── Deploy Agent Modal ─────────────────────────────────────────────────────────
const DeployModal = ({ onClose }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [deployed, setDeployed] = useState(false);

  const handleDeploy = () => {
    if (!name.trim() || !role.trim()) return;
    setDeployed(true);
    setTimeout(onClose, 1800);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 fade-in">
      <div className="bg-dark-800 border border-dark-700 rounded-2xl p-8 w-full max-w-md shadow-2xl slide-up">
        {deployed ? (
          <div className="text-center py-4">
            <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
            <p className="text-lg font-semibold text-slate-100">Agent Deployed!</p>
            <p className="text-slate-400 text-sm mt-1">"{name}" is now active.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-100 flex items-center">
                <Rocket size={20} className="mr-2 text-primary-400" /> Deploy New Agent
              </h3>
              <button onClick={onClose} className="text-slate-500 hover:text-slate-300 p-1 rounded hover:bg-dark-700 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Agent Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Market Analyst"
                  className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Specialization / Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Financial data research and summarization"
                  className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Base Model</label>
                <select className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500">
                  <option>Gemini 1.5 Flash</option>
                  <option>Gemini 1.5 Pro</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-2">
                <button onClick={onClose} className="flex-1 px-4 py-2 bg-dark-700 text-slate-300 rounded-lg hover:bg-dark-600 transition-colors text-sm">
                  Cancel
                </button>
                <button
                  onClick={handleDeploy}
                  disabled={!name.trim() || !role.trim()}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm disabled:opacity-40 disabled:cursor-not-allowed glow-blue"
                >
                  Deploy Agent
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ── Agents Page ────────────────────────────────────────────────────────────────
const STATUS_FILTERS = ['All', 'Active', 'Idle', 'Error'];

const Agents = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(() => {
    return agentsData.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(search.toLowerCase()) ||
        agent.role?.toLowerCase().includes(search.toLowerCase()) ||
        agent.description?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || agent.status?.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-6">
      {showModal && <DeployModal onClose={() => setShowModal(false)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">AI Agents</h2>
          <p className="text-slate-400 text-sm mt-1">Manage and monitor your specialized AI agents.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg flex items-center hover:bg-primary-500 transition-colors glow-blue"
        >
          <Plus size={18} className="mr-2" />
          Deploy Agent
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 flex items-center bg-dark-800 border border-dark-700 rounded-lg px-4 py-2">
          <Search size={18} className="text-slate-500 mr-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search agents by name or role..."
            className="bg-transparent border-none outline-none text-sm w-full text-slate-200 placeholder-slate-500"
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-slate-500 hover:text-slate-300">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="flex space-x-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                statusFilter === f
                  ? 'bg-primary-600/10 text-primary-400 border-primary-500/40'
                  : 'bg-dark-800 text-slate-400 border-dark-700 hover:bg-dark-700 hover:text-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-3 py-16 text-center text-slate-500">
            No agents match your search.
          </div>
        ) : (
          filtered.map((agent) => <AgentCard key={agent.id} agent={agent} />)
        )}

        {/* Create Custom Agent card */}
        <div
          onClick={() => setShowModal(true)}
          className="bg-dark-800/50 border-2 border-dashed border-dark-700 rounded-xl flex flex-col items-center justify-center p-8 hover:border-primary-500/50 hover:bg-dark-800 transition-all cursor-pointer min-h-[160px]"
        >
          <div className="h-12 w-12 rounded-full bg-dark-700 flex items-center justify-center mb-3">
            <Plus size={24} className="text-slate-400" />
          </div>
          <p className="text-slate-300 font-medium">Create Custom Agent</p>
          <p className="text-slate-500 text-xs mt-1 text-center">Configure a new agent with specialized skills.</p>
        </div>
      </div>
    </div>
  );
};

export default Agents;

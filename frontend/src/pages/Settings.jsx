import React, { useState, useEffect } from 'react';
import WebhookPanel from '../components/WebhookPanel';
import { Key, Shield, Database, Cpu, CheckCircle2, Eye, EyeOff, Server, Lock } from 'lucide-react';

// ── Settings tab content components ───────────────────────────────────────────

const ApiKeysPanel = ({ apiKey, setApiKey, model, setModel, isKeyVisible, setIsKeyVisible, onSave }) => (
  <div className="space-y-6">
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-100 mb-4">Gemini API Configuration</h3>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-slate-400">API Key</label>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary-400 hover:text-primary-300 underline underline-offset-2 transition-colors"
            >
              Get / rotate key ↗
            </a>
          </div>
          <div className="flex">
            <input
              type={isKeyVisible ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIza..."
              className="flex-1 bg-dark-900 border border-dark-700 rounded-l-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500 font-mono text-sm"
            />
            <button
              onClick={() => setIsKeyVisible(!isKeyVisible)}
              className="bg-dark-700 px-4 py-2 rounded-r-lg text-slate-300 hover:bg-dark-600 transition-colors flex items-center"
            >
              {isKeyVisible ? <EyeOff size={16} /> : <Eye size={16} />}
              <span className="ml-1">{isKeyVisible ? 'Hide' : 'Reveal'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-1.5">Saved to browser local storage only — never sent to any server.</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Default Model</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
          >
            <option value="Gemini 1.5 Flash">Gemini 1.5 Flash</option>
            <option value="Gemini 1.5 Pro">Gemini 1.5 Pro</option>
          </select>
        </div>
        <button
          onClick={onSave}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm glow-blue"
        >
          Save Changes
        </button>
      </div>
    </div>
    <WebhookPanel />
  </div>
);

const LLMProvidersPanel = () => {
  const providers = [
    { name: 'Google Gemini', model: 'gemini-1.5-flash', status: 'active', color: 'text-blue-400' },
    { name: 'OpenAI GPT-4', model: 'gpt-4-turbo', status: 'inactive', color: 'text-green-400' },
    { name: 'Anthropic Claude', model: 'claude-3-opus', status: 'inactive', color: 'text-purple-400' },
    { name: 'Mistral AI', model: 'mistral-large', status: 'inactive', color: 'text-orange-400' },
  ];
  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-100 mb-2">LLM Providers</h3>
      <p className="text-slate-500 text-sm">Configure which language model providers are available for your agents.</p>
      <div className="space-y-3 mt-4">
        {providers.map((p) => (
          <div key={p.name} className="flex items-center justify-between bg-dark-900 rounded-lg p-4 border border-dark-700">
            <div className="flex items-center">
              <Server size={20} className={`${p.color} mr-3`} />
              <div>
                <p className="text-sm font-medium text-slate-200">{p.name}</p>
                <p className="text-xs text-slate-500 font-mono">{p.model}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`text-xs px-2 py-1 rounded-full border ${p.status === 'active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-dark-800 text-slate-500 border-dark-600'}`}>
                {p.status === 'active' ? 'Active' : 'Not Configured'}
              </span>
              <button className="text-xs px-3 py-1.5 bg-dark-700 hover:bg-dark-600 text-slate-300 rounded-md transition-colors">
                {p.status === 'active' ? 'Edit' : 'Configure'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MemoryStoragePanel = () => {
  const [vectorStore, setVectorStore] = useState(localStorage.getItem('vector_store') || 'in-memory');
  const [contextWindow, setContextWindow] = useState(localStorage.getItem('context_window') || '4096');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('vector_store', vectorStore);
    localStorage.setItem('context_window', contextWindow);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-100">Memory & Storage</h3>
        <p className="text-slate-500 text-sm mt-1">Configure how agents store and retrieve contextual memory.</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-1">Vector Store Backend</label>
        <select
          value={vectorStore}
          onChange={(e) => setVectorStore(e.target.value)}
          className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
        >
          <option value="in-memory">In-Memory (Default)</option>
          <option value="pinecone">Pinecone</option>
          <option value="chroma">ChromaDB</option>
          <option value="weaviate">Weaviate</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-1">Max Context Window (tokens)</label>
        <select
          value={contextWindow}
          onChange={(e) => setContextWindow(e.target.value)}
          className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
        >
          <option value="4096">4,096 tokens</option>
          <option value="8192">8,192 tokens</option>
          <option value="32768">32,768 tokens</option>
          <option value="131072">131,072 tokens</option>
        </select>
      </div>
      <div className="flex items-center justify-between pt-2">
        <button onClick={handleSave} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm glow-blue">
          Save Settings
        </button>
        {saved && <span className="text-green-400 text-sm flex items-center"><CheckCircle2 size={16} className="mr-1" /> Saved!</span>}
      </div>
    </div>
  );
};

const SecurityPanel = () => {
  const [rateLimitEnabled, setRateLimitEnabled] = useState(true);
  const [auditLogs, setAuditLogs] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Toggle = ({ label, desc, value, onChange }) => (
    <div className="flex items-center justify-between bg-dark-900 rounded-lg p-4 border border-dark-700">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${value ? 'bg-primary-600' : 'bg-dark-600'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${value ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-100 flex items-center">
          <Lock size={18} className="mr-2 text-primary-400" /> Security & Compliance
        </h3>
        <p className="text-slate-500 text-sm mt-1">Control access, rate limiting, and audit logging.</p>
      </div>
      <Toggle label="API Rate Limiting" desc="Restrict number of workflow calls per minute" value={rateLimitEnabled} onChange={setRateLimitEnabled} />
      <Toggle label="Audit Logs" desc="Log all agent execution events for compliance" value={auditLogs} onChange={setAuditLogs} />
      <div className="flex items-center justify-between pt-2">
        <button onClick={handleSave} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm glow-blue">
          Save Security Settings
        </button>
        {saved && <span className="text-green-400 text-sm flex items-center"><CheckCircle2 size={16} className="mr-1" /> Saved!</span>}
      </div>
    </div>
  );
};

// ── Main Settings Page ─────────────────────────────────────────────────────────

const TABS = [
  { id: 'api-keys',        label: 'API Keys',        icon: Key },
  { id: 'llm-providers',   label: 'LLM Providers',   icon: Cpu },
  { id: 'memory-storage',  label: 'Memory Storage',  icon: Database },
  { id: 'security',        label: 'Security',         icon: Shield },
];

const Settings = () => {
  const [activeTab, setActiveTab]     = useState('api-keys');
  const [apiKey, setApiKey]           = useState('');
  const [model, setModel]             = useState('Gemini 1.5 Flash');
  const [isKeyVisible, setIsKeyVisible] = useState(false);
  const [showToast, setShowToast]     = useState(false);

  useEffect(() => {
    const savedKey   = localStorage.getItem('gemini_api_key');
    const savedModel = localStorage.getItem('preferred_model');
    if (savedKey)   setApiKey(savedKey);
    if (savedModel) setModel(savedModel);
  }, []);

  const handleSave = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    localStorage.setItem('preferred_model', model);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-10 relative">
      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl flex items-center shadow-lg fade-in z-50">
          <CheckCircle2 size={20} className="mr-3" />
          <span className="font-medium text-sm">Settings saved successfully</span>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-slate-100">Settings</h2>
        <p className="text-slate-400 text-sm mt-1">Configure your workspace, API keys, and integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Tabs */}
        <div className="md:col-span-1 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium transition-colors rounded-md ${
                activeTab === id
                  ? 'bg-primary-600/10 text-primary-400 border-l-2 border-primary-500'
                  : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
              }`}
            >
              <Icon size={18} className="mr-3" /> {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="md:col-span-2">
          {activeTab === 'api-keys'       && <ApiKeysPanel apiKey={apiKey} setApiKey={setApiKey} model={model} setModel={setModel} isKeyVisible={isKeyVisible} setIsKeyVisible={setIsKeyVisible} onSave={handleSave} />}
          {activeTab === 'llm-providers'  && <LLMProvidersPanel />}
          {activeTab === 'memory-storage' && <MemoryStoragePanel />}
          {activeTab === 'security'       && <SecurityPanel />}
        </div>
      </div>
    </div>
  );
};

export default Settings;

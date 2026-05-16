import { Webhook, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const WebhookPanel = () => {
  const [copied, setCopied] = useState(false);
  // Real webhook URL pointing to the actual backend endpoint
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
  const webhookUrl = `${baseUrl}/webhook/trigger`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-5">
      <div className="flex items-center mb-4">
        <Webhook className="text-primary-500 mr-2" size={20} />
        <h3 className="text-base font-semibold text-slate-100">Workflow Trigger Webhook</h3>
      </div>
      <p className="text-sm text-slate-400 mb-2">
        Trigger a workflow externally by sending a POST request:
      </p>
      <pre className="text-xs text-slate-500 mb-3 bg-dark-900 p-2 rounded-md overflow-x-auto">
        {`curl -X POST ${webhookUrl} \\
  -H "Content-Type: application/json" \\
  -d '{"task": "Analyze AI trends"}'`}
      </pre>
      <div className="flex items-center bg-dark-900 rounded-lg p-1 border border-dark-700">
        <input 
          type="text" 
          value={webhookUrl} 
          readOnly 
          className="bg-transparent border-none outline-none text-xs text-slate-300 w-full px-3 font-mono"
        />
        <button 
          onClick={copyToClipboard}
          className="p-2 bg-dark-800 hover:bg-dark-700 rounded-md text-slate-300 transition-colors flex items-center"
        >
          {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
};

export default WebhookPanel;

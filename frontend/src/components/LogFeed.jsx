/**
 * LogFeed — Renders a single log entry.
 * Receives real log data from WorkflowContext via the Traces page.
 */
const LogFeed = ({ log }) => {
  const levelColor = {
    INFO: 'text-blue-400',
    DEBUG: 'text-slate-500',
    WARN: 'text-yellow-400',
    ERROR: 'text-red-400',
  };

  return (
    <div className="flex items-start py-0.5 hover:bg-white/[0.02] px-1 rounded transition-colors">
      <span className="text-slate-600 w-20 flex-shrink-0 select-none">[{log.time}]</span>
      <span className={`w-14 flex-shrink-0 font-bold ${levelColor[log.level] || 'text-slate-400'}`}>
        {log.level}
      </span>
      <span className="text-slate-300 break-all">{log.message}</span>
    </div>
  );
};

export default LogFeed;

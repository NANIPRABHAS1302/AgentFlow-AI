import StatusBadge from './StatusBadge';
import { CheckCircle2, Clock, AlertCircle, Loader2, RotateCw } from 'lucide-react';

const statusIcon = (status) => {
  switch (status) {
    case 'success':
      return <CheckCircle2 className="text-green-500 bg-dark-900 rounded-full" size={28} />;
    case 'failed':
      return <AlertCircle className="text-red-500 bg-dark-900 rounded-full" size={28} />;
    case 'running':
      return <Loader2 className="text-blue-400 bg-dark-900 rounded-full animate-spin" size={28} />;
    case 'retrying':
      return <RotateCw className="text-yellow-400 bg-dark-900 rounded-full animate-spin" size={28} />;
    default:
      return <Clock className="text-slate-500 bg-dark-900 rounded-full" size={28} />;
  }
};

const TraceTimeline = ({ trace, isLast = false }) => {
  return (
    <div className="relative flex items-start slide-up">
      {/* Vertical connecting line */}
      {!isLast && (
        <div className="absolute top-7 left-3.5 w-px h-full bg-dark-700 -z-10"></div>
      )}

      {/* Status icon */}
      <div className="flex-shrink-0 z-10 mr-4">
        {statusIcon(trace.status)}
      </div>

      {/* Card */}
      <div className="flex-1 bg-dark-800 p-4 rounded-xl border border-dark-700 hover:border-dark-600 transition-colors">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="text-sm font-medium text-slate-200">{trace.agent}</h4>
            <p className="text-xs text-slate-400 mt-0.5">{trace.action}</p>
          </div>
          <StatusBadge status={trace.status} />
        </div>
        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>⏱ {trace.timestamp}</span>
          {trace.duration && trace.duration !== '0s' && (
            <span>Duration: {trace.duration}</span>
          )}
          {trace.tools && trace.tools.length > 0 && (
            <span className="text-primary-400/80">🛠 {trace.tools.join(', ')}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TraceTimeline;

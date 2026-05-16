const MetricCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="bg-dark-800 p-6 rounded-xl border border-dark-700 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
        {trend && (
          <p className={`text-xs mt-2 ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {trend.isPositive ? '↑' : '↓'} {trend.value} from last week
          </p>
        )}
      </div>
      <div className="h-12 w-12 rounded-lg bg-dark-900 flex items-center justify-center border border-dark-700">
        <Icon className="text-primary-500" size={24} />
      </div>
    </div>
  );
};

export default MetricCard;

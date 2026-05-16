import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Workflow, Activity, Settings, Zap } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Agents', path: '/agents', icon: Users },
    { name: 'Workflows', path: '/workflows', icon: Workflow },
    { name: 'Traces', path: '/traces', icon: Activity },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-dark-800 border-r border-dark-700 flex flex-col h-full">
      <div className="h-16 flex items-center px-6 border-b border-dark-700">
        <Zap className="text-primary-500 mr-2" size={24} />
        <h1 className="text-xl font-bold text-slate-100 tracking-tight">AgentFlow AI</h1>
      </div>
      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-600/10 text-primary-500 border-r-2 border-primary-500'
                      : 'text-slate-400 hover:bg-dark-700/50 hover:text-slate-200'
                  }`
                }
              >
                <item.icon size={18} className="mr-3" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-dark-700">
        <div className="bg-dark-900 rounded-lg p-4 border border-dark-700">
          <p className="text-xs text-slate-400 mb-2">System Status</p>
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
            <span className="text-sm text-slate-200">All Systems Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

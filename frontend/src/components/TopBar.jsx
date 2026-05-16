import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, X, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProfileDropdown from './ProfileDropdown';

// ── Sample notifications ───────────────────────────────────────────────────────
const SAMPLE_NOTIFICATIONS = [
  { id: 1, title: 'Workflow Completed', message: 'Your last workflow finished successfully.', time: '2m ago', read: false },
  { id: 2, title: 'Agent Deployed',     message: 'Research Agent is now active and ready.',  time: '15m ago', read: false },
  { id: 3, title: 'Backend Connected',  message: 'FastAPI backend is responding normally.',   time: '1h ago',  read: true },
];

// ── Notification Bell ──────────────────────────────────────────────────────────
const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);
  const ref = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative hover:text-slate-200 transition-colors p-1"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-dark-800 border border-dark-700 rounded-xl shadow-2xl z-50 fade-in overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700">
            <span className="text-sm font-semibold text-slate-200">Notifications</span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-primary-400 hover:text-primary-300 flex items-center transition-colors">
                <CheckCheck size={14} className="mr-1" /> Mark all read
              </button>
            )}
          </div>
          <div className="divide-y divide-dark-700 max-h-72 overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`px-4 py-3 cursor-pointer hover:bg-dark-700/50 transition-colors ${!n.read ? 'bg-primary-500/5' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <p className={`text-sm font-medium ${n.read ? 'text-slate-400' : 'text-slate-100'}`}>{n.title}</p>
                  <div className="flex items-center space-x-2 ml-2 shrink-0">
                    <span className="text-xs text-slate-500">{n.time}</span>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-primary-500 shrink-0"></span>}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{n.message}</p>
              </div>
            ))}
          </div>
          {notifications.every((n) => n.read) && (
            <div className="px-4 py-6 text-center text-slate-500 text-sm">All caught up! 🎉</div>
          )}
        </div>
      )}
    </div>
  );
};

// ── Global Search ──────────────────────────────────────────────────────────────
const SEARCH_ITEMS = [
  { label: 'Dashboard',     path: '/dashboard',  category: 'Pages' },
  { label: 'Agents',        path: '/agents',      category: 'Pages' },
  { label: 'Workflows',     path: '/workflows',   category: 'Pages' },
  { label: 'Traces',        path: '/traces',      category: 'Pages' },
  { label: 'Settings',      path: '/settings',    category: 'Pages' },
  { label: 'API Keys',      path: '/settings',    category: 'Settings' },
  { label: 'LLM Providers', path: '/settings',    category: 'Settings' },
  { label: 'Deploy Agent',  path: '/agents',      category: 'Actions' },
  { label: 'Run Workflow',  path: '/dashboard',   category: 'Actions' },
];

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const results = query.length > 0
    ? SEARCH_ITEMS.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSelect = (path) => {
    navigate(path);
    setQuery('');
    setFocused(false);
    inputRef.current?.blur();
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (containerRef.current && !containerRef.current.contains(e.target)) setFocused(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative w-72" ref={containerRef}>
      <div className={`flex items-center text-slate-400 bg-dark-900 rounded-md px-3 py-1.5 border transition-colors ${focused ? 'border-primary-500' : 'border-dark-700'}`}>
        <Search size={18} className="mr-2 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="Search pages, actions..."
          className="bg-transparent border-none outline-none text-sm w-full text-slate-200 placeholder-slate-500"
        />
        {query && (
          <button onClick={() => setQuery('')} className="ml-1 text-slate-500 hover:text-slate-300">
            <X size={15} />
          </button>
        )}
      </div>

      {focused && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-dark-800 border border-dark-700 rounded-xl shadow-2xl z-50 overflow-hidden fade-in">
          {results.map((item, i) => (
            <button
              key={i}
              onClick={() => handleSelect(item.path)}
              className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-dark-700 transition-colors text-left"
            >
              <span className="text-sm text-slate-200">{item.label}</span>
              <span className="text-xs text-slate-500 bg-dark-900 px-2 py-0.5 rounded">{item.category}</span>
            </button>
          ))}
        </div>
      )}

      {focused && query && results.length === 0 && (
        <div className="absolute top-full mt-2 w-full bg-dark-800 border border-dark-700 rounded-xl shadow-2xl z-50 px-4 py-4 text-center text-slate-500 text-sm fade-in">
          No results for "{query}"
        </div>
      )}
    </div>
  );
};

// ── TopBar ─────────────────────────────────────────────────────────────────────
const TopBar = () => {
  return (
    <header className="h-16 bg-dark-800 border-b border-dark-700 flex items-center justify-between px-6">
      <GlobalSearch />
      <div className="flex items-center space-x-4 text-slate-400">
        <NotificationBell />
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default TopBar;

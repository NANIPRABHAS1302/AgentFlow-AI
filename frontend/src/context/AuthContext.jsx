import React, { createContext, useContext, useState, useEffect } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// AuthContext — Demo Mode with Role-Based Access
//
// Supports two roles:
//   • "creator" — Can build/configure agents, access API keys, deploy workflows
//   • "user"    — Can run workflows, view traces, see reports
//
// Judge Test Credentials:
//   Email: anvil_judge@example.com | Password: anvil2026 | Role: creator
// ─────────────────────────────────────────────────────────────────────────────

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Pre-configured test account for hackathon judges
const JUDGE_CREDENTIALS = {
  email: 'anvil_judge@example.com',
  password: 'anvil2026',
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const saved = localStorage.getItem('agentflow_user');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  // Helper: persist user
  const persistUser = (user) => {
    setCurrentUser(user);
    localStorage.setItem('agentflow_user', JSON.stringify(user));
  };

  // Email/Password Signup (with role)
  const signup = async (email, password, displayName, role = 'user') => {
    const user = {
      uid: `demo-${Date.now()}`,
      email,
      displayName,
      role,
      photoURL: null,
    };
    persistUser(user);
    return { user };
  };

  // Email/Password Login (with role)
  const login = async (email, password, role = 'user') => {
    if (!email || !password) throw new Error('Email and password are required.');

    // Auto-detect judge credentials → grant creator access
    const isJudge =
      email === JUDGE_CREDENTIALS.email && password === JUDGE_CREDENTIALS.password;

    const user = {
      uid: isJudge ? 'anvil-judge' : `demo-${Date.now()}`,
      email,
      displayName: isJudge ? 'Anvil Judge' : email.split('@')[0],
      role: isJudge ? 'creator' : role,
      photoURL: null,
    };
    persistUser(user);
    return { user };
  };

  // Google Login — simulated as Creator
  const loginWithGoogle = async () => {
    const user = {
      uid: 'google-demo-user',
      email: 'demo@gmail.com',
      displayName: 'Google User',
      role: 'creator',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=google&backgroundColor=b6e3f4',
    };
    persistUser(user);
    return { user };
  };

  // GitHub Login — simulated as Creator
  const loginWithGithub = async () => {
    const user = {
      uid: 'github-demo-user',
      email: 'demo@github.com',
      displayName: 'GitHub User',
      role: 'creator',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=github&backgroundColor=c0aede',
    };
    persistUser(user);
    return { user };
  };

  // Logout
  const logout = async () => {
    setCurrentUser(null);
    localStorage.removeItem('agentflow_user');
  };

  const value = { currentUser, loading, signup, login, loginWithGoogle, loginWithGithub, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

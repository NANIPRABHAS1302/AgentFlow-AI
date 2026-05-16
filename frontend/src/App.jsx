import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Workflows from './pages/Workflows';
import Traces from './pages/Traces';
import Settings from './pages/Settings';
import Login from './auth/Login';
import Signup from './auth/Signup';
import ForgotPassword from './auth/ForgotPassword';
import Profile from './auth/Profile';
import AccountSettings from './auth/AccountSettings';
import ProtectedRoute from './components/ProtectedRoute';
import { WorkflowProvider } from './context/WorkflowContext';
import { AuthProvider } from './context/AuthContext';

const DashboardLayout = ({ children }) => (
  <div className="flex h-screen bg-dark-900 text-slate-200 overflow-hidden font-sans">
    <Sidebar />
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <TopBar />
      <main className="flex-1 overflow-y-auto p-6 bg-dark-900">
        {children}
      </main>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <WorkflowProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/agents" element={<ProtectedRoute><DashboardLayout><Agents /></DashboardLayout></ProtectedRoute>} />
          <Route path="/workflows" element={<ProtectedRoute><DashboardLayout><Workflows /></DashboardLayout></ProtectedRoute>} />
          <Route path="/traces" element={<ProtectedRoute><DashboardLayout><Traces /></DashboardLayout></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><DashboardLayout><Settings /></DashboardLayout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><DashboardLayout><Profile /></DashboardLayout></ProtectedRoute>} />
          <Route path="/account-settings" element={<ProtectedRoute><DashboardLayout><AccountSettings /></DashboardLayout></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </WorkflowProvider>
    </AuthProvider>
  );
}

export default App;

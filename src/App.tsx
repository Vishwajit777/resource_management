import React, { useState, useCallback } from 'react';
import './App.css';
import useApp from './hooks/useApp';
import { Header, AdminLoginModal, AdminDashboard, UserDashboard } from './components';

const App: React.FC = () => {
  const { isLoading, userId, extendedJobs, registrations, createJob, updateJobStatus, registerForJob } = useApp();
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleAdminLoginAttempt = useCallback(() => {
    console.log('Admin Portal clicked — opening login modal');
    setIsLoginModalOpen(true);
  }, []);
  const handleAdminLoginSuccess = useCallback(() => { setIsAdminAuthenticated(true); setIsLoginModalOpen(false); }, []);
  const handleAdminLogout = useCallback(() => setIsAdminAuthenticated(false), []);

  if (isLoading) return (<div className="min-h-screen flex items-center justify-center bg-gray-100"><div className="text-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-3"></div><p className="text-lg text-gray-600">Connecting to database...</p></div></div>);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header userId={userId} isAdminAuthenticated={isAdminAuthenticated} onAdminLoginAttempt={handleAdminLoginAttempt} onAdminLogout={handleAdminLogout} />
      <main className="max-w-7xl mx-auto pb-12">
        {isAdminAuthenticated ? (
          <AdminDashboard jobs={extendedJobs as any} onUpdateJobStatus={updateJobStatus as any} onCreateJob={createJob as any} />
        ) : (
          <UserDashboard jobs={extendedJobs as any} registrations={registrations as any} onRegister={registerForJob as any} userId={userId} />
        )}
      </main>
      <AdminLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onSuccess={handleAdminLoginSuccess} />
    </div>
  );
};

export default App;
import React from 'react';
import LogOutIcon from './icons/LogOutIcon';

interface HeaderProps {
  userId: string;
  isAdminAuthenticated: boolean;
  onAdminLoginAttempt: () => void;
  onAdminLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ userId, isAdminAuthenticated, onAdminLoginAttempt, onAdminLogout }) => {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-indigo-600 tracking-tight">LabourLink</h1>
        {isAdminAuthenticated ? (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-base text-gray-700 p-2 rounded-lg bg-indigo-50 border border-indigo-200">
              <span className="font-semibold hidden sm:inline">Admin ID:</span>
              <span className="font-mono text-xs truncate max-w-[80px] sm:max-w-none">{userId}</span>
            </div>
            <button onClick={onAdminLogout} className="flex items-center px-4 py-2 text-sm font-medium rounded-lg shadow-md text-white bg-red-600 hover:bg-red-700 transition duration-150">
              <LogOutIcon className="w-5 h-5 mr-1" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <button onClick={onAdminLoginAttempt} className={`px-3 py-2 text-sm font-medium rounded-lg transition text-white bg-indigo-600 hover:bg-indigo-700 flex items-center shadow-md`}>
              Admin Portal
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

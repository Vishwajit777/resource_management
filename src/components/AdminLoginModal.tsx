import React, { useState } from 'react';

interface AdminLoginModalProps { isOpen: boolean; onClose: () => void; onSuccess: () => void; }

const ADMIN_PASSWORD = 'admin123';

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (password === ADMIN_PASSWORD) { setError(null); onSuccess(); } else { setError('Invalid Admin Password. Try "admin123"'); setPassword(''); } };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 m-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Admin Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(null); }} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-2" required />
          </div>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
          <p className="text-xs text-gray-400 text-center">Use <strong>admin123</strong> for access.</p>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg">Log In</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginModal;

import React, { useEffect, useState } from 'react';

interface Registration { userName: string; mobile: string; location: string; }

interface RegisterModalProps { isOpen: boolean; onClose: () => void; job: any | null; onRegister: (jobId: string, regData: Registration) => Promise<boolean | 'already-registered'>; userId: string; }

const RegisterModal: React.FC<RegisterModalProps> = ({ isOpen, onClose, job, onRegister, userId }) => {
  const [formData, setFormData] = useState({ userName: '', mobile: '', location: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => { if (isOpen) { setFormData({ userName: '', mobile: '', location: '' }); setMessage(null); } }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value })); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;
    if (!formData.userName || !formData.mobile || !formData.location) { setMessage({ text: 'Please fill in all registration fields.', type: 'error' }); return; }
    setIsSubmitting(true);
    const result = await onRegister(job.id, formData);
    setIsSubmitting(false);
    if (result === true) setMessage({ text: `Successfully registered for ${job.workType}!`, type: 'success' });
    else if (result === 'already-registered') setMessage({ text: 'You have already registered for this opportunity.', type: 'error' });
    else setMessage({ text: 'Registration failed. Please try again.', type: 'error' });
  };

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 m-auto">
        <h2 className="text-xl font-bold text-indigo-600 mb-2">Register for: {job.workType}</h2>
        <p className="text-sm text-gray-500 mb-4">Work Location: {job.location}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="userName" placeholder="Full Name" value={formData.userName} onChange={handleChange} className="w-full p-2 border" required />
          <input name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} className="w-full p-2 border" required />
          <input name="location" placeholder="Your Current Location" value={formData.location} onChange={handleChange} className="w-full p-2 border" required />
          <p className="text-xs text-gray-400">Your User ID: {userId}</p>
          {message && <div className={`p-3 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message.text}</div>}
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg">Close</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg" disabled={isSubmitting || message?.type === 'success'}>{isSubmitting ? 'Submitting...' : 'Register'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;

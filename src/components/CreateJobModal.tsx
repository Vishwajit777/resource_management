import React, { useState } from 'react';
import PlusIcon from './icons/PlusIcon';

interface Job {
  workType: string;
  location: string;
  dateFrom: string;
  dateTo: string;
  requiredResources: number;
}

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (job: Job) => Promise<boolean>;
}

const CreateJobModal: React.FC<CreateJobModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({ workType: '', location: '', dateFrom: '', dateTo: '', requiredResources: 1 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value) || 0 : value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.requiredResources <= 0) { setError('Required resources must be greater than 0.'); return; }
    if (!formData.workType || !formData.location || !formData.dateFrom || !formData.dateTo) { setError('All fields are required.'); return; }
    if (new Date(formData.dateFrom) > new Date(formData.dateTo)) { setError('Work Date From cannot be after Work Date To.'); return; }

    setIsSubmitting(true);
    const success = await onCreate(formData);
    setIsSubmitting(false);

    if (success) {
      onClose();
      setFormData({ workType: '', location: '', dateFrom: '', dateTo: '', requiredResources: 1 });
    } else {
      setError('Failed to create job. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 m-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Create New Work Opportunity</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Work Type</label>
            <input name="workType" value={formData.workType} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Work Location</label>
            <input name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-2" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="date" name="dateFrom" value={formData.dateFrom} onChange={handleChange} className="p-2 border" required />
            <input type="date" name="dateTo" value={formData.dateTo} onChange={handleChange} className="p-2 border" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Required Resources Count</label>
            <input type="number" name="requiredResources" min="1" value={formData.requiredResources} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-2" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg">{isSubmitting ? 'Creating...' : 'Create Job'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;

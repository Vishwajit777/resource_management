import React, { useState } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

type JobStatus = 'Not Started' | 'Completed' | 'In Progress' | 'Hold';

interface StatusMenuProps { jobId: string; currentStatus: JobStatus; onUpdate: (jobId: string, newStatus: JobStatus) => Promise<boolean>; }

const StatusMenu: React.FC<StatusMenuProps> = ({ jobId, currentStatus, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const statuses: JobStatus[] = ['Not Started', 'In Progress', 'Hold', 'Completed'];

  const handleStatusChange = async (newStatus: JobStatus) => {
    if (newStatus === currentStatus) { setIsOpen(false); return; }
    setIsUpdating(true);
    const success = await onUpdate(jobId, newStatus);
    setIsUpdating(false);
    if (success) setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button onClick={() => setIsOpen(!isOpen)} className="inline-flex justify-center px-3 py-1 border rounded-md bg-white text-sm">
        {isUpdating ? 'Updating...' : 'Change Status'} <ChevronDownIcon className="ml-2 w-4 h-4" />
      </button>
      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
          <div className="py-1">
            {statuses.map(s => (
              <button key={s} onClick={() => handleStatusChange(s)} className={`block w-full text-left px-4 py-2 text-sm ${s === currentStatus ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'}`}>{s}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusMenu;

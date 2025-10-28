import React, { useState } from 'react';
import CreateJobModal from './CreateJobModal';
import StatusMenu from './StatusMenu';
import PlusIcon from './icons/PlusIcon';

interface ExtendedJob { id: string; workType: string; location: string; dateFrom: string; dateTo: string; requiredResources: number; resourcesFilled?: number; remainingResources: number; status: string; }

interface AdminDashboardProps { jobs: ExtendedJob[]; onUpdateJobStatus: (jobId: string, newStatus: any) => Promise<boolean>; onCreateJob: (job: any) => Promise<boolean>; }

const AdminDashboard: React.FC<AdminDashboardProps> = ({ jobs, onUpdateJobStatus, onCreateJob }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = jobs.filter(job => job.workType.toLowerCase().includes(searchTerm.toLowerCase()) || job.location.toLowerCase().includes(searchTerm.toLowerCase())).sort((a,b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime());

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Work Opportunities Management</h2>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
        <div className="w-full sm:w-1/2">
          <input type="text" placeholder="Search by Work Type or Location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 border rounded-lg" />
        </div>
        <button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg">
          <PlusIcon className="w-5 h-5 mr-2" /> Create New Job
        </button>
      </div>
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Work Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              <th className="hidden lg:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="hidden md:table-cell px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Required</th>
              <th className="hidden md:table-cell px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Filled</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Remain.</th>
              <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredJobs.map(job => (
              <tr key={job.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 text-sm font-medium text-gray-900">{job.workType}</td>
                <td className="px-4 py-4 text-sm text-gray-500">{job.location}</td>
                <td className="hidden lg:table-cell px-4 py-4 text-sm text-gray-500">{job.dateFrom} to {job.dateTo}</td>
                <td className="hidden md:table-cell px-4 py-4 text-center text-sm text-gray-900">{job.requiredResources}</td>
                <td className="hidden md:table-cell px-4 py-4 text-center text-sm text-green-600 font-semibold">{job.resourcesFilled}</td>
                <td className="px-4 py-4 text-center text-sm font-bold" style={{ color: job.remainingResources > 0 ? '#ef4444' : '#10b981' }}>{job.remainingResources}</td>
                <td className="hidden sm:table-cell px-4 py-4"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full border bg-gray-100 text-gray-800">{job.status}</span></td>
                <td className="px-4 py-4 text-right text-sm font-medium"><StatusMenu jobId={job.id} currentStatus={job.status as any} onUpdate={onUpdateJobStatus} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredJobs.length === 0 && <p className="mt-8 text-center text-gray-500 p-4 border border-dashed rounded-lg bg-gray-50">No work opportunities found.</p>}
      <CreateJobModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={onCreateJob} />
    </div>
  );
};

export default AdminDashboard;

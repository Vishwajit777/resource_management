import React, { useMemo, useState } from 'react';
import JobCard from './JobCard';
import RegisterModal from './RegisterModal';

interface ExtendedJob { id: string; workType: string; location: string; dateFrom: string; dateTo: string; requiredResources: number; remainingResources: number; status: string; resourcesFilled?: number; }
interface Registration { id: string; jobId: string; userId: string; }

interface UserDashboardProps { jobs: ExtendedJob[]; registrations: Registration[]; onRegister: (jobId: string, regData: any) => Promise<boolean | 'already-registered'>; userId: string; }

const UserDashboard: React.FC<UserDashboardProps> = ({ jobs, registrations, onRegister, userId }) => {
  const [selectedJob, setSelectedJob] = useState<ExtendedJob | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openOpportunities = jobs.filter(job => (job.status === 'Not Started' || job.status === 'In Progress') && job.remainingResources > 0).sort((a,b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime());

  const userRegisteredJobIds = useMemo(() => new Set(registrations.filter(r => r.userId === userId).map(r => r.jobId)), [registrations, userId]);

  const handleRegisterClick = (job: ExtendedJob) => { setSelectedJob(job); setIsModalOpen(true); };
  const handleCloseModal = () => { setIsModalOpen(false); setSelectedJob(null); };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Open Work Opportunities</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {openOpportunities.map(job => (
          <JobCard key={job.id} job={job} onRegisterClick={handleRegisterClick} isRegistered={userRegisteredJobIds.has(job.id)} />
        ))}
        {openOpportunities.length === 0 && <div className="md:col-span-2 lg:col-span-3"><p className="text-center text-gray-500 p-8 border border-dashed rounded-xl bg-gray-50">No open opportunities available right now. Check back later!</p></div>}
      </div>
      <RegisterModal isOpen={isModalOpen} onClose={handleCloseModal} job={selectedJob} onRegister={onRegister} userId={userId} />
    </div>
  );
};

export default UserDashboard;

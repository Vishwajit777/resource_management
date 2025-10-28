import React from 'react';
import BriefcaseIcon from './icons/BriefcaseIcon';
import BuildingIcon from './icons/BuildingIcon';
import CalendarIcon from './icons/CalendarIcon';

interface ExtendedJob { id: string; workType: string; location: string; dateFrom: string; dateTo: string; requiredResources: number; remainingResources: number; status: string; resourcesFilled?: number; }

interface JobCardProps { job: ExtendedJob; onRegisterClick: (job: ExtendedJob) => void; isRegistered: boolean; }

const JobCard: React.FC<JobCardProps> = ({ job, onRegisterClick, isRegistered }) => {
  const isFull = job.remainingResources <= 0;
  const isActive = job.status === 'Not Started' || job.status === 'In Progress';
  const isAvailable = isActive && !isFull;
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 flex flex-col ${!isAvailable && 'opacity-60 grayscale'}`}>
      <div className="flex items-center space-x-3 mb-2">
        <BriefcaseIcon className="w-6 h-6 text-indigo-500" />
        <h3 className="text-xl font-bold text-gray-800">{job.workType}</h3>
      </div>
      <div className="space-y-1 text-sm text-gray-600 flex-grow">
        <p className="flex items-center"><BuildingIcon className="w-4 h-4 mr-2 text-gray-400"/> <span className="font-medium">Location:</span> {job.location}</p>
        <p className="flex items-center"><CalendarIcon className="w-4 h-4 mr-2 text-gray-400"/> <span className="font-medium">Dates:</span> {job.dateFrom} - {job.dateTo}</p>
        <p className={`font-semibold ${job.remainingResources > 0 ? 'text-red-500' : 'text-green-600'}`}>Open Slots: {job.remainingResources} / {job.requiredResources}</p>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        {isRegistered ? <button className="w-full py-2 text-sm font-semibold rounded-lg bg-green-500 text-white" disabled>Registered!</button> : isAvailable ? <button onClick={() => onRegisterClick(job)} className="w-full py-2 text-sm font-semibold rounded-lg bg-indigo-600 text-white">Register Now</button> : <button className="w-full py-2 text-sm font-semibold rounded-lg bg-gray-400 text-white" disabled>{isFull ? 'Opportunity Full' : 'Not Available'}</button> }
      </div>
    </div>
  );
};

export default JobCard;

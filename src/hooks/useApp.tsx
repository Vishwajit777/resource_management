import { useEffect, useState, useMemo, useCallback } from 'react';
import useAuth from './useAuth';
import apiClient from '../services/api';

type JobStatus = 'Not Started' | 'Completed' | 'In Progress' | 'Hold';

interface Job {
  id: string;
  workType: string;
  location: string;
  dateFrom: string;
  dateTo: string;
  requiredResources: number;
  status: JobStatus;
}

interface Registration {
  id: string;
  jobId: string;
  userName: string;
  mobile: string;
  location: string;
  userId: string;
  registeredAt: number;
}

interface ExtendedJob extends Job {
  resourcesFilled?: number;
  remainingResources: number;
}

export default function useApp() {
  const { currentUser, loading: authLoading } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [jobsRes, regsRes] = await Promise.all([
        apiClient.get('/jobs'),
        apiClient.get('/registrations'),
      ]);
      setJobs((jobsRes && jobsRes.data) || []);
      setRegistrations((regsRes && regsRes.data) || []);
    } catch (e) {
      console.error('Error fetching data from API:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // fetch when auth state known
    if (!authLoading) fetchAll();
  }, [authLoading, fetchAll]);

  const extendedJobs = useMemo(() => {
    const regCounts: { [jobId: string]: number } = {};
    registrations.forEach(r => { regCounts[r.jobId] = (regCounts[r.jobId] || 0) + 1; });
    return jobs.map(job => {
      const filled = regCounts[job.id] || 0;
      return { ...job, resourcesFilled: filled, remainingResources: Math.max(0, job.requiredResources - filled) } as ExtendedJob;
    });
  }, [jobs, registrations]);

  const createJob = useCallback(async (newJob: Omit<Job, 'id' | 'status'>) => {
    try {
      await apiClient.post('/jobs', { ...newJob, status: 'Not Started' });
      await fetchAll();
      return true;
    } catch (e) {
      console.error('createJob error', e);
      return false;
    }
  }, [fetchAll]);

  const updateJobStatus = useCallback(async (jobId: string, newStatus: JobStatus) => {
    try {
      await apiClient.put(`/jobs/${jobId}`, { status: newStatus });
      await fetchAll();
      return true;
    } catch (e) {
      console.error('updateJobStatus error', e);
      return false;
    }
  }, [fetchAll]);

  const registerForJob = useCallback(async (jobId: string, regData: Omit<Registration, 'id' | 'jobId' | 'userId' | 'registeredAt'>) => {
    const userId = currentUser?.username ?? 'guest';
    try {
      // check existing
      const check = await apiClient.get('/registrations', { params: { jobId, userId } });
      if (check.data && check.data.length > 0) return 'already-registered';
      await apiClient.post('/registrations', { ...regData, jobId, userId, registeredAt: Date.now() });
      await fetchAll();
      return true;
    } catch (e) {
      console.error('registerForJob error', e);
      return false;
    }
  }, [currentUser, fetchAll]);

  return {
    isLoading: authLoading || loading,
    user: currentUser,
    userId: currentUser?.username ?? 'guest',
    extendedJobs,
    registrations,
    createJob,
    updateJobStatus,
    registerForJob,
  };
}

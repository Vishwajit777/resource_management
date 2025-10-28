import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged, User } from 'firebase/auth';
import { getFirestore, doc, addDoc, updateDoc, onSnapshot, collection, query, where, getDocs } from 'firebase/firestore';
import { setLogLevel } from '@firebase/firestore';

setLogLevel('debug');

const appId = (globalThis as any).__app_id ?? 'default-app-id';
let firebaseConfig = {} as any;
try {
  const raw = (globalThis as any).__firebase_config ?? null;
  firebaseConfig = raw ? JSON.parse(raw) : {};
} catch (e) {
  firebaseConfig = {};
}
const initialAuthToken = (globalThis as any).__initial_auth_token ?? undefined;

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
  resourcesFilled: number;
  remainingResources: number;
}

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

export default function useFirebase() {
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const setupAuth = async () => {
      try {
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.error('Firebase Auth Error:', error);
      }
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });

    setupAuth();

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    const jobsCollectionRef = collection(db, `artifacts/${appId}/public/data/jobs`);
    const registrationsCollectionRef = collection(db, `artifacts/${appId}/public/data/registrations`);

    const unsubscribeJobs = onSnapshot(jobsCollectionRef, (snapshot) => {
      const jobList: Job[] = snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as Omit<Job, 'id'>) }));
      setJobs(jobList);
    }, (error) => {
      console.error('Firestore Jobs Error:', error);
    });

    const unsubscribeRegs = onSnapshot(registrationsCollectionRef, (snapshot) => {
      const regList: Registration[] = snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as Omit<Registration, 'id'>) }));
      setRegistrations(regList);
    }, (error) => {
      console.error('Firestore Registrations Error:', error);
    });

    return () => {
      unsubscribeJobs();
      unsubscribeRegs();
    };
  }, [user]);

  const extendedJobs = useMemo(() => {
    const regCounts: { [jobId: string]: number } = {};
    registrations.forEach(reg => { regCounts[reg.jobId] = (regCounts[reg.jobId] || 0) + 1; });
    return jobs.map(job => {
      const filled = regCounts[job.id] || 0;
      return { ...job, resourcesFilled: filled, remainingResources: Math.max(0, job.requiredResources - filled) } as ExtendedJob;
    });
  }, [jobs, registrations]);

  const createJob = useCallback(async (newJob: Omit<Job, 'id' | 'status'>) => {
    try {
      const jobsCollectionRef = collection(db, `artifacts/${appId}/public/data/jobs`);
      await addDoc(jobsCollectionRef, { ...newJob, status: 'Not Started' });
      return true;
    } catch (error) {
      console.error('Error creating job:', error);
      return false;
    }
  }, []);

  const updateJobStatus = useCallback(async (jobId: string, newStatus: JobStatus) => {
    try {
      const jobDocRef = doc(db, `artifacts/${appId}/public/data/jobs`, jobId);
      await updateDoc(jobDocRef, { status: newStatus });
      return true;
    } catch (error) {
      console.error('Error updating job status:', error);
      return false;
    }
  }, []);

  const registerForJob = useCallback(async (jobId: string, regData: Omit<Registration, 'id' | 'jobId' | 'userId' | 'registeredAt'>) => {
    if (!user) return false;

    try {
      const q = query(collection(db, `artifacts/${appId}/public/data/registrations`), where('jobId', '==', jobId), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        return 'already-registered' as const;
      }
      const registrationsCollectionRef = collection(db, `artifacts/${appId}/public/data/registrations`);
      await addDoc(registrationsCollectionRef, { ...regData, jobId, userId: user.uid, registeredAt: Date.now() });
      return true;
    } catch (error) {
      console.error('Error registering for job:', error);
      return false;
    }
  }, [user]);

  return { isLoading, user, userId: user?.uid || 'anonymous', extendedJobs, registrations, createJob, updateJobStatus, registerForJob };
}

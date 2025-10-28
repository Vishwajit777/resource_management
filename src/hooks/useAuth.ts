import { useEffect, useState, useCallback } from 'react';
import apiClient from '../services/api';

type User = {
  username: string;
};

const STORAGE_KEY = 'basicAuthCredentials';

const parseStoredUser = (): User | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { username: string; token: string };
    return { username: parsed.username };
  } catch (e) {
    return null;
  }
};

const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const user = parseStoredUser();
    setCurrentUser(user);
    setLoading(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    // Basic-auth: store credentials locally and set Authorization header on api client.
    // If you have a backend endpoint to validate credentials, call it here and only store on success.
    const token = window.btoa(`${username}:${password}`);
    const payload = { username, token };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    apiClient.defaults.headers.common['Authorization'] = `Basic ${token}`;
    setCurrentUser({ username });
    return { username };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    delete apiClient.defaults.headers.common['Authorization'];
    setCurrentUser(null);
  }, []);

  return { currentUser, loading, login, logout } as const;
};

export default useAuth;
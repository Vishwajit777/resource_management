import axios from 'axios';

const STORAGE_KEY = 'basicAuthCredentials';

const apiClient = axios.create({
  baseURL: 'https://api.example.com', // Replace with your API base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Initialize Authorization header from localStorage (if present)
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw) as { username: string; token: string };
    if (parsed && parsed.token) {
      apiClient.defaults.headers.common['Authorization'] = `Basic ${parsed.token}`;
    }
  }
} catch (e) {
  // ignore
}

export const fetchData = async (endpoint: string) => {
  try {
    const response = await apiClient.get(endpoint);
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching data: ${error}`);
  }
};

export const postData = async (endpoint: string, data: any) => {
  try {
    const response = await apiClient.post(endpoint, data);
    return response.data;
  } catch (error) {
    throw new Error(`Error posting data: ${error}`);
  }
};

export default apiClient;
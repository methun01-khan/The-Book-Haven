import axios from 'axios';
import { getAuth } from 'firebase/auth';

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiPublic = axios.create({
  baseURL: BASE,
});

// private instance attaches Firebase token when available
export const apiPrivate = axios.create({
  baseURL: BASE,
});

// interceptor to add token
apiPrivate.interceptors.request.use(async (config) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken(/* forceRefresh */ false);
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.error('Auth token attach error', err);
  }
  return config;
}, (error) => Promise.reject(error));

export default apiPublic;

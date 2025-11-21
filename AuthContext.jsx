import React, { createContext, useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup,
  updateProfile
} from 'firebase/auth';
import toast from 'react-hot-toast';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const register = async ({ name, email, password, photoURL }) => {
    // validations must match spec: 1 uppercase, 1 lowercase, min 6 chars
    const passValid = /(?=.*[A-Z])(?=.*[a-z]).{6,}/;
    if (!passValid.test(password)) {
      throw new Error('Password must be at least 6 chars and include both upper and lower case letters.');
    }
    const res = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(res.user, { displayName: name, photoURL });
    toast.success('Registration successful');
    return res.user;
  };

  const login = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
      .then(res => {
        toast.success('Logged in');
        return res.user;
      })
      .catch(err => { throw err; });
  };

  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider)
      .then(res => { toast.success('Logged in with Google'); return res.user; });
  };

  const logout = async () => {
    await signOut(auth);
    toast.success('Logged out');
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

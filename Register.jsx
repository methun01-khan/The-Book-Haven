import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Register() {
  const { register, googleLogin } = useContext(AuthContext);
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', photoURL:'' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      nav('/');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      nav('/');
    } catch (err) {
      toast.error('Google sign-in failed');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="input input-bordered w-full" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input className="input input-bordered w-full" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input className="input input-bordered w-full" placeholder="Photo URL" value={form.photoURL} onChange={e=>setForm({...form, photoURL:e.target.value})} />
        <input className="input input-bordered w-full" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        <p className="text-sm">Password must include at least one uppercase, one lowercase and be 6+ chars long.</p>
        <div className="flex justify-between items-center">
          <button className="btn" type="submit">Register</button>
          <Link to="/login" className="link">Login</Link>
        </div>
      </form>

      <div className="mt-4">
        <button className="btn btn-outline w-full" onClick={handleGoogle}>Continue with Google</button>
      </div>
    </div>
  );
}

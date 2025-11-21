import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
  const { login, googleLogin } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loc = useLocation();
  const nav = useNavigate();
  const from = loc.state?.from?.pathname || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      nav(from, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Login failed');
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      nav(from, { replace: true });
    } catch (err) {
      toast.error('Google sign-in failed');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <input className="input input-bordered w-full" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input className="input input-bordered w-full" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <div className="flex justify-between items-center">
          <button className="btn" type="submit">Login</button>
          <Link to="/register" className="link">Register</Link>
        </div>
      </form>

      <div className="mt-4">
        <button className="btn btn-outline w-full" onClick={handleGoogle}>Continue with Google</button>
      </div>
      <p className="text-sm mt-2">Forget Password? (Text only)</p>
    </div>
  );
}

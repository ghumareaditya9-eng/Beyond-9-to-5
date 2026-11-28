import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mountain, Lock, Mail, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const user = await login(email, password);
      if (user.role === 'admin' && redirect === '/') {
        navigate('/admin');
      } else {
        navigate(redirect);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoUser = () => {
    setEmail('rohan@example.com');
    setPassword('UserPassword123!');
  };

  const handleFillAdmin = () => {
    setEmail('admin@beyond9to5.com');
    setPassword('AdminPassword123!');
  };

  return (
    <div className="min-h-screen bg-stone-50 py-16 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-elevated border border-stone-200 p-8 sm:p-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-amber-400">
              <Mountain className="w-6 h-6" />
            </div>
            <span className="font-display font-extrabold text-2xl text-forest-950">
              BEYOND <span className="text-adventure-orange">9 TO 5</span>
            </span>
          </Link>
          <h2 className="font-display font-bold text-2xl text-forest-950">Welcome Back, Explorer</h2>
          <p className="text-xs text-stone-500 mt-1">Sign in to manage your bookings and check trail passes.</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-stone-600 uppercase mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-10 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-medium focus:outline-none focus:border-forest-700"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-600 uppercase mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-medium focus:outline-none focus:border-forest-700"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-forest-900 hover:bg-forest-800 text-white font-bold rounded-xl text-sm transition shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 mt-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4 text-adventure-orange" />
          </button>
        </form>

        {/* Quick Demo Fill Buttons for Easy Evaluation */}
        <div className="mt-8 pt-6 border-t border-stone-100 space-y-2">
          <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider text-center mb-2">
            Fast One-Click Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleFillDemoUser}
              className="p-2 bg-stone-100 hover:bg-stone-200 rounded-lg text-[11px] font-bold text-stone-700 text-center transition"
            >
              Demo Traveler
            </button>
            <button
              type="button"
              onClick={handleFillAdmin}
              className="p-2 bg-amber-50 hover:bg-amber-100 rounded-lg text-[11px] font-bold text-amber-900 text-center border border-amber-200 transition"
            >
              Admin Account
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-stone-500">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-forest-800 hover:underline">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

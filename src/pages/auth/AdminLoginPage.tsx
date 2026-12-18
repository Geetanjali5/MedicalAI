import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Activity,
  ShieldCheck,
  KeyRound,
  ArrowLeft
} from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { authenticate } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    let submitEmail = email.trim();
    if (submitEmail.toLowerCase() === 'admin' || !submitEmail.includes('@')) {
      submitEmail = 'admin@medicalai.com';
    }

    const loggedInUser = await authenticate(submitEmail, password, 'admin');
    setIsLoading(false);
    if (loggedInUser) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      setErrorMsg('Invalid administrative credentials. Access requires admin@medicalai.com with password: admin123 or password123.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 text-slate-100 relative overflow-hidden selection:bg-teal-500 selection:text-white">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-teal-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Public Portal</span>
        </Link>

        {/* Card */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-teal-500/20">
              <ShieldCheck className="w-8 h-8" />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="font-extrabold text-white text-xl tracking-tight">MedicalAI</span>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-teal-500/20 text-teal-300 rounded-full border border-teal-400/30">
                  Administration
                </span>
              </div>
              <h2 className="text-xl font-bold text-white">System Administrator Login</h2>
              <p className="text-xs text-slate-400">
                Sign in with administrative credentials to manage clinical workspaces, physicians, and system logs.
              </p>
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800/80 flex items-center gap-2.5 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Administrative Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@medicalai.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Security Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-start gap-2.5 text-[11px] text-slate-400">
              <KeyRound className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
              <span>All administrative actions are cryptographically signed and logged in immutable audit records.</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 disabled:opacity-60 text-white font-semibold rounded-xl text-xs shadow-lg shadow-teal-600/30 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <span>Verifying Security Clearance...</span>
              ) : (
                <>
                  <span>Access Admin Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

        </div>

        {/* Security Notice */}
        <p className="text-center text-[11px] text-slate-500">
          MedicalAI Platform Security • HIPAA & GDPR Architecture Ready
        </p>

      </div>
    </div>
  );
};

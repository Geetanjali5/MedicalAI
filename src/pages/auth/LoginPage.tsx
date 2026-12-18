import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Activity,
  ArrowRight,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface LoginPageProps {
  onNavigate: (tab: string) => void;
  onSuccessRoleRoute: (role: UserRole) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate, onSuccessRoleRoute }) => {
  const { authenticate } = useApp();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRoleHint, setSelectedRoleHint] = useState<UserRole | undefined>(undefined);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const roleParam = searchParams.get('role') as UserRole | null;
    if (roleParam === 'doctor' || roleParam === 'admin' || roleParam === 'patient') {
      setSelectedRoleHint(roleParam);
    } else {
      setSelectedRoleHint(undefined);
    }

    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const isRegisteredSuccess = searchParams.get('registered') === 'true';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    const loggedInUser = await authenticate(email, password, selectedRoleHint);
    setIsLoading(false);
    if (loggedInUser) {
      onSuccessRoleRoute(loggedInUser.role);
    } else {
      setErrorMsg('Invalid email or password. Please verify your credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        
        {/* Left Branding Side */}
        <div className="lg:col-span-5 bg-gradient-to-br from-teal-800 via-teal-900 to-slate-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle glow circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
                <Activity className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-white text-xl tracking-tight">MedicalAI</span>
            </div>

            <div className="space-y-3 pt-4">
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-teal-500/20 text-teal-300 rounded-full border border-teal-400/30">
                Unified Clinical Workspace
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                Welcome back to your healthcare portal.
              </h2>
              <p className="text-xs text-teal-100/80 leading-relaxed">
                Log in to access your continuous clinical history, consult with medical specialists, review multimodal AI insights, and manage treatment regimens.
              </p>
            </div>
          </div>

          {/* Security & Features Highlight Box */}
          <div className="mt-8 pt-6 border-t border-teal-700/40 space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-teal-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <p className="text-[11px] font-bold uppercase tracking-wider">
                Protected Healthcare Portal
              </p>
            </div>
            <div className="space-y-2 text-xs text-teal-100/80">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-teal-400/15">
                <Lock className="w-4 h-4 text-teal-300 flex-shrink-0" />
                <span>AES-256 encrypted clinical data storage</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-teal-400/15">
                <Sparkles className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                <span>Multimodal AI diagnostic assistance</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Form Side */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
          
          <div className="space-y-6">
            
            <div className="space-y-1.5">
              <h3 className="text-2xl font-bold text-slate-900">Welcome back</h3>
              <p className="text-xs text-slate-500">
                Sign in to your MedicalAI workspace
              </p>
            </div>

            {isRegisteredSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Account registered successfully! Please enter your password to sign in.</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => onNavigate('forgot-password')}
                    className="text-xs text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
                  />
                  <span className="text-xs text-slate-600">Remember this device</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 transition-all flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? (
                  <span>Authenticating Clinical Workspace...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Don't have an account yet?</span>
            <button
              onClick={() => onNavigate('register')}
              className="text-teal-600 hover:text-teal-700 font-semibold"
            >
              Create Account →
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

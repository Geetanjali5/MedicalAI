import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Activity,
  ArrowRight,
  Lock,
  Mail,
  User,
  Phone,
  Stethoscope,
  HeartPulse,
  Building,
  Award,
  Calendar,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface RegisterPageProps {
  onNavigate: (tab: string) => void;
  onSuccessRoleRoute: (role: UserRole) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate, onSuccessRoleRoute }) => {
  const { register } = useApp();
  
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Doctor fields
  const [licenseNumber, setLicenseNumber] = useState('');
  const [specialization, setSpecialization] = useState('Cardiologist & Internal Medicine');
  const [hospital, setHospital] = useState('');
  const [experienceYears, setExperienceYears] = useState('10');

  // Patient fields
  const [dob, setDob] = useState('1990-01-01');
  const [gender, setGender] = useState('Male');
  const [emergencyContact, setEmergencyContact] = useState('');

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (!agreedToTerms) {
      setErrorMsg('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      register({
        name: fullName,
        email,
        phone,
        password,
        role,
        ...(role === 'doctor'
          ? {
              licenseNumber,
              specialization,
              hospital: hospital || 'Multi-Specialty Medical Center',
              experienceYears: parseInt(experienceYears, 10) || 5,
              status: 'pending' // Doctors are pending until admin approval
            }
          : {
              dob,
              gender,
              emergencyContact,
              status: 'active'
            })
      });

      setIsLoading(false);
      onNavigate(`login?registered=true&role=${role}&email=${encodeURIComponent(email)}`);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-teal-800 to-teal-950 p-6 sm:p-8 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-teal-300/30 flex items-center justify-center text-teal-300">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Create your MedicalAI account</h2>
              <p className="text-xs text-teal-200/80">Select your role to configure your clinical workspace</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('login')}
            className="text-xs text-teal-200 hover:text-white font-medium bg-white/10 px-3 py-1.5 rounded-lg border border-teal-400/30 transition-colors"
          >
            Already have an account? Sign In
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleRegister} className="p-6 sm:p-8 space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              I am registering as:
            </label>
            <div className="grid grid-cols-2 gap-4">
              
              <button
                type="button"
                onClick={() => setRole('patient')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                  role === 'patient'
                    ? 'border-teal-600 bg-teal-50/50 shadow-sm ring-2 ring-teal-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role === 'patient' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">Patient</p>
                  <p className="text-[11px] text-slate-500">Manage appointments, health records & AI assistant</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('doctor')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                  role === 'doctor'
                    ? 'border-teal-600 bg-teal-50/50 shadow-sm ring-2 ring-teal-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role === 'doctor' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">Doctor / Clinician</p>
                  <p className="text-[11px] text-slate-500">Clinical practice, patients, reports & AI Copilot</p>
                </div>
              </button>

            </div>
          </div>

          {/* Common Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={role === 'doctor' ? 'Dr. John Doe' : 'John Doe'}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">Confirm Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

          </div>

          {/* Role-Specific Fields */}
          {role === 'doctor' ? (
            <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100 space-y-4 animate-in fade-in duration-150">
              <p className="text-xs font-bold text-teal-900 uppercase tracking-wider">
                Doctor Professional Verification
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Medical License Number</label>
                  <input
                    type="text"
                    required
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="MCI-KA-2024-XXXXX"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Specialization</label>
                  <select
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  >
                    <option value="Cardiologist & Internal Medicine">Cardiologist & Internal Medicine</option>
                    <option value="Neurology & Neurosciences">Neurology & Neurosciences</option>
                    <option value="Endocrinologist & Diabetologist">Endocrinologist & Diabetologist</option>
                    <option value="Pulmonology & Respiratory Medicine">Pulmonology & Respiratory Medicine</option>
                    <option value="General & Family Medicine">General & Family Medicine</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Hospital / Clinic Name</label>
                  <input
                    type="text"
                    required
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="e.g. Apollo Hospital Bangalore"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Years of Experience</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    required
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-4 animate-in fade-in duration-150">
              <p className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                Patient Demographics & Safety
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Date of Birth</label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Emergency Contact</label>
                  <input
                    type="text"
                    required
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+91 98765 00000 (Spouse)"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Terms Agreement */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="terms"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
            />
            <label htmlFor="terms" className="text-xs text-slate-600 cursor-pointer">
              I agree to the <span className="text-teal-700 font-semibold underline">Terms of Service</span> and <span className="text-teal-700 font-semibold underline">Clinical Data Privacy Policy</span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span>Creating Clinical Account...</span>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};

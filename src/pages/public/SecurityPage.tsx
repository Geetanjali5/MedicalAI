import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Shield,
  Lock,
  Key,
  Database,
  FileCheck,
  Server,
  UserCheck,
  LogOut,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  EyeOff
} from 'lucide-react';

export const SecurityPage: React.FC = () => {
  const securityPillars = [
    {
      icon: Shield,
      title: 'Data Protection & Isolation',
      desc: 'Patient diagnostic files, consultation notes, and laboratory records are partitioned per patient identifier, ensuring cryptographic isolation and preventing data bleed across accounts.'
    },
    {
      icon: Lock,
      title: 'Authentication & Authorization',
      desc: 'Stateful session validation with protected route guards. Route navigation strictly verifies active user context before granting access to clinical dashboards.'
    },
    {
      icon: UserCheck,
      title: 'Role-Based Access Control (RBAC)',
      desc: 'Rigid privilege separation separating Patient and Doctor roles. Patients can only query their own telemetry; doctors can only access assigned consultations and patients.'
    },
    {
      icon: EyeOff,
      title: 'Protected Patient Information (PHI)',
      desc: 'Strict least-privilege exposure. Medical summaries, lab results, and medication records are restricted to authenticated owners and verified attending physicians.'
    },
    {
      icon: Key,
      title: 'Secure Session Handling & Logout',
      desc: 'Explicit session termination upon logout with immediate credential cleanup in client-side memory and browser session state.'
    },
    {
      icon: Key,
      title: 'Password & Credential Protection',
      desc: 'Standardized password validation rules, credential verification workflows, and secure token recovery mechanisms for password reset procedures.'
    },
    {
      icon: FileCheck,
      title: 'Input Validation & Sanitization',
      desc: 'Comprehensive schema validation on all inputs (forms, appointment booking, e-prescriptions, lab uploads) to protect against XSS, injection attacks, and payload corruption.'
    },
    {
      icon: Server,
      title: 'API & Telemetry Security',
      desc: 'Scoped endpoints, CORS constraints, request validation, and defensive data transformation preventing unauthorized payload inspection.'
    },
    {
      icon: Database,
      title: 'Audit & Access Logging',
      desc: 'Immutable audit trail capturing all critical actions—including user logins, record uploads, prescription creations, and status modifications with timestamps and action tags.'
    },
    {
      icon: ShieldCheck,
      title: 'Privacy-Focused Architecture',
      desc: 'Privacy by design. No patient records or sensitive clinical documents are indexed into public search engines or shared with unauthorized third-party trackers.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 px-6 lg:px-12 py-3.5 transition-all shadow-soft-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight">MedicalAI</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-teal-50 text-teal-700 rounded-full border border-teal-200/70">
                  Security Overview
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Intelligent Healthcare. One Connected Clinical Workspace.</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-teal-700 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-teal-700 transition-colors">About</Link>
            <Link to="/security" className="text-teal-700 font-semibold transition-colors">Security</Link>
            <a href="/#contact" className="hover:text-teal-700 transition-colors">Contact</a>
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-100 rounded-xl transition-all"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm shadow-teal-600/30 transition-all flex items-center gap-2 hover:translate-y-[-1px]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-6 lg:px-12 bg-gradient-to-b from-teal-50/50 via-white to-slate-50 border-b border-slate-200/60">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <Shield className="w-3.5 h-3.5 text-teal-600" />
            <span>Clinical Security & Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Security, Privacy & Data Architecture
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            MedicalAI is engineered with privacy-by-design and rigorous role isolation principles to ensure patient records and clinical workflows remain securely segregated.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto py-16 px-6 lg:px-12 space-y-16">
        
        {/* Prototype & Compliance Disclosure Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/80 border border-blue-200 text-blue-950 space-y-3">
          <div className="flex items-center gap-2.5 font-bold text-sm text-blue-900">
            <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <span>Engineering Architecture & Prototype Disclosure</span>
          </div>
          <p className="text-xs leading-relaxed text-blue-900/90">
            This deployment of MedicalAI is an engineering demonstration prototype showcasing clinical UI workflows, multimodal document extraction concepts, and role-based route governance. Full production clinical deployments require formal third-party regulatory certification, enterprise Business Associate Agreements (BAA), dedicated hardware security modules (HSM), and institutional review prior to ingesting real patient protected health information (PHI).
          </p>
        </div>

        {/* Security Pillars Grid */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Core Security & Governance Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Key mechanisms engineered into the MedicalAI platform architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {securityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-soft-sm hover:shadow-soft-md transition-all space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200/60 text-teal-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deep Dive Section: Role Isolation & Audit Trail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-5">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Role Isolation & Boundary Enforcement</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              MedicalAI maintains strict authorization barriers. Patient routes (<code className="text-teal-300">/patient/*</code>) and Doctor routes (<code className="text-teal-300">/doctor/*</code>) are evaluated on every navigation change. If an unauthenticated or unauthorized user attempts direct URL traversal, the application immediately diverts them to the authentication portal.
            </p>
            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span>Zero cross-patient profile leakage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span>Protected layout wrappers with route guards</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm space-y-5">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Audit Trails & Activity Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every significant clinical event—including authentication, prescription generation, appointment booking, lab report review, and status update—is recorded with actor ID, module name, timestamp, and action result. This establishes continuous transparency for clinical oversight.
            </p>
            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Traceable modification events</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Structured audit metadata per clinical action</span>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-300 py-12 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-500 text-white flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-white text-base">MedicalAI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Intelligent Healthcare. One Connected Clinical Workspace for patients and doctors.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Navigation</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/" className="hover:text-teal-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-teal-400">About Platform</Link></li>
              <li><Link to="/security" className="hover:text-teal-400">Security & Architecture</Link></li>
              <li><a href="/#contact" className="hover:text-teal-400">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Portals</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/login?role=patient" className="hover:text-teal-400">Patient Portal</Link></li>
              <li><Link to="/login?role=doctor" className="hover:text-teal-400">Doctor Portal</Link></li>
              <li><Link to="/register" className="hover:text-teal-400">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Support</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Security disclosures & architecture inquiries: <strong>security@medicalai.com</strong>.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 MedicalAI Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-teal-400">Login</Link>
            <Link to="/register" className="hover:text-teal-400">Get Started</Link>
          </div>
        </div>
      </footer>

    </div>
  );
};

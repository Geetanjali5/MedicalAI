import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Shield,
  Sparkles,
  Bot,
  FileText,
  Calendar,
  HeartPulse,
  Stethoscope,
  Users,
  CheckCircle2,
  Cpu,
  Lock,
  Layers,
  PhoneCall,
  AlertTriangle
} from 'lucide-react';

export const AboutPage: React.FC = () => {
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
                  About Platform
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Intelligent Healthcare. One Connected Clinical Workspace.</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-teal-700 transition-colors">Home</Link>
            <Link to="/about" className="text-teal-700 font-semibold transition-colors">About</Link>
            <Link to="/security" className="hover:text-teal-700 transition-colors">Security</Link>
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
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Unified Healthcare Technology</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Intelligent Healthcare. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">
              One Connected Clinical Workspace.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            MedicalAI bridges the gap between diagnostic data, patient health management, and physician workflows through modern software engineering and multimodal artificial intelligence.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="max-w-6xl mx-auto py-16 px-6 lg:px-12 space-y-20">

        {/* Section 1: What is MedicalAI */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-5">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Platform Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              What is MedicalAI?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              MedicalAI is a centralized clinical workspace that unifies patients, healthcare professionals, diagnostic telemetry, and clinical documentation into a single intuitive application.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rather than navigating fragmented health portals, paper records, and separate scheduling tools, MedicalAI organizes patient visits, laboratory results, e-prescriptions, medication reminders, and assistive AI summaries in one continuous longitudinal timeline.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-soft-sm space-y-1.5">
                <HeartPulse className="w-5 h-5 text-emerald-600" />
                <h4 className="text-xs font-bold text-slate-900">Patient-Centered</h4>
                <p className="text-[11px] text-slate-500">Accessible health histories, dosage schedules & doctor communication.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-soft-sm space-y-1.5">
                <Stethoscope className="w-5 h-5 text-teal-600" />
                <h4 className="text-xs font-bold text-slate-900">Clinician-Focused</h4>
                <p className="text-[11px] text-slate-500">Rapid report review, smart e-prescribing & structured patient timelines.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-800 to-slate-900 text-white shadow-xl space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-teal-300">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">The Core Mission</h3>
              <p className="text-xs text-teal-100/80 leading-relaxed">
                To simplify clinical data management and empower patients and doctors with structured, contextual, and timely medical information.
              </p>
              <div className="pt-2 border-t border-teal-700/50 space-y-2 text-xs text-teal-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Eliminate lost medical papers & records</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Improve prescription adherence</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Fast diagnostic report synthesis</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Multimodal Clinical Assistance Concept */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-soft-md space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Intelligent Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Multimodal Clinical Assistance Concept
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Medical documents arrive in multiple formats: digital PDFs, scanned laboratory slips, imaging notes, and prescription sheets. MedicalAI applies multimodal processing principles to structure this data into actionable insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Document Intelligence & OCR</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Extracts lab biomarkers (HbA1c, lipid profiles, CBC, liver panels) and flags abnormal values against reference standards.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">AI Health Assistant</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Provides patients with plain-language explanations of their laboratory results, helping them prepare informed questions for their doctors.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Clinician Copilot</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Synthesizes historical visit notes, compares multi-year lab reports side-by-side, and generates structured SOAP consultation notes.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Dual Clinical Workflows */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Designed for Both Patients & Doctors
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tailored interfaces built specifically for the needs of each healthcare participant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Patient Workflow */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Patient-Focused Healthcare</h3>
                  <p className="text-xs text-slate-500">Active health empowerment</p>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Interactive 6-Step Booking:</strong> Filter by specialty, hospital, date, and morning/afternoon consultation slots.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>E-Prescription Management:</strong> View active prescriptions, dosage frequencies, and refill schedules.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Automated Medication Reminders:</strong> Track morning, afternoon, and night doses with instant status toggles.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Emergency Assistance:</strong> Instant 1-click access to emergency numbers, nearby hospitals, and emergency health summaries.</span>
                </li>
              </ul>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800"
              >
                <span>Register as a Patient</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Doctor Workflow */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-teal-200/80 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Doctor-Focused Clinical Workflow</h3>
                  <p className="text-xs text-slate-500">Modern clinical practice tools</p>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Comprehensive Patient Profiles:</strong> Access medical history, chronic conditions, and past lab panels before consultations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Side-by-Side Lab Review:</strong> Compare current vs past lab test results to detect longitudinal biomarker trends.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>AI Consultation Notes:</strong> Draft structured diagnostic notes and treatment plans with AI Copilot suggestions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Clinical Task Manager:</strong> Prioritize urgent follow-ups, pending reviews, and prescription sign-offs.</span>
                </li>
              </ul>

              <Link
                to="/login?role=doctor"
                className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 hover:text-teal-800"
              >
                <span>Doctor Workspace Login</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Section 4: Mandatory Clinical Disclaimer */}
        <div className="p-6 sm:p-8 rounded-3xl bg-amber-50/80 border border-amber-200/90 text-amber-950 space-y-3">
          <div className="flex items-center gap-2.5 font-bold text-sm text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>Important Medical & Clinical Notice</span>
          </div>
          <p className="text-xs leading-relaxed text-amber-900/90">
            <strong>MedicalAI is an assistive software platform and does NOT replace qualified medical professionals, physicians, or emergency healthcare services.</strong> All AI-generated summaries, biomarker extractions, and clinical suggestions are assistive tools intended to facilitate healthcare communication. Patients should never alter medications, disregard professional medical advice, or delay seeking clinical care based on software summaries. In an emergency, always contact national emergency services immediately.
          </p>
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
              Questions or clinical inquiries? Reach our support team at <strong>support@medicalai.com</strong>.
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

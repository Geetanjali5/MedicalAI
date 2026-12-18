import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  HelpCircle,
  Building,
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<'patient' | 'doctor' | 'general'>('patient');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<{ name?: string; email?: string; subject?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: { name?: string; email?: string; subject?: string; message?: string } = {};
    if (!name.trim()) errs.name = 'Please enter your full name.';
    
    if (!email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!subject.trim()) errs.subject = 'Please provide a subject line.';
    if (!message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Prototype simulation delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCategory('patient');
    setSubject('');
    setMessage('');
    setErrors({});
    setIsSubmitted(false);
  };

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
                  Contact Support
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Intelligent Healthcare. One Connected Clinical Workspace.</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-teal-700 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-teal-700 transition-colors">About</Link>
            <Link to="/security" className="hover:text-teal-700 transition-colors">Security</Link>
            <Link to="/contact" className="text-teal-700 font-semibold transition-colors">Contact</Link>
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

      {/* Hero Header */}
      <section className="py-12 px-6 lg:px-12 bg-gradient-to-b from-teal-50/50 via-white to-slate-50 border-b border-slate-200/60">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <Mail className="w-3.5 h-3.5 text-teal-600" />
            <span>Support & Communications Desk</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch with MedicalAI
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Have questions about clinical workspace integrations, patient portal features, or technical support? Our team is here to assist.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto py-12 px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-sm space-y-6">
              <h3 className="text-base font-bold text-slate-900">Direct Support Channels</h3>
              
              <div className="space-y-4 text-xs">
                
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Support & Inquiries</p>
                    <a href="mailto:support@medicalai.com" className="text-teal-600 hover:text-teal-700 font-medium">
                      support@medicalai.com
                    </a>
                    <p className="text-[10px] text-slate-400 mt-0.5">Average response time: &lt; 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Clinical Desk Phone</p>
                    <a href="tel:+918040005000" className="text-teal-600 hover:text-teal-700 font-medium">
                      +91 (080) 4000-5000
                    </a>
                    <p className="text-[10px] text-slate-400 mt-0.5">Mon – Fri: 9:00 AM – 6:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Technology Center</p>
                    <p className="text-slate-600">42, Indiranagar 100ft Road, Bangalore, KA 560038, India</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Emergency Notice */}
            <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Urgent Clinical Emergency?</span>
              </div>
              <p className="text-[11px] text-amber-900/80 leading-relaxed">
                This contact form is for non-emergency inquiries. For medical emergencies, please call national emergency services (<strong>112 / 102 / 911</strong>) or visit the nearest emergency care facility immediately.
              </p>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-soft-md">
              
              {isSubmitted ? (
                <div className="text-center py-8 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-soft-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">Message Received Successfully!</h3>
                    <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-slate-800">{name}</strong>. Your inquiry regarding "<span className="text-slate-800">{subject}</span>" has been logged into our support ticketing queue.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-[11px] text-teal-900 text-left space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                      <span>Prototype Demonstration Notice</span>
                    </p>
                    <p className="text-teal-800/90 leading-relaxed">
                      This inquiry has been validated and recorded locally in your session. In a production environment, this triggers an automated email dispatcher and support ticket assignment.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Send us a Message</h3>
                    <p className="text-xs text-slate-500">Fill out the form below and we will respond promptly.</p>
                  </div>

                  {/* Category Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">I am contacting as:</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(['patient', 'doctor', 'general'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`py-2 px-3 rounded-xl border text-xs font-medium capitalize transition-all ${
                            category === cat
                              ? 'border-teal-600 bg-teal-50 text-teal-800 ring-2 ring-teal-500/20'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {cat === 'general' ? 'General Inquiry' : cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: undefined }); }}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 transition-all ${
                          errors.name ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-600'
                        }`}
                      />
                      {errors.name && <p className="text-[10px] text-rose-600">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: undefined }); }}
                        placeholder="name@example.com"
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 transition-all ${
                          errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-600'
                        }`}
                      />
                      {errors.email && <p className="text-[10px] text-rose-600">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Subject *</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => { setSubject(e.target.value); if (errors.subject) setErrors({ ...errors, subject: undefined }); }}
                      placeholder="e.g. Question about appointment scheduling or lab upload"
                      className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 transition-all ${
                        errors.subject ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-600'
                      }`}
                    />
                    {errors.subject && <p className="text-[10px] text-rose-600">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Message *</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors({ ...errors, message: undefined }); }}
                      placeholder="Please provide details about your inquiry..."
                      className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 transition-all ${
                        errors.message ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-600'
                      }`}
                    />
                    {errors.message && <p className="text-[10px] text-rose-600">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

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
              <li><Link to="/contact" className="hover:text-teal-400">Contact Support</Link></li>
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
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Notice</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              MedicalAI is an assistive clinical intelligence platform and does not replace emergency medical care.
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

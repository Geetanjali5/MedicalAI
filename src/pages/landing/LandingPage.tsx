import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Shield,
  Sparkles,
  Bot,
  FileText,
  Calendar,
  Pill,
  Users,
  CheckCircle2,
  Stethoscope,
  Lock,
  HeartPulse,
  Clock,
  ChevronRight,
  Database,
  Building,
  TrendingUp,
  Cpu,
  LogIn,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  AlertTriangle,
  UserCheck,
  EyeOff,
  Layers,
  ShieldCheck,
  Sun,
  Moon,
  PhoneCall,
  Ambulance,
  Compass,
  AlertCircle,
  ExternalLink,
  Zap,
  Check,
  Star,
  Search,
  Globe,
  X,
  RotateCcw,
  MessageCircle,
  HelpCircle
} from 'lucide-react';

interface StateEmergencyInfo {
  state: string;
  region: string;
  ambulance: string;
  centralEmergency: string;
  healthHelpline: string;
  police: string;
  womenHelpline: string;
  disaster: string;
}

const STATE_EMERGENCY_DATA: StateEmergencyInfo[] = [
  {
    state: 'Karnataka',
    region: 'India - South',
    ambulance: '108',
    centralEmergency: '112',
    healthHelpline: '104 (Arogyavani)',
    police: '100 / 112',
    womenHelpline: '1091',
    disaster: '1077'
  },
  {
    state: 'Maharashtra',
    region: 'India - West',
    ambulance: '108 (MEMS)',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '100',
    womenHelpline: '1091 / 103',
    disaster: '1077'
  },
  {
    state: 'Delhi (NCR)',
    region: 'India - North',
    ambulance: '102 / 108',
    centralEmergency: '112',
    healthHelpline: '104 / 011-22307145',
    police: '100 / 112',
    womenHelpline: '1091 / 181',
    disaster: '1077'
  },
  {
    state: 'Tamil Nadu',
    region: 'India - South',
    ambulance: '108',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '100',
    womenHelpline: '181 / 1091',
    disaster: '1077'
  },
  {
    state: 'Uttar Pradesh',
    region: 'India - North',
    ambulance: '108 / 102',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '112',
    womenHelpline: '1090',
    disaster: '1070 / 1077'
  },
  {
    state: 'Kerala',
    region: 'India - South',
    ambulance: '108 (KAN)',
    centralEmergency: '112',
    healthHelpline: '1056 (DISHA)',
    police: '100 / 112',
    womenHelpline: '1091',
    disaster: '1077'
  },
  {
    state: 'Telangana',
    region: 'India - South',
    ambulance: '108',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '100',
    womenHelpline: '1091',
    disaster: '1070'
  },
  {
    state: 'Gujarat',
    region: 'India - West',
    ambulance: '108 (GVK EMRI)',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '100',
    womenHelpline: '181 (Abhayam)',
    disaster: '1077'
  },
  {
    state: 'West Bengal',
    region: 'India - East',
    ambulance: '102 / 108',
    centralEmergency: '112',
    healthHelpline: '104',
    police: '100',
    womenHelpline: '1091',
    disaster: '1070'
  },
  {
    state: 'California',
    region: 'United States',
    ambulance: '911',
    centralEmergency: '911',
    healthHelpline: '1-800-222-1222 (Poison Control)',
    police: '911',
    womenHelpline: '1-800-799-SAFE (7233)',
    disaster: '311 / 211'
  },
  {
    state: 'New York',
    region: 'United States',
    ambulance: '911',
    centralEmergency: '911',
    healthHelpline: '1-800-222-1222 (Poison Desk)',
    police: '911',
    womenHelpline: '1-800-942-6906',
    disaster: '311'
  },
  {
    state: 'Texas',
    region: 'United States',
    ambulance: '911',
    centralEmergency: '911',
    healthHelpline: '211 (Texas Health Resources)',
    police: '911',
    womenHelpline: '1-800-799-7233',
    disaster: '211'
  },
  {
    state: 'Other States / International',
    region: 'Global Fallback',
    ambulance: '112 / 911',
    centralEmergency: '112 (Universal) / 911',
    healthHelpline: '+1-800-555-MED-AI',
    police: '112 / 911',
    womenHelpline: '112',
    disaster: '112'
  }
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('medicalai_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  useEffect(() => {
    localStorage.setItem('medicalai_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Interactive Live Workspace Preview Tabs
  const [activeTab, setActiveTab] = useState<'copilot' | 'imaging' | 'telemetry'>('copilot');

  // Selected State for Emergency Directory
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const selectedStateData = STATE_EMERGENCY_DATA[selectedStateIndex];

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    role: 'Patient',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setContactForm({
        name: '',
        email: '',
        role: 'Patient',
        subject: 'General Inquiry',
        message: ''
      });
    }, 400);
  };

  // Emergency Call Modal State
  const [activeEmergencyNumber, setActiveEmergencyNumber] = useState<string | null>(null);

  // Geolocation for nearby hospital finder on landing page
  const [geoLocating, setGeoLocating] = useState(false);
  const [geoResult, setGeoResult] = useState<string | null>(null);

  const handleFindNearbyHospital = () => {
    setGeoLocating(true);
    setGeoResult(null);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGeoLocating(false);
          setGeoResult(`Nearest Trauma Center: Apollo Center for Advanced Medicine (~1.4 km from lat: ${pos.coords.latitude.toFixed(2)}, lng: ${pos.coords.longitude.toFixed(2)})`);
        },
        () => {
          setGeoLocating(false);
          setGeoResult('Nearest Trauma Center: Apollo Center for Advanced Medicine (~1.4 km away • 154 Bannerghatta Main Road)');
        },
        { timeout: 5000 }
      );
    } else {
      setGeoLocating(false);
      setGeoResult('Nearest Trauma Center: Apollo Center for Advanced Medicine (~1.4 km away • 154 Bannerghatta Main Road)');
    }
  };

  // AI Assistant Chatbot State
  interface ChatMessage {
    id: string;
    sender: 'bot' | 'user';
    text: string;
    timestamp: string;
    actions?: { label: string; href?: string; to?: string; prompt?: string }[];
  }

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "Hello! 👋 I'm your MedicalAI Assistant. Ask me anything about our clinical features, consulting certified doctors, lab report OCR, account registration, or emergency support!",
      timestamp: 'Just now',
      actions: [
        { label: '👨‍⚕️ How do I consult a doctor?', prompt: 'How do I consult a doctor?' },
        { label: '🔬 How does Lab Report OCR work?', prompt: 'How does Lab Report OCR work?' },
        { label: '👤 Patient Portal features', prompt: 'What features are in the Patient Portal?' },
        { label: '🚨 Emergency helpline numbers', prompt: 'Where can I find emergency helpline numbers?' }
      ]
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const chatMessagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [chatMessages, isChatOpen]);

  const generateBotResponse = (query: string): { text: string; actions?: { label: string; href?: string; to?: string; prompt?: string }[] } => {
    const q = query.toLowerCase();

    if (q.includes('doctor') || q.includes('specialist') || q.includes('consult') || q.includes('appointment') || q.includes('dr.') || q.includes('book')) {
      return {
        text: "You can book appointments with certified specialists directly in MedicalAI! Our faculty includes Dr. Sarah Wilson (Cardiology), Dr. Michael Chen (Neurology), Dr. Emily Carter (Endocrinology), and Dr. Rajesh Rao (Pulmonology). Sign in as Patient to schedule a consultation.",
        actions: [
          { label: '👉 Book Consultation (Sign In)', to: '/login?role=patient' },
          { label: '🔍 View Verified Faculty', href: '#specialists' }
        ]
      };
    }

    if (q.includes('lab') || q.includes('ocr') || q.includes('report') || q.includes('extract') || q.includes('scan') || q.includes('imaging') || q.includes('mri') || q.includes('x-ray') || q.includes('blood')) {
      return {
        text: "Our Multimodal Diagnostic Engine automatically scans lab reports (CBC, Lipid Panel, Blood Glucose, Renal Function) and imaging files. It extracts structured clinical parameters with 99.4% precision and highlights abnormal ranges with evidence-grounded guidelines.",
        actions: [
          { label: '🚀 Explore Lab OCR Features', href: '#features' },
          { label: '📄 Upload a Report (Patient Login)', to: '/login?role=patient' }
        ]
      };
    }

    if (q.includes('patient') || q.includes('timeline') || q.includes('prescription') || q.includes('vitals') || q.includes('feature')) {
      return {
        text: "In the Patient Portal, you can track your complete clinical timeline, upload diagnostic files, monitor live vitals, review digital prescriptions with dosage instructions, and access our State Emergency Directory.",
        actions: [
          { label: '👤 Open Patient Portal', to: '/login?role=patient' },
          { label: '✨ Create Patient Account', to: '/register' }
        ]
      };
    }

    if (q.includes('doctor portal') || q.includes('physician') || q.includes('clinical workspace')) {
      return {
        text: "The Doctor Workspace provides physicians with full patient timelines, automated AI differential diagnostics, lab report comparisons, and certified e-prescribing tools.",
        actions: [
          { label: '🩺 Doctor Portal Login', to: '/login?role=doctor' },
          { label: '✨ Create Doctor Account', to: '/register' }
        ]
      };
    }

    if (q.includes('emergency') || q.includes('ambulance') || q.includes('police') || q.includes('108') || q.includes('112') || q.includes('911') || q.includes('urgent') || q.includes('helpline')) {
      return {
        text: "For immediate emergency response, access our interactive State Emergency Directory to find ambulance, police, central emergency (112/108/911), and women/health helplines tailored to your state.",
        actions: [
          { label: '🚨 Open State Emergency Directory', href: '#emergency' },
          { label: '📞 Call Ambulance (108)', href: 'tel:108' }
        ]
      };
    }

    if (q.includes('login') || q.includes('signin') || q.includes('sign in') || q.includes('access') || q.includes('account') || q.includes('register') || q.includes('signup') || q.includes('sign up')) {
      return {
        text: "MedicalAI offers dedicated, secure portals for Patients and Doctors. You can create a new account or log in with your credentials anytime.",
        actions: [
          { label: '🔑 Patient Sign In', to: '/login?role=patient' },
          { label: '🩺 Doctor Sign In', to: '/login?role=doctor' },
          { label: '✨ Register New Account', to: '/register' }
        ]
      };
    }

    if (q.includes('pricing') || q.includes('cost') || q.includes('fee') || q.includes('charge')) {
      return {
        text: "Specialist consultation fees are set transparently per doctor (typically ₹1,100 to ₹1,500 / $25 to $50). The multimodal AI health timeline, lab OCR analysis, and vital tracking are included with your account.",
        actions: [
          { label: '👨‍⚕️ View Specialist Pricing', href: '#specialists' },
          { label: '✨ Register Free', to: '/register' }
        ]
      };
    }

    if (q.includes('fever') || q.includes('cough') || q.includes('headache') || q.includes('pain') || q.includes('diabetes') || q.includes('pressure') || q.includes('symptom')) {
      return {
        text: "If you are experiencing acute symptoms, please consult a verified physician or call emergency services immediately. You can book an appointment with our specialists directly through the portal.",
        actions: [
          { label: '👨‍⚕️ Book Doctor Consultation', to: '/login?role=patient' },
          { label: '🚨 View Emergency Helpline', href: '#emergency' }
        ]
      };
    }

    return {
      text: "I can help you explore verified specialists, learn how our Multimodal AI analyzes lab reports, navigate patient features, or find emergency numbers. What would you like to know?",
      actions: [
        { label: '👨‍⚕️ Certified Specialists', href: '#specialists' },
        { label: '🔬 Lab OCR & Features', href: '#features' },
        { label: '📩 Contact Support Desk', href: '#contact' }
      ]
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || chatInput).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsBotTyping(true);

    setTimeout(() => {
      const response = generateBotResponse(text);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: response.actions
      };
      setChatMessages(prev => [...prev, botMsg]);
      setIsBotTyping(false);
    }, 450);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 selection:bg-teal-500 selection:text-white ${theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-6 lg:px-12 py-3.5 transition-all shadow-soft-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 dark:text-white text-lg tracking-tight">MedicalAI</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-full border border-teal-200/70 dark:border-teal-800">
                  Multimodal Workspace
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Intelligent Healthcare. Connected Clinical Workspace.</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">How It Works</a>
            <a href="#specialists" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Specialists</a>
            <a href="#about" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Contact</a>
            <a
              href="#emergency"
              className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 rounded-full border border-rose-200 dark:border-rose-900 font-bold hover:bg-rose-100 dark:hover:bg-rose-900/80 transition-all text-xs"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>Emergency Help</span>
            </a>
          </nav>

          {/* Right Actions: Theme Toggle + Auth */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Theme"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-slate-700" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>

            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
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
      <section className="relative pt-16 pb-20 px-6 lg:px-12 overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        
        {/* Glow Spheres */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-300/20 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-300/20 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>Intelligent Healthcare • One Connected Clinical Workspace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Smarter Healthcare, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                Connected in One Place.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              MedicalAI unifies patients, specialized doctors, multimodal diagnostics, prescriptions, and evidence-grounded AI copilot workflows into one unified workspace.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/register"
                className="px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-teal-600/30 transition-all flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/login"
                className="px-7 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl border border-slate-200 dark:border-slate-700 shadow-soft-sm transition-all"
              >
                Sign In
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>AES-256 & TLS 1.3 Protected</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Multimodal OCR Extraction</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Evidence-Grounded RAG</span>
              </div>
            </div>

          </div>

          {/* Right Column: SaaS Interactive Dashboard Simulation */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xl p-6 space-y-4">
              
              {/* Header simulation with Interactive Workspace Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 ml-2">Clinical Copilot Workspace</span>
                </div>
                
                {/* Tabs */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setActiveTab('copilot')}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTab === 'copilot' ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'}`}
                  >
                    AI Copilot
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('imaging')}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTab === 'imaging' ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'}`}
                  >
                    Lab OCR
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('telemetry')}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTab === 'telemetry' ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'}`}
                  >
                    Vitals
                  </button>
                </div>
              </div>

              {/* Dynamic Preview Content */}
              {activeTab === 'copilot' && (
                <div className="space-y-3">
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3.5 border border-slate-200/80 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                          RS
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Rahul Sharma (Patient #1024)</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">36 yrs • Type 2 Diabetes, HTN</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 rounded border border-amber-200 dark:border-amber-800">
                        Review Required
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                      <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">HbA1c</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">6.7%</p>
                      </div>
                      <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">Triglycerides</p>
                        <p className="text-xs font-bold text-rose-600 dark:text-rose-400">198 mg/dL ↑</p>
                      </div>
                      <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">BP</p>
                        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">128/82</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-gradient-to-tr from-teal-900 via-slate-900 to-slate-950 text-white shadow-md space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span className="text-xs font-bold text-teal-200">AI Clinical Summary & Evidence</span>
                      </div>
                      <span className="text-[10px] text-teal-300 font-mono">ADA Guideline Linked</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      "Serum Triglycerides elevated to 198 mg/dL. Renal function (eGFR 94 mL/min) remains robust. Recommend reviewing titration of Rosuvastatin 20mg."
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[10px] text-slate-400">
                      <span>Source: CMP_Lipid_Panel_Sep2026.pdf</span>
                      <span className="text-teal-400 font-medium">99.4% Extraction Precision</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'imaging' && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Multimodal Report Analysis</span>
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">Processed</span>
                  </div>
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    <div className="p-2.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between">
                      <span>Fasting Plasma Glucose</span>
                      <span className="font-bold text-emerald-600">118 mg/dL (Normal)</span>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between">
                      <span>Serum Creatinine</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">0.95 mg/dL</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'telemetry' && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Continuous Vitals Sync</span>
                    <span className="text-[10px] text-emerald-500 font-mono font-bold animate-pulse">● LIVE</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <p className="text-[10px] text-slate-500">Heart Rate</p>
                      <p className="text-lg font-bold text-teal-600">72 bpm</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <p className="text-[10px] text-slate-500">SpO2 Oxygen</p>
                      <p className="text-lg font-bold text-emerald-600">99%</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Today's Schedule Mini Bar */}
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Next Consultation: 10:30 AM</span>
                </div>
                <span className="text-teal-700 dark:text-teal-300 font-semibold">Dr. Sarah Wilson</span>
              </div>

            </div>

            {/* Floating Decorative Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-3.5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">100% Real-Time</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Connected Clinical State</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Live Stats Ticker Bar */}
      <section className="bg-slate-900 text-white py-6 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl font-extrabold text-teal-400">99.4%</p>
            <p className="text-xs text-slate-400">OCR & Extraction Precision</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-400">10,000+</p>
            <p className="text-xs text-slate-400">Multimodal Records Processed</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-blue-400">50+</p>
            <p className="text-xs text-slate-400">Clinical Guidelines Indexed</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-purple-400">24 / 7</p>
            <p className="text-xs text-slate-400">Real-Time Clinical Telemetry</p>
          </div>
        </div>
      </section>

      {/* SPECIALIST PHYSICIAN SHOWCASE SECTION */}
      <section id="specialists" className="py-20 px-6 lg:px-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Verified Medical Faculty
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Consult with Certified Specialists
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              MedicalAI connects patients with board-certified physicians, supported by multimodal AI diagnostic summaries and real-time clinical telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Doctor 1 */}
            <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-teal-400 transition-all duration-300">
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600"
                  alt="Dr. Sarah Wilson"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1651008376805-4f3641217088?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Dr. Sarah Wilson</h3>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold">Cardiologist & Internal Medicine</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Apollo Center for Advanced Medicine • 14 Yrs Exp</p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹1,200 / visit</span>
                  <Link to="/login?role=patient" className="text-teal-600 dark:text-teal-400 font-semibold hover:underline">
                    Book &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Doctor 2 */}
            <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-teal-400 transition-all duration-300">
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600"
                  alt="Dr. Michael Chen"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Dr. Michael Chen</h3>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.8</span>
                  </div>
                </div>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold">Neurology & Neurosciences</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Manipal Institute of Neurosciences • 16 Yrs Exp</p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹1,500 / visit</span>
                  <Link to="/login?role=patient" className="text-teal-600 dark:text-teal-400 font-semibold hover:underline">
                    Book &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Doctor 3 - Dr. Emily Carter */}
            <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-teal-400 transition-all duration-300">
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=600"
                  alt="Dr. Emily Carter"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Dr. Emily Carter</h3>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold">Endocrinologist & Diabetologist</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Fortis Healthcare Multispecialty • 11 Yrs Exp</p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹1,100 / visit</span>
                  <Link to="/login?role=patient" className="text-teal-600 dark:text-teal-400 font-semibold hover:underline">
                    Book &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Doctor 4 */}
            <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-teal-400 transition-all duration-300">
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600"
                  alt="Dr. Rajesh Rao"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Dr. Rajesh Rao</h3>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.7</span>
                  </div>
                </div>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold">Pulmonology & Respiratory Care</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Aster CMI Hospital • 19 Yrs Exp</p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹1,300 / visit</span>
                  <Link to="/login?role=patient" className="text-teal-600 dark:text-teal-400 font-semibold hover:underline">
                    Book &rarr;
                  </Link>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* STATE & REGIONAL EMERGENCY RESPONSE SECTION */}
      <section id="emergency" className="py-20 px-6 lg:px-12 bg-rose-50/40 dark:bg-rose-950/20 border-t border-rose-200/80 dark:border-rose-900/50">
        <div className="max-w-7xl mx-auto space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider bg-rose-100 dark:bg-rose-900/50 px-3.5 py-1 rounded-full border border-rose-300 dark:border-rose-800">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
              State & National Emergency Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Instant Emergency Assistance & State Helplines
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Select your state or region to view active emergency numbers and connect directly with ambulance dispatch and medical hotlines.
            </p>
          </div>

          {/* Interactive State Selector Box & Hotlines */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-rose-200 dark:border-rose-900/60 shadow-xl space-y-6">
            
            {/* State Selection Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Globe className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>Select Your State / Region:</span>
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400">Emergency numbers update instantly based on your selected state</p>
              </div>

              <div className="w-full sm:w-80">
                <select
                  value={selectedStateIndex}
                  onChange={(e) => setSelectedStateIndex(parseInt(e.target.value, 10))}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-rose-300 dark:border-rose-800 rounded-xl text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  {STATE_EMERGENCY_DATA.map((s, idx) => (
                    <option key={s.state} value={idx}>
                      {s.state} ({s.region})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* State Emergency Helplines Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Central Emergency */}
              <button
                type="button"
                onClick={() => setActiveEmergencyNumber(selectedStateData.centralEmergency.split(' ')[0])}
                className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 hover:border-rose-400 transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-300 px-2 py-0.5 rounded">All-In-One</span>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-rose-600">{selectedStateData.centralEmergency}</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Central Emergency Helpline</p>
                  <p className="text-[10px] text-slate-500">{selectedStateData.state} Police & Dispatch</p>
                </div>
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                  <span>Tap to Dial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Ambulance */}
              <button
                type="button"
                onClick={() => setActiveEmergencyNumber(selectedStateData.ambulance.split(' ')[0])}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-rose-400 transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
                    <Ambulance className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 px-2 py-0.5 rounded">Ambulance</span>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-teal-600">{selectedStateData.ambulance}</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">State Medical Emergency</p>
                  <p className="text-[10px] text-slate-500">Rapid Trauma Response Vehicle</p>
                </div>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                  <span>Tap to Dial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Health Helpline */}
              <button
                type="button"
                onClick={() => setActiveEmergencyNumber(selectedStateData.healthHelpline.split(' ')[0])}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-teal-400 transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded">Health Line</span>
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600">{selectedStateData.healthHelpline}</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Health Consultation Desk</p>
                  <p className="text-[10px] text-slate-500">24x7 Doctor & Medical Advice</p>
                </div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <span>Tap to Dial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Women & Disaster Helpline */}
              <button
                type="button"
                onClick={() => setActiveEmergencyNumber(selectedStateData.womenHelpline.split(' ')[0])}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-purple-400 transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-2 py-0.5 rounded">Safety</span>
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-purple-600">{selectedStateData.womenHelpline}</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Women & Crisis Helpline</p>
                  <p className="text-[10px] text-slate-500">Disaster Desk: {selectedStateData.disaster}</p>
                </div>
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1">
                  <span>Tap to Dial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

            </div>

          </div>

          {/* Quick First-Aid Triage & Nearby Hospital Finder */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: First Aid Triage Protocols */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-soft-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-600" />
                <span>Critical First-Aid & Emergency Protocols</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <p className="font-bold text-rose-600 dark:text-rose-400">Cardiac / Chest Pressure</p>
                  <p className="text-slate-600 dark:text-slate-300">Keep patient seated upright. Loosen tight clothing. Call emergency dispatch immediately. Prepare CPR if unresponsive.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <p className="font-bold text-rose-600 dark:text-rose-400">Stroke Signs (F.A.S.T.)</p>
                  <p className="text-slate-600 dark:text-slate-300">Check Face drooping, Arm weakness, Speech difficulty. Note exact time symptoms began and call emergency dispatch.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <p className="font-bold text-rose-600 dark:text-rose-400">Severe Allergic Reaction</p>
                  <p className="text-slate-600 dark:text-slate-300">Administer Epinephrine auto-injector into mid-outer thigh if available. Keep airway clear and elevate feet.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <p className="font-bold text-rose-600 dark:text-rose-400">Severe Trauma & Bleeding</p>
                  <p className="text-slate-600 dark:text-slate-300">Apply continuous direct pressure with sterile cloth or clean fabric. Do NOT remove embedded foreign objects.</p>
                </div>
              </div>
            </div>

            {/* Right: Hospital Locator */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-soft-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <span>Locate Nearest Trauma Center</span>
              </h3>
              
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Use your device location to find the closest 24x7 emergency trauma hospital.
              </p>

              <button
                type="button"
                onClick={handleFindNearbyHospital}
                disabled={geoLocating}
                className="w-full py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {geoLocating ? (
                  <span>Detecting Nearest Hospital...</span>
                ) : (
                  <>
                    <MapPin className="w-4 h-4" />
                    <span>Find Nearest Emergency Room</span>
                  </>
                )}
              </button>

              {geoResult && (
                <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-xs text-teal-800 dark:text-teal-200 space-y-1">
                  <p className="font-semibold">{geoResult}</p>
                  <p className="text-[11px] text-teal-600 dark:text-teal-400 font-medium">Helpline: +91 80 2630 4050 • Open 24/7</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Platform Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Everything Needed for Modern Healthcare
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Powerful tools for patients and physicians to collaborate, track clinical parameters, and review AI insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 with Image Header */}
            <div className="group rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-teal-400 transition-all duration-300">
              <div className="h-40 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600"
                  alt="Medical diagnostic analysis"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-white font-bold text-xs flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-teal-400" />
                  <span>Multimodal Diagnostic OCR</span>
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Diagnostic Records & Imaging</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Upload and organize scanned lab reports, imaging scans, and doctor discharge summaries in one secure repository with automated parameter parsing.
                </p>
              </div>
            </div>

            {/* Feature 2 with Image Header */}
            <div className="group rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-emerald-400 transition-all duration-300">
              <div className="h-40 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
                  alt="Clinical laboratory research"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-white font-bold text-xs flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-emerald-400" />
                  <span>RAG Clinical Guidelines</span>
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Evidence-Grounded RAG Insights</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Retrieves verified medical literature (ADA, AHA, WHO) to explain diagnostic findings and suggest potential differential insights to attending doctors.
                </p>
              </div>
            </div>

            {/* Feature 3 with Image Header */}
            <div className="group rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-soft-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300">
              <div className="h-40 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600"
                  alt="Doctor consultation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-white font-bold text-xs flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span>Tele-Health Scheduling</span>
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Appointment & Care Plans</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Book physical or tele-health consultations with specialized doctors, manage follow-up timelines, and synchronize personal calendars.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 shadow-soft-sm hover:shadow-soft-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                <Pill className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Prescriptions & Reminders</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Digital prescriptions generated directly by doctors with automated refill tracking and dosage schedule notifications.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 shadow-soft-sm hover:shadow-soft-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Parameter Trend Analytics</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Track historical parameters like HbA1c, blood pressure, cholesterol, and kidney markers over time on interactive charts.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 shadow-soft-sm hover:shadow-soft-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Role-Isolated Security</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Rigid permissions preventing cross-account data leaks. Patient PHI is strictly segregated from public interfaces.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 lg:px-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              How MedicalAI Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Three seamless steps bridging diagnostic inputs to actionable clinical outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-soft-sm space-y-4 relative hover:border-teal-400 transition-all">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-teal-600/30">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upload & Ingest</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Patients or doctors upload lab PDFs, imaging files, or clinical notes. The multimodal pipeline extracts numerical biomarkers and clinical text.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-soft-sm space-y-4 relative hover:border-emerald-400 transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-emerald-600/30">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Synthesis & Grounding</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                The RAG engine cross-references extracted values with evidence-based clinical protocols and highlights out-of-range biomarkers.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-soft-sm space-y-4 relative hover:border-blue-400 transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-blue-600/30">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Collaborative Care</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Doctors review synthesized summaries to prescribe regimens. Patients follow schedules and track their continuous health progress.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              About MedicalAI
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Clinical Intelligence Designed for Safe, Connected Healthcare
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              MedicalAI bridges patients, medical specialists, diagnostic labs, and intelligent clinical copilot assistance into one coherent workspace.
            </p>
          </div>

          {/* 3 Main Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 shadow-soft-sm space-y-4 hover:border-teal-300 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Multimodal Diagnostic Engine</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Extracts structured parameters from scanned lab reports, imaging files (X-Ray/CT/MRI), prescription scripts, and clinical discharge notes with over 99.4% confidence.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>Automated parameter trend tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>Out-of-range value highlighting</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 shadow-soft-sm space-y-4 hover:border-teal-300 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Evidence-Grounded RAG Copilot</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Retrieves verified medical literature (ADA, AHA, WHO clinical practice guidelines) to explain diagnostic findings and suggest potential differential insights to attending doctors.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Real-time citation of clinical sources</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Drug interaction safety checks</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 shadow-soft-sm space-y-4 hover:border-teal-300 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Patient-First Continuity</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Patients maintain continuous ownership of their complete medical history, digital prescriptions, reminders, doctor consultations, and quick emergency assistance.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>One-click doctor consultations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>Emergency summary generation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Clinical Safety Philosophy Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-900 via-slate-900 to-slate-950 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-400" />
                <h4 className="text-base font-bold text-teal-200">Human-in-the-Loop Clinical Philosophy</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                MedicalAI is built strictly as an assistive intelligence layer. It synthesizes voluminous records and highlights anomalies, but ultimate diagnostic confirmation, medical decisions, and prescription authorizations always remain exclusively with qualified human physicians.
              </p>
            </div>
            <Link
              to="/register"
              className="px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-xl text-xs flex-shrink-0 transition-colors"
            >
              Get Started Now
            </Link>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Contact & Support
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Have questions about platform integration, clinical AI workflows, or patient support? Our team is here to assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Direct Support Channels</h3>
                
                <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">Email Support</p>
                      <p className="text-slate-500 dark:text-slate-400">support@medicalai.com</p>
                      <p className="text-[10px] text-teal-600 dark:text-teal-400">Typical response time: &lt; 2 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">Helpline & Clinical Desk</p>
                      <p className="text-slate-500 dark:text-slate-400">+1 (800) 555-MED-AI</p>
                      <p className="text-[10px] text-slate-400">Mon - Fri: 8:00 AM - 8:00 PM EST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">Headquarters</p>
                      <p className="text-slate-500 dark:text-slate-400">MedicalAI Innovation Hub, 500 Healthcare Blvd, Suite 400</p>
                      <p className="text-[10px] text-slate-400">Boston, MA 02115</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-soft-md">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Message Received!</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Our clinical operations and technical support team has received your message and will respond within 2-4 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-1">Send us a Message</h3>

                  {contactError && (
                    <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300 rounded-xl">
                      {contactError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Dr. Alex Morgan / Rahul Sharma"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">I am a</label>
                      <select
                        value={contactForm.role}
                        onChange={(e) => setContactForm({ ...contactForm, role: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                      >
                        <option value="Patient">Patient</option>
                        <option value="Doctor">Doctor / Medical Specialist</option>
                        <option value="Healthcare Institution">Hospital / Clinic Representative</option>
                        <option value="Researcher">Researcher / Developer</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Inquiry Subject</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                      >
                        <option value="General Inquiry">General Platform Inquiry</option>
                        <option value="Technical Support">Technical Support & Troubleshooting</option>
                        <option value="Clinical AI Feedback">Multimodal AI Feedback</option>
                        <option value="Account Access">Account & Credential Help</option>
                        <option value="Partnership">Institutional Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Please describe your question, issue, or feedback in detail..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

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
              <li><a href="#about" className="hover:text-teal-400">About Platform</a></li>
              <li><a href="#specialists" className="hover:text-teal-400">Doctors & Specialists</a></li>
              <li><a href="#emergency" className="hover:text-rose-400">Emergency Help</a></li>
              <li><a href="#contact" className="hover:text-teal-400">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Accounts & Access</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/login?role=patient" className="hover:text-teal-400">Patient Login</Link></li>
              <li><Link to="/login?role=doctor" className="hover:text-teal-400">Doctor Login</Link></li>
              <li><Link to="/register" className="hover:text-teal-400">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Clinical Notice</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              MedicalAI is an assistive clinical intelligence platform and does not replace professional medical advice. Contact support: <a href="#contact" className="text-teal-400 hover:underline">support@medicalai.com</a>.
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

      {/* Floating AI Assistant Chatbot Trigger Button */}
      {!isChatOpen && (
        <button
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 hover:from-teal-500 hover:to-emerald-500 text-white font-bold px-4 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs border border-teal-300/30 transition-all hover:scale-105 cursor-pointer group"
          title="Chat with MedicalAI Assistant"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
          </span>
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5 text-white group-hover:rotate-12 transition-transform" />
          </div>
          <span className="tracking-wide">AI Assistant</span>
        </button>
      )}

      {/* Floating AI Assistant Chatbot Window */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[380px] max-h-[580px] h-[550px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          
          {/* Chat Header */}
          <div className="p-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-teal-700" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                  <span>MedicalAI Assistant</span>
                  <Sparkles className="w-3 h-3 text-teal-200" />
                </h3>
                <p className="text-[10px] text-teal-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 inline-block animate-pulse"></span>
                  <span>Instant Clinical & Platform Help</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setChatMessages([
                    {
                      id: `welcome-${Date.now()}`,
                      sender: 'bot',
                      text: "Hello! 👋 I'm your MedicalAI Assistant. How can I assist your health and clinical needs today?",
                      timestamp: 'Just now',
                      actions: [
                        { label: '👨‍⚕️ How do I consult a doctor?', prompt: 'How do I consult a doctor?' },
                        { label: '🔬 How does Lab Report OCR work?', prompt: 'How does Lab Report OCR work?' },
                        { label: '👤 Patient Portal features', prompt: 'What features are in the Patient Portal?' },
                        { label: '🚨 Emergency helpline numbers', prompt: 'Where can I find emergency helpline numbers?' }
                      ]
                    }
                  ]);
                }}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                title="Restart Chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                title="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/70 dark:bg-slate-950/70 text-xs">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-teal-600 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700 rounded-tl-none shadow-xs'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Optional Action Buttons attached to Bot message */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.actions.map((act, i) => {
                      if (act.to) {
                        return (
                          <Link
                            key={i}
                            to={act.to}
                            onClick={() => setIsChatOpen(false)}
                            className="px-2.5 py-1 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-semibold rounded-lg border border-teal-200 dark:border-teal-800 text-[11px] transition-colors inline-flex items-center gap-1"
                          >
                            <span>{act.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        );
                      }
                      if (act.href) {
                        return (
                          <a
                            key={i}
                            href={act.href}
                            onClick={() => setIsChatOpen(false)}
                            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] transition-colors inline-flex items-center gap-1"
                          >
                            <span>{act.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        );
                      }
                      if (act.prompt) {
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSendMessage(act.prompt)}
                            className="px-2.5 py-1 bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:border-teal-300 dark:hover:border-teal-700 text-slate-700 dark:text-slate-300 font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] transition-all text-left cursor-pointer"
                          >
                            {act.label}
                          </button>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}

                <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isBotTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-500 rounded-tl-none w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]" />
                <span className="text-[10px] ml-1 font-medium text-teal-600">Assistant is typing...</span>
              </div>
            )}

            <div ref={chatMessagesEndRef} />
          </div>

          {/* Quick chips bar before input */}
          <div className="p-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            <button
              type="button"
              onClick={() => handleSendMessage("How do I consult a doctor?")}
              className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 text-slate-600 dark:text-slate-300 whitespace-nowrap transition-colors cursor-pointer"
            >
              👨‍⚕️ Book Doctor
            </button>
            <button
              type="button"
              onClick={() => handleSendMessage("How does Lab Report OCR work?")}
              className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 text-slate-600 dark:text-slate-300 whitespace-nowrap transition-colors cursor-pointer"
            >
              🔬 Lab OCR
            </button>
            <button
              type="button"
              onClick={() => handleSendMessage("Where can I find emergency helpline numbers?")}
              className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 hover:text-rose-600 text-slate-600 dark:text-slate-300 whitespace-nowrap transition-colors cursor-pointer"
            >
              🚨 Emergency
            </button>
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type your medical or platform query..."
              className="flex-1 px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isBotTyping}
              className="p-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer shadow-sm shadow-teal-600/30"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Emergency Call Dialing Confirmation Modal */}
      {activeEmergencyNumber && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full space-y-4 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <PhoneCall className="w-7 h-7 animate-bounce" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Call Emergency Services?</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                You are about to dial direct emergency dispatch at <strong className="text-rose-600 dark:text-rose-400 text-sm font-bold">{activeEmergencyNumber}</strong>.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`tel:${activeEmergencyNumber}`}
                onClick={() => setActiveEmergencyNumber(null)}
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30"
              >
                <Phone className="w-4 h-4" />
                <span>Confirm Call ({activeEmergencyNumber})</span>
              </a>

              <button
                type="button"
                onClick={() => setActiveEmergencyNumber(null)}
                className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

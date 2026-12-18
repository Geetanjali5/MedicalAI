import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Stethoscope,
  HeartPulse,
  Calendar,
  Shield,
  FileText,
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Database,
  Lock,
  History,
  TrendingUp,
  Server,
  Building2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface AdminDashboardProps {
  onNavigate: (tab: string) => void;
}

const USER_GROWTH_DATA = [
  { month: 'Apr', patients: 120, doctors: 18 },
  { month: 'May', patients: 145, doctors: 22 },
  { month: 'Jun', patients: 180, doctors: 25 },
  { month: 'Jul', patients: 210, doctors: 28 },
  { month: 'Aug', patients: 255, doctors: 32 },
  { month: 'Sep', patients: 290, doctors: 36 },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const {
    users,
    appointments,
    labReports,
    medicalRecords,
    auditLogs,
    alerts,
    resolveAlert
  } = useApp();

  const doctors = users.filter(u => u.role === 'doctor');
  const patients = users.filter(u => u.role === 'patient');
  const pendingDoctors = doctors.filter(d => d.status === 'pending');
  const scheduledApts = appointments.filter(a => a.status === 'Scheduled');
  const completedApts = appointments.filter(a => a.status === 'Completed');

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl text-white shadow-soft-md flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-400/30">
            <Shield className="w-3.5 h-3.5" />
            <span>Platform Governance & Compliance Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good morning, Administrator
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            System status is optimal. All 4 clinical RAG vector indices are synchronized and HIPAA audit logging is active.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book / Manage Appointments</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('billing')}
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Billing & Invoices</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('departments')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/20 transition-all flex items-center gap-2"
          >
            <Building2 className="w-4 h-4 text-teal-300" />
            <span>Departments (8)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('doctors')}
            className="px-4 py-2.5 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Stethoscope className="w-4 h-4" />
            <span>Doctor Approvals ({pendingDoctors.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/20 transition-all flex items-center gap-2"
          >
            <Database className="w-4 h-4 text-purple-300" />
            <span>Broadcast Notice</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Total Users</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{users.length}</p>
          <p className="text-[11px] text-purple-700 font-medium">{doctors.length} Doctors • {patients.length} Patients</p>
        </div>

        <div
          onClick={() => onNavigate('departments')}
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1 cursor-pointer hover:border-teal-400 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600 group-hover:text-teal-700">Departments</span>
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">8 Active</p>
          <p className="text-[11px] text-teal-700 font-medium">Cardio, Neuro, Endo, Pulmo & more →</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Appointments</span>
            <Calendar className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{appointments.length}</p>
          <p className="text-[11px] text-teal-700 font-medium">{scheduledApts.length} Scheduled • {completedApts.length} Completed</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Clinical Docs</span>
            <FileText className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{medicalRecords.length + labReports.length}</p>
          <p className="text-[11px] text-blue-700 font-medium">100% OCR Verified</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Security</span>
            <Shield className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">Protected</p>
          <p className="text-[11px] text-slate-500">Audit Logging Active</p>
        </div>

      </div>

      {/* Main Grid: 8-col and 4-col */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8-col: User Activity & Recent Audit Trail */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* User Registration & Appointment Growth */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">User Growth & Healthcare Intake</h3>
                <p className="text-xs text-slate-500">Active patients and verified doctors onboarded</p>
              </div>
              <span className="text-xs text-slate-400 font-mono">Q2 - Q3 2026</span>
            </div>

            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={USER_GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="patients" fill="#0d9488" radius={[4, 4, 0, 0]} name="Patients" />
                  <Bar dataKey="doctors" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Doctors" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Platform Activity & Audit Logs */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Enterprise Clinical Audit Feed</h3>
                <p className="text-xs text-slate-500">Real-time trace of user actions and clinical access</p>
              </div>
              <button
                onClick={() => onNavigate('audit-logs')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Full Audit Trail →
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="p-4 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-[11px] flex-shrink-0 mt-0.5">
                      {log.userRole === 'doctor' ? 'DR' : log.userRole === 'admin' ? 'AD' : 'PT'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{log.action}</span>
                        <span className="text-[10px] px-2 py-0.2 bg-slate-100 text-slate-600 rounded">
                          {log.module}
                        </span>
                      </div>
                      <p className="text-slate-500 mt-0.5">By {log.userName} • IP: {log.ipAddress}</p>
                      {log.details && <p className="text-slate-600 mt-1">{log.details}</p>}
                    </div>
                  </div>
                  <span className="text-slate-400 font-mono text-[10px] whitespace-nowrap">{log.timestamp.split(' ')[1]}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 4-col: System Alerts & RAG Vector Engine Status */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* System Alerts */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-bold text-slate-900">System & Clinical Alerts</h3>
              </div>
              <span className="text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                Live Engine
              </span>
            </div>

            <div className="space-y-3">
              {alerts.map((alt) => (
                <div
                  key={alt.id}
                  className={`p-3.5 rounded-2xl border transition-colors space-y-1.5 text-xs ${
                    alt.resolved
                      ? 'bg-slate-50 border-slate-200/60 opacity-60'
                      : alt.severity === 'high' || alt.severity === 'critical'
                      ? 'bg-rose-50/60 border-rose-200 text-rose-900'
                      : 'bg-amber-50/60 border-amber-200 text-amber-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{alt.title}</span>
                    <span className="text-[10px] opacity-75">{alt.timestamp}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed opacity-90">{alt.message}</p>
                  
                  {!alt.resolved && (
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => resolveAlert(alt.id)}
                        className="text-[11px] font-bold text-teal-700 hover:text-teal-900 underline"
                      >
                        Acknowledge & Resolve
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RAG Knowledge Base Status */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold text-white">RAG Knowledge Base</h3>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                Synced
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              4 clinical guidelines indexed with 5,510 vector chunks available for the AI Clinical Copilot.
            </p>

            <button
              onClick={() => onNavigate('knowledge-base')}
              className="w-full py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <span>Manage Index Repository</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

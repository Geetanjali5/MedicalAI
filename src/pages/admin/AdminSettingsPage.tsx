import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { API_BASE } from '../../config/api';
import {
  Shield,
  Database,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Download,
  Activity
} from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const {
    users,
    appointments,
    prescriptions,
    labReports,
    medicalRecords,
    messages,
    invoices,
    supportTickets,
    auditLogs,
    resetDatabase
  } = useApp();

  const [resetConfirm, setResetConfirm] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [sqliteUserCount, setSqliteUserCount] = useState<number | null>(null);

  const checkBackendHealth = async () => {
    setBackendStatus('checking');
    const started = performance.now();
    try {
      const res = await fetch(`${API_BASE}/auth/users`);
      const elapsed = Math.round(performance.now() - started);
      if (res.ok) {
        const data = await res.json();
        setLatencyMs(elapsed);
        setSqliteUserCount(Array.isArray(data) ? data.length : null);
        setBackendStatus('online');
      } else {
        setBackendStatus('offline');
      }
    } catch {
      setBackendStatus('offline');
      setLatencyMs(null);
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const handleDownloadBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      users,
      appointments,
      prescriptions,
      labReports,
      medicalRecords,
      messages,
      invoices,
      supportTickets,
      auditLogs
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedicalAI_System_Backup_${new Date().toISOString().substring(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetDatabase();
    setResetConfirm(false);
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform Governance & System Health</h1>
        <p className="text-xs text-slate-500">Monitor SQLite backend health, export system backups, and configure clinical security policies</p>
      </div>

      {resetSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Platform data successfully reset to clean clinical demonstration state.</span>
        </div>
      )}

      {/* Database & Backend Health Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-teal-600" />
              <span>Database & FastAPI Backend Monitor</span>
            </h3>
            <p className="text-xs text-slate-500">Live connection check for <code>{API_BASE}</code> and database workspace</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={checkBackendHealth}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Ping Backend</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON Backup</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 font-medium">FastAPI Server</span>
            <p className={`font-bold mt-1 flex items-center gap-1.5 ${
              backendStatus === 'online' ? 'text-emerald-700' : backendStatus === 'offline' ? 'text-amber-700' : 'text-slate-600'
            }`}>
              <Activity className="w-3.5 h-3.5" />
              <span>
                {backendStatus === 'online'
                  ? `Online (${latencyMs}ms)`
                  : backendStatus === 'offline'
                  ? 'Local Cache Mode'
                  : 'Checking...'}
              </span>
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 font-medium">SQLite / Users</span>
            <p className="font-bold text-slate-900 mt-1">
              {users.length} Workspace {sqliteUserCount !== null ? `• ${sqliteUserCount} DB` : ''}
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 font-medium">Clinical Records</span>
            <p className="font-bold text-slate-900 mt-1">
              {appointments.length} Apts • {labReports.length} Labs • {prescriptions.length} Rx
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 font-medium">Billing & Governance</span>
            <p className="font-bold text-slate-900 mt-1">
              {invoices.length} Inv • {supportTickets.length} Tkt • {auditLogs.length} Logs
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-teal-600" />
            <span>Clinical Security & Compliance Controls</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">Mandatory Medical License Verification</p>
                <p className="text-slate-500">Requires manual admin approval before doctor accounts are activated</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-teal-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">Multimodal OCR Auto-Extraction</p>
                <p className="text-slate-500">Automatically parse lab parameters upon document upload</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-teal-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">HIPAA Immutable Audit Logging</p>
                <p className="text-slate-500">Log all EHR access and document views with IP signatures</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-teal-600 rounded" />
            </div>
          </div>
        </div>

        {/* Database Reset for demo */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 text-rose-700">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <span>Demonstration State Controls</span>
          </h3>
          <p className="text-xs text-slate-600">
            Reset all patients, doctors, appointments, prescriptions, invoices, tickets, and lab reports back to the initial clinical demo dataset.
          </p>

          {resetConfirm ? (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-3">
              <p className="text-xs font-bold text-rose-900">Are you sure you want to reset all local storage database collections?</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs"
                >
                  Yes, Reset Everything
                </button>
                <button
                  type="button"
                  onClick={() => setResetConfirm(false)}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setResetConfirm(true)}
              className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold rounded-xl text-xs border border-rose-200 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset Database to Default</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

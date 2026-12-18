import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadCsv } from '../../utils/csvExport';
import {
  History,
  Search,
  Filter,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AuditLogsPage: React.FC = () => {
  const { auditLogs } = useApp();
  const [moduleFilter, setModuleFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = auditLogs.filter(l => {
    const matchesMod = moduleFilter === 'All' || l.module === moduleFilter;
    const matchesSearch = l.action.toLowerCase().includes(search.toLowerCase()) || 
                          l.userName.toLowerCase().includes(search.toLowerCase()) ||
                          l.details?.toLowerCase().includes(search.toLowerCase());
    return matchesMod && matchesSearch;
  });

  const handleExportCsv = () => {
    downloadCsv(
      `MedicalAI_Audit_Logs_${new Date().toISOString().substring(0, 10)}.csv`,
      ['ID', 'Timestamp', 'User', 'Role', 'Module', 'Action', 'Status', 'Details'],
      filtered.map((l) => [l.id, l.timestamp, l.userName, l.userRole, l.module, l.action, l.status, l.details || ''])
    );
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Enterprise Clinical Audit Logs</h1>
          <p className="text-xs text-slate-500">Immutable HIPAA compliance audit trail recording all patient and administrative access events</p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit Trail</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {['All', 'Authentication', 'Medical Records', 'Appointments', 'Prescriptions', 'AI Copilot', 'User Management'].map((mod) => (
            <button
              key={mod}
              onClick={() => setModuleFilter(mod)}
              className={`px-3 py-1 rounded-xl font-semibold transition-colors ${
                moduleFilter === mod ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>

        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search audit trail..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Timestamp</th>
                <th className="py-3 px-4">User & Role</th>
                <th className="py-3 px-4">Action Event</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6">Event Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6 font-mono text-slate-500">{log.timestamp}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {log.userName}
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">{log.userRole}</span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">{log.action}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[11px] font-medium text-slate-700">
                      {log.module}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{log.ipAddress}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-slate-600 max-w-sm">{log.details || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

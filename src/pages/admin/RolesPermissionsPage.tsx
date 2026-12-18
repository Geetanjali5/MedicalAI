import React, { useState } from 'react';
import {
  Lock,
  Check,
  Minus,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface PermissionRow {
  module: string;
  admin: boolean | string;
  doctor: boolean | string;
  patient: boolean | string;
  description: string;
}

const INITIAL_PERMISSIONS: PermissionRow[] = [
  { module: 'User Management', admin: true, doctor: false, patient: false, description: 'Create, edit, suspend, and configure user accounts' },
  { module: 'Patient Directory', admin: true, doctor: true, patient: 'Own Data Only', description: 'View clinical demographic and EHR profiles' },
  { module: 'Appointments', admin: true, doctor: true, patient: 'Own Bookings', description: 'Schedule, reschedule, cancel, and complete consultations' },
  { module: 'Prescriptions', admin: true, doctor: true, patient: 'View Own Only', description: 'E-prescribe medications, adjust dosages, track refill schedules' },
  { module: 'Medical Records', admin: true, doctor: true, patient: 'Upload & View Own', description: 'OCR extraction, document management, imaging and lab scans' },
  { module: 'AI Copilot & Assistant', admin: true, doctor: true, patient: true, description: 'Multimodal AI document synthesis and evidence retrieval' },
  { module: 'RAG Knowledge Base', admin: true, doctor: 'Read-Only Search', patient: false, description: 'Index, update, and manage clinical guidelines and formularies' },
  { module: 'Enterprise Audit Logs', admin: true, doctor: false, patient: false, description: 'HIPAA compliant immutable activity trail and compliance logs' },
];

export const RolesPermissionsPage: React.FC = () => {
  const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Role-Based Access Control (RBAC) Matrix</h1>
        <p className="text-xs text-slate-500">Fine-grained permission governance across Admin, Doctor, and Patient workspaces</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-4 px-6">Clinical / System Module</th>
                <th className="py-4 px-6 text-center">Administrator</th>
                <th className="py-4 px-6 text-center">Doctor / Clinician</th>
                <th className="py-4 px-6 text-center">Patient</th>
                <th className="py-4 px-6">Access Scope & Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {permissions.map((perm, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                    <span>{perm.module}</span>
                  </td>
                  
                  {/* Admin Col */}
                  <td className="py-4 px-6 text-center">
                    {perm.admin === true ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                    )}
                  </td>

                  {/* Doctor Col */}
                  <td className="py-4 px-6 text-center">
                    {perm.doctor === true ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    ) : typeof perm.doctor === 'string' ? (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-semibold rounded text-[10px]">
                        {perm.doctor}
                      </span>
                    ) : (
                      <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                    )}
                  </td>

                  {/* Patient Col */}
                  <td className="py-4 px-6 text-center">
                    {perm.patient === true ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    ) : typeof perm.patient === 'string' ? (
                      <span className="px-2 py-0.5 bg-teal-50 text-teal-700 font-semibold rounded text-[10px]">
                        {perm.patient}
                      </span>
                    ) : (
                      <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                    )}
                  </td>

                  <td className="py-4 px-6 text-slate-500">{perm.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

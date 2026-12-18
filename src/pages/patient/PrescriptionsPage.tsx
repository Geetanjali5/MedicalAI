import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Prescription } from '../../types';
import { PrintableSlipModal } from '../../components/common/PrintableSlipModal';
import {
  Pill,
  Download,
  Clock,
  Printer,
  Sparkles,
  Eye
} from 'lucide-react';

interface PrescriptionsPageProps {
  onNavigate: (tab: string) => void;
}

export const PrescriptionsPage: React.FC<PrescriptionsPageProps> = ({ onNavigate }) => {
  const { currentUser, prescriptions } = useApp();
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const patientPrescriptions = prescriptions.filter(
    p => p.patientId === currentUser?.id || p.patientName === currentUser?.name
  );

  const handleDownloadPrescription = (rx: Prescription) => {
    const lines = [
      'MedicalAI Clinical Center - Digital E-Prescription Slip',
      `Rx ID: ${rx.id}`,
      `Date: ${rx.date}`,
      `Patient: ${rx.patientName} (${rx.patientId})`,
      `Doctor: ${rx.doctorName} (${rx.doctorSpecialization})`,
      `Diagnosis: ${rx.diagnosis}`,
      '',
      'Medications:',
      ...rx.items.map(
        (m, idx) => `${idx + 1}. ${m.medicine} | ${m.dosage} | ${m.frequency} | ${m.duration} | ${m.instructions}`
      ),
      '',
      rx.additionalNotes ? `Notes: ${rx.additionalNotes}` : ''
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Prescription_${rx.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Prescriptions</h1>
          <p className="text-xs text-slate-500">Active medications, dosage instructions, and doctor's guidance</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('reminders')}
          className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold rounded-xl text-xs border border-purple-200 flex items-center gap-2 self-start sm:self-auto"
        >
          <Clock className="w-3.5 h-3.5" />
          <span>View Dosage Schedule</span>
        </button>
      </div>

      {/* Prescription Cards List */}
      <div className="space-y-6">
        {patientPrescriptions.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">
            No active prescriptions on file.
          </div>
        ) : (
          patientPrescriptions.map((rx) => (
            <div
              key={rx.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-800 rounded-full">
                      Rx #{rx.id}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      rx.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {rx.status} Regimen
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{rx.diagnosis}</h3>
                  <p className="text-xs text-slate-500">
                    Prescribed by <span className="font-semibold text-slate-700">{rx.doctorName}</span> ({rx.doctorSpecialization}) on {rx.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPrescription(rx)}
                    className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 flex items-center gap-1.5 shadow-soft-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-teal-600" />
                    <span>Show Slip</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadPrescription(rx)}
                    className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Slip</span>
                  </button>
                </div>
              </div>

              {/* Medication Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="py-3 px-6">Medicine & Strength</th>
                      <th className="py-3 px-4">Dosage</th>
                      <th className="py-3 px-4">Frequency</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-6">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {rx.items.map((med) => (
                      <tr key={med.id} className="hover:bg-slate-50/60">
                        <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center flex-shrink-0">
                            <Pill className="w-3.5 h-3.5" />
                          </div>
                          <span>{med.medicine}</span>
                        </td>
                        <td className="py-4 px-4 font-semibold text-slate-800">{med.dosage}</td>
                        <td className="py-4 px-4 text-purple-700 font-medium">{med.frequency}</td>
                        <td className="py-4 px-4 text-slate-600">{med.duration}</td>
                        <td className="py-4 px-6 text-slate-500 max-w-xs">{med.instructions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Doctor Guidance Footer */}
              {rx.additionalNotes && (
                <div className="p-4 sm:p-5 bg-teal-50/40 border-t border-slate-100 flex items-start gap-3 text-xs text-slate-700">
                  <Sparkles className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-teal-950">Clinical Advice: </span>
                    <span>{rx.additionalNotes}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <PrintableSlipModal
        isOpen={Boolean(selectedPrescription)}
        onClose={() => setSelectedPrescription(null)}
        type="prescription"
        prescription={selectedPrescription}
      />
    </div>
  );
};

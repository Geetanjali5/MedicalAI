import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Prescription, PrescriptionItem } from '../../types';
import { PrintableSlipModal } from '../../components/common/PrintableSlipModal';
import {
  Pill,
  Plus,
  Trash2,
  Send,
  Download,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  Sparkles,
  Printer,
  Eye
} from 'lucide-react';

export const DoctorPrescriptionsPage: React.FC = () => {
  const { users, prescriptions, createPrescription, currentUser } = useApp();
  const patients = users.filter(u => u.role === 'patient');

  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [diagnosis, setDiagnosis] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [isSuccessToast, setIsSuccessToast] = useState(false);
  const [slipPrescription, setSlipPrescription] = useState<Prescription | null>(null);

  const [items, setItems] = useState<PrescriptionItem[]>([
    {
      id: 'item-1',
      medicine: 'Telmisartan 40mg',
      dosage: '1 Tablet',
      frequency: 'Once daily (Morning after breakfast)',
      duration: '90 Days',
      instructions: 'Take consistently at 8:00 AM with water.'
    }
  ]);

  const selectedPatient = users.find(u => u.id === selectedPatientId) || patients[0];

  const handleAddItem = () => {
    setItems(prev => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        medicine: '',
        dosage: '1 Tablet',
        frequency: 'Once daily',
        duration: '30 Days',
        instructions: ''
      }
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(prev => prev.filter(it => it.id !== id));
  };

  const handleItemChange = (id: string, field: keyof PrescriptionItem, val: string) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, [field]: val } : it));
  };

  const handleCreatePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnosis.trim() || items.length === 0) return;

    createPrescription({
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      doctorId: currentUser?.id || 'doc-101',
      doctorName: currentUser?.name || 'Dr. Sarah Wilson',
      doctorSpecialization: currentUser?.specialization || 'Cardiology',
      status: 'Active',
      diagnosis,
      items,
      additionalNotes
    });

    setIsSuccessToast(true);
    setTimeout(() => setIsSuccessToast(false), 4000);
    setDiagnosis('');
    setAdditionalNotes('');
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">E-Prescribing Clinical Studio</h1>
          <p className="text-xs text-slate-500">Create, issue, and transmit digital prescriptions directly to patients</p>
        </div>
      </div>

      {isSuccessToast && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="font-bold">Prescription Successfully Issued & Synchronized!</p>
            <p className="text-emerald-700">The prescription and automated medication reminders have been sent to {selectedPatient.name}.</p>
          </div>
        </div>
      )}

      {/* Creation Form */}
      <form onSubmit={handleCreatePrescription} className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-8 space-y-6">
        
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <Pill className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">New Clinical Prescription</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Select Patient</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.id}) — {p.chronicConditions?.join(', ')}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Clinical Diagnosis</label>
            <input
              type="text"
              required
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g. Essential Hypertension & Dyslipidemia Management"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
            />
          </div>

        </div>

        {/* Medication Line Items */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Prescribed Medicines ({items.length})
            </label>
            <button
              type="button"
              onClick={handleAddItem}
              className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 border border-teal-200 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Medicine</span>
            </button>
          </div>

          <div className="space-y-3">
            {items.map((it, idx) => (
              <div key={it.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">Medication #{idx + 1}</span>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(it.id)}
                      className="text-rose-500 hover:text-rose-700 text-xs flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Medicine & Strength</label>
                    <input
                      type="text"
                      required
                      value={it.medicine}
                      onChange={(e) => handleItemChange(it.id, 'medicine', e.target.value)}
                      placeholder="e.g. Rosuvastatin 20mg"
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Dosage</label>
                    <input
                      type="text"
                      value={it.dosage}
                      onChange={(e) => handleItemChange(it.id, 'dosage', e.target.value)}
                      placeholder="1 Tablet"
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Duration</label>
                    <input
                      type="text"
                      value={it.duration}
                      onChange={(e) => handleItemChange(it.id, 'duration', e.target.value)}
                      placeholder="90 Days"
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Frequency Schedule</label>
                    <input
                      type="text"
                      value={it.frequency}
                      onChange={(e) => handleItemChange(it.id, 'frequency', e.target.value)}
                      placeholder="Once daily at bedtime"
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Instructions / Dietary Precautions</label>
                    <input
                      type="text"
                      value={it.instructions}
                      onChange={(e) => handleItemChange(it.id, 'instructions', e.target.value)}
                      placeholder="Take with a full glass of water. Avoid high cholesterol meals."
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Physician Notes / Advice for Patient</label>
          <textarea
            rows={2}
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
            placeholder="e.g. Schedule repeat lipid profile in 90 days. Avoid sudden cessation."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/30 flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Issue & Transmit Prescription to Patient</span>
          </button>
        </div>

      </form>

      {/* History Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-bold text-sm text-slate-900">Issued Prescriptions History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Patient</th>
                <th className="py-3 px-4">Diagnosis</th>
                <th className="py-3 px-4">Medications</th>
                <th className="py-3 px-4">Issued Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {prescriptions.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80">
                  <td className="py-3.5 px-6 font-bold text-slate-900">{p.patientName}</td>
                  <td className="py-3.5 px-4 text-slate-800">{p.diagnosis}</td>
                  <td className="py-3.5 px-4 text-slate-600">{p.items.length} items ({p.items[0]?.medicine})</td>
                  <td className="py-3.5 px-4 text-slate-500">{p.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => setSlipPrescription(p)}
                      className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold rounded-lg text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show Slip</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PrintableSlipModal
        isOpen={Boolean(slipPrescription)}
        onClose={() => setSlipPrescription(null)}
        type="prescription"
        prescription={slipPrescription}
      />
    </div>
  );
};

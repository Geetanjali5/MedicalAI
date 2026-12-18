import React from 'react';
import { Appointment, Prescription } from '../../types';
import { Printer, Download, X, Activity, CheckCircle2, Calendar, Pill } from 'lucide-react';

interface PrintableSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'prescription' | 'appointment';
  prescription?: Prescription | null;
  appointment?: Appointment | null;
}

const buildSlipHtml = (
  type: 'prescription' | 'appointment',
  prescription?: Prescription | null,
  appointment?: Appointment | null
): string => {
  if (type === 'prescription' && prescription) {
    const rows = prescription.items
      .map(
        (item, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${item.medicine}</strong></td>
            <td>${item.dosage}</td>
            <td>${item.frequency}</td>
            <td>${item.duration}</td>
            <td>${item.instructions || '-'}</td>
          </tr>
        `
      )
      .join('');

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Prescription Slip - ${prescription.id}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; margin: 32px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0d9488; padding-bottom: 16px; margin-bottom: 20px; }
    .brand { font-size: 22px; font-weight: 800; color: #0f766e; }
    .sub { font-size: 12px; color: #475569; }
    .meta { text-align: right; font-size: 12px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 20px; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
    .notes { margin-top: 18px; padding: 12px; background: #f0fdfa; border-left: 4px solid #0d9488; font-size: 13px; }
    .footer { margin-top: 40px; display: flex; justify-content: space-between; font-size: 12px; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MedicalAI Clinical Center</div>
      <div class="sub">Digital E-Prescription & Pharmacy Dispensing Slip</div>
    </div>
    <div class="meta">
      <div><strong>Rx ID:</strong> ${prescription.id}</div>
      <div><strong>Date:</strong> ${prescription.date}</div>
      <div><strong>Status:</strong> ${prescription.status}</div>
    </div>
  </div>
  <div class="grid">
    <div>
      <div><strong>Patient Name:</strong> ${prescription.patientName}</div>
      <div><strong>Patient ID:</strong> ${prescription.patientId}</div>
    </div>
    <div>
      <div><strong>Prescribed By:</strong> ${prescription.doctorName}</div>
      <div><strong>Specialty:</strong> ${prescription.doctorSpecialization || 'General Medicine'}</div>
    </div>
  </div>
  <p><strong>Clinical Diagnosis:</strong> ${prescription.diagnosis}</p>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Medicine</th>
        <th>Dosage</th>
        <th>Frequency</th>
        <th>Duration</th>
        <th>Instructions</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  ${prescription.additionalNotes ? `<div class="notes"><strong>Physician Advice:</strong> ${prescription.additionalNotes}</div>` : ''}
  <div class="footer">
    <div>Electronically verified by MedicalAI Clinical Governance</div>
    <div><strong>Authorized Signature:</strong> ${prescription.doctorName}</div>
  </div>
</body>
</html>`;
  }

  if (type === 'appointment' && appointment) {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Appointment Slip - ${appointment.id}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; margin: 32px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0d9488; padding-bottom: 16px; margin-bottom: 20px; }
    .brand { font-size: 22px; font-weight: 800; color: #0f766e; }
    .sub { font-size: 12px; color: #475569; }
    .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 18px; font-size: 13px; }
    .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e2e8f0; }
    .row:last-child { border-bottom: none; }
    .footer { margin-top: 32px; font-size: 12px; color: #475569; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MedicalAI Clinical Center</div>
      <div class="sub">Official Appointment Confirmation Slip</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Ref ID:</strong> ${appointment.id}</div>
      <div><strong>Status:</strong> ${appointment.status}</div>
    </div>
  </div>
  <div class="box">
    <div class="row"><span><strong>Patient Name</strong></span><span>${appointment.patientName} (${appointment.patientId})</span></div>
    <div class="row"><span><strong>Attending Doctor</strong></span><span>${appointment.doctorName}</span></div>
    <div class="row"><span><strong>Department / Specialty</strong></span><span>${appointment.department} • ${appointment.doctorSpecialization}</span></div>
    <div class="row"><span><strong>Date & Time Slot</strong></span><span>${appointment.date} at ${appointment.time}</span></div>
    <div class="row"><span><strong>Consultation Type</strong></span><span>${appointment.type}</span></div>
    <div class="row"><span><strong>Location / Room</strong></span><span>${appointment.roomNumber || appointment.meetingLink || 'OPD Block B'}</span></div>
    ${appointment.symptoms ? `<div class="row"><span><strong>Reason / Symptoms</strong></span><span>${appointment.symptoms}</span></div>` : ''}
    ${appointment.notes ? `<div class="row"><span><strong>Doctor Notes</strong></span><span>${appointment.notes}</span></div>` : ''}
  </div>
  <div class="footer">Please arrive 15 minutes before your scheduled slot with previous reports.</div>
</body>
</html>`;
  }

  return '';
};

export const PrintableSlipModal: React.FC<PrintableSlipModalProps> = ({
  isOpen,
  onClose,
  type,
  prescription,
  appointment,
}) => {
  if (!isOpen) return null;
  if (type === 'prescription' && !prescription) return null;
  if (type === 'appointment' && !appointment) return null;

  const slipId = type === 'prescription' ? prescription!.id : appointment!.id;

  const handlePrint = () => {
    const html = buildSlipHtml(type, prescription, appointment);
    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(html);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => {
        printWin.print();
      }, 250);
    } else {
      window.print();
    }
  };

  const handleDownload = () => {
    const html = buildSlipHtml(type, prescription, appointment);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedicalAI_${type === 'prescription' ? 'Prescription' : 'Appointment'}_Slip_${slipId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Top Modal Action Bar */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
              {type === 'prescription' ? <Pill className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm font-bold">
                {type === 'prescription' ? 'E-Prescription Slip Preview' : 'Appointment Slip Preview'}
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">Ref: {slipId}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            title="Close Slip"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slip Content */}
        <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto space-y-5 bg-white text-slate-900">
          {/* Clinic Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-teal-600 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-teal-800">MedicalAI Clinical Center</h2>
                <p className="text-[11px] text-slate-500">
                  {type === 'prescription'
                    ? 'Verified Digital E-Prescription Slip'
                    : 'Official Outpatient Appointment Slip'}
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-600">
              <p>
                <span className="font-semibold">Slip ID:</span>{' '}
                <span className="font-mono text-slate-900">{slipId}</span>
              </p>
              <p>
                <span className="font-semibold">Date:</span>{' '}
                {type === 'prescription' ? prescription!.date : appointment!.date}
              </p>
            </div>
          </div>

          {type === 'prescription' && prescription && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Patient Details</p>
                  <p className="font-bold text-slate-900 text-sm">{prescription.patientName}</p>
                  <p className="text-slate-500 font-mono">ID: {prescription.patientId}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Prescribing Physician</p>
                  <p className="font-bold text-slate-900 text-sm">{prescription.doctorName}</p>
                  <p className="text-teal-700 font-medium">{prescription.doctorSpecialization}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 text-xs">
                <span className="font-bold text-purple-900">Clinical Diagnosis: </span>
                <span className="text-slate-800">{prescription.diagnosis}</span>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Medicine</th>
                      <th className="py-2.5 px-3">Dosage</th>
                      <th className="py-2.5 px-3">Frequency</th>
                      <th className="py-2.5 px-3">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {prescription.items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 px-3">
                          <p className="font-bold text-slate-900">{item.medicine}</p>
                          {item.instructions && (
                            <p className="text-[11px] text-slate-500">{item.instructions}</p>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-semibold">{item.dosage}</td>
                        <td className="py-2.5 px-3 text-purple-700 font-medium">{item.frequency}</td>
                        <td className="py-2.5 px-3 text-slate-600">{item.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {prescription.additionalNotes && (
                <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 text-xs text-slate-700">
                  <span className="font-bold text-teal-900">Physician Notes: </span>
                  <span>{prescription.additionalNotes}</span>
                </div>
              )}
            </>
          )}

          {type === 'appointment' && appointment && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">Patient</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{appointment.patientName}</p>
                  <p className="text-slate-500 font-mono">ID: {appointment.patientId}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">Attending Doctor</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{appointment.doctorName}</p>
                  <p className="text-teal-700 font-medium">
                    {appointment.department} • {appointment.doctorSpecialization}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Date & Time:</span>
                  <span className="font-bold text-slate-900">
                    {appointment.date} at {appointment.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Consultation Type:</span>
                  <span className="font-semibold text-teal-700">{appointment.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Location / Room:</span>
                  <span className="font-semibold text-slate-800">
                    {appointment.roomNumber || appointment.meetingLink || 'OPD Block B'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <span className="font-bold text-emerald-700">{appointment.status}</span>
                </div>
                {appointment.symptoms && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-500 block font-semibold">Reason / Symptoms:</span>
                    <p className="text-slate-800 mt-0.5">{appointment.symptoms}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Digitally Verified Record
            </span>
            <span>MedicalAI Healthcare Platform</span>
          </div>
        </div>

        {/* Modal Footer Buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Slip</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-5 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Slip</span>
          </button>
        </div>
      </div>
    </div>
  );
};

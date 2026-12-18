import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MedicalRecord } from '../../types';
import {
  HeartPulse,
  Calendar,
  Pill,
  FileText,
  Sparkles,
  Bot,
  AlertCircle,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  ArrowLeft,
  X
} from 'lucide-react';

interface PatientProfilePageProps {
  patientId: string;
  onNavigate: (tab: string) => void;
}

export const PatientProfilePage: React.FC<PatientProfilePageProps> = ({ patientId, onNavigate }) => {
  const { patientId: routePatientId } = useParams<{ patientId?: string }>();
  const {
    currentUser,
    users,
    appointments,
    labReports,
    prescriptions,
    medicalRecords,
    uploadMedicalRecord,
    uploadLabReport,
    markLabReportReviewed
  } = useApp();

  const resolvedId = routePatientId || patientId;
  const patient =
    (resolvedId ? users.find(u => u.id === resolvedId) : undefined) ||
    users.find(u => u.role === 'patient') ||
    users[0];

  const [activeTab, setActiveTab] = useState<
    'overview' | 'history' | 'appointments' | 'records' | 'labs' | 'prescriptions' | 'notes' | 'treatment' | 'timeline'
  >('overview');

  const [doctorNoteInput, setDoctorNoteInput] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState('');
  const [viewingRecord, setViewingRecord] = useState<MedicalRecord | null>(null);
  const [editingLabId, setEditingLabId] = useState<string | null>(null);
  const [labNoteDraft, setLabNoteDraft] = useState('');
  const [showNewLabForm, setShowNewLabForm] = useState(false);
  const [newLabTestName, setNewLabTestName] = useState('');
  const [newLabSummary, setNewLabSummary] = useState('');
  const [newLabNotes, setNewLabNotes] = useState('');

  const [isCopilotQuerying, setIsCopilotQuerying] = useState(false);
  const [copilotQuery, setCopilotQuery] = useState('');
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);

  useEffect(() => {
    setCopilotResponse(null);
    setNoteSavedMsg('');
    if (!patient) return;
    const conditions = patient.chronicConditions?.length
      ? patient.chronicConditions.join(', ')
      : 'General wellness & preventive evaluation';
    setDoctorNoteInput(
      `Clinical assessment for ${patient.name} (ID: ${patient.id}). Active conditions: ${conditions}. Patient counseled on adherence, hydration, and scheduled follow-up monitoring.`
    );
  }, [patient?.id]);

  if (!patient) {
    return (
      <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center text-xs text-slate-500">
        Patient record not found.
      </div>
    );
  }

  const patientApts = appointments.filter(a => a.patientId === patient.id || a.patientName === patient.name);
  const patientReports = labReports.filter(r => r.patientId === patient.id || r.patientName === patient.name);
  const patientPrescriptions = prescriptions.filter(p => p.patientId === patient.id || p.patientName === patient.name);
  const patientRecords = medicalRecords.filter(r => r.patientId === patient.id || r.patientName === patient.name);

  const calculatedAge = patient.dob
    ? `${Math.max(1, new Date().getFullYear() - parseInt(patient.dob.split('-')[0], 10))} yrs`
    : 'Age not recorded';

  const latestReport = patientReports[0];
  const latestParams = latestReport?.parameters || [];

  const handleSaveDoctorNote = () => {
    if (!doctorNoteInput.trim()) return;
    uploadMedicalRecord({
      patientId: patient.id,
      patientName: patient.name,
      doctorId: currentUser?.id || 'doc-101',
      doctorName: currentUser?.name || 'Attending Physician',
      documentName: `Clinical Note - ${patient.name} (${new Date().toISOString().substring(0, 10)})`,
      category: 'Clinical Note',
      type: 'PDF',
      status: 'Verified',
      fileSize: '140 KB',
      doctorNotes: doctorNoteInput.trim(),
      aiSummary: doctorNoteInput.trim(),
      extractedKeywords: ['Clinical Note', ...(patient.chronicConditions || ['Consultation'])],
    });
    setNoteSavedMsg('Clinical note saved directly to patient medical records.');
    setTimeout(() => setNoteSavedMsg(''), 3500);
  };

  const handleAskCopilot = (promptText?: string) => {
    const query = promptText || copilotQuery;
    if (!query.trim()) return;

    setIsCopilotQuerying(true);
    setCopilotResponse(null);

    setTimeout(() => {
      setIsCopilotQuerying(false);
      const conditionsText = patient.chronicConditions?.length
        ? patient.chronicConditions.join(', ')
        : 'No chronic conditions flagged';
      const medsList = patientPrescriptions.flatMap(p => p.items.map(i => `${i.medicine} (${i.dosage})`));
      const medsText = medsList.length ? medsList.join(', ') : 'No active prescriptions recorded';
      const labText = latestReport
        ? `${latestReport.testName} (${latestReport.date}): ${latestReport.summary || latestReport.resultStatus}`
        : 'No laboratory panels uploaded yet';

      setCopilotResponse(
        `AI Clinical Synthesis for ${patient.name}:\n\n1. Clinical Profile: ${calculatedAge}, ${patient.gender || 'Unspecified'}, Blood Group ${patient.bloodGroup || 'Unknown'}. Conditions: ${conditionsText}.\n2. Latest Lab Context: ${labText}.\n3. Active Regimen: ${medsText}.\n4. Clinical Guidance: Continue monitoring key biomarkers and correlate with symptoms for query "${query}".`
      );
    }, 450);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Back Navigation */}
      <div>
        <button
          type="button"
          onClick={() => onNavigate('patients')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-soft-sm transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Patient Directory</span>
        </button>
      </div>

      {/* Top Patient Summary Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-2xl flex-shrink-0">
            {patient.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold text-slate-900">{patient.name}</h1>
              <span className="font-mono text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                ID: {patient.id}
              </span>
              <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${
                patient.status === 'active'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}>
                {patient.status === 'active' ? 'Active Patient' : 'Inactive'}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              {calculatedAge} • {patient.gender || 'Not specified'} • Blood Group:{' '}
              <span className="font-bold text-slate-700">{patient.bloodGroup || 'Not recorded'}</span>
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{patient.phone || 'Not provided'}</span>
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{patient.email}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('prescriptions')}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-md flex items-center gap-2"
          >
            <Pill className="w-4 h-4" />
            <span>Prescriptions</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 shadow-soft-sm flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Appointments</span>
          </button>
        </div>
      </div>

      {/* Allergies & Chronic Conditions Alert Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-start gap-3 text-xs">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rose-900">Known Allergies: </span>
            <span className="text-rose-800">
              {patient.allergies && patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None recorded'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-start gap-3 text-xs">
          <HeartPulse className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-teal-950">Chronic Diagnoses: </span>
            <span className="text-teal-900">
              {patient.chronicConditions && patient.chronicConditions.length > 0
                ? patient.chronicConditions.join(', ')
                : 'General Wellness / No chronic conditions flagged'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: 8-col and 4-col */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8-col Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Navigation Tabs */}
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap gap-1">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'history', label: 'Medical History' },
              { id: 'appointments', label: `Appointments (${patientApts.length})` },
              { id: 'records', label: `Records (${patientRecords.length})` },
              { id: 'labs', label: `Labs (${patientReports.length})` },
              { id: 'prescriptions', label: `Rx (${patientPrescriptions.length})` },
              { id: 'notes', label: 'Doctor Notes' },
              { id: 'treatment', label: 'Treatment Plan' },
              { id: 'timeline', label: 'Timeline' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  activeTab === t.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Patient Demographics & Biomarkers */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900">Patient Clinical Snapshot & Biomarkers</h3>

                {latestParams.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                    {latestParams.slice(0, 4).map((param, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-slate-500 font-medium truncate">{param.name}</p>
                        <p className="text-base font-bold text-slate-900 mt-1">
                          {param.value} {param.unit}
                        </p>
                        <span className={`text-[10px] font-semibold ${
                          param.status === 'Normal' ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          {param.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-slate-500 font-medium">Appointments</p>
                      <p className="text-base font-bold text-slate-900 mt-1">{patientApts.length}</p>
                      <span className="text-[10px] text-teal-600 font-semibold">Total Consults</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-slate-500 font-medium">Lab Reports</p>
                      <p className="text-base font-bold text-slate-900 mt-1">{patientReports.length}</p>
                      <span className="text-[10px] text-slate-500 font-semibold">On File</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-slate-500 font-medium">Medical Records</p>
                      <p className="text-base font-bold text-slate-900 mt-1">{patientRecords.length}</p>
                      <span className="text-[10px] text-slate-500 font-semibold">Verified Docs</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-slate-500 font-medium">Registered On</p>
                      <p className="text-base font-bold text-slate-900 mt-1">{patient.registrationDate}</p>
                      <span className="text-[10px] text-emerald-600 font-semibold">{patient.status}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Prescriptions on Overview */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">Active Regimen Medications</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('prescriptions')}
                    className="text-xs text-teal-600 font-semibold"
                  >
                    Manage Prescriptions →
                  </button>
                </div>

                {patientPrescriptions.length === 0 ? (
                  <p className="text-xs text-slate-400">No prescriptions issued for {patient.name} yet.</p>
                ) : (
                  <div className="space-y-2">
                    {patientPrescriptions.flatMap(p => p.items).map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-900">{item.medicine}</p>
                          <p className="text-[11px] text-slate-500">{item.dosage} • {item.frequency}</p>
                        </div>
                        <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MEDICAL HISTORY */}
          {activeTab === 'history' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-slate-900">Longitudinal Medical History — {patient.name}</h3>
              <div className="space-y-3 text-xs text-slate-700">
                {patient.chronicConditions && patient.chronicConditions.length > 0 ? (
                  patient.chronicConditions.map((cond, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="font-bold text-slate-900">{cond}</span>
                      <p className="text-slate-600">Documented in {patient.name}'s clinical registry since {patient.registrationDate}.</p>
                    </div>
                  ))
                ) : (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-500">
                    No prior chronic diagnoses recorded for {patient.name}. Registered on {patient.registrationDate}.
                  </div>
                )}
                {patient.emergencyContact && (
                  <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900">Emergency Contact</span>
                    <p className="text-slate-600">{patient.emergencyContact}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: APPOINTMENTS */}
          {activeTab === 'appointments' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-slate-900">Consultation History ({patientApts.length})</h3>
              {patientApts.length === 0 ? (
                <p className="text-xs text-slate-400">No appointments booked for {patient.name}.</p>
              ) : (
                <div className="space-y-3">
                  {patientApts.map((a) => (
                    <div key={a.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{a.date} at {a.time}</p>
                        <p className="text-slate-500">{a.type} • {a.doctorName}</p>
                        {a.notes && <p className="text-slate-600 mt-1 italic">"{a.notes}"</p>}
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        a.status === 'Completed' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: MEDICAL RECORDS */}
          {activeTab === 'records' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-slate-900">Uploaded Clinical Documents ({patientRecords.length})</h3>
              {patientRecords.length === 0 ? (
                <p className="text-xs text-slate-400">No medical records uploaded for {patient.name} yet.</p>
              ) : (
                <div className="space-y-3">
                  {patientRecords.map((r) => (
                    <div key={r.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-teal-600" />
                        <div>
                          <p className="font-bold text-slate-900">{r.documentName}</p>
                          <p className="text-slate-500">{r.category} • Uploaded {r.uploadDate}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setViewingRecord(r)}
                        className="text-teal-600 hover:text-teal-800 font-semibold"
                      >
                        View →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: LAB REPORTS */}
          {activeTab === 'labs' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">Laboratory Panels & Doctor Findings</h3>
                <button
                  type="button"
                  onClick={() => setShowNewLabForm(!showNewLabForm)}
                  className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs"
                >
                  {showNewLabForm ? 'Close Form' : '+ Write Lab Report'}
                </button>
              </div>

              {showNewLabForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newLabTestName.trim()) return;
                    uploadLabReport({
                      patientId: patient.id,
                      patientName: patient.name,
                      doctorId: currentUser?.id || 'doc-101',
                      doctorName: currentUser?.name || 'Dr. Sarah Wilson',
                      testName: newLabTestName.trim(),
                      category: 'Biochemistry',
                      resultStatus: 'Normal',
                      reviewed: true,
                      reviewedBy: currentUser?.name || 'Attending Physician',
                      reviewedAt: new Date().toISOString().substring(0, 10),
                      summary: newLabSummary.trim() || `Lab evaluation authored for ${patient.name}.`,
                      doctorNotes: newLabNotes.trim() || undefined,
                      fileSize: '1.1 MB',
                      fileName: `${newLabTestName.trim().replace(/\s+/g, '_')}.pdf`
                    });
                    setNewLabTestName('');
                    setNewLabSummary('');
                    setNewLabNotes('');
                    setShowNewLabForm(false);
                  }}
                  className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200 space-y-3 text-xs"
                >
                  <p className="font-bold text-teal-950">New Lab Report for {patient.name}</p>
                  <input
                    type="text"
                    required
                    value={newLabTestName}
                    onChange={(e) => setNewLabTestName(e.target.value)}
                    placeholder="Test / Panel Name (e.g. Complete Blood Count)"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl"
                  />
                  <textarea
                    rows={2}
                    required
                    value={newLabSummary}
                    onChange={(e) => setNewLabSummary(e.target.value)}
                    placeholder="Write lab findings & observed result summary..."
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl"
                  />
                  <textarea
                    rows={2}
                    value={newLabNotes}
                    onChange={(e) => setNewLabNotes(e.target.value)}
                    placeholder="Write doctor's clinical notes / next steps..."
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewLabForm(false)}
                      className="px-3 py-1.5 text-slate-600 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-teal-600 text-white font-semibold rounded-xl"
                    >
                      Save Report
                    </button>
                  </div>
                </form>
              )}

              {patientReports.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No laboratory reports found for {patient.name}. Click "+ Write Lab Report" above to add one.
                </p>
              ) : (
                <div className="space-y-3">
                  {patientReports.map((l) => (
                    <div key={l.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900">{l.testName}</p>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          l.reviewed || l.resultStatus === 'Normal' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {l.reviewed ? 'Reviewed' : l.resultStatus}
                        </span>
                      </div>
                      <p className="text-slate-600">{l.summary}</p>
                      {l.doctorNotes && (
                        <p className="text-[11px] text-teal-800 bg-teal-50 p-2.5 rounded-lg border border-teal-100">
                          <strong>Doctor Review Notes:</strong> {l.doctorNotes}
                        </p>
                      )}

                      {editingLabId === l.id ? (
                        <div className="space-y-2 pt-1">
                          <textarea
                            rows={2}
                            value={labNoteDraft}
                            onChange={(e) => setLabNoteDraft(e.target.value)}
                            placeholder="Write your clinical review notes on this report..."
                            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingLabId(null)}
                              className="px-3 py-1.5 text-slate-600 font-semibold"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                markLabReportReviewed(l.id, labNoteDraft.trim() || 'Reviewed by doctor.');
                                setEditingLabId(null);
                              }}
                              className="px-3.5 py-1.5 bg-teal-600 text-white font-semibold rounded-xl"
                            >
                              Save Notes & Mark Reviewed
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingLabId(l.id);
                              setLabNoteDraft(l.doctorNotes || '');
                            }}
                            className="px-3 py-1 bg-white hover:bg-teal-50 text-teal-700 border border-teal-200 rounded-lg font-semibold text-[11px]"
                          >
                            {l.doctorNotes ? 'Edit Report Notes' : '+ Write Report Notes'}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: PRESCRIPTIONS */}
          {activeTab === 'prescriptions' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-slate-900">Prescription Records</h3>
              {patientPrescriptions.length === 0 ? (
                <p className="text-xs text-slate-400">No prescriptions recorded for {patient.name}.</p>
              ) : (
                <div className="space-y-4">
                  {patientPrescriptions.map((rx) => (
                    <div key={rx.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900">Rx #{rx.id} — {rx.diagnosis}</p>
                        <span className="text-slate-500">{rx.date}</span>
                      </div>
                      <div className="divide-y divide-slate-200">
                        {rx.items.map((it) => (
                          <div key={it.id} className="py-1.5 flex justify-between">
                            <span className="font-semibold text-slate-800">{it.medicine} ({it.dosage})</span>
                            <span className="text-slate-500">{it.frequency}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: DOCTOR NOTES */}
          {activeTab === 'notes' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-slate-900">Doctor's Clinical Notes for {patient.name}</h3>
              {noteSavedMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{noteSavedMsg}</span>
                </div>
              )}
              <textarea
                rows={5}
                value={doctorNoteInput}
                onChange={(e) => setDoctorNoteInput(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveDoctorNote}
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Save Notes to Record
                </button>
              </div>
            </div>
          )}

          {/* TAB 8: TREATMENT PLAN */}
          {activeTab === 'treatment' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in text-xs">
              <h3 className="text-sm font-bold text-slate-900">Active Treatment Plan — {patient.name}</h3>
              <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100 space-y-2">
                <p className="font-bold text-teal-900">Primary Care Strategy</p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>
                    Conditions addressed:{' '}
                    {patient.chronicConditions?.join(', ') || 'Preventive health & routine screening'}.
                  </li>
                  <li>
                    Active medications:{' '}
                    {patientPrescriptions.flatMap(p => p.items.map(i => `${i.medicine} (${i.dosage})`)).join(', ') ||
                      'None prescribed yet'}
                    .
                  </li>
                  <li>Follow-up scheduled consultations: {patientApts.length} on record.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 9: TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 animate-in fade-in text-xs">
              <h3 className="text-sm font-bold text-slate-900">Clinical Lifecycle Timeline — {patient.name}</h3>
              <div className="border-l-2 border-teal-500 pl-4 space-y-4">
                {patientReports.map((r) => (
                  <div key={r.id} className="relative">
                    <div className="w-3 h-3 bg-teal-600 rounded-full absolute -left-[22px] top-1" />
                    <p className="font-bold text-slate-900">{r.date}: {r.testName}</p>
                    <p className="text-slate-500">{r.summary}</p>
                  </div>
                ))}
                {patientApts.map((a) => (
                  <div key={a.id} className="relative">
                    <div className="w-3 h-3 bg-teal-600 rounded-full absolute -left-[22px] top-1" />
                    <p className="font-bold text-slate-900">{a.date}: {a.type} ({a.status})</p>
                    <p className="text-slate-500">{a.doctorName} • {a.department}</p>
                  </div>
                ))}
                <div className="relative">
                  <div className="w-3 h-3 bg-teal-600 rounded-full absolute -left-[22px] top-1" />
                  <p className="font-bold text-slate-900">{patient.registrationDate}: Patient Registered</p>
                  <p className="text-slate-500">Account created in MedicalAI registry ({patient.id})</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right 4-col Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* AI Patient Summary Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-900 via-slate-900 to-slate-950 text-white shadow-soft-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <h3 className="font-bold text-xs text-teal-200 uppercase tracking-wider">AI Patient Summary</h3>
              </div>
              <span className="text-[10px] font-mono text-teal-300">Auto-Synthesized</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {patient.name} ({calculatedAge}, {patient.gender || 'Unspecified'}).{' '}
              {patient.chronicConditions?.length
                ? `Tracked conditions: ${patient.chronicConditions.join(', ')}. `
                : 'No chronic conditions flagged. '}
              {latestReport
                ? `Latest lab (${latestReport.testName}): ${latestReport.summary || latestReport.resultStatus}.`
                : 'No lab reports uploaded yet.'}
            </p>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
              <p>• Verified Records: {patientRecords.length} Documents</p>
              <p>• Active Prescriptions: {patientPrescriptions.length} Regimens</p>
              <p>• Appointments: {patientApts.length} Consultations</p>
            </div>
          </div>

          {/* Ask AI Copilot Box */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-teal-600" />
              <h3 className="font-bold text-sm text-slate-900">Ask Copilot About {patient.name}</h3>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleAskCopilot(`Summarize ${patient.name}'s latest lab trends`)}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 text-xs text-slate-700 hover:text-teal-900 transition-colors border border-slate-100"
              >
                "Summarize latest lab trends"
              </button>
              <button
                type="button"
                onClick={() => handleAskCopilot(`Review medications and conditions for ${patient.name}`)}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 text-xs text-slate-700 hover:text-teal-900 transition-colors border border-slate-100"
              >
                "Review medications & risk factors"
              </button>
            </div>

            {copilotResponse && (
              <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200 text-xs text-slate-800 space-y-2 animate-in fade-in">
                <p className="whitespace-pre-line leading-relaxed">{copilotResponse}</p>
              </div>
            )}

            {isCopilotQuerying && (
              <div className="p-3 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin text-teal-600" />
                <span>Synthesizing patient records...</span>
              </div>
            )}

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                value={copilotQuery}
                onChange={(e) => setCopilotQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskCopilot()}
                placeholder="Ask clinical question..."
                className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-600"
              />
              <button
                type="button"
                onClick={() => handleAskCopilot()}
                className="p-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-teal-700">{viewingRecord.category}</span>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">{viewingRecord.documentName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingRecord(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-xs">
              <p className="text-slate-500">
                Patient: <strong className="text-slate-800">{viewingRecord.patientName}</strong> • Date: {viewingRecord.uploadDate}
              </p>
              {viewingRecord.aiSummary && (
                <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-slate-700">
                  <strong className="text-teal-900 block mb-1">Summary:</strong>
                  {viewingRecord.aiSummary}
                </div>
              )}
              {viewingRecord.doctorNotes && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                  <strong className="text-slate-900 block mb-1">Physician Notes:</strong>
                  {viewingRecord.doctorNotes}
                </div>
              )}
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setViewingRecord(null)}
                className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

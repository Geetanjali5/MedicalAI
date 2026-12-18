import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Calendar,
  Activity,
  Pill,
  AlertCircle,
  Clock,
  Sparkles,
  Bot,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  FileText,
  Stethoscope,
  PlusCircle,
  Video,
  Eye,
  CheckSquare
} from 'lucide-react';

interface DoctorDashboardProps {
  onNavigate: (tab: string) => void;
  onSelectPatient?: (patientId: string) => void;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ onNavigate, onSelectPatient }) => {
  const {
    currentUser,
    users,
    appointments,
    labReports,
    prescriptions,
    tasks,
    alerts,
    updateAppointmentStatus,
    markLabReportReviewed
  } = useApp();

  const patients = users.filter(u => u.role === 'patient');
  const todayApts = appointments.filter(a => a.doctorId === currentUser?.id || (a.doctorName && currentUser?.name && a.doctorName.toLowerCase().includes(currentUser.name.toLowerCase())));
  const scheduledApts = todayApts.filter(a => a.status === 'Scheduled');
  const completedAptsCount = todayApts.filter(a => a.status === 'Completed').length;
  const reportsToReview = labReports.filter(
    r => !r.reviewed && (r.resultStatus === 'Review Required' || r.resultStatus === 'Pending' || r.resultStatus === 'Critical')
  );
  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const activeAlertsCount = alerts.filter(a => !a.resolved).length;

  const [consultModalApt, setConsultModalApt] = useState<any | null>(null);
  const [consultNotes, setConsultNotes] = useState('');
  const [reviewedToast, setReviewedToast] = useState('');

  const handleStartConsultation = (apt: any) => {
    setConsultModalApt(apt);
    setConsultNotes(apt.notes || '');
  };

  const handleFinishConsultation = () => {
    if (consultModalApt) {
      updateAppointmentStatus(consultModalApt.id, 'Completed', consultNotes);
      setConsultModalApt(null);
    }
  };

  const handleQuickReview = (repId: string, testName: string) => {
    markLabReportReviewed(repId);
    setReviewedToast(`Marked "${testName}" as reviewed.`);
    setTimeout(() => setReviewedToast(''), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-soft-md flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Clinical Workspace • {currentUser?.specialization || 'Cardiology'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good morning, {currentUser?.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            You have {scheduledApts.length} consultation{scheduledApts.length === 1 ? '' : 's'} scheduled, {reportsToReview.length} lab report{reportsToReview.length === 1 ? '' : 's'} awaiting diagnostic review, and {pendingTasks.length} pending clinical tasks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={() => onNavigate('prescriptions')}
            className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Pill className="w-4 h-4" />
            <span>New Prescription</span>
          </button>
          <button
            onClick={() => onNavigate('ai-copilot')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/20 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-teal-300" />
            <span>Open AI Copilot</span>
          </button>
        </div>
      </div>

      {/* Main Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Total Patients</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{patients.length}</p>
          <p className="text-[11px] text-blue-700 font-medium mt-0.5">Active Directory</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Scheduled Visits</span>
            <Calendar className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{scheduledApts.length}</p>
          <p className="text-[11px] text-teal-700 font-medium mt-0.5">{completedAptsCount} Completed</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Pending Reports</span>
            <Activity className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xl font-bold text-slate-900">{reportsToReview.length}</p>
          <p className="text-[11px] text-amber-700 font-medium mt-0.5">Requires Review</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Prescriptions</span>
            <Pill className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{prescriptions.length}</p>
          <p className="text-[11px] text-purple-700 font-medium mt-0.5">Active Regimens</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Clinical Tasks</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{pendingTasks.length}</p>
          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">Pending Actions</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-rose-200/80 shadow-soft-sm bg-rose-50/20">
          <div className="flex items-center justify-between text-rose-600 mb-2">
            <span className="text-xs font-bold">System Alerts</span>
            <AlertCircle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-xl font-bold text-rose-700">{activeAlertsCount}</p>
          <p className="text-[11px] text-rose-600 font-medium mt-0.5">Urgent Evaluation</p>
        </div>

      </div>

      {/* Main Grid: 8-col and 4-col */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8-col Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Today's Schedule Timeline */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Today's Appointment Schedule</h3>
                <p className="text-xs text-slate-500">Live consultation queue and patient timeline</p>
              </div>
              <button
                onClick={() => onNavigate('appointments')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Calendar View →
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {todayApts.map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {apt.time.split(' ')[0]}
                      <br />
                      <span className="text-[10px] text-teal-600">{apt.time.split(' ')[1]}</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            if (onSelectPatient) onSelectPatient(apt.patientId);
                            onNavigate('patient-profile');
                          }}
                          className="font-bold text-xs text-slate-900 hover:text-teal-700 transition-colors text-left"
                        >
                          {apt.patientName}
                        </button>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          apt.priority === 'Urgent'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {apt.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{apt.symptoms}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => {
                        if (onSelectPatient) onSelectPatient(apt.patientId);
                        onNavigate('patient-profile');
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
                    >
                      Patient Profile
                    </button>
                    <button
                      onClick={() => handleStartConsultation(apt)}
                      className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm transition-colors flex items-center gap-1.5"
                    >
                      <Stethoscope className="w-3.5 h-3.5" />
                      <span>{apt.status === 'Completed' ? 'View Notes' : 'Start Consult'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reports Requiring Review Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                <h3 className="font-bold text-sm text-slate-900">Lab Reports Requiring Clinical Review</h3>
              </div>
              <button
                onClick={() => onNavigate('lab-reports')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Review All ({reportsToReview.length})
              </button>
            </div>

            {reviewedToast && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span className="font-semibold">{reviewedToast}</span>
              </div>
            )}

            <div className="space-y-3">
              {reportsToReview.length === 0 ? (
                <div className="p-6 text-center rounded-2xl bg-emerald-50/40 border border-emerald-100 text-xs text-emerald-800 font-medium">
                  ✓ All laboratory reports have been reviewed.
                </div>
              ) : (
                reportsToReview.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-xs text-slate-900">{rep.testName}</p>
                        <span className="px-2 py-0.2 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">
                          {rep.resultStatus}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Patient: <span className="font-semibold text-slate-800">{rep.patientName}</span> • Uploaded: {rep.date}
                      </p>
                      <p className="text-xs text-amber-900/90 font-medium">{rep.summary}</p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleQuickReview(rep.id, rep.testName)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs shadow-sm transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Reviewed</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('ai-copilot')}
                        className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs hover:bg-slate-50 transition-colors flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                        <span>AI Insights</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Patients Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Recent Patient Directory</h3>
                <p className="text-xs text-slate-500">Fast access to patient records and treatment plans</p>
              </div>
              <button
                onClick={() => onNavigate('patients')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                View Full Roster →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Patient</th>
                    <th className="py-3 px-4">Age / Gender</th>
                    <th className="py-3 px-4">Primary Conditions</th>
                    <th className="py-3 px-4">Last Active</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {patients.slice(0, 5).map((pat) => {
                    const patAge = pat.dob
                      ? `${Math.max(1, new Date().getFullYear() - parseInt(pat.dob.split('-')[0], 10))} yrs`
                      : 'N/A';
                    return (
                      <tr key={pat.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          <button
                            type="button"
                            onClick={() => {
                              if (onSelectPatient) onSelectPatient(pat.id);
                              onNavigate('patient-profile');
                            }}
                            className="hover:text-teal-700 text-left"
                          >
                            {pat.name}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">{patAge} • {pat.gender || 'Unspecified'}</td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {pat.chronicConditions?.join(', ') || 'General Wellness'}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">{pat.lastActive || pat.registrationDate}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                            {pat.status === 'active' ? 'Active Care' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              if (onSelectPatient) onSelectPatient(pat.id);
                              onNavigate('patient-profile');
                            }}
                            className="text-teal-600 hover:text-teal-800 font-semibold text-xs"
                          >
                            Open Profile →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right 4-col Column: AI Copilot Quick Actions & Smart Reminders */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AI Clinical Copilot Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-900 via-slate-900 to-slate-950 text-white shadow-soft-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-sm text-white">AI Clinical Copilot</h3>
              </div>
              <span className="text-[10px] font-mono bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded border border-teal-400/30">
                Online
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Accelerate clinical documentation, compare longitudinal lab parameters, and cross-reference ADA/ESC medical guidelines.
            </p>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => onNavigate('ai-copilot')}
                className="w-full text-left p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-teal-200 transition-colors flex items-center justify-between"
              >
                <span>⚡ Summarize {patients[0]?.name || 'Patient'}'s Records</span>
                <ChevronRight className="w-4 h-4 text-teal-400" />
              </button>

              <button
                onClick={() => onNavigate('ai-copilot')}
                className="w-full text-left p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-teal-200 transition-colors flex items-center justify-between"
              >
                <span>📊 Compare Q2 vs Q3 Lipid Panels</span>
                <ChevronRight className="w-4 h-4 text-teal-400" />
              </button>

              <button
                onClick={() => onNavigate('ai-copilot')}
                className="w-full text-left p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-teal-200 transition-colors flex items-center justify-between"
              >
                <span>📚 Search ESC Hypertension Protocols</span>
                <ChevronRight className="w-4 h-4 text-teal-400" />
              </button>
            </div>

            <button
              onClick={() => onNavigate('ai-copilot')}
              className="w-full py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Launch Full Copilot Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Smart Reminders / Clinical Tasks */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-teal-600" />
                <h3 className="font-bold text-sm text-slate-900">Smart Clinical Tasks</h3>
              </div>
              <button
                onClick={() => onNavigate('tasks')}
                className="text-[11px] font-semibold text-teal-600 hover:text-teal-700"
              >
                All ({tasks.length})
              </button>
            </div>

            <div className="space-y-3">
              {tasks.slice(0, 3).map((tsk) => (
                <div
                  key={tsk.id}
                  className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      tsk.priority === 'High' || tsk.priority === 'Urgent'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-teal-50 text-teal-700'
                    }`}>
                      {tsk.priority} Priority
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Due {tsk.dueDate}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{tsk.title}</p>
                  <p className="text-[11px] text-slate-500">{tsk.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Consultation Modal */}
      {consultModalApt && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                  Clinical Consultation
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Consultation with {consultModalApt.patientName}
                </h3>
                <p className="text-xs text-slate-500">Date: {consultModalApt.date} • {consultModalApt.time}</p>
              </div>
              <button
                onClick={() => setConsultModalApt(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <span className="font-bold text-slate-700">Patient Reported Symptoms:</span>
                <p className="text-slate-600">{consultModalApt.symptoms}</p>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Doctor's Clinical Notes & Treatment Plan</label>
                <textarea
                  rows={4}
                  value={consultNotes}
                  onChange={(e) => setConsultNotes(e.target.value)}
                  placeholder="Record diagnosis observations, blood pressure reading, and medication adjustments..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  if (onSelectPatient) onSelectPatient(consultModalApt.patientId);
                  setConsultModalApt(null);
                  onNavigate('patient-profile');
                }}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Open Full Medical History →
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setConsultModalApt(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  Close
                </button>
                <button
                  onClick={handleFinishConsultation}
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Save & Complete Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

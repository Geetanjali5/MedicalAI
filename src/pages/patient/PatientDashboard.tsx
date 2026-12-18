import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  User,
  Activity,
  Pill,
  FileText,
  Bot,
  MessageSquare,
  PlusCircle,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Stethoscope,
  ShieldAlert,
  FolderOpen
} from 'lucide-react';

interface PatientDashboardProps {
  onNavigate: (tab: string) => void;
  onOpenReportModal?: (reportId: string) => void;
  onOpenBookingModal?: () => void;
  onOpenUploadModal?: () => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  onNavigate,
  onOpenReportModal,
  onOpenBookingModal,
  onOpenUploadModal
}) => {
  const {
    currentUser,
    users,
    appointments,
    prescriptions,
    labReports,
    medicalRecords,
    reminders,
    toggleReminder,
    cancelAppointment,
    rescheduleAppointment
  } = useApp();

  const [selectedReport, setSelectedReport] = useState<any | null>(null);
  const [rescheduleAptId, setRescheduleAptId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('10:30 AM');

  // Filter patient's data
  const doctors = users.filter(u => u.role === 'doctor');
  const assignedDoctor =
    users.find(u => u.id === currentUser?.assignedDoctorId) || doctors[0];
  const patientAppointments = appointments.filter(a => a.patientId === currentUser?.id || a.patientName === currentUser?.name);
  const scheduledAppointments = patientAppointments.filter(a => a.status === 'Scheduled');
  const upcomingAppointment = scheduledAppointments[0];
  const patientPrescriptions = prescriptions.filter(p => p.patientId === currentUser?.id || p.patientName === currentUser?.name);
  const activePrescriptions = patientPrescriptions.filter(p => p.status === 'Active');
  const totalActiveMeds = activePrescriptions.reduce((sum, p) => sum + p.items.length, 0);
  const patientReports = labReports.filter(r => r.patientId === currentUser?.id || r.patientName === currentUser?.name);
  const pendingOrReviewReports = patientReports.filter(r => !r.reviewed && (r.resultStatus === 'Review Required' || r.resultStatus === 'Pending'));
  const patientRecords = medicalRecords.filter(r => r.patientId === currentUser?.id || r.patientName === currentUser?.name);
  const patientReminders = reminders.filter(r => r.patientId === currentUser?.id);

  const handleConfirmReschedule = () => {
    if (rescheduleAptId && newDate) {
      rescheduleAppointment(rescheduleAptId, newDate, newTime);
      setRescheduleAptId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Welcome Header */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-soft-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-teal-200 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <span>Personal Health Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good morning, {currentUser?.name}
            </h1>
            <p className="text-xs sm:text-sm text-teal-100/80 max-w-xl">
              Here is your daily medical overview. You have {scheduledAppointments.length > 0 ? `${scheduledAppointments.length} upcoming appointment${scheduledAppointments.length === 1 ? '' : 's'}` : 'no upcoming appointments'} and {pendingOrReviewReports.length} lab report{pendingOrReviewReports.length === 1 ? '' : 's'} available for doctor review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('emergency')}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 animate-pulse hover:animate-none"
            >
              <ShieldAlert className="w-4 h-4 text-rose-200" />
              <span>Emergency Help</span>
            </button>

            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>

            <button
              onClick={() => onNavigate('ai-assistant')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/20 transition-all flex items-center gap-2"
            >
              <Bot className="w-4 h-4 text-teal-300" />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Next Visit</span>
            <Calendar className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-base font-bold text-slate-900">
            {upcomingAppointment ? upcomingAppointment.date.split('-').slice(1).join('/') : 'None'}
          </p>
          <p className="text-[11px] text-teal-700 font-medium truncate mt-0.5">
            {upcomingAppointment ? `${upcomingAppointment.doctorName} • ${scheduledAppointments.length} Scheduled` : 'All caught up'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Primary Doctor</span>
            <Stethoscope className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-base font-bold text-slate-900 truncate">{assignedDoctor?.name || 'Dr. Sarah Wilson'}</p>
          <p className="text-[11px] text-slate-500 truncate mt-0.5">{assignedDoctor?.specialization || 'Cardiology'}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Active Prescriptions</span>
            <Pill className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-base font-bold text-slate-900">{activePrescriptions.length}</p>
          <p className="text-[11px] text-purple-700 font-medium mt-0.5">{totalActiveMeds} Medications</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Pending Reports</span>
            <Activity className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-base font-bold text-slate-900">{pendingOrReviewReports.length}</p>
          <p className="text-[11px] text-amber-700 font-medium mt-0.5">{pendingOrReviewReports.length} Needs Discussion</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold text-slate-600">Health Status</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-base font-bold text-emerald-700">Stable</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Vitals synchronized</p>
        </div>

      </div>

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8-col Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Upcoming Appointment Highlight Box */}
          {upcomingAppointment && (
            <div className="p-6 rounded-2xl bg-white border border-teal-200/80 shadow-soft-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
                  <h3 className="font-bold text-slate-900 text-sm">Upcoming Scheduled Consultation</h3>
                </div>
                <span className="text-[11px] font-semibold bg-teal-50 text-teal-800 px-2.5 py-1 rounded-full border border-teal-200">
                  {upcomingAppointment.type}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-100 text-xs">
                <div>
                  <p className="text-slate-600 text-[11px] font-medium">Physician & Department</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{upcomingAppointment.doctorName}</p>
                  <p className="text-teal-700 font-medium">{upcomingAppointment.doctorSpecialization}</p>
                </div>
                <div>
                  <p className="text-slate-600 text-[11px] font-medium">Date & Slot</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{upcomingAppointment.date}</p>
                  <p className="text-slate-600 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{upcomingAppointment.time}</span>
                  </p>
                </div>
                <div>
                  <p className="text-slate-600 text-[11px] font-medium">Location / Link</p>
                  <p className="font-bold text-slate-900 text-xs mt-0.5">
                    {upcomingAppointment.roomNumber || upcomingAppointment.meetingLink || 'OPD Block B'}
                  </p>
                  <p className="text-slate-500 text-[11px] mt-0.5">Apollo Center Bangalore</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span>Bring latest fasting metabolic and lipid profile tests.</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setRescheduleAptId(upcomingAppointment.id)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => cancelAppointment(upcomingAppointment.id)}
                    className="px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => onNavigate('appointments')}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Quick Action Large Buttons */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              
              <button
                onClick={() => onNavigate('book-appointment')}
                className="p-4 rounded-2xl bg-white hover:bg-teal-50/50 border border-slate-200/80 hover:border-teal-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <Calendar className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">Book Appointment</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Find specialist & select slot</p>
              </button>

              <button
                onClick={() => onNavigate('records')}
                className="p-4 rounded-2xl bg-white hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <UploadCloud className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">Upload Report</p>
                <p className="text-[11px] text-slate-500 mt-0.5">PDF or image scanned OCR</p>
              </button>

              <button
                onClick={() => onNavigate('prescriptions')}
                className="p-4 rounded-2xl bg-white hover:bg-purple-50/50 border border-slate-200/80 hover:border-purple-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <Pill className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">View Prescriptions</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Active dosages & refill history</p>
              </button>

              <button
                onClick={() => onNavigate('messages')}
                className="p-4 rounded-2xl bg-white hover:bg-emerald-50/50 border border-slate-200/80 hover:border-emerald-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">Message Doctor</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Direct clinical inquiries</p>
              </button>

              <button
                onClick={() => onNavigate('ai-assistant')}
                className="p-4 rounded-2xl bg-white hover:bg-teal-50/50 border border-slate-200/80 hover:border-teal-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <Bot className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">Ask AI Assistant</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Summarize reports & queries</p>
              </button>

              <button
                onClick={() => onNavigate('lab-reports')}
                className="p-4 rounded-2xl bg-white hover:bg-amber-50/50 border border-slate-200/80 hover:border-amber-300 shadow-soft-sm transition-all text-left group"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                  <Activity className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-900">Lab Results</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Compare blood & imaging tests</p>
              </button>

            </div>
          </div>

          {/* Recent Medical Records Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Recent Medical Records</h3>
                <p className="text-xs text-slate-500">Verified clinical documents & consultation notes</p>
              </div>
              <button
                onClick={() => onNavigate('records')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/75 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Document</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Doctor</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {patientRecords.slice(0, 4).map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span className="truncate max-w-[200px]">{rec.documentName}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{rec.uploadDate}</td>
                      <td className="py-3.5 px-4">{rec.doctorName}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-medium text-[11px]">
                          {rec.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          rec.status === 'Verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {rec.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onNavigate('records')}
                          className="text-teal-600 hover:text-teal-800 font-semibold text-xs"
                        >
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Health Assistant Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-900 via-slate-900 to-slate-950 text-white shadow-soft-md flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span className="text-xs font-bold text-teal-300">MedicalAI Health Assistant</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Have a question about your uploaded records or medications?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed max-w-lg">
                Ask questions about your latest lab parameters, understand dosage schedules, and review extracted clinical terms with source citations.
              </p>
            </div>

            <button
              onClick={() => onNavigate('ai-assistant')}
              className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <span>Ask MedicalAI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Right 4-col Column: Widgets */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Medication Reminders Widget */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Pill className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900">Medication Reminders</h3>
              </div>
              <button
                onClick={() => onNavigate('reminders')}
                className="text-[11px] font-semibold text-teal-600 hover:text-teal-700"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {patientReminders.slice(0, 4).map((rem) => (
                <div
                  key={rem.id}
                  onClick={() => toggleReminder(rem.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    rem.taken
                      ? 'bg-slate-50 border-slate-200/60 opacity-60'
                      : 'bg-purple-50/40 border-purple-100 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      rem.taken ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                    }`}>
                      {rem.taken && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${rem.taken ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {rem.medicine}
                      </p>
                      <p className="text-[10px] text-slate-500">{rem.dosage} • {rem.time}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-purple-700 bg-purple-100/60 px-2 py-0.5 rounded">
                    {rem.taken ? 'Taken' : 'Due'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Lab Reports Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900">Lab Results</h3>
              </div>
              <button
                onClick={() => onNavigate('lab-reports')}
                className="text-[11px] font-semibold text-teal-600 hover:text-teal-700"
              >
                All Tests →
              </button>
            </div>

            <div className="space-y-3">
              {patientReports.slice(0, 3).map((report) => (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-800 truncate">{report.testName}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      report.resultStatus === 'Normal'
                        ? 'bg-emerald-50 text-emerald-700'
                        : report.resultStatus === 'Review Required'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {report.resultStatus}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{report.date}</span>
                    <span className="text-teal-600 font-medium">View Report →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Physician Quick Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Doctor</span>
              <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">Available</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-base">
                SW
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Dr. Sarah Wilson</p>
                <p className="text-[11px] text-slate-500">Cardiologist & Internal Medicine</p>
                <p className="text-[10px] text-teal-700 font-medium">Apollo Medical Center</p>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => onNavigate('messages')}
                className="flex-1 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>
              <button
                onClick={() => onNavigate('book-appointment')}
                className="flex-1 py-2 text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Lab Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                  {selectedReport.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{selectedReport.testName}</h3>
                <p className="text-xs text-slate-500">Date: {selectedReport.date} • Ordered by {selectedReport.doctorName}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              
              {/* Status Banner */}
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                selectedReport.resultStatus === 'Normal'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}>
                <Activity className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold">Status: {selectedReport.resultStatus}</p>
                  <p className="text-xs mt-0.5 leading-relaxed">{selectedReport.summary}</p>
                </div>
              </div>

              {/* AI Insights Card */}
              {selectedReport.aiInsights && (
                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/80 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-teal-900">Multimodal AI Extraction Insights</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedReport.aiInsights}
                  </p>
                </div>
              )}

              {/* Parameter Table */}
              {selectedReport.parameters && selectedReport.parameters.length > 0 && (
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Test Parameter</th>
                        <th className="py-2.5 px-3">Observed Value</th>
                        <th className="py-2.5 px-3">Reference Range</th>
                        <th className="py-2.5 px-3 text-right">Interpretation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedReport.parameters.map((param: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-3 font-semibold text-slate-800">{param.name}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">
                            {param.value} {param.unit}
                          </td>
                          <td className="py-2.5 px-3 text-slate-500">{param.referenceRange} {param.unit}</td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                              param.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {param.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-[11px] text-slate-400 italic">
                * Note: Extracted laboratory reports are for informational assistance and must be reviewed with your primary care clinician.
              </p>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => { setSelectedReport(null); onNavigate('ai-assistant'); }}
                className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl flex items-center gap-1.5"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Ask AI About This Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleAptId && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Reschedule Appointment</h3>
            <p className="text-xs text-slate-500">Pick a new date and convenient time slot for your consultation.</p>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">New Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Time Slot</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="11:45 AM">11:45 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                onClick={() => setRescheduleAptId(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReschedule}
                disabled={!newDate}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs"
              >
                Confirm New Slot
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../types';
import { PrintableSlipModal } from '../../components/common/PrintableSlipModal';
import {
  CheckCircle2,
  Eye
} from 'lucide-react';

interface AppointmentsPageProps {
  onNavigate: (tab: string) => void;
  onSelectPatient?: (patientId: string) => void;
}

export const AppointmentsPage: React.FC<AppointmentsPageProps> = ({ onNavigate, onSelectPatient }) => {
  const { appointments, updateAppointmentStatus, currentUser } = useApp();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Scheduled' | 'Completed' | 'Cancelled'>('All');
  const [calendarView, setCalendarView] = useState<'Day' | 'Week' | 'Month'>('Day');
  const [slipAppointment, setSlipAppointment] = useState<Appointment | null>(null);

  const doctorApts = appointments.filter(
    a => a.doctorId === currentUser?.id || a.doctorName.includes(currentUser?.name || 'Wilson')
  );

  const filtered = doctorApts.filter(a => activeFilter === 'All' || a.status === activeFilter);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Consultations & Calendar</h1>
          <p className="text-xs text-slate-500">Manage patient queues, schedule follow-ups, and review past visits</p>
        </div>

        {/* Calendar View Switcher */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200/80 shadow-soft-sm">
          {(['Day', 'Week', 'Month'] as const).map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => setCalendarView(view)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                calendarView === view ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-soft-sm max-w-md">
        {(['All', 'Scheduled', 'Completed', 'Cancelled'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveFilter(tab)}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              activeFilter === tab ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">
            No appointments found under "{activeFilter}".
          </div>
        ) : (
          filtered.map((apt) => (
            <div
              key={apt.id}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4 hover:shadow-soft-md transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {apt.time.split(' ')[0]}
                    <br />
                    <span className="text-[10px]">{apt.time.split(' ')[1]}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (onSelectPatient) onSelectPatient(apt.patientId);
                          onNavigate('patient-profile');
                        }}
                        className="font-bold text-base text-slate-900 hover:text-teal-700 transition-colors text-left"
                      >
                        {apt.patientName}
                      </button>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        apt.status === 'Scheduled'
                          ? 'bg-emerald-50 text-emerald-700'
                          : apt.status === 'Completed'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {apt.type} • Date: <span className="font-bold text-slate-700">{apt.date}</span>
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{apt.symptoms}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => setSlipAppointment(apt)}
                    className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show Slip</span>
                  </button>
                  {apt.status === 'Scheduled' && (
                    <button
                      type="button"
                      onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Complete Visit</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectPatient) onSelectPatient(apt.patientId);
                      onNavigate('patient-profile');
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <PrintableSlipModal
        isOpen={Boolean(slipAppointment)}
        onClose={() => setSlipAppointment(null)}
        type="appointment"
        appointment={slipAppointment}
      />
    </div>
  );
};

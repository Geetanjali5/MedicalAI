import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../types';
import { PrintableSlipModal } from '../../components/common/PrintableSlipModal';
import {
  Calendar,
  Clock,
  PlusCircle,
  Eye
} from 'lucide-react';

interface MyAppointmentsPageProps {
  onNavigate: (tab: string) => void;
}

export const MyAppointmentsPage: React.FC<MyAppointmentsPageProps> = ({ onNavigate }) => {
  const { currentUser, appointments, cancelAppointment } = useApp();
  const [filter, setFilter] = useState<'All' | 'Scheduled' | 'Completed' | 'Cancelled'>('All');
  const [slipAppointment, setSlipAppointment] = useState<Appointment | null>(null);

  const patientAppointments = appointments.filter(
    a => a.patientId === currentUser?.id || a.patientName === currentUser?.name
  );

  const filtered = patientAppointments.filter(a => filter === 'All' || a.status === filter);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-xs text-slate-500">Track and manage upcoming and completed medical consultations</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('book-appointment')}
          className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 flex items-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Book New Appointment</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-soft-sm max-w-md">
        {(['All', 'Scheduled', 'Completed', 'Cancelled'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filter === tab ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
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
            No appointments found in this category.
          </div>
        ) : (
          filtered.map((apt) => (
            <div
              key={apt.id}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {apt.doctorName.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-slate-900">{apt.doctorName}</h3>
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                        apt.status === 'Scheduled'
                          ? 'bg-emerald-50 text-emerald-700'
                          : apt.status === 'Completed'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-teal-700 font-semibold">{apt.department} • {apt.doctorSpecialization}</p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-bold text-slate-700">{apt.date}</span>
                      <span>at</span>
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-bold text-slate-700">{apt.time}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-500">{apt.type}</span>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">Ref: {apt.id}</p>
                </div>
              </div>

              {apt.notes && (
                <div className="p-3.5 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-100">
                  <span className="font-bold text-slate-800">Doctor's Consultation Notes: </span>
                  <span>{apt.notes}</span>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSlipAppointment(apt)}
                  className="px-4 py-2 text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show Slip</span>
                </button>
                {apt.status === 'Scheduled' && (
                  <>
                    <button
                      type="button"
                      onClick={() => cancelAppointment(apt.id)}
                      className="px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    >
                      Cancel Appointment
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('messages')}
                      className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
                    >
                      Message Doctor
                    </button>
                  </>
                )}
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

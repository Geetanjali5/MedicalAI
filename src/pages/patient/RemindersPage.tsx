import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  Pill,
  CheckCircle2,
  Calendar,
  AlertCircle,
  PlusCircle,
  Sparkles
} from 'lucide-react';

export const RemindersPage: React.FC = () => {
  const { currentUser, reminders, toggleReminder } = useApp();
  const patientReminders = reminders.filter(r => r.patientId === currentUser?.id);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Medication & Health Reminders</h1>
          <p className="text-xs text-slate-500">Track dosage schedules and routine health checks</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patientReminders.map((rem) => (
          <div
            key={rem.id}
            onClick={() => toggleReminder(rem.id)}
            className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start justify-between ${
              rem.taken
                ? 'bg-slate-50 border-slate-200/80 opacity-70'
                : 'bg-white border-purple-200 shadow-soft-sm hover:shadow-soft-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs ${
                rem.taken ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'
              }`}>
                <Pill className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className={`text-sm font-bold ${rem.taken ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                  {rem.medicine}
                </p>
                <p className="text-xs text-slate-600 font-medium">{rem.dosage} • {rem.frequency}</p>
                <p className="text-[11px] text-purple-700 flex items-center gap-1 font-semibold">
                  <Clock className="w-3 h-3" />
                  <span>Scheduled Dose: {rem.time}</span>
                </p>
              </div>
            </div>

            <button
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                rem.taken ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 text-white'
              }`}
            >
              {rem.taken ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Taken</span>
                </>
              ) : (
                <span>Mark Taken</span>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

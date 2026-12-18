import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Stethoscope,
  Calendar,
  MessageSquare,
  Star,
  Award,
  Building,
  Phone,
  Mail,
  ShieldCheck
} from 'lucide-react';

interface MyDoctorsPageProps {
  onNavigate: (tab: string) => void;
}

export const MyDoctorsPage: React.FC<MyDoctorsPageProps> = ({ onNavigate }) => {
  const { users } = useApp();
  const doctors = users.filter(u => u.role === 'doctor');

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Clinical Care Team</h1>
          <p className="text-xs text-slate-500">Verified attending medical practitioners and specialists</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-slate-900">{doc.name}</h3>
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                        ★ {doc.rating || 4.9}
                      </span>
                    </div>
                    <p className="text-xs text-teal-700 font-semibold">{doc.specialization}</p>
                    <p className="text-[11px] text-slate-500">{doc.hospital}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-slate-400 text-[11px]">Experience:</span>
                  <p className="font-bold text-slate-800">{doc.experienceYears || 12} Years</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px]">License:</span>
                  <p className="font-mono text-slate-700 text-[11px]">{doc.licenseNumber || 'MCI-KA-2015'}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onNavigate('messages')}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>
              <button
                onClick={() => onNavigate('book-appointment')}
                className="flex-1 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

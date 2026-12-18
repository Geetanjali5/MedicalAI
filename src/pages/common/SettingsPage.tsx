import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Bell,
  Lock,
  Eye,
  Shield,
  Clock,
  CheckCircle2
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { currentUser } = useApp();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Workspace Settings</h1>
        <p className="text-xs text-slate-500">Configure notifications, security credentials, and clinical workspace preferences</p>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Settings preferences updated successfully.</span>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 sm:p-8 space-y-6">
        
        {/* Notifications */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-teal-600" />
            <span>Notification & Clinical Dispatch Preferences</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">Appointment Confirmations & Reminders</p>
                <p className="text-slate-500">Receive instant updates when bookings are made or rescheduled</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">Lab Results & Multimodal Extraction Alerts</p>
                <p className="text-slate-500">Instant notification when a new laboratory test is indexed</p>
              </div>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Doctor-Specific Consultation Settings */}
        {currentUser?.role === 'doctor' && (
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-600" />
              <span>Consultation Availability & Telehealth</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Slot Duration</label>
                <select defaultValue="30" className="w-full p-2.5 bg-slate-50 border rounded-xl">
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="45">45 Minutes</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Max Daily Patients</label>
                <input type="number" defaultValue={25} className="w-full p-2 bg-slate-50 border rounded-xl" />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm"
          >
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  );
};

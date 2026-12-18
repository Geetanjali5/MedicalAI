import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SystemNotification } from '../../types';
import {
  CheckCircle2,
  AlertCircle,
  Activity,
  Megaphone,
  Send,
  X
} from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { currentUser, notifications, markNotificationRead, markAllNotificationsRead, sendBroadcast } = useApp();
  const isAdmin = currentUser?.role === 'admin';

  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [targetRole, setTargetRole] = useState<'all' | 'patient' | 'doctor'>('all');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<SystemNotification['type']>('info');
  const [broadcastSent, setBroadcastSent] = useState('');

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    sendBroadcast(targetRole, title.trim(), message.trim(), type);
    setShowBroadcastModal(false);
    setBroadcastSent(`Broadcast sent to ${targetRole === 'all' ? 'All Users' : targetRole === 'patient' ? 'All Patients' : 'All Doctors'}.`);
    setTitle('');
    setMessage('');
    setTimeout(() => setBroadcastSent(''), 3500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications Center</h1>
          <p className="text-xs text-slate-500">Live clinical alerts, appointment updates, and hospital announcements</p>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowBroadcastModal(true)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>Send Broadcast</span>
            </button>
          )}
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="text-xs font-semibold text-teal-600 hover:text-teal-700"
          >
            Mark all as read
          </button>
        </div>
      </div>

      {broadcastSent && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span className="font-semibold">{broadcastSent}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm divide-y divide-slate-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No notifications in your history.
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-4 sm:p-5 flex items-start gap-3.5 transition-colors cursor-pointer hover:bg-slate-50 ${
                !n.isRead ? 'bg-teal-50/30' : ''
              }`}
            >
              <div className="mt-0.5">
                {n.type === 'alert' || n.type === 'warning' ? (
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                ) : n.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Activity className="w-5 h-5 text-teal-500" />
                )}
              </div>

              <div className="flex-1 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900">{n.title}</p>
                    {n.targetRole && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 uppercase">
                        {n.targetRole}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{n.timestamp}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{n.message}</p>
              </div>

              {!n.isRead && (
                <span className="w-2 h-2 rounded-full bg-teal-600 self-center" />
              )}
            </div>
          ))
        )}
      </div>

      {/* Admin Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900">Hospital Broadcast Notice</h3>
              </div>
              <button type="button" onClick={() => setShowBroadcastModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Target Audience</label>
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value as 'all' | 'patient' | 'doctor')}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="all">All Users</option>
                    <option value="patient">All Patients</option>
                    <option value="doctor">All Doctors</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Notice Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as SystemNotification['type'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="info">Information</option>
                    <option value="warning">Schedule / Advisory</option>
                    <option value="success">Service Update</option>
                    <option value="alert">Urgent Alert</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Weekend Cardiology OPD Timings"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Message</label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter announcement details to publish across notifications..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Broadcast</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

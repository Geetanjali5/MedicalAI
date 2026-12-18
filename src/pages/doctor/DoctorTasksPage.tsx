import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckSquare,
  Plus,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';

export const DoctorTasksPage: React.FC = () => {
  const { tasks, toggleTaskStatus, addClinicalTask, users, currentUser } = useApp();
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('High');
  const [dueDate, setDueDate] = useState('2026-09-28');
  const [patientId, setPatientId] = useState('pat-1024');

  const patients = users.filter(u => u.role === 'patient');
  const filteredTasks = tasks.filter(t => filter === 'All' || t.status === filter);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = users.find(u => u.id === patientId);
    addClinicalTask({
      doctorId: currentUser?.id || 'doc-101',
      patientId,
      patientName: pat?.name || 'Rahul Sharma',
      title,
      description,
      dueDate,
      priority,
      status: 'Pending',
      category: 'Review'
    });
    setShowAddModal(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Tasks & Reminders</h1>
          <p className="text-xs text-slate-500">Track pending patient reviews, prescription renewals, and follow-ups</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Clinical Task</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-soft-sm max-w-xs">
        {(['All', 'Pending', 'Completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filter === tab ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tasks Grid */}
      <div className="space-y-3">
        {filteredTasks.map((t) => (
          <div
            key={t.id}
            onClick={() => toggleTaskStatus(t.id)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              t.status === 'Completed'
                ? 'bg-slate-50 border-slate-200/70 opacity-60'
                : 'bg-white border-slate-200/80 shadow-soft-sm hover:shadow-soft-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center border mt-0.5 ${
                t.status === 'Completed' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
              }`}>
                {t.status === 'Completed' && <CheckCircle2 className="w-4 h-4" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-bold ${t.status === 'Completed' ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {t.title}
                  </p>
                  <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                    t.priority === 'High' || t.priority === 'Urgent'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-teal-50 text-teal-700'
                  }`}>
                    {t.priority} Priority
                  </span>
                </div>
                <p className="text-xs text-slate-600">{t.description}</p>
                {t.patientName && (
                  <p className="text-[11px] text-teal-700 font-semibold">Patient: {t.patientName}</p>
                )}
              </div>
            </div>

            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
              Due {t.dueDate}
            </span>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-base text-slate-900">Create Clinical Task</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Titrate Statin dosage post-lipid report"
                  className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Patient</label>
                  <select
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                  >
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Clinical notes for the task..."
                  className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-xs text-slate-600">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold">Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

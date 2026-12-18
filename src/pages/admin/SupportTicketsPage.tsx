import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SupportTicket } from '../../types';
import {
  MessageSquareHeart,
  Star,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  X
} from 'lucide-react';

export const SupportTicketsPage: React.FC = () => {
  const { users, supportTickets, addSupportTicket, updateSupportTicket } = useApp();
  const patients = users.filter((u) => u.role === 'patient');
  const doctors = users.filter((u) => u.role === 'doctor');

  const [statusFilter, setStatusFilter] = useState<'All' | SupportTicket['status']>('All');
  const [search, setSearch] = useState('');
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);

  // New Ticket Form
  const [userId, setUserId] = useState(patients[0]?.id || 'pat-1024');
  const [category, setCategory] = useState<SupportTicket['category']>('Appointment Issue');
  const [doctorName, setDoctorName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [priority, setPriority] = useState<SupportTicket['priority']>('Medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const filtered = supportTickets.filter((t) => {
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      t.subject.toLowerCase().includes(q) ||
      t.userName.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      (t.doctorName && t.doctorName.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  });

  const stats = useMemo(() => {
    const open = supportTickets.filter((t) => t.status === 'Open').length;
    const inProgress = supportTickets.filter((t) => t.status === 'In Progress').length;
    const resolved = supportTickets.filter((t) => t.status === 'Resolved').length;
    const rated = supportTickets.filter((t) => typeof t.rating === 'number');
    const avgRating = rated.length
      ? (rated.reduce((s, t) => s + (t.rating || 0), 0) / rated.length).toFixed(1)
      : '4.8';
    return { open, inProgress, resolved, avgRating };
  }, [supportTickets]);

  const handleOpenResolve = (ticket: SupportTicket) => {
    setActiveTicket(ticket);
    setResolutionNote(ticket.resolutionNotes || '');
  };

  const handleUpdateStatus = (newStatus: SupportTicket['status']) => {
    if (!activeTicket) return;
    updateSupportTicket(activeTicket.id, newStatus, resolutionNote.trim() || undefined);
    setActiveTicket(null);
    setResolutionNote('');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find((u) => u.id === userId) || patients[0];
    if (!user || !subject.trim()) return;

    addSupportTicket({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      category,
      subject: subject.trim(),
      description: description.trim() || subject.trim(),
      doctorName: doctorName || undefined,
      rating: category === 'Doctor Feedback' ? rating : undefined,
      priority,
      status: 'Open'
    });

    setShowNewModal(false);
    setSubject('');
    setDescription('');
    setDoctorName('');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Feedback & Support Desk</h1>
          <p className="text-xs text-slate-500">Review doctor ratings, resolve patient grievances, and manage clinical helpdesk tickets</p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Helpdesk Ticket</span>
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Open Tickets</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-rose-700">{stats.open}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Needs Admin Action</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">In Progress</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-amber-700">{stats.inProgress}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Assigned to Desk</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">{stats.resolved}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Closed Cases</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Avg Doctor Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{stats.avgRating} / 5</p>
          <p className="text-[11px] text-teal-700 mt-0.5">Patient Satisfaction</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          {(['All', 'Open', 'In Progress', 'Resolved'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                statusFilter === st ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets, patients, doctors..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-soft-sm space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-slate-400">{t.id}</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[10px]">
                    {t.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.status === 'Resolved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : t.status === 'In Progress'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {t.status}
                  </span>
                  {typeof t.rating === 'number' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      {t.rating}/5
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900">{t.subject}</h3>
                <p className="text-xs text-slate-600">{t.description}</p>
                <p className="text-[11px] text-slate-400">
                  Submitted by <strong className="text-slate-700">{t.userName}</strong>
                  {t.doctorName ? ` • Regarding: ${t.doctorName}` : ''} • {t.createdAt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleOpenResolve(t)}
                className="px-4 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold rounded-xl text-xs self-start sm:self-center flex items-center gap-1.5"
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                <span>{t.status === 'Resolved' ? 'View Resolution' : 'Manage / Resolve'}</span>
              </button>
            </div>

            {t.resolutionNotes && (
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-emerald-900">
                <span className="font-bold">Admin Resolution Note: </span>
                <span>{t.resolutionNotes}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Manage / Resolve Modal */}
      {activeTicket && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Ticket {activeTicket.id}</h3>
              <button type="button" onClick={() => setActiveTicket(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold text-slate-900">{activeTicket.subject}</p>
              <p className="text-slate-600">{activeTicket.description}</p>
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700 block mb-1">Admin Resolution / Action Notes</label>
              <textarea
                rows={3}
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                placeholder="Write resolution details or internal follow-up notes..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleUpdateStatus('In Progress')}
                className="px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl text-xs font-semibold"
              >
                Mark In Progress
              </button>
              <button
                type="button"
                onClick={() => handleUpdateStatus('Resolved')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold"
              >
                Mark Resolved & Notify
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Ticket Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Log Patient Support / Feedback</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateTicket} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Patient / User</label>
                  <select
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SupportTicket['category'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Appointment Issue">Appointment Issue</option>
                    <option value="Billing Query">Billing Query</option>
                    <option value="Doctor Feedback">Doctor Feedback</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="General Grievance">General Grievance</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Related Doctor (Optional)</label>
                  <select
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="">None</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as SupportTicket['priority'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              {category === 'Doctor Feedback' && (
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Rating (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief ticket title"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Details</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe feedback or issue..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNewModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold">
                  Save Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../types';
import { PrintableSlipModal } from '../../components/common/PrintableSlipModal';
import { downloadCsv } from '../../utils/csvExport';
import { Eye, Plus, Download, X, CheckCircle2 } from 'lucide-react';

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:15 AM', '11:45 AM',
  '02:00 PM', '02:30 PM', '03:15 PM', '04:00 PM', '04:45 PM', '05:30 PM'
];

export const AdminAppointmentsPage: React.FC = () => {
  const { users, appointments, cancelAppointment, bookAppointment } = useApp();
  const [filterDept, setFilterDept] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [slipAppointment, setSlipAppointment] = useState<Appointment | null>(null);
  const [showBookModal, setShowBookModal] = useState(false);
  const [bookingBanner, setBookingBanner] = useState('');

  const patients = users.filter((u) => u.role === 'patient');
  const doctors = users.filter((u) => u.role === 'doctor');

  // Admin Book Appointment Form State
  const [patientId, setPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [doctorId, setDoctorId] = useState(doctors[0]?.id || 'doc-101');
  const [date, setDate] = useState('2026-09-29');
  const [time, setTime] = useState('10:30 AM');
  const [type, setType] = useState<Appointment['type']>('In-Person Consultation');
  const [priority, setPriority] = useState<NonNullable<Appointment['priority']>>('Normal');
  const [symptoms, setSymptoms] = useState('');
  const [roomNumber, setRoomNumber] = useState('Suite 302, OPD Block B');

  const getDoctorDepartment = (doc?: { department?: string; specialization?: string }) => {
    if (!doc) return 'General Medicine';
    if (doc.department) return doc.department;
    const spec = (doc.specialization || '').toLowerCase();
    if (spec.includes('cardio')) return 'Cardiology';
    if (spec.includes('neuro')) return 'Neurology';
    if (spec.includes('endo') || spec.includes('diabet')) return 'Endocrinology';
    if (spec.includes('pulmo') || spec.includes('respir')) return 'Pulmonology';
    if (spec.includes('ortho') || spec.includes('joint')) return 'Orthopedics';
    return 'General Medicine';
  };

  const filtered = appointments.filter(a => {
    const matchesDept = filterDept === 'All' || a.department === filterDept;
    const matchesStatus = filterStatus === 'All' || a.status === filterStatus;
    return matchesDept && matchesStatus;
  });

  const handleAdminBook = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedPatient = patients.find((p) => p.id === patientId) || patients[0];
    const selectedDoctor = doctors.find((d) => d.id === doctorId) || doctors[0];
    if (!selectedPatient || !selectedDoctor) return;

    const dept = getDoctorDepartment(selectedDoctor);
    const created = bookAppointment({
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      patientAge: selectedPatient.dob
        ? Math.max(18, new Date().getFullYear() - parseInt(selectedPatient.dob.slice(0, 4), 10))
        : 35,
      patientGender: selectedPatient.gender || 'Male',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialization: selectedDoctor.specialization || dept,
      department: dept,
      date,
      time,
      type,
      status: 'Scheduled',
      priority,
      symptoms: symptoms.trim() || 'Scheduled by Hospital Administration.',
      roomNumber: type === 'In-Person Consultation' ? (selectedDoctor.opdRoom || roomNumber) : undefined,
      meetingLink: type === 'Video Consultation' ? `https://telehealth.medicalai.com/room/${Date.now()}` : undefined,
    });

    setShowBookModal(false);
    setSymptoms('');
    setBookingBanner(`Booked appointment ${created.id} for ${created.patientName} with ${created.doctorName} on ${created.date} at ${created.time}.`);
    setTimeout(() => setBookingBanner(''), 4000);
  };

  const handleExportCsv = () => {
    downloadCsv(
      `MedicalAI_Appointments_${new Date().toISOString().substring(0, 10)}.csv`,
      ['Appointment ID', 'Patient', 'Doctor', 'Department', 'Date', 'Time', 'Type', 'Priority', 'Status', 'Symptoms'],
      filtered.map((a) => [
        a.id,
        a.patientName,
        a.doctorName,
        a.department,
        a.date,
        a.time,
        a.type,
        a.priority || 'Normal',
        a.status,
        a.symptoms || ''
      ])
    );
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hospital-Wide Appointments Master Log</h1>
          <p className="text-xs text-slate-500">Cross-departmental scheduling, direct admin booking, and consultation monitoring</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowBookModal(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      {bookingBanner && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span className="font-semibold">{bookingBanner}</span>
        </div>
      )}

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">Department:</span>
          {['All', 'Cardiology', 'Neurology', 'Endocrinology', 'Pulmonology', 'Orthopedics', 'General Medicine'].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setFilterDept(dept)}
              className={`px-3 py-1 rounded-xl font-semibold transition-colors ${
                filterDept === dept ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">Status:</span>
          {['All', 'Scheduled', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 rounded-xl font-semibold transition-colors ${
                filterStatus === st ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Patient</th>
                <th className="py-3 px-4">Attending Doctor</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6 font-bold text-slate-900">{a.patientName}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">{a.doctorName}</td>
                  <td className="py-3.5 px-4">{a.department}</td>
                  <td className="py-3.5 px-4 text-slate-500">{a.date} • {a.time}</td>
                  <td className="py-3.5 px-4 text-slate-600">{a.type}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      a.status === 'Scheduled'
                        ? 'bg-emerald-50 text-emerald-700'
                        : a.status === 'Completed'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSlipAppointment(a)}
                        className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-lg text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Slip</span>
                      </button>
                      {a.status === 'Scheduled' && (
                        <button
                          type="button"
                          onClick={() => cancelAppointment(a.id)}
                          className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Book Appointment Modal */}
      {showBookModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Book Appointment (Admin Desk)</h3>
                <p className="text-[11px] text-slate-500">Schedule and confirm a consultation on behalf of a patient</p>
              </div>
              <button type="button" onClick={() => setShowBookModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAdminBook} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Select Patient</label>
                  <select
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.email})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Select Doctor</label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({getDoctorDepartment(d)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Time Slot</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Consultation Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as Appointment['type'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="In-Person Consultation">In-Person Consultation</option>
                    <option value="Video Consultation">Video Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Routine Checkup">Routine Checkup</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as NonNullable<Appointment['priority']>)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              {type === 'In-Person Consultation' && (
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">OPD Suite / Room</label>
                  <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Symptoms / Reason for Visit</label>
                <textarea
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Enter patient complaint or checkup details..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl"
                >
                  Confirm & Notify
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <PrintableSlipModal
        isOpen={Boolean(slipAppointment)}
        onClose={() => setSlipAppointment(null)}
        type="appointment"
        appointment={slipAppointment}
      />
    </div>
  );
};

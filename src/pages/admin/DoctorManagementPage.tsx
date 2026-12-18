import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Stethoscope,
  CheckCircle2,
  XCircle,
  Award,
  Building,
  Shield,
  Search,
  UserCheck,
  Plus,
  Trash2,
  UserX,
  Phone,
  Mail,
  AlertTriangle,
  Calendar,
  Clock,
  X
} from 'lucide-react';

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const DoctorManagementPage: React.FC = () => {
  const { users, approveDoctor, deactivateUser, addUser, deleteUser, updateUser } = useApp();
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState<string | null>(null);
  const [scheduleDoctor, setScheduleDoctor] = useState<any | null>(null);
  const [editDays, setEditDays] = useState<string[]>([]);
  const [editShiftHours, setEditShiftHours] = useState('09:00 AM - 05:00 PM');
  const [editOpdRoom, setEditOpdRoom] = useState('Suite 302, OPD Block B');
  const [editFee, setEditFee] = useState('1200');
  const [editDept, setEditDept] = useState('Cardiology');

  // New Doctor Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Cardiology');
  const [specialization, setSpecialization] = useState('Cardiologist & Internal Medicine');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [hospital, setHospital] = useState('');
  const [experienceYears, setExperienceYears] = useState('10');
  const [consultationFee, setConsultationFee] = useState('1200');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');

  const openScheduleModal = (doc: any) => {
    setScheduleDoctor(doc);
    setEditDays(doc.availableDays && doc.availableDays.length > 0 ? doc.availableDays : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
    setEditShiftHours(doc.shiftHours || '09:00 AM - 05:00 PM');
    setEditOpdRoom(doc.opdRoom || 'Suite 302, OPD Block B');
    setEditFee(String(doc.consultationFee || 1200));
    setEditDept(getDoctorDepartment(doc));
  };

  const toggleDay = (day: string) => {
    setEditDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleDoctor) return;
    updateUser(scheduleDoctor.id, {
      availableDays: editDays,
      shiftHours: editShiftHours.trim() || '09:00 AM - 05:00 PM',
      opdRoom: editOpdRoom.trim() || 'OPD Block',
      consultationFee: Math.max(0, parseInt(editFee, 10) || 1200),
      department: editDept,
    });
    setScheduleDoctor(null);
  };

  const getDoctorDepartment = (doc: any) => {
    if (doc.department) return doc.department;
    const spec = (doc.specialization || '').toLowerCase();
    if (spec.includes('cardio')) return 'Cardiology';
    if (spec.includes('neuro')) return 'Neurology';
    if (spec.includes('endo') || spec.includes('diabet')) return 'Endocrinology';
    if (spec.includes('pulmo') || spec.includes('respir')) return 'Pulmonology';
    if (spec.includes('ortho') || spec.includes('joint')) return 'Orthopedics';
    if (spec.includes('ped') || spec.includes('neonat')) return 'Pediatrics';
    if (spec.includes('onco') || spec.includes('cancer')) return 'Oncology';
    return 'General Medicine';
  };

  const doctors = users.filter(u => {
    if (u.role !== 'doctor') return false;
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || 
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.specialization && u.specialization.toLowerCase().includes(search.toLowerCase())) ||
      (u.department && u.department.toLowerCase().includes(search.toLowerCase()));
    
    const docDept = getDoctorDepartment(u);
    const matchesDept = selectedDeptFilter === 'All' || docDept === selectedDeptFilter;
    return matchesSearch && matchesDept;
  });

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    addUser({
      name: name.startsWith('Dr. ') ? name : `Dr. ${name}`,
      email,
      phone: phone || '+91 94455 00000',
      role: 'doctor',
      status: 'active',
      department: department || 'Cardiology',
      specialization: specialization || 'General Physician',
      licenseNumber: licenseNumber || `MCI-KA-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      hospital: hospital || 'Apollo Center for Advanced Medicine',
      experienceYears: parseInt(experienceYears, 10) || 8,
      consultationFee: parseInt(consultationFee, 10) || 1000,
      rating: 5.0,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    });

    setShowAddModal(false);
    setName('');
    setEmail('');
    setPhone('');
    setDepartment('Cardiology');
    setLicenseNumber('');
    setHospital('');
  };

  const confirmDeleteDoctor = () => {
    if (doctorToDelete) {
      deleteUser(doctorToDelete);
      setDoctorToDelete(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Doctor Credentialing & Registry</h1>
          <p className="text-xs text-slate-500">Manage physician records, onboard new doctors, approve licenses, and oversee clinical credentials</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Doctor</span>
        </button>
      </div>

      {/* Search Bar & Department Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor by name, email, department..."
              className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
            />
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Total Doctors: <strong className="text-slate-800">{doctors.length}</strong>
          </span>
        </div>

        {/* Department Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 text-xs">
          <span className="font-semibold text-slate-500 text-xs pr-1">Department:</span>
          {['All', 'Cardiology', 'Neurology', 'Endocrinology', 'Pulmonology', 'Orthopedics', 'Pediatrics', 'Oncology', 'General Medicine'].map((deptOption) => (
            <button
              key={deptOption}
              type="button"
              onClick={() => setSelectedDeptFilter(deptOption)}
              className={`px-3 py-1 rounded-xl font-semibold transition-all whitespace-nowrap text-xs ${
                selectedDeptFilter === deptOption
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {deptOption}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-6">Doctor Details</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Specialization</th>
                <th className="py-3.5 px-4">License Number</th>
                <th className="py-3.5 px-4">Hospital</th>
                <th className="py-3.5 px-4">Experience</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {doctors.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                        {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs">{doc.name}</p>
                        <p className="text-[11px] text-slate-400 font-normal">{doc.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-0.5 rounded-lg bg-teal-50 text-teal-800 font-bold border border-teal-200/60 text-[11px]">
                      {getDoctorDepartment(doc)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-teal-700 font-semibold">{doc.specialization || 'General Practice'}</td>
                  <td className="py-4 px-4 font-mono text-slate-600">{doc.licenseNumber || 'MCI-KA-2015-89421'}</td>
                  <td className="py-4 px-4 text-slate-600">
                    <p>{doc.hospital || 'Apollo Hospital'}</p>
                    <p className="text-[10px] text-slate-400">
                      {doc.opdRoom || 'OPD Block'} • ₹{doc.consultationFee || 1200}
                    </p>
                  </td>
                  <td className="py-4 px-4 font-medium">
                    <p>{doc.experienceYears || 12} Yrs</p>
                    <p className="text-[10px] text-teal-700 font-semibold">
                      {(doc.availableDays && doc.availableDays.length > 0 ? doc.availableDays.map((d: string) => d.slice(0, 3)).join(', ') : 'Mon-Fri')}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      doc.status === 'active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {doc.status === 'active' ? 'Active' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openScheduleModal(doc)}
                        className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold rounded-lg text-xs inline-flex items-center gap-1"
                        title="Edit Shift, OPD Room & Fee"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Schedule</span>
                      </button>
                      {doc.status !== 'active' ? (
                        <button
                          type="button"
                          onClick={() => approveDoctor(doc.id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs transition-colors"
                        >
                          Approve
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => deactivateUser(doc.id)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-xs transition-colors"
                        >
                          Suspend
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDoctorToDelete(doc.id)}
                        className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete Doctor"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {doctors.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No doctors found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Doctor Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Add New Doctor</h3>
                  <p className="text-xs text-slate-500">Register and credential a new healthcare physician</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddDoctor} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Doctor Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Sarah Wilson"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dr.wilson@medicalai.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Clinical Department *</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Endocrinology">Endocrinology</option>
                    <option value="Pulmonology">Pulmonology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Oncology">Oncology</option>
                    <option value="General Medicine">General Medicine</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Specialization</label>
                  <input
                    type="text"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    placeholder="e.g. Interventional Cardiology"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">License Number</label>
                  <input
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="MCI-KA-2024-12345"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Hospital</label>
                  <input
                    type="text"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="Apollo Hospital"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Experience (Yrs)</label>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    placeholder="10"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Fee (₹ / $)</label>
                  <input
                    type="number"
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                    placeholder="1200"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer"
                >
                  Save & Provision Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {doctorToDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Delete Doctor Account?</h3>
              <p className="text-xs text-slate-500 mt-1">
                Are you sure you want to permanently delete this doctor account? This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDoctorToDelete(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteDoctor}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Doctor Schedule, Shift & OPD Room Modal */}
      {scheduleDoctor && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Schedule, Shift & OPD Room</h3>
                <p className="text-[11px] text-slate-500">{scheduleDoctor.name} • {scheduleDoctor.email}</p>
              </div>
              <button type="button" onClick={() => setScheduleDoctor(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSchedule} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-2">Available OPD Days</label>
                <div className="flex flex-wrap gap-1.5">
                  {WEEK_DAYS.map((day) => {
                    const active = editDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                          active
                            ? 'bg-teal-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Shift Hours</label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={editShiftHours}
                      onChange={(e) => setEditShiftHours(e.target.value)}
                      placeholder="09:00 AM - 05:00 PM"
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">OPD Suite / Room</label>
                  <input
                    type="text"
                    value={editOpdRoom}
                    onChange={(e) => setEditOpdRoom(e.target.value)}
                    placeholder="Suite 302, OPD Block B"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Department</label>
                  <select
                    value={editDept}
                    onChange={(e) => setEditDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {['Cardiology', 'Neurology', 'Endocrinology', 'Pulmonology', 'Orthopedics', 'Pediatrics', 'Oncology', 'General Medicine'].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Consultation Fee (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={editFee}
                    onChange={(e) => setEditFee(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setScheduleDoctor(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl"
                >
                  Save Roster & Fee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Search,
  Filter,
  Eye,
  Calendar,
  Pill,
  HeartPulse,
  ChevronRight,
  UserPlus
} from 'lucide-react';

interface PatientsPageProps {
  onNavigate: (tab: string) => void;
  onSelectPatient: (patientId: string) => void;
}

export const PatientsPage: React.FC<PatientsPageProps> = ({ onNavigate, onSelectPatient }) => {
  const { users, appointments, prescriptions } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');

  const patients = users.filter(u => u.role === 'patient');

  const filteredPatients = patients.filter(p => {
    const matchesGender = genderFilter === 'All' || p.gender === genderFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.phone?.includes(searchQuery);
    return matchesGender && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Directory & Clinical Roster</h1>
          <p className="text-xs text-slate-500">Manage patient records, ongoing treatment plans, and appointment histories</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-slate-500">Filter Gender:</span>
          {['All', 'Male', 'Female'].map((g) => (
            <button
              key={g}
              onClick={() => setGenderFilter(g)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${
                genderFilter === g
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, patient ID, phone..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
          />
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Registered Patients ({filteredPatients.length})</h3>
          <span className="text-xs text-slate-500">Click any patient to inspect full multimodal profile</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Patient Name</th>
                <th className="py-3 px-4">Patient ID</th>
                <th className="py-3 px-4">Age / Gender</th>
                <th className="py-3 px-4">Chronic Conditions</th>
                <th className="py-3 px-4">Blood Group</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredPatients.map((pat) => (
                <tr
                  key={pat.id}
                  onClick={() => {
                    onSelectPatient(pat.id);
                    onNavigate('patient-profile');
                  }}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      {pat.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-900 group-hover:text-teal-700 transition-colors">{pat.name}</p>
                      <p className="text-[11px] text-slate-400 font-normal">{pat.phone}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-slate-500">{pat.id}</td>
                  <td className="py-4 px-4 text-slate-600">
                    {pat.dob ? `${new Date().getFullYear() - parseInt(pat.dob.split('-')[0])} yrs` : '36 yrs'} • {pat.gender}
                  </td>
                  <td className="py-4 px-4 text-slate-700 max-w-xs truncate">
                    {pat.chronicConditions?.join(', ') || 'None recorded'}
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-700">{pat.bloodGroup || 'O+'}</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active Care
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="text-teal-600 group-hover:text-teal-800 font-bold text-xs flex items-center justify-end gap-1">
                      <span>View Profile</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

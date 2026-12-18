import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FolderOpen,
  FileText,
  Sparkles,
  Download,
  Trash2,
  CheckCircle2,
  Search,
  Filter
} from 'lucide-react';

export const DocumentManagementPage: React.FC = () => {
  const { medicalRecords, deleteMedicalRecord } = useApp();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');

  const filtered = medicalRecords.filter(r => {
    const matchesCat = catFilter === 'All' || r.category === catFilter;
    const matchesSearch = r.documentName.toLowerCase().includes(search.toLowerCase()) || r.patientName.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Hospital Medical Document Repository</h1>
        <p className="text-xs text-slate-500">Multimodal OCR extraction, verified records, and audit index</p>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {['All', 'Clinical Note', 'Discharge Summary', 'Lab Report', 'Imaging / Scan'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1 rounded-xl font-semibold transition-colors ${
                catFilter === cat ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Document</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Physician</th>
                <th className="py-3 px-4">Upload Date</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Type & Size</th>
                <th className="py-3 px-4">OCR Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6 font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-600 flex-shrink-0" />
                    <span>{r.documentName}</span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">{r.patientName}</td>
                  <td className="py-3.5 px-4 text-slate-600">{r.doctorName}</td>
                  <td className="py-3.5 px-4 text-slate-500">{r.uploadDate}</td>
                  <td className="py-3.5 px-4">{r.category}</td>
                  <td className="py-3.5 px-4 text-slate-500">{r.type} • {r.fileSize}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => deleteMedicalRecord(r.id)}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
                    >
                      Delete
                    </button>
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

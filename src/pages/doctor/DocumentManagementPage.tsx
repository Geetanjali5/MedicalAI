import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MedicalRecord } from '../../types';
import {
  FileText,
  UploadCloud,
  Download,
  Eye,
  Trash2,
  Search,
  Sparkles,
  X
} from 'lucide-react';

export const DocumentManagementPage: React.FC = () => {
  const { currentUser, users, medicalRecords, uploadMedicalRecord, deleteMedicalRecord } = useApp();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [viewingRecord, setViewingRecord] = useState<MedicalRecord | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const patients = users.filter(u => u.role === 'patient');
  const [patientId, setPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [documentName, setDocumentName] = useState('');
  const [category, setCategory] = useState<MedicalRecord['category']>('Clinical Note');
  const [doctorNotes, setDoctorNotes] = useState('');

  const filtered = medicalRecords.filter(r => {
    const matchesCat = catFilter === 'All' || r.category === catFilter;
    const matchesSearch =
      r.documentName.toLowerCase().includes(search.toLowerCase()) ||
      r.patientName.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownloadRecord = (rec: MedicalRecord) => {
    const text = [
      `Document: ${rec.documentName}`,
      `Patient: ${rec.patientName} (${rec.patientId})`,
      `Doctor: ${rec.doctorName}`,
      `Category: ${rec.category}`,
      `Uploaded: ${rec.uploadDate}`,
      `Status: ${rec.status}`,
      '',
      rec.aiSummary ? `AI Summary: ${rec.aiSummary}` : '',
      rec.doctorNotes ? `Doctor Notes: ${rec.doctorNotes}` : ''
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rec.documentName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = users.find(u => u.id === patientId) || patients[0];
    if (!pat || !documentName.trim()) return;

    uploadMedicalRecord({
      patientId: pat.id,
      patientName: pat.name,
      doctorId: currentUser?.id || 'doc-101',
      doctorName: currentUser?.name || 'Attending Physician',
      documentName: documentName.trim(),
      category,
      type: 'PDF',
      status: 'Verified',
      fileSize: '1.4 MB',
      doctorNotes: doctorNotes.trim() || 'Uploaded by attending physician.',
      aiSummary: `Clinical Document Indexed: ${documentName.trim()} (${category}) for ${pat.name}.`,
      extractedKeywords: [category, 'Doctor Verified']
    });

    setShowUploadModal(false);
    setDocumentName('');
    setDoctorNotes('');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Document Repository</h1>
          <p className="text-xs text-slate-500">Inspect, upload, download, and manage patient clinical records</p>
        </div>
        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Clinical Document</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {['All', 'Clinical Note', 'Discharge Summary', 'Lab Report', 'Imaging / Scan'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                catFilter === cat ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents or patient..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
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
                <th className="py-3 px-4">Upload Date</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No medical documents found.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-6 font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <span>{r.documentName}</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{r.patientName}</td>
                    <td className="py-3.5 px-4 text-slate-500">{r.uploadDate}</td>
                    <td className="py-3.5 px-4">{r.category}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingRecord(r)}
                          className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadRecord(r)}
                          className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMedicalRecord(r.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-teal-700">{viewingRecord.category}</span>
                <h3 className="text-sm font-bold text-slate-900">{viewingRecord.documentName}</h3>
              </div>
              <button type="button" onClick={() => setViewingRecord(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-xs">
              <p className="text-slate-500">
                Patient: <strong className="text-slate-800">{viewingRecord.patientName}</strong> • Date: {viewingRecord.uploadDate}
              </p>
              {viewingRecord.aiSummary && (
                <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-slate-700">
                  <div className="flex items-center gap-1.5 font-bold text-teal-900 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Clinical Summary</span>
                  </div>
                  <p>{viewingRecord.aiSummary}</p>
                </div>
              )}
              {viewingRecord.doctorNotes && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                  <strong className="block mb-1 text-slate-900">Doctor Notes:</strong>
                  <p>{viewingRecord.doctorNotes}</p>
                </div>
              )}
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setViewingRecord(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleDownloadRecord(viewingRecord)}
                className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Upload Patient Medical Document</h3>
              <button type="button" onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleUpload} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Select Patient</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Document Title *</label>
                <input
                  type="text"
                  required
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  placeholder="e.g. Cardiology Follow-up Summary"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MedicalRecord['category'])}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="Clinical Note">Clinical Note</option>
                  <option value="Discharge Summary">Discharge Summary</option>
                  <option value="Lab Report">Lab Report</option>
                  <option value="Imaging / Scan">Imaging / Scan</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Clinical Notes</label>
                <textarea
                  rows={3}
                  value={doctorNotes}
                  onChange={(e) => setDoctorNotes(e.target.value)}
                  placeholder="Enter clinical summary or instructions..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-slate-600">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-teal-600 text-white font-semibold rounded-xl">Upload Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

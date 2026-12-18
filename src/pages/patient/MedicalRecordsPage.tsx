import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MedicalRecord } from '../../types';
import {
  FolderOpen,
  FileText,
  UploadCloud,
  Download,
  Eye,
  Trash2,
  CheckCircle2,
  Sparkles,
  Filter,
  Search,
  Plus,
  User,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface MedicalRecordsPageProps {
  onNavigate: (tab: string) => void;
}

export const MedicalRecordsPage: React.FC<MedicalRecordsPageProps> = ({ onNavigate }) => {
  const { currentUser, medicalRecords, uploadMedicalRecord, deleteMedicalRecord } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [viewingRecord, setViewingRecord] = useState<MedicalRecord | null>(null);

  // Form states for upload
  const [docName, setDocName] = useState('');
  const [category, setCategory] = useState<MedicalRecord['category']>('Clinical Note');
  const [docType, setDocType] = useState<MedicalRecord['type']>('PDF');
  const [doctorName, setDoctorName] = useState('Dr. Sarah Wilson');
  const [notes, setNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const patientRecords = medicalRecords.filter(r => r.patientId === currentUser?.id || r.patientName === currentUser?.name);

  const filteredRecords = patientRecords.filter(r => {
    const matchesCat = selectedCategory === 'All' || r.category === selectedCategory;
    const matchesSearch = r.documentName.toLowerCase().includes(searchQuery.toLowerCase()) || r.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      uploadMedicalRecord({
        patientId: currentUser?.id || 'pat-1024',
        patientName: currentUser?.name || 'Rahul Sharma',
        doctorId: 'doc-101',
        doctorName,
        documentName: docName || 'Uploaded Medical Document',
        category,
        type: docType,
        status: 'Processed',
        fileSize: '2.4 MB',
        doctorNotes: notes || 'Uploaded by patient for clinical review.',
        aiSummary: `Multimodal AI Extracted: ${docName} categorized as ${category}. OCR extraction indexed for clinical copilot synthesis.`,
        extractedKeywords: ['Extracted Document', category, 'Patient Upload']
      });

      setIsUploading(false);
      setShowUploadModal(false);
      setDocName('');
      setNotes('');
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Patient Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xl flex-shrink-0">
            {currentUser?.name.split(' ').map(n => n[0]).join('') || 'RS'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{currentUser?.name}</h1>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                Active Patient
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              DOB: {currentUser?.dob || '1988-04-12'} • Gender: {currentUser?.gender || 'Male'} • Blood: {currentUser?.bloodGroup || 'B+'}
            </p>
            <p className="text-[11px] text-teal-700 font-medium mt-0.5">
              Chronic Conditions: {currentUser?.chronicConditions?.join(', ') || 'Type 2 Diabetes, Hypertension'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 transition-all flex items-center justify-center gap-2"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {['All', 'Clinical Note', 'Discharge Summary', 'Lab Report', 'Imaging / Scan'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
          />
        </div>

      </div>

      {/* Records Table / Grid */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">
            Medical Documents ({filteredRecords.length})
          </h3>
          <span className="text-xs text-slate-500">Supported formats: PDF, JPG, PNG, DICOM</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">Document Name</th>
                <th className="py-3 px-4">Upload Date</th>
                <th className="py-3 px-4">Physician</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Type & Size</th>
                <th className="py-3 px-4">AI Extraction</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-xs">
                    No medical records found in this view. Click "Upload Document" to add one.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <span className="truncate max-w-[220px]">{rec.documentName}</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{rec.uploadDate}</td>
                    <td className="py-3.5 px-4">{rec.doctorName}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-medium text-[11px]">
                        {rec.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      <span className="font-mono">{rec.type}</span> • {rec.fileSize}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200/60">
                        <Sparkles className="w-3 h-3 text-teal-600" />
                        <span>Indexed</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setViewingRecord(rec)}
                          className="p-1.5 text-teal-600 hover:text-teal-800 hover:bg-teal-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const content = [
                              `Document: ${rec.documentName}`,
                              `Patient: ${rec.patientName} (${rec.patientId})`,
                              `Doctor: ${rec.doctorName}`,
                              `Category: ${rec.category}`,
                              `Date: ${rec.uploadDate}`,
                              '',
                              rec.aiSummary ? `Summary: ${rec.aiSummary}` : '',
                              rec.doctorNotes ? `Notes: ${rec.doctorNotes}` : ''
                            ].join('\n');
                            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `${rec.documentName.replace(/\s+/g, '_')}.txt`;
                            document.body.appendChild(a);
                            a.click();
                            document.body.removeChild(a);
                            URL.revokeObjectURL(url);
                          }}
                          className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Download Document"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteMedicalRecord(rec.id)}
                          className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Record"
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

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Upload Medical Document</h3>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Document Title</label>
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. Echo Doppler Report September 2026.pdf"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                  >
                    <option value="Clinical Note">Clinical Note</option>
                    <option value="Discharge Summary">Discharge Summary</option>
                    <option value="Lab Report">Lab Report</option>
                    <option value="Imaging / Scan">Imaging / Scan</option>
                    <option value="Prescription">Prescription</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">File Type</label>
                  <select
                    value={docType}
                    onChange={(e) => setDocType(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="JPG">JPG Image</option>
                    <option value="PNG">PNG Image</option>
                    <option value="DICOM">DICOM Scan</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Ordering / Reviewing Physician</label>
                <select
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                >
                  <option value="Dr. Sarah Wilson">Dr. Sarah Wilson (Cardiology)</option>
                  <option value="Dr. Michael Chen">Dr. Michael Chen (Neurology)</option>
                  <option value="Dr. Emily Carter">Dr. Emily Carter (Endocrinology)</option>
                  <option value="Dr. Rajesh Rao">Dr. Rajesh Rao (Pulmonology)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Notes / Clinical Observations</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional context or doctor instructions..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                />
              </div>

              {/* Demo file drag area */}
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center bg-slate-50/50 space-y-1">
                <UploadCloud className="w-6 h-6 text-teal-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-700">Drop files to simulate Multimodal OCR</p>
                <p className="text-[10px] text-slate-400">PDF, PNG, JPG up to 25MB</p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2"
                >
                  {isUploading ? <span>Running Multimodal OCR...</span> : <span>Upload & Process</span>}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* View Record Details Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-teal-600" />
                <h3 className="text-base font-bold text-slate-900 truncate max-w-sm">{viewingRecord.documentName}</h3>
              </div>
              <button
                onClick={() => setViewingRecord(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 p-3.5 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-slate-500">Physician:</span>
                  <p className="font-bold text-slate-900">{viewingRecord.doctorName}</p>
                </div>
                <div>
                  <span className="text-slate-500">Upload Date:</span>
                  <p className="font-bold text-slate-900">{viewingRecord.uploadDate}</p>
                </div>
                <div>
                  <span className="text-slate-500">Category:</span>
                  <p className="font-semibold text-teal-700">{viewingRecord.category}</p>
                </div>
                <div>
                  <span className="text-slate-500">File Type & Size:</span>
                  <p className="font-semibold text-slate-800">{viewingRecord.type} ({viewingRecord.fileSize})</p>
                </div>
              </div>

              {viewingRecord.doctorNotes && (
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="font-bold text-slate-700">Physician's Clinical Notes:</span>
                  <p className="text-slate-600 leading-relaxed">{viewingRecord.doctorNotes}</p>
                </div>
              )}

              {viewingRecord.aiSummary && (
                <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-teal-900">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                    <span>Multimodal AI Summary:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{viewingRecord.aiSummary}</p>
                </div>
              )}

              {viewingRecord.extractedKeywords && viewingRecord.extractedKeywords.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-slate-400 text-[11px]">Indexed Keywords:</span>
                  {viewingRecord.extractedKeywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-medium">
                      {kw}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setViewingRecord(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const content = [
                    `Document: ${viewingRecord.documentName}`,
                    `Patient: ${viewingRecord.patientName} (${viewingRecord.patientId})`,
                    `Doctor: ${viewingRecord.doctorName}`,
                    `Category: ${viewingRecord.category}`,
                    `Date: ${viewingRecord.uploadDate}`,
                    '',
                    viewingRecord.aiSummary ? `Summary: ${viewingRecord.aiSummary}` : '',
                    viewingRecord.doctorNotes ? `Notes: ${viewingRecord.doctorNotes}` : ''
                  ].join('\n');
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${viewingRecord.documentName.replace(/\s+/g, '_')}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Document</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

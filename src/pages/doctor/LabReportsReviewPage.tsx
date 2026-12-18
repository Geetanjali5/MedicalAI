import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LabReport } from '../../types';
import {
  Sparkles,
  CheckCircle2,
  Search,
  Eye,
  Columns,
  Plus,
  Edit3,
  X
} from 'lucide-react';

export const LabReportsReviewPage: React.FC = () => {
  const { currentUser, users, labReports, markLabReportReviewed, uploadLabReport } = useApp();
  const patients = users.filter(u => u.role === 'patient');

  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [inspectReport, setInspectReport] = useState<LabReport | null>(null);
  const [compareModal, setCompareModal] = useState<boolean>(false);
  const [reviewNote, setReviewNote] = useState('');
  const [reviewBanner, setReviewBanner] = useState('');

  // Create / Write Lab Report Modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPatientId, setNewPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [newTestName, setNewTestName] = useState('');
  const [newCategory, setNewCategory] = useState<LabReport['category']>('Biochemistry');
  const [newStatus, setNewStatus] = useState<LabReport['resultStatus']>('Normal');
  const [newSummary, setNewSummary] = useState('');
  const [newDoctorNotes, setNewDoctorNotes] = useState('');
  const [newParamName, setNewParamName] = useState('');
  const [newParamValue, setNewParamValue] = useState('');
  const [newParamUnit, setNewParamUnit] = useState('');

  const isReportReviewed = (r: LabReport) => Boolean(r.reviewed || r.resultStatus === 'Normal');

  const filtered = labReports.filter(r => {
    const reviewed = isReportReviewed(r);
    const matchesFilter = filter === 'All' || 
      (filter === 'Review Required' && !reviewed && (r.resultStatus === 'Review Required' || r.resultStatus === 'Pending')) ||
      (filter === 'Reviewed' && reviewed) ||
      (filter === 'Urgent' && !reviewed && r.resultStatus === 'Critical');
    const matchesSearch = r.testName.toLowerCase().includes(search.toLowerCase()) || r.patientName.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleMarkReviewed = (id: string) => {
    const target = labReports.find(r => r.id === id);
    markLabReportReviewed(id, reviewNote.trim() || 'Reviewed by attending doctor. Parameter trends addressed.');
    setInspectReport(null);
    setReviewNote('');
    setReviewBanner(`Saved review notes & marked "${target?.testName || 'Lab Report'}" for ${target?.patientName || 'patient'} as reviewed.`);
    setTimeout(() => setReviewBanner(''), 3500);
  };

  const handleCreateLabReport = (e: React.FormEvent) => {
    e.preventDefault();
    const targetPatient = users.find(u => u.id === newPatientId) || patients[0];
    if (!targetPatient || !newTestName.trim()) return;

    const created = uploadLabReport({
      patientId: targetPatient.id,
      patientName: targetPatient.name,
      doctorId: currentUser?.id || 'doc-101',
      doctorName: currentUser?.name || 'Dr. Sarah Wilson',
      testName: newTestName.trim(),
      category: newCategory,
      resultStatus: newStatus,
      reviewed: newStatus === 'Normal',
      reviewedBy: newStatus === 'Normal' ? (currentUser?.name || 'Attending Physician') : undefined,
      reviewedAt: newStatus === 'Normal' ? new Date().toISOString().substring(0, 10) : undefined,
      summary: newSummary.trim() || `Clinical laboratory report prepared for ${targetPatient.name}.`,
      doctorNotes: newDoctorNotes.trim() || undefined,
      aiInsights: `Physician-authored diagnostic summary for ${newTestName.trim()}.`,
      fileSize: '1.2 MB',
      fileName: `${newTestName.trim().replace(/\s+/g, '_')}.pdf`,
      parameters: newParamName.trim()
        ? [
            {
              name: newParamName.trim(),
              value: newParamValue.trim() || 'Recorded',
              unit: newParamUnit.trim() || '',
              referenceRange: 'Clinical Reference',
              status: newStatus === 'Normal' ? 'Normal' : 'Abnormal'
            }
          ]
        : undefined
    });

    setShowCreateModal(false);
    setNewTestName('');
    setNewSummary('');
    setNewDoctorNotes('');
    setNewParamName('');
    setNewParamValue('');
    setNewParamUnit('');
    setReviewBanner(`Created lab report "${created.testName}" for ${created.patientName}.`);
    setTimeout(() => setReviewBanner(''), 3500);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Diagnostic Laboratory Review Center</h1>
          <p className="text-xs text-slate-500">Write patient lab reports, record clinical notes, compare historical scans, and verify flags</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Write Lab Report</span>
          </button>
          <button
            type="button"
            onClick={() => setCompareModal(true)}
            className="px-4 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold rounded-xl text-xs border border-teal-200 flex items-center gap-2"
          >
            <Columns className="w-4 h-4" />
            <span>Compare Reports</span>
          </button>
        </div>
      </div>

      {reviewBanner && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span className="font-semibold">{reviewBanner}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {['All', 'Review Required', 'Reviewed', 'Urgent'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                filter === tab ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by test or patient..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
          />
        </div>
      </div>

      {/* Reports Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 bg-white rounded-3xl border border-slate-200 text-center text-xs text-slate-400">
          No lab reports found under "{filter}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((rep) => {
            const reviewed = isReportReviewed(rep);
            return (
              <div
                key={rep.id}
                className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-teal-300 shadow-soft-sm hover:shadow-soft-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
                      {rep.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      reviewed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : rep.resultStatus === 'Review Required' || rep.resultStatus === 'Pending'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      {reviewed ? 'Reviewed' : rep.resultStatus}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">{rep.testName}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Patient: <span className="font-bold text-slate-800">{rep.patientName}</span> • Date: {rep.date}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl leading-relaxed">
                    {rep.summary}
                  </p>

                  {rep.doctorNotes && (
                    <div className="text-[11px] text-teal-800 bg-teal-50/70 p-2.5 rounded-xl border border-teal-100">
                      <span className="font-bold">Review Note: </span>
                      <span>{rep.doctorNotes}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setInspectReport(rep);
                        setReviewNote(rep.doctorNotes || '');
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInspectReport(rep);
                        setReviewNote(rep.doctorNotes || '');
                      }}
                      className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold rounded-xl text-xs flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Write / Edit Notes</span>
                    </button>
                  </div>

                  {reviewed ? (
                    <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold rounded-xl text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Reviewed</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMarkReviewed(rep.id)}
                      className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark as Reviewed</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Inspection Modal */}
      {inspectReport && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-bold text-teal-700 uppercase">{inspectReport.category}</span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{inspectReport.testName}</h3>
                <p className="text-xs text-slate-500">Patient: {inspectReport.patientName} • Date: {inspectReport.date}</p>
              </div>
              <button onClick={() => setInspectReport(null)} className="p-1 text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              
              {inspectReport.aiInsights && (
                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-teal-900">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span>AI Copilot Multimodal Extraction</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{inspectReport.aiInsights}</p>
                </div>
              )}

              {inspectReport.parameters && (
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Parameter</th>
                        <th className="py-2.5 px-3">Observed Value</th>
                        <th className="py-2.5 px-3">Reference Range</th>
                        <th className="py-2.5 px-3 text-right">Interpretation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inspectReport.parameters.map((p, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-semibold text-slate-800">{p.name}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">{p.value} {p.unit}</td>
                          <td className="py-2.5 px-3 text-slate-500">{p.referenceRange}</td>
                          <td className="py-2.5 px-3 text-right font-bold text-[10px] text-teal-700">{p.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Add Doctor Review Notes</label>
                <textarea
                  rows={2}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="Record review notes..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setInspectReport(null)} className="px-4 py-2 text-xs font-semibold text-slate-600">Close</button>
              <button
                type="button"
                onClick={() => handleMarkReviewed(inspectReport.id)}
                className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs"
              >
                {isReportReviewed(inspectReport) ? 'Save Review Notes' : 'Approve & Mark as Reviewed'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {compareModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-bold text-teal-700 uppercase">Multimodal Comparative Engine</span>
                <h3 className="text-base font-bold text-slate-900 mt-1">Side-by-Side Lab Comparison: Rahul Sharma</h3>
              </div>
              <button onClick={() => setCompareModal(false)} className="p-1 text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="p-6 grid grid-cols-2 gap-6 text-xs max-h-[70vh] overflow-y-auto">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="font-bold text-slate-900">Baseline Panel (June 2026)</p>
                <div className="space-y-1.5">
                  <p>• Fasting Glucose: 118 mg/dL</p>
                  <p>• HbA1c: 6.9%</p>
                  <p>• Triglycerides: 165 mg/dL</p>
                  <p>• Total Cholesterol: 198 mg/dL</p>
                  <p>• Serum Creatinine: 0.9 mg/dL</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-teal-950">Latest Panel (Sep 22, 2026)</p>
                  <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded">Current</span>
                </div>
                <div className="space-y-1.5 text-slate-800">
                  <p>• Fasting Glucose: 112 mg/dL <span className="text-emerald-600 font-bold">(-6 mg/dL)</span></p>
                  <p>• HbA1c: 6.7% <span className="text-emerald-600 font-bold">(-0.2%)</span></p>
                  <p>• Triglycerides: 198 mg/dL <span className="text-rose-600 font-bold">(+33 mg/dL ↑)</span></p>
                  <p>• Total Cholesterol: 204 mg/dL <span className="text-rose-600 font-bold">(+6 mg/dL)</span></p>
                  <p>• Serum Creatinine: 0.9 mg/dL <span className="text-emerald-600 font-bold">(Stable)</span></p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
              <button
                onClick={() => setCompareModal(false)}
                className="px-5 py-2 bg-teal-600 text-white font-semibold rounded-xl text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Write New Lab Report Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Write Patient Lab Report</h3>
                <p className="text-xs text-slate-500">Create a clinical diagnostic report & doctor notes for any patient</p>
              </div>
              <button type="button" onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLabReport} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Patient *</label>
                  <select
                    value={newPatientId}
                    onChange={(e) => setNewPatientId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Test / Report Title *</label>
                  <input
                    type="text"
                    required
                    value={newTestName}
                    onChange={(e) => setNewTestName(e.target.value)}
                    placeholder="e.g. Fasting Lipid & Glucose Panel"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as LabReport['category'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Biochemistry">Biochemistry</option>
                    <option value="Hematology">Hematology</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Pathology">Pathology</option>
                    <option value="Genomics">Genomics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Clinical Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as LabReport['resultStatus'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Normal">Normal (Reviewed)</option>
                    <option value="Review Required">Review Required</option>
                    <option value="Critical">Critical</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Parameter (Optional)</label>
                  <input
                    type="text"
                    value={newParamName}
                    onChange={(e) => setNewParamName(e.target.value)}
                    placeholder="e.g. HbA1c"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Observed Value</label>
                  <input
                    type="text"
                    value={newParamValue}
                    onChange={(e) => setNewParamValue(e.target.value)}
                    placeholder="e.g. 6.4"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Unit</label>
                  <input
                    type="text"
                    value={newParamUnit}
                    onChange={(e) => setNewParamUnit(e.target.value)}
                    placeholder="e.g. %"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Report Findings / Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Write observed clinical test findings and summary..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Doctor's Notes & Recommendations</label>
                <textarea
                  rows={3}
                  value={newDoctorNotes}
                  onChange={(e) => setNewDoctorNotes(e.target.value)}
                  placeholder="Write physician recommendations, follow-up plan, or prescription advice..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-slate-600">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl">
                  Save Lab Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

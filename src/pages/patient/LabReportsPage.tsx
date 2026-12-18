import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LabReport } from '../../types';
import {
  Activity,
  FileText,
  Sparkles,
  Download,
  Eye,
  Filter,
  Search,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
  Bot
} from 'lucide-react';

interface LabReportsPageProps {
  onNavigate: (tab: string) => void;
}

export const LabReportsPage: React.FC<LabReportsPageProps> = ({ onNavigate }) => {
  const { currentUser, labReports, uploadLabReport } = useApp();
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Upload state
  const [testName, setTestName] = useState('');
  const [category, setCategory] = useState<LabReport['category']>('Biochemistry');
  const [doctorName, setDoctorName] = useState('Dr. Sarah Wilson');
  const [isUploading, setIsUploading] = useState(false);

  const patientReports = labReports.filter(
    r => r.patientId === currentUser?.id || r.patientName === currentUser?.name
  );

  const filteredReports = patientReports.filter(r => {
    const matchesStatus = filterStatus === 'All' || r.resultStatus === filterStatus;
    const matchesSearch = r.testName.toLowerCase().includes(searchQuery.toLowerCase()) || r.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleUploadReport = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      uploadLabReport({
        patientId: currentUser?.id || 'pat-1024',
        patientName: currentUser?.name || 'Rahul Sharma',
        doctorId: 'doc-101',
        doctorName,
        testName: testName || 'Diagnostic Panel',
        category,
        resultStatus: 'Normal',
        fileSize: '1.9 MB',
        fileName: `${testName.replace(/\s+/g, '_')}_Sep2026.pdf`,
        summary: `Lab analysis completed for ${testName}. Key biological indicators indexed.`,
        aiInsights: `Multimodal Extraction: Analyzed parameters in ${testName}. No critical flags observed.`,
        parameters: [
          { name: 'Core Marker Index', value: '104', unit: 'mg/dL', referenceRange: '70 - 110', status: 'Normal' },
          { name: 'Secondary Biomarker', value: '1.1', unit: 'mg/dL', referenceRange: '0.6 - 1.3', status: 'Normal' }
        ]
      });

      setIsUploading(false);
      setShowUploadModal(false);
      setTestName('');
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laboratory & Diagnostic Reports</h1>
          <p className="text-xs text-slate-500">Multimodal AI extraction of blood tests, imaging scans, and metabolic profiles</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-md shadow-teal-600/30 flex items-center gap-2 self-start sm:self-auto"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Lab Report</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {['All', 'Normal', 'Review Required', 'Pending'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                filterStatus === st
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tests..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
          />
        </div>
      </div>

      {/* Lab Reports Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((report) => (
          <div
            key={report.id}
            onClick={() => setSelectedReport(report)}
            className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-teal-300 shadow-soft-sm hover:shadow-soft-md transition-all cursor-pointer space-y-4 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
                  {report.category}
                </span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  report.resultStatus === 'Normal'
                    ? 'bg-emerald-50 text-emerald-700'
                    : report.resultStatus === 'Review Required'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {report.resultStatus}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {report.testName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ordered by {report.doctorName} • Date: {report.date}
                </p>
              </div>

              {report.summary && (
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {report.summary}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-mono text-[11px]">{report.fileSize || '2.1 MB'}</span>
              <span className="font-semibold text-teal-600 group-hover:text-teal-800 flex items-center gap-1">
                <span>Inspect Parameters & AI Analysis</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lab Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                  {selectedReport.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{selectedReport.testName}</h3>
                <p className="text-xs text-slate-500">Date: {selectedReport.date} • Ordered by {selectedReport.doctorName}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              
              {/* Status Banner */}
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                selectedReport.resultStatus === 'Normal'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}>
                <Activity className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold">Status: {selectedReport.resultStatus}</p>
                  <p className="text-xs mt-0.5 leading-relaxed">{selectedReport.summary}</p>
                </div>
              </div>

              {/* AI Insights Card */}
              {selectedReport.aiInsights && (
                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/80 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-teal-900">Multimodal AI Extraction Insights</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedReport.aiInsights}
                  </p>
                </div>
              )}

              {/* Parameter Table */}
              {selectedReport.parameters && selectedReport.parameters.length > 0 && (
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Test Parameter</th>
                        <th className="py-2.5 px-3">Observed Value</th>
                        <th className="py-2.5 px-3">Reference Range</th>
                        <th className="py-2.5 px-3 text-right">Interpretation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedReport.parameters.map((param: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-3 font-semibold text-slate-800">{param.name}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">
                            {param.value} {param.unit}
                          </td>
                          <td className="py-2.5 px-3 text-slate-500">{param.referenceRange} {param.unit}</td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                              param.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {param.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {selectedReport.doctorNotes && (
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <span className="font-bold text-slate-800">Doctor's Clinical Notes:</span>
                  <p className="text-slate-600 mt-1">{selectedReport.doctorNotes}</p>
                </div>
              )}

              <p className="text-[11px] text-slate-400 italic">
                * Note: Laboratory results are for clinical decision support. Always consult your attending physician before modifying dosages or treatments.
              </p>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const paramsText = (selectedReport.parameters || [])
                    .map(p => `- ${p.name}: ${p.value} ${p.unit} (Ref: ${p.referenceRange}) [${p.status}]`)
                    .join('\n');
                  const text = [
                    `Lab Report: ${selectedReport.testName}`,
                    `Patient: ${selectedReport.patientName}`,
                    `Date: ${selectedReport.date} | Doctor: ${selectedReport.doctorName}`,
                    `Status: ${selectedReport.reviewed ? 'Reviewed' : selectedReport.resultStatus}`,
                    '',
                    selectedReport.summary ? `Summary: ${selectedReport.summary}` : '',
                    paramsText ? `\nParameters:\n${paramsText}` : '',
                    selectedReport.doctorNotes ? `\nDoctor Notes: ${selectedReport.doctorNotes}` : ''
                  ].join('\n');
                  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${selectedReport.testName.replace(/\s+/g, '_')}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
              <button
                type="button"
                onClick={() => { setSelectedReport(null); onNavigate('ai-assistant'); }}
                className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl flex items-center gap-1.5"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Ask AI About This Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Upload Laboratory Diagnostic File</h3>
              <button onClick={() => setShowUploadModal(false)} className="p-1 text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleUploadReport} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Test / Panel Name</label>
                <input
                  type="text"
                  required
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="e.g. Complete Metabolic Profile"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <option value="Biochemistry">Biochemistry</option>
                    <option value="Hematology">Hematology</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pathology">Pathology</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Doctor</label>
                  <select
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <option value="Dr. Sarah Wilson">Dr. Sarah Wilson</option>
                    <option value="Dr. Michael Chen">Dr. Michael Chen</option>
                    <option value="Dr. Emily Carter">Dr. Emily Carter</option>
                  </select>
                </div>
              </div>

              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center bg-slate-50 space-y-1">
                <UploadCloud className="w-6 h-6 text-teal-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-700">Drop PDF or lab image</p>
                <p className="text-[10px] text-slate-400">Automatic parameter segmentation enabled</p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-xs text-slate-600">Cancel</button>
                <button type="submit" disabled={isUploading} className="px-5 py-2.5 bg-teal-600 text-white font-semibold rounded-xl text-xs">
                  {isUploading ? 'Extracting Parameters...' : 'Upload & Analyze'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

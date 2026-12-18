import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Bot,
  Send,
  BookOpen,
  FileText,
  User,
  CheckCircle2,
  AlertCircle,
  Database,
  Layers,
  ArrowRight,
  Shield
} from 'lucide-react';

interface CopilotInteraction {
  id: string;
  question: string;
  timestamp: string;
  retrievedEvidence: { docTitle: string; snippet: string; score: string }[];
  aiResponse: string;
  sourcesUsed: string[];
}

export const AiCopilotPage: React.FC = () => {
  const { users, currentUser } = useApp();
  const patients = users.filter(u => u.role === 'patient');

  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [queryInput, setQueryInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedPatient = users.find(u => u.id === selectedPatientId) || patients[0];

  const defaultInteractions: CopilotInteraction[] = [
    {
      id: 'int-1',
      question: `Summarize this patient's records and recent lab trends.`,
      timestamp: 'Today, 09:15 AM',
      retrievedEvidence: [
        {
          docTitle: 'CMP_Lipid_Panel_RahulSharma_Sep2026.pdf (p.2)',
          snippet: 'Fasting Plasma Glucose 112 mg/dL. Triglycerides 198 mg/dL. Total Cholesterol 204 mg/dL. eGFR 94 mL/min/1.73m².',
          score: '99.4% Relevance'
        },
        {
          docTitle: 'Cardiology Clinical Assessment Note (p.1)',
          snippet: 'Outpatient evaluation with Dr. Sarah Wilson. Blood pressure controlled at 128/82 mmHg on Telmisartan 40mg. Regular rhythm, no peripheral edema.',
          score: '96.2% Relevance'
        }
      ],
      aiResponse: `Clinical Synthesis for ${selectedPatient.name} (P-1024):

1. Cardiovascular & Blood Pressure:
• Blood pressure is well-controlled at 128/82 mmHg on Telmisartan 40mg once daily.
• Past 24-hour Holter monitoring confirmed normal sinus rhythm with benign PACs.

2. Metabolic & Lipid Trajectory:
• Fasting glucose has stabilized from 126 mg/dL to 112 mg/dL with HbA1c at 6.7%.
• Serum Triglycerides are elevated at 198 mg/dL (up from 165 mg/dL in June 2026). Calculated LDL is 118 mg/dL.

3. Renal & Hepatic Safety:
• Renal indices are completely preserved (Serum Creatinine 0.9 mg/dL, eGFR 94 mL/min). Liver function (ALT 34 U/L) is within biological limits.

Clinical Consideration:
Consider evaluating Statin dosage titration from Rosuvastatin 10mg to 20mg daily at bedtime in light of borderline elevated LDL and triglyceride indices in a diabetic patient.`,
      sourcesUsed: [
        'CMP_Lipid_Panel_RahulSharma_Sep2026.pdf',
        'Cardiology Clinical Assessment Note',
        'ADA 2024 Standards of Care in Diabetes'
      ]
    }
  ];

  const [interactions, setInteractions] = useState<CopilotInteraction[]>(defaultInteractions);

  const handleRunQuery = (customPrompt?: string) => {
    const text = customPrompt || queryInput;
    if (!text.trim()) return;

    setIsProcessing(true);
    if (!customPrompt) setQueryInput('');

    setTimeout(() => {
      let evidence = [
        {
          docTitle: `${selectedPatient.name}_Longitudinal_Records.pdf`,
          snippet: `Extracted parameters for ${selectedPatient.name}: HbA1c 6.7%, Fasting Glucose 112 mg/dL, Triglycerides 198 mg/dL. Telmisartan 40mg active.`,
          score: '98.5% Relevance'
        }
      ];

      let answer = `Multimodal Synthesis:\nBased on ${selectedPatient.name}'s multi-visit medical records, longitudinal trends demonstrate optimal systolic blood pressure response. Laboratory analysis indicates mild hypertriglyceridemia (198 mg/dL) while microvascular markers remain uncompromised.`;

      const newInt: CopilotInteraction = {
        id: `int-${Date.now()}`,
        question: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        retrievedEvidence: evidence,
        aiResponse: answer,
        sourcesUsed: ['CMP_Lipid_Panel_RahulSharma_Sep2026.pdf', 'Cardiology Clinical Assessment Note']
      };

      setInteractions(prev => [newInt, ...prev]);
      setIsProcessing(false);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl text-white shadow-soft-md flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multimodal Clinical RAG Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">AI Clinical Copilot Workspace</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Synthesize medical records, compare longitudinal diagnostic parameters, and retrieve guideline-backed recommendations.
          </p>
        </div>

        {/* Patient Picker */}
        <div className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-xs space-y-1.5 min-w-[240px]">
          <span className="text-[11px] font-bold text-teal-300 uppercase tracking-wider">Active Patient Context</span>
          <select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            className="w-full p-2 bg-slate-900/90 text-white rounded-xl text-xs border border-teal-400/30 font-semibold focus:outline-none"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Suggested Quick Inquiries */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm space-y-2">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Suggested Clinical Prompts:</span>
        <div className="flex flex-wrap gap-2">
          {[
            `“Summarize this patient's records.”`,
            `“Compare the latest report with the previous report.”`,
            `“Find relevant information from the uploaded documents.”`,
            `“Show important information I should review.”`,
            `“Summarize the patient's recent history.”`
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleRunQuery(prompt.replace(/“|”/g, ''))}
              className="px-3 py-1.5 bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200 rounded-xl text-xs transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Query Input Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-teal-600" />
        <input
          type="text"
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleRunQuery()}
          placeholder={`Ask AI Copilot to analyze records, verify lab values, or check clinical protocols...`}
          className="flex-1 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:border-teal-600"
        />
        <button
          onClick={() => handleRunQuery()}
          disabled={!queryInput.trim() || isProcessing}
          className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-sm"
        >
          {isProcessing ? <span>Analyzing...</span> : <><span>Synthesize</span><ArrowRight className="w-4 h-4" /></>}
        </button>
      </div>

      {/* Pipeline View: Question -> Retrieved Evidence -> AI Response -> Sources Used */}
      <div className="space-y-6">
        {interactions.map((item) => (
          <div
            key={item.id}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-soft space-y-6"
          >
            {/* Step 1: Question */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                DR
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500">Physician Query • {item.timestamp}</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{item.question}</p>
              </div>
            </div>

            {/* Step 2: Retrieved Evidence */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Database className="w-4 h-4 text-teal-600" />
                <span>Retrieved Evidence & Document Chunks</span>
              </div>
              <div className="space-y-2">
                {item.retrievedEvidence.map((ev, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-teal-600" />
                        <span>{ev.docTitle}</span>
                      </span>
                      <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-mono font-bold">
                        {ev.score}
                      </span>
                    </div>
                    <p className="text-slate-600 italic">"{ev.snippet}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: AI Response */}
            <div className="p-5 rounded-2xl bg-teal-50/40 border border-teal-200/80 space-y-2 text-xs text-slate-800">
              <div className="flex items-center gap-2 text-teal-950 font-bold">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>AI Clinical Copilot Response</span>
              </div>
              <div className="whitespace-pre-line leading-relaxed text-slate-700">
                {item.aiResponse}
              </div>
            </div>

            {/* Step 4: Sources / Documents Used */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-700">Sources Referenced:</span>
                {item.sourcesUsed.map((src, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] font-medium">
                    {src}
                  </span>
                ))}
              </div>
              <span className="text-[11px] text-teal-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Physician Decision Support Ready</span>
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

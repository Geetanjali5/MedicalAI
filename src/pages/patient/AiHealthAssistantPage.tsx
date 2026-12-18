import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bot,
  Send,
  Sparkles,
  Paperclip,
  Trash2,
  AlertCircle,
  FileText,
  User,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  sources?: { docName: string; page?: string; score: string }[];
  isExtractedData?: boolean;
}

export const AiHealthAssistantPage: React.FC = () => {
  const { currentUser, labReports, medicalRecords, prescriptions } = useApp();

  const initialMessages: ChatMessage[] = [
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello ${currentUser?.name || 'Rahul'}. I am your MedicalAI Health Assistant. You can ask me questions about your uploaded medical records, active prescriptions, and extracted lab reports.`,
      timestamp: 'Today, 09:00 AM'
    },
    {
      id: 'msg-2',
      sender: 'user',
      text: 'Summarize my latest uploaded report.',
      timestamp: 'Today, 09:01 AM'
    },
    {
      id: 'msg-3',
      sender: 'ai',
      text: `Based on your Comprehensive Metabolic & Lipid Panel uploaded on September 22, 2026:

• Glycated Hemoglobin (HbA1c): 6.7% (Fair glycemic control for diabetic management)
• Fasting Plasma Glucose: 112 mg/dL
• Serum Triglycerides: 198 mg/dL (Elevated compared to normal reference <150 mg/dL)
• Total Cholesterol: 204 mg/dL
• Calculated LDL: 118 mg/dL
• Renal & Hepatic Function: Preserved (Estimated GFR: 94 mL/min/1.73m², Serum Creatinine: 0.9 mg/dL, ALT: 34 U/L)

Extracted Physician Note: Dr. Sarah Wilson has scheduled your routine review for September 26, 2026 to discuss these results.`,
      timestamp: 'Today, 09:01 AM',
      isExtractedData: true,
      sources: [
        { docName: 'CMP_Lipid_Panel_RahulSharma_Sep2026.pdf', page: 'Page 1 & 2', score: '99.4% Match' },
        { docName: 'Cardiology Clinical Assessment Note', page: 'Page 1', score: '95.1% Match' }
      ]
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = '';
      let sources: { docName: string; page?: string; score: string }[] | undefined = undefined;

      const lower = textToSend.toLowerCase();

      if (lower.includes('triglyceride') || lower.includes('cholesterol') || lower.includes('lipid')) {
        aiReply = `Extracted Medical Record Data:
Your latest lipid panel (Sep 22, 2026) recorded:
• Triglycerides: 198 mg/dL (Reference: <150 mg/dL)
• Total Cholesterol: 204 mg/dL (Reference: <200 mg/dL)
• LDL: 118 mg/dL (Target for diabetic profile is typically <100 mg/dL)

Clinical Context:
Your active prescription includes Rosuvastatin 10mg taken daily at bedtime. Dr. Sarah Wilson's notes indicate that this will be evaluated in your upcoming appointment.`;
        sources = [{ docName: 'CMP_Lipid_Panel_RahulSharma_Sep2026.pdf', page: 'Page 2', score: '98.8% Match' }];
      } else if (lower.includes('medication') || lower.includes('prescription') || lower.includes('dosage') || lower.includes('medicine')) {
        aiReply = `According to your active electronic prescriptions:

1. Telmisartan 40mg — 1 Tablet once daily in the morning after breakfast (Blood pressure control).
2. Metformin Hydrochloride 500mg ER — 1 Tablet twice daily with meals (Blood glucose control).
3. Rosuvastatin 10mg — 1 Tablet once daily at bedtime (Lipid management).

Please adhere to the prescribed schedule. If you experience any side effects, message Dr. Sarah Wilson directly.`;
        sources = [{ docName: 'Rx-501 (Essential Hypertension & Diabetes)', page: 'Prescription Slip', score: '99.9% Match' }];
      } else if (lower.includes('appointment') || lower.includes('doctor') || lower.includes('visit')) {
        aiReply = `You have an upcoming in-person consultation scheduled:
• Doctor: Dr. Sarah Wilson (Cardiologist & Internal Medicine)
• Date & Time: Thursday, Sep 26, 2026 at 10:30 AM
• Location: Suite 302, OPD Block B, Apollo Center
• Notes: Bring your latest lipid and metabolic panel reports.`;
        sources = [{ docName: 'Appointment Record #apt-201', page: 'Schedule Record', score: '100% Match' }];
      } else {
        aiReply = `I have cross-referenced your query with your indexed medical records and clinical reference repository.

Summary:
Your overall clinical profile reflects stable blood pressure (128/82 mmHg recorded at last visit) and fair glycemic control (HbA1c 6.7%). All 4 uploaded documents (Cardiology notes, Diabetic screening, and Lab panels) have been synthesized without adverse contraindications.`;
        sources = [
          { docName: 'Cardiology Clinical Assessment Note', page: 'Page 1', score: '94.2% Match' },
          { docName: 'ADA 2024 Standards of Care in Diabetes', page: 'Section 10', score: '91.0% Match' }
        ];
      }

      const newAiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources,
        isExtractedData: true
      };

      setMessages(prev => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleClearChat = () => {
    setMessages([initialMessages[0]]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">MedicalAI Health Assistant</h1>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-teal-50 text-teal-700 rounded-full border border-teal-200">
                Informational AI
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Ask questions about your uploaded records and trusted medical information.
            </p>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Conversation</span>
        </button>
      </div>

      {/* Mandatory Disclaimer Alert */}
      <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900">
        <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-bold">Clinical Notice:</span> MedicalAI provides informational assistance and document summarization. It does not provide autonomous medical diagnosis or replace professional clinical judgment. Always consult your attending doctor.
        </p>
      </div>

      {/* Chat Window */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft flex flex-col h-[520px] overflow-hidden">
        
        {/* Messages scroll area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-2xl space-y-2 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                
                <div className={`p-4 rounded-2xl text-xs leading-relaxed inline-block ${
                  msg.sender === 'user'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-slate-50 border border-slate-200/80 text-slate-800'
                }`}>
                  <p className="whitespace-pre-line text-left">{msg.text}</p>
                </div>

                {/* Sources Citation Pill if present */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="bg-teal-50/60 p-3 rounded-xl border border-teal-200/60 text-[11px] text-slate-700 space-y-1 text-left animate-in fade-in">
                    <div className="flex items-center gap-1.5 font-bold text-teal-900">
                      <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                      <span>Extracted Sources & Records Used:</span>
                    </div>
                    {msg.sources.map((src, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-600">
                        <span className="font-semibold text-slate-800">• {src.docName} ({src.page})</span>
                        <span className="text-[10px] text-teal-700 bg-teal-100/60 px-1.5 py-0.2 rounded font-mono">{src.score}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-[10px] text-slate-400 px-1">
                  {msg.timestamp}
                </div>

              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center flex-shrink-0 mt-1 font-semibold text-xs">
                  {currentUser?.name.split(' ').map(n => n[0]).join('') || 'U'}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <span>MedicalAI is analyzing uploaded records...</span>
            </div>
          )}
        </div>

        {/* Prompt Suggestions */}
        <div className="px-6 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suggestions:</span>
          <button
            onClick={() => handleSendMessage('Summarize my latest uploaded report.')}
            className="px-2.5 py-1 bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 border border-slate-200 rounded-lg text-xs transition-colors"
          >
            "Summarize my latest uploaded report."
          </button>
          <button
            onClick={() => handleSendMessage('What are my active medications and schedule?')}
            className="px-2.5 py-1 bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 border border-slate-200 rounded-lg text-xs transition-colors"
          >
            "What are my active medications?"
          </button>
          <button
            onClick={() => handleSendMessage('Explain my triglyceride reading.')}
            className="px-2.5 py-1 bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 border border-slate-200 rounded-lg text-xs transition-colors"
          >
            "Explain my triglyceride reading."
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-200 bg-white flex items-center gap-3">
          <input
            type="file"
            id="ai-assistant-file-input"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleSendMessage(`Please analyze my attached document: ${file.name}`);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => document.getElementById('ai-assistant-file-input')?.click()}
            className="p-2.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
            title="Attach Medical Document"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask questions about your medical records..."
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-xl shadow-sm transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};

import React from 'react';
import { downloadCsv } from '../../utils/csvExport';
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  Pill,
  CheckCircle2,
  Download
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const APPOINTMENTS_OVER_TIME = [
  { month: 'Apr', appointments: 42, completed: 39 },
  { month: 'May', appointments: 48, completed: 46 },
  { month: 'Jun', appointments: 55, completed: 51 },
  { month: 'Jul', appointments: 50, completed: 48 },
  { month: 'Aug', appointments: 62, completed: 58 },
  { month: 'Sep', appointments: 68, completed: 64 },
];

const DIAGNOSIS_DISTRIBUTION = [
  { name: 'Cardiology / HTN', value: 38, color: '#0d9488' },
  { name: 'Type 2 Diabetes', value: 26, color: '#0284c7' },
  { name: 'Dyslipidemia', value: 18, color: '#8b5cf6' },
  { name: 'Respiratory / Asthma', value: 12, color: '#f59e0b' },
  { name: 'Other', value: 6, color: '#94a3b8' },
];

export const DoctorAnalyticsPage: React.FC = () => {
  const handleExportAnalytics = () => {
    downloadCsv(
      `MedicalAI_Practice_Analytics_${new Date().toISOString().substring(0, 10)}.csv`,
      ['Month', 'Total Appointments', 'Completed Visits', 'Completion Rate (%)'],
      APPOINTMENTS_OVER_TIME.map((m) => [
        m.month,
        m.appointments,
        m.completed,
        Math.round((m.completed / m.appointments) * 100)
      ])
    );
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Practice Analytics</h1>
          <p className="text-xs text-slate-500">Patient volume trends, appointment turnaround, and prescription efficacy metrics</p>
        </div>
        <button
          type="button"
          onClick={handleExportAnalytics}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Report CSV</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500">Monthly Consultations</span>
          <p className="text-2xl font-bold text-slate-900">68</p>
          <span className="text-[11px] text-emerald-600 font-semibold">+12% vs last month</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500">Completion Rate</span>
          <p className="text-2xl font-bold text-teal-700">94.1%</p>
          <span className="text-[11px] text-slate-500">Low no-show rate</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500">Reports Reviewed</span>
          <p className="text-2xl font-bold text-slate-900">34</p>
          <span className="text-[11px] text-blue-600 font-semibold">Avg 4.2 hrs turnaround</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500">Prescription Adherence</span>
          <p className="text-2xl font-bold text-purple-700">89.4%</p>
          <span className="text-[11px] text-purple-600 font-semibold">Tracked via patient portal</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Appointments Over Time */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Consultation Volume Trend</h3>
            <span className="text-xs text-slate-400 font-mono">Last 6 Months</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={APPOINTMENTS_OVER_TIME}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="appointments" stroke="#0d9488" strokeWidth={3} name="Booked" />
                <Line type="monotone" dataKey="completed" stroke="#0284c7" strokeWidth={2} name="Completed" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Diagnosis Breakdown */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Patient Cohort Breakdown</h3>
          
          <div className="space-y-3 pt-2 text-xs">
            {DIAGNOSIS_DISTRIBUTION.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="text-slate-900">{item.value}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

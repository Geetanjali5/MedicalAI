import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  HeartPulse,
  Activity,
  TrendingUp,
  Droplets,
  Scale,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const BP_DATA = [
  { month: 'Apr', systolic: 138, diastolic: 88 },
  { month: 'May', systolic: 134, diastolic: 85 },
  { month: 'Jun', systolic: 130, diastolic: 84 },
  { month: 'Jul', systolic: 126, diastolic: 82 },
  { month: 'Aug', systolic: 128, diastolic: 82 },
  { month: 'Sep', systolic: 124, diastolic: 80 },
];

const GLUCOSE_DATA = [
  { month: 'Apr', fasting: 126, hba1c: 7.2 },
  { month: 'May', fasting: 120, hba1c: 7.0 },
  { month: 'Jun', fasting: 118, hba1c: 6.9 },
  { month: 'Jul', fasting: 115, hba1c: 6.8 },
  { month: 'Aug', fasting: 114, hba1c: 6.8 },
  { month: 'Sep', fasting: 112, hba1c: 6.7 },
];

export const HealthOverviewPage: React.FC = () => {
  const { currentUser } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Health Overview & Longitudinal Trends</h1>
        <p className="text-xs text-slate-500">Track vital biomarkers, blood pressure trends, and glycemic targets over time</p>
      </div>

      {/* Vital Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-700">Blood Pressure</span>
            <HeartPulse className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">124/80</p>
          <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Optimal Control</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-700">Fasting Glucose</span>
            <Droplets className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">112 <span className="text-xs text-slate-400 font-normal">mg/dL</span></p>
          <p className="text-[11px] text-teal-700 font-semibold">Down from 126 mg/dL (Apr)</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-700">HbA1c Target</span>
            <Activity className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">6.7%</p>
          <p className="text-[11px] text-purple-700 font-semibold">Improved by -0.5%</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-700">BMI / Weight</span>
            <Scale className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">24.2 <span className="text-xs text-slate-400 font-normal">BMI</span></p>
          <p className="text-[11px] text-blue-700 font-semibold">74.5 kg • Normal Range</p>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Blood Pressure Trend */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Blood Pressure Longitudinal Trend</h3>
              <p className="text-xs text-slate-500">Systolic & Diastolic readings over the past 6 months</p>
            </div>
            <span className="text-[10px] font-bold bg-teal-50 text-teal-700 px-2 py-0.5 rounded">mmHg</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BP_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[60, 160]} stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="systolic" stroke="#0d9488" strokeWidth={2.5} name="Systolic" />
                <Line type="monotone" dataKey="diastolic" stroke="#0284c7" strokeWidth={2.5} name="Diastolic" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Glucose & HbA1c Trend */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Glycemic Trajectory</h3>
              <p className="text-xs text-slate-500">Fasting plasma glucose (mg/dL) & HbA1c (%)</p>
            </div>
            <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">Metabolic</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GLUCOSE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[90, 140]} stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Bar dataKey="fasting" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Fasting Glucose" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};

import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Sparkles, ChevronDown } from 'lucide-react';

const RISK_TREND_LINE_DATA = [
  { date: 'Jul 10', riskScore: 20 },
  { date: 'Jul 14', riskScore: 48 },
  { date: 'Jul 18', riskScore: 36 },
  { date: 'Jul 22', riskScore: 82 },
  { date: 'Jul 26', riskScore: 68 },
  { date: 'Jul 30', riskScore: 78 }
];

const SEVERITY_DONUT_DATA = [
  { name: 'Critical', value: 4, pct: '4%', color: '#F43F5E' },
  { name: 'High', value: 12, pct: '12%', color: '#F97316' },
  { name: 'Medium', value: 18, pct: '18%', color: '#10B981' },
  { name: 'Low', value: 24, pct: '24%', color: '#8B5CF6' },
  { name: 'Safe / Clean', value: 90, pct: '42%', color: '#3B82F6' }
];

export const ChartsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. Security Risk Trend Area Chart (~65% width) */}
      <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              Security Risk Trend
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Average risk score over time
            </p>
          </div>

          <div className="relative">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
              <span>This Month</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="h-64 w-full relative">
          {/* Static callout box at Jul 22 as in screenshot */}
          <div className="absolute left-[54%] top-[28%] z-10 -translate-x-1/2 p-2 rounded-xl bg-white shadow-lg border border-slate-200/80 text-[11px] font-medium text-slate-700 pointer-events-none flex flex-col items-center">
            <span className="text-slate-400 text-[10px]">Jul 22</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-500">Risk Score</span>
              <span className="font-bold text-slate-900">82</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={RISK_TREND_LINE_DATA} margin={{ top: 15, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="purpleTrendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818CF8" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#818CF8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey="riskScore"
                name="Risk Score"
                stroke="#6366F1"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#purpleTrendGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Vulnerabilities by Severity Donut Chart (~35% width) */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Vulnerabilities by Severity
            </h3>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              148 Total
            </span>
          </div>
        </div>

        {/* Enlarge Pie Chart area with Center Counter Overlay */}
        <div className="relative h-52 sm:h-56 w-full flex items-center justify-center my-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={SEVERITY_DONUT_DATA}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={4}
                dataKey="value"
              >
                {SEVERITY_DONUT_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center text badge */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">148</span>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Findings</span>
          </div>
        </div>

        {/* Severity Legend Grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 text-xs">
          {SEVERITY_DONUT_DATA.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50/70 border border-slate-100">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-700 font-semibold text-[11px] truncate">{item.name}</span>
              </div>
              <div className="flex items-center gap-1 font-extrabold text-slate-900 text-xs shrink-0 ml-1">
                <span>{item.value}</span>
                <span className="text-slate-400 font-normal text-[10px]">({item.pct})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

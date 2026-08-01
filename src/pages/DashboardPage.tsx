import React from 'react';
import { useApp } from '../context/AppContext';
import { SummaryCards } from '../components/dashboard/SummaryCards';
import { ChartsSection } from '../components/dashboard/ChartsSection';
import {
  Plus,
  Upload,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Shield
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { setActivePage, openAiAssistant, viewScanReport, addToast } = useApp();

  const recentSecurityAnalyses = [
    {
      id: 'scan-101',
      file: 'auth_middleware.ts',
      loc: '28 LOC',
      repo: 'users-service',
      language: 'TypeScript',
      langBg: 'bg-sky-50 text-sky-700 border-sky-200',
      riskScore: '82/100',
      riskBg: 'bg-rose-50 text-rose-700 border-rose-200 font-bold',
      issuesText: '• 1 Critical • 2 High',
      date: '30 Jul 2026, 18:42'
    },
    {
      id: 'scan-102',
      file: 'user_repository.js',
      loc: '156 LOC',
      repo: 'backend-api',
      language: 'JavaScript',
      langBg: 'bg-amber-50 text-amber-700 border-amber-200',
      riskScore: '62/100',
      riskBg: 'bg-orange-50 text-orange-700 border-orange-200 font-bold',
      issuesText: '• 2 High • 3 Medium',
      date: '30 Jul 2026, 15:18'
    },
    {
      id: 'scan-104',
      file: 'payment_processor.py',
      loc: '89 LOC',
      repo: 'payments',
      language: 'Python',
      langBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      riskScore: '35/100',
      riskBg: 'bg-yellow-50 text-yellow-800 border-yellow-200 font-bold',
      issuesText: '• 1 Medium • 2 Low',
      date: '29 Jul 2026, 10:05'
    }
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* ROW 1: Hero Welcome Banner & AI Security Insight Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Welcome Banner (~65% width) */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-50/90 via-purple-50/70 to-indigo-100/50 border border-indigo-100/80 shadow-2xs relative overflow-hidden flex flex-col justify-between min-h-[220px]">
          <div className="relative z-10 max-w-lg space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good morning, Alex! 👋
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Your repositories are healthier than last week.
              <br />
              <strong className="text-slate-900 font-semibold">3 vulnerabilities</strong> require your attention.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActivePage('new-scan')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Run New Scan</span>
              </button>

              <button
                onClick={() => {
                  addToast({
                    type: 'info',
                    title: 'Upload Repository',
                    message: 'Select a GitHub repository or zip archive to upload.'
                  });
                  setActivePage('new-scan');
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200/90 shadow-2xs transition-all"
              >
                <Upload className="w-4 h-4 text-slate-500" />
                <span>Upload Repository</span>
              </button>
            </div>
          </div>

          {/* Right 3D Shield Illustration Graphic */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center justify-center w-64 h-52 pointer-events-none opacity-90">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-2xl" />
              <div className="relative p-6 rounded-3xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-2xl transform rotate-3 scale-105 border border-white/30">
                <ShieldCheck className="w-16 h-16 text-white drop-shadow-md" />
              </div>
              <div className="absolute -bottom-2 -left-2 p-2.5 rounded-2xl bg-white shadow-lg border border-indigo-100 flex items-center gap-2 text-[10px] font-bold text-slate-800 animate-bounce">
                <Shield className="w-4 h-4 text-emerald-500" /> Protected
              </div>
            </div>
          </div>
        </div>

        {/* Right AI Security Insight Card (~35% width) */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>AI Security Insight</span>
            </div>

            <div className="flex items-center gap-4 my-2">
              {/* Circular Gauge 87% */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-indigo-600"
                    strokeDasharray="87, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute font-extrabold text-xs text-slate-900">87%</span>
              </div>

              <div className="text-xs text-slate-600 leading-snug">
                Likelihood of SQL Injection reduced across your codebase.
              </div>
            </div>

            <div className="mt-3 p-3 rounded-2xl bg-indigo-50/60 border border-indigo-100/80 text-[11px] text-indigo-950 font-medium">
              <strong className="text-indigo-700 font-semibold block mb-0.5">Recommended Next Step</strong>
              Review authentication middleware.
            </div>
          </div>

          <button
            onClick={() => openAiAssistant('Give me recommendations for authentication middleware security.')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors mt-4 self-start"
          >
            View Recommendations <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ROW 2: Summary Metric Cards */}
      <SummaryCards />

      {/* ROW 3: Charts Section (Security Risk Trend + Vulnerabilities by Severity) */}
      <ChartsSection />

      {/* ROW 4: Recent Security Analysis Table */}
      <div className="w-full p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">
            Recent Security Analysis
          </h3>
          <button
            onClick={() => setActivePage('scan-history')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors cursor-pointer"
          >
            View All Scans <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scan Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-separate border-spacing-y-1.5">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="pb-3 px-3 font-semibold">File / Module</th>
                <th className="pb-3 px-3 font-semibold">Repository</th>
                <th className="pb-3 px-3 font-semibold">Language</th>
                <th className="pb-3 px-3 font-semibold">Risk Score</th>
                <th className="pb-3 px-3 font-semibold">Issues</th>
                <th className="pb-3 px-3 font-semibold">Date</th>
                <th className="pb-3 px-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="font-medium text-xs">
              {recentSecurityAnalyses.map(item => (
                <tr
                  key={item.id}
                  onClick={() => viewScanReport(item.id)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-3 rounded-l-xl bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-l border-slate-100/80">
                    <div className="flex items-center gap-3 min-w-[160px]">
                      <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 font-mono font-bold text-xs shrink-0 border border-indigo-100/80">
                        {item.file.endsWith('.ts') ? 'TS' : item.file.endsWith('.js') ? 'JS' : 'PY'}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors block text-xs sm:text-sm">
                          {item.file}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {item.loc}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-slate-600 text-xs bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-slate-100/80">
                    <span className="font-semibold text-slate-700">{item.repo}</span>
                  </td>

                  <td className="py-3.5 px-3 bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-slate-100/80">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border ${item.language === 'TypeScript' ? 'bg-sky-50 text-sky-700 border-sky-200' : item.language === 'JavaScript' ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                      {item.language}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-slate-100/80">
                    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${item.riskBg}`}>
                      {item.riskScore}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-slate-600 text-xs bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-slate-100/80 font-semibold">
                    {item.issuesText}
                  </td>

                  <td className="py-3.5 px-3 text-slate-400 text-[11px] bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-slate-100/80 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="py-3.5 px-3 text-right rounded-r-xl bg-slate-50/40 group-hover:bg-indigo-50/30 border-y border-r border-slate-100/80 whitespace-nowrap">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        viewScanReport(item.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-700 transition-colors cursor-pointer"
                    >
                      View Report <ExternalLink className="w-3.5 h-3.5" />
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

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  Download,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Zap,
  Sliders,
  Sparkles,
  ExternalLink,
  Lock
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { scans, addToast } = useApp();
  const [reportType, setReportType] = useState('executive');

  const complianceFrameworks = [
    {
      name: 'OWASP Top 10 (2021)',
      status: '92% Compliant',
      passed: 9,
      failed: 1,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      name: 'SOC2 Type II Code Control',
      status: '100% Compliant',
      passed: 12,
      failed: 0,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      name: 'PCI-DSS v4.0 Application Security',
      status: '88% Compliant',
      passed: 14,
      failed: 2,
      color: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    {
      name: 'CWE / SANS Top 25 Most Dangerous Flaws',
      status: '95% Compliant',
      passed: 24,
      failed: 1,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    }
  ];

  const handleGenerateReport = () => {
    addToast({
      type: 'success',
      title: 'Report Generated',
      message: `Generated comprehensive ${reportType} security report.`
    });
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-50/80 via-purple-50/50 to-sky-50/80 border border-indigo-100/80">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Compliance & Security Audit Reports
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-xl">
          Generate executive security digests, compliance readiness audits, and export historical code health metrics.
        </p>
      </div>

      {/* Compliance Frameworks Checklist */}
      <div className="soft-card p-6 rounded-3xl bg-white border border-slate-200/80 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              Security Compliance Framework Status
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Automated evaluation against global application security standards
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {complianceFrameworks.map((fw, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between hover:border-indigo-200 transition-colors"
            >
              <div className="space-y-1">
                <span className="font-bold text-slate-900 text-sm block">{fw.name}</span>
                <span className="text-xs text-slate-500">
                  {fw.passed} Rules Passed • {fw.failed} Actionable Flaws
                </span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${fw.color}`}>
                {fw.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Report Generator Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 soft-card p-6 rounded-3xl bg-white border border-slate-200/80 space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            Executive & Technical Audit Builder
          </h3>
          <p className="text-xs text-slate-500">
            Customize report scope, include executive summary graphs, and generate signed compliance documents.
          </p>

          <div className="space-y-3 pt-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Report Format Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'executive', title: 'Executive Summary', desc: 'High-level CISO risk overview' },
                { id: 'technical', title: 'Technical Vulnerabilities', desc: 'Detailed line-by-line fixes' },
                { id: 'compliance', title: 'SOC2 / OWASP Audit', desc: 'Formal compliance validation' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setReportType(item.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    reportType === item.id
                      ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-300 text-indigo-950 ring-2 ring-indigo-200 font-semibold'
                      : 'bg-slate-50/50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-bold block">{item.title}</span>
                  <span className="text-[11px] text-slate-500 font-normal mt-0.5 block">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end">
            <button
              onClick={handleGenerateReport}
              className="btn-gradient-primary px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md shadow-indigo-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Download Signed Security Report</span>
            </button>
          </div>
        </div>

        {/* Scheduled Scan Controls */}
        <div className="soft-card p-6 rounded-3xl bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-sky-50/50 border border-indigo-100/80 space-y-4">
          <div className="flex items-center gap-2 text-indigo-900">
            <Zap className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold">Automated CI/CD Schedule</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Continuous background scanning is scheduled for all linked Git repositories on every pull request.
          </p>

          <div className="p-3.5 rounded-2xl bg-white border border-indigo-100 text-xs space-y-2 shadow-2xs">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span>Next Scan:</span>
              <span className="text-indigo-600 font-bold">Today at 00:00 UTC</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Frequency:</span>
              <span>Daily Automated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Sparkles,
  Code,
  CheckCircle2,
  Lock,
  ArrowRight,
  User,
  Building,
  KeyRound,
  Eye,
  EyeOff,
  Github,
  Mail,
  Zap,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const { addToast } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  // Form Fields
  const [fullName, setFullName] = useState('Alex Mercer');
  const [company, setCompany] = useState('Apex Cloud Technologies');
  const [role, setRole] = useState('Security Lead');
  const [email, setEmail] = useState('alex.mercer@codeshield.ai');
  const [password, setPassword] = useState('CodeShield2026!');
  const [confirmPassword, setConfirmPassword] = useState('CodeShield2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Forgot Password Modal
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        addToast({
          type: 'warning',
          title: 'Passwords Do Not Match',
          message: 'Please verify password confirmation before continuing.'
        });
        return;
      }
      if (!agreeTerms) {
        addToast({
          type: 'warning',
          title: 'Terms Agreement Required',
          message: 'Please accept the Terms of Service to create an account.'
        });
        return;
      }
      addToast({
        type: 'success',
        title: 'Account Created Successfully',
        message: `Welcome to CodeShield AI, ${fullName}! Your security workspace is ready.`
      });
    } else {
      addToast({
        type: 'success',
        title: 'Authentication Successful',
        message: `Signed in as ${email}`
      });
    }

    onLoginSuccess();
  };

  const handleDemoLogin = (roleName: string, demoName: string, demoEmail: string) => {
    setEmail(demoEmail);
    setFullName(demoName);
    addToast({
      type: 'success',
      title: 'Demo Session Active',
      message: `Signed in as ${roleName}: ${demoName} (${demoEmail})`
    });
    onLoginSuccess();
  };

  const handleSsoLogin = (provider: string) => {
    addToast({
      type: 'info',
      title: `${provider} SSO Initiated`,
      message: `Simulating single sign-on authentication via ${provider}...`
    });
    setTimeout(() => {
      onLoginSuccess();
    }, 600);
  };

  const handleSendResetLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setResetSent(true);
    addToast({
      type: 'success',
      title: 'Reset Link Sent',
      message: `A password reset token has been dispatched to ${forgotEmail}`
    });
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="w-full max-w-5xl rounded-3xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* LEFT COLUMN: Feature Showcase & Branding Panel (5 Cols) */}
        <div className="lg:col-span-5 p-8 sm:p-10 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
          {/* Header Branding */}
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-400 text-white shadow-lg shadow-indigo-500/30">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                  CodeShield <span className="text-indigo-400 font-extrabold">AI</span>
                </span>
                <span className="text-[10px] text-indigo-300/80 font-mono block uppercase tracking-wider">
                  AST SAST Security Platform
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                AI Code Audit Engine
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight">
                Secure code before it reaches production.
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Automated AST static analysis, OWASP Top 10 flaw detection, and instant LLM remediation patches.
              </p>
            </div>
          </div>

          {/* Interactive Feature Snippet Card */}
          <div className="my-6 relative z-10 space-y-3">
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-500/30 shadow-xl space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                <span className="flex items-center gap-1.5 text-indigo-300">
                  <Code className="w-4 h-4 text-indigo-400" /> Real-time Taint Flow
                </span>
                <span className="text-emerald-400 flex items-center gap-1 text-[11px] font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" /> CWE-89 Protected
                </span>
              </div>
              <div className="font-mono text-[11px] bg-slate-950 text-slate-300 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-500">// Vulnerability Detection Matrix</div>
                <div>
                  <span className="text-rose-400 font-bold">CRITICAL:</span> Dynamic SQL interpolation
                </div>
                <div className="text-emerald-400 text-[10px] pt-1">
                  ✓ Suggested Fix: Parameterized Query prepared.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                OWASP Top 10
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Secrets Scan
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                SOC2 Audit Ready
              </span>
            </div>
          </div>

          {/* Footer Copyright */}
          <div className="relative z-10 text-[11px] text-slate-400 font-medium pt-2 border-t border-slate-800/80">
            © 2026 CodeShield AI Inc. Confidential & Secured.
          </div>

          {/* Background Ambient Glows */}
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-0 top-0 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* RIGHT COLUMN: Interactive Login / Signup Form (7 Cols) */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white space-y-6">
          {/* Mode Switcher Tabs */}
          <div>
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    mode === 'login'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    mode === 'signup'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                Interactive Portal
              </span>
            </div>

            <div className="space-y-1 mb-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {mode === 'login' ? 'Sign In to CodeShield AI' : 'Start Free Security Trial'}
              </h2>
              <p className="text-xs text-slate-500">
                {mode === 'login'
                  ? 'Access your code audit history, custom rulesets, and AI remediation assistant.'
                  : 'Get instant access to multi-file AST scanning and security dashboards.'}
              </p>
            </div>

            {/* Social SSO Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                type="button"
                onClick={() => handleSsoLogin('GitHub')}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-900" />
                <span>GitHub SSO</span>
              </button>
              <button
                type="button"
                onClick={() => handleSsoLogin('Google Workspace')}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>Google SSO</span>
              </button>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                <span className="bg-white px-3">or continue with work email</span>
              </div>
            </div>

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
              {/* Full Name & Company (Signup Only) */}
              {mode === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                        placeholder="Alex Mercer"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                      Company / Org
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={company}
                        onChange={e => setCompany(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                        placeholder="Apex Cloud Tech"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Role Selection (Signup Only) */}
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                    Security Role
                  </label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-indigo-500 font-medium"
                  >
                    <option value="Security Lead">Lead Security Engineer</option>
                    <option value="Sec Auditor">Security & Compliance Auditor</option>
                    <option value="Software Engineer">Senior Full-Stack Developer</option>
                    <option value="DevOps Lead">DevOps / DevSecOps Engineer</option>
                  </select>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                  Work Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                  placeholder="name@company.com"
                />
              </div>

              {/* Password & Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                      Password
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowForgotPassword(true);
                          setForgotEmail(email);
                        }}
                        className="text-[11px] font-bold text-indigo-600 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      className="w-full pl-3.5 pr-10 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'signup' && (
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[10px] tracking-wider block">
                      Confirm Password
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                )}
              </div>

              {/* Terms Checkbox (Signup) */}
              {mode === 'signup' && (
                <label className="flex items-center gap-2 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={e => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300"
                  />
                  <span className="text-[11px] text-slate-600">
                    I agree to the <span className="text-indigo-600 font-bold underline">Terms of Service</span> and <span className="text-indigo-600 font-bold underline">Privacy Policy</span>.
                  </span>
                </label>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full btn-gradient-primary py-3 rounded-xl font-bold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 mt-2"
              >
                <span>{mode === 'signup' ? 'Create Account & Open Dashboard' : 'Sign In to Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Demo Credentials Presets Bar */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Instant Demo Role Accounts
              </span>
              <span className="text-[10px] text-indigo-600 font-semibold">1-Click Auto-Fill</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  handleDemoLogin('Security Lead', 'Alex Mercer', 'alex.mercer@codeshield.ai')
                }
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/80 border border-slate-200/80 hover:border-indigo-200 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">Security Lead</span>
                  <Zap className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-[10px] text-slate-500 block truncate">alex.mercer@codeshield.ai</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDemoLogin('Sec Auditor', 'Sarah Chen', 'sarah.audit@codeshield.ai')
                }
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/80 border border-slate-200/80 hover:border-indigo-200 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">Sec Auditor</span>
                  <ShieldCheck className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-[10px] text-slate-500 block truncate">sarah.audit@codeshield.ai</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotPassword && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 relative"
            >
              <button
                onClick={() => {
                  setShowForgotPassword(false);
                  setResetSent(false);
                }}
                className="absolute right-4 top-4 p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Reset Password</h3>
                  <p className="text-xs text-slate-500">Enter your registered email address</p>
                </div>
              </div>

              {resetSent ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-2">
                  <p className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Password Reset Dispatched
                  </p>
                  <p className="text-emerald-700">
                    We've sent a password reset link to <strong>{forgotEmail}</strong>. Check your inbox.
                  </p>
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setResetSent(false);
                    }}
                    className="w-full py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs mt-2"
                  >
                    Return to Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendResetLink} className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[10px]">Email Address</label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      required
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-gradient-primary py-2.5 rounded-xl font-bold text-xs"
                  >
                    Send Password Reset Link
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};


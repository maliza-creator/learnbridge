import React, { useState } from 'react';
import { Mail, LogIn, X, Check, Sparkles, GraduationCap, ShieldCheck, UserCheck, CreditCard } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onLogin: (email: string, role: 'student' | 'teacher', subscriptionPlan?: 'monthly' | 'yearly') => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  language,
  onLogin,
}) => {
  const t = translations[language];
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [subscriptionPlan, setSubscriptionPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError(t.invalidEmail);
      return;
    }
    setError('');
    onLogin(trimmed, role, role === 'teacher' ? subscriptionPlan : undefined);
    setEmail('');
    onClose();
  };

  const handleQuickTeacherLogin = () => {
    onLogin('teacher.bunthoeun@learnbridge.edu.kh', 'teacher', 'yearly');
    onClose();
  };

  const handleQuickStudentLogin = () => {
    onLogin('malizachhorn9@gmail.com', 'student');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 relative max-h-[90vh] overflow-y-auto scrollbar-thin">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 pt-1">
            {t.loginTitle}
          </h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            {t.loginSub}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block text-left">
            {t.selectAccountRole}
          </label>
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80">
            <button
              type="button"
              id="auth-role-student-btn"
              onClick={() => setRole('student')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                role === 'student'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              <span>{t.roleStudent}</span>
            </button>

            <button
              type="button"
              id="auth-role-teacher-btn"
              onClick={() => setRole('teacher')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                role === 'teacher'
                  ? 'bg-slate-900 text-amber-400 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>{t.roleTeacher}</span>
            </button>
          </div>
        </div>

        {/* Teacher Subscription Selector (When Teacher Role is Selected) */}
        {role === 'teacher' && (
          <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200/80 space-y-3 animate-fade-in text-left">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-amber-700" />
              <span className="text-xs font-extrabold text-amber-900">
                {t.teacherSubscriptionPlans}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSubscriptionPlan('monthly')}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  subscriptionPlan === 'monthly'
                    ? 'border-indigo-600 bg-white shadow-xs font-bold text-slate-900'
                    : 'border-amber-200 bg-amber-100/50 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-bold text-indigo-700">{t.monthlyPlan}</div>
                <div className="text-xs font-extrabold text-slate-900 pt-0.5">$9.99 / ខែ</div>
              </button>

              <button
                type="button"
                onClick={() => setSubscriptionPlan('yearly')}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  subscriptionPlan === 'yearly'
                    ? 'border-amber-600 bg-white shadow-xs font-bold text-slate-900 ring-2 ring-amber-400'
                    : 'border-amber-200 bg-amber-100/50 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-bold text-amber-700">{t.yearlyPlan}</div>
                <div className="text-xs font-extrabold text-slate-900 pt-0.5">$89.99 / ឆ្នាំ</div>
              </button>
            </div>
            <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
              ✨ ទទួលបានសិទ្ធិទំលាក់មេរៀនសង្ខេប បង្កើតលំហាត់កំណត់ថ្ងៃផុតកំណត់ ឡាយបន្តផ្ទាល់ និងទាញយកវិញ្ញាសាក្រសួង
            </p>
          </div>
        )}

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-slate-700 block">
              {t.emailAddress}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
              <input
                id="auth-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder={role === 'teacher' ? 'teacher@learnbridge.edu.kh' : 'student@example.com'}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-900"
                required
              />
            </div>
            {error && (
              <p className="text-xs text-rose-600 font-semibold pt-1">
                {error}
              </p>
            )}
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            className="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>{t.continueWithEmail} ({role === 'teacher' ? 'លោកគ្រូ/អ្នកគ្រូ' : 'សិស្ស'})</span>
          </button>
        </form>

        {/* Quick Demo Logins for Student and Teacher */}
        <div className="pt-2 border-t border-slate-100 text-center space-y-2">
          <p className="text-[11px] text-slate-500 font-medium">
            {language === 'km' ? 'ចូលប្រើប្រាស់រហ័សតាមតួនាទី៖' : 'Quick Demo Sign In by Role:'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              id="auth-quick-student-demo-btn"
              onClick={handleQuickStudentLogin}
              className="py-2 px-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold transition-colors border border-indigo-200 flex items-center justify-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              <span>{language === 'km' ? 'ចូលជា សិស្ស' : 'Student Demo'}</span>
            </button>

            <button
              type="button"
              id="auth-quick-teacher-demo-btn"
              onClick={handleQuickTeacherLogin}
              className="py-2 px-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors border border-amber-200 flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>{language === 'km' ? 'ចូលជា លោកគ្រូ' : 'Teacher Demo'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


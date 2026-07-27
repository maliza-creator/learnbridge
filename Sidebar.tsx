import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Bot, 
  Layers, 
  HelpCircle, 
  Clock, 
  FileText,
  Sparkles,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

export type NavTab = 'dashboard' | 'courses' | 'ai-tutor' | 'flashcards' | 'quizzes' | 'planner' | 'notes' | 'teacher-portal';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  language: Language;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  userRole?: 'student' | 'teacher';
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  language,
  isMobileOpen,
  onCloseMobile,
  userRole = 'student',
}) => {
  const t = translations[language];

  // Tailored navigation items for Teachers vs Students
  const allNavItems: { id: NavTab; label: string; icon: React.ReactNode; isAI?: boolean; isTeacher?: boolean; forRole?: 'all' | 'teacher' | 'student' }[] = [
    { id: 'teacher-portal', label: t.navTeacherPortal, icon: <ShieldCheck className="w-5 h-5 text-amber-500" />, isTeacher: true, forRole: userRole === 'teacher' ? 'all' : 'teacher' },
    { id: 'dashboard', label: t.navDashboard, icon: <LayoutDashboard className="w-5 h-5" />, forRole: 'all' },
    { id: 'courses', label: t.navCourses, icon: <BookOpen className="w-5 h-5" />, forRole: 'all' },
    { id: 'ai-tutor', label: t.navAITutor, icon: <Bot className="w-5 h-5 text-indigo-600" />, isAI: true, forRole: 'all' },
    { id: 'quizzes', label: t.navQuizzes, icon: <HelpCircle className="w-5 h-5" />, forRole: 'all' },
    { id: 'planner', label: t.navPlanner, icon: <Clock className="w-5 h-5" />, forRole: 'student' },
    { id: 'notes', label: t.navNotes, icon: <FileText className="w-5 h-5" />, forRole: 'all' },
  ];

  // For teachers, remove planner as requested
  const navItems = allNavItems.filter((item) => {
    if (userRole === 'teacher') {
      if (item.id === 'planner') return false;
    }
    return true;
  });

  const sidebarContent = (
    <div className="flex flex-col h-full py-6 px-3">
      {/* Navigation Links */}
      <nav className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => {
                onTabChange(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-semibold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-white' : 'text-slate-500'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>

              {item.isAI && (
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full flex items-center gap-1 ${
                  isActive ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  <Sparkles className="w-2.5 h-2.5" /> AI
                </span>
              )}

              {item.isTeacher && (
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full flex items-center gap-1 ${
                  isActive ? 'bg-amber-400 text-slate-950 font-extrabold' : 'bg-amber-100 text-amber-900 border border-amber-200'
                }`}>
                  <ShieldCheck className="w-2.5 h-2.5 text-amber-600" /> Pro
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* AI Tutor Callout Card */}
      <div className="p-4 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl shadow-sm border border-indigo-800/50 mt-auto">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300">
            <Bot className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold tracking-wide text-indigo-200">
            Gemini Tutor
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed mb-3">
          {language === 'km' 
            ? 'មានចម្ងល់មេរៀន? ជំនួយការ AI រង់ចាំឆ្លើយសំណួរ ២៤/៧'
            : 'Stuck on a problem? Get step-by-step AI guidance 24/7'}
        </p>
        <button
          onClick={() => {
            onTabChange('ai-tutor');
            onCloseMobile();
          }}
          className="w-full py-2 px-3 text-xs font-medium bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg transition-colors flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.askButton}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r border-slate-200/80 bg-white min-h-[calc(100vh-4rem)] shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" 
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[80%] bg-white h-full z-10 shadow-2xl flex flex-col">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

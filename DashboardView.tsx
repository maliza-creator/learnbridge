import React, { useState } from 'react';
import { 
  Flame, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  BookOpen, 
  BarChart3,
  PlayCircle,
  HelpCircle,
  ChevronRight,
  Calendar,
  Users,
  Compass,
  Zap,
  GraduationCap
} from 'lucide-react';
import { Language, UserProfile, Course } from '../types';
import { translations } from '../data/translations';

interface DashboardViewProps {
  language: Language;
  userProfile: UserProfile;
  courses: Course[];
  onSelectCourse: (courseId: string) => void;
  onNavigateTab: (tab: any) => void;
  onAskAIQuick: (question: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  userProfile,
  courses,
  onSelectCourse,
  onNavigateTab,
  onAskAIQuick,
}) => {
  const t = translations[language];
  const [quickAiInput, setQuickAiInput] = useState('');

  const enrolledCourses = (courses || []).filter((c) => c.enrolled);
  const todayMinutes = (userProfile?.weeklyMinutesSpent?.[6]) ?? 45;
  const goalMinutes = 60;
  const goalPercentage = Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));

  const handleQuickAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAiInput.trim()) return;
    onAskAIQuick(quickAiInput.trim());
    setQuickAiInput('');
  };

  const bridgeSessions = [
    {
      id: 's1',
      title: language === 'km' ? 'សិក្ខាសាលា៖ រូបមន្តគណិតវិទ្យា BACII' : 'Workshop: Math Calculus Formulae',
      time: '10:00 AM - 11:30 AM',
      tutor: language === 'km' ? 'លោកគ្រូ សុខ វង្ស' : 'Prof. Sok Vong',
      type: language === 'km' ? 'ផ្ទាល់' : 'Live Session',
    },
    {
      id: 's2',
      title: language === 'km' ? 'ការឆ្លើយសំណួរ AI & Computer Science' : 'Q&A: AI & Coding Basics',
      time: '02:00 PM - 03:30 PM',
      tutor: language === 'km' ? 'អ្នកគ្រូ បុប្ផា គឹម' : 'Ms. Bopha Kim',
      type: language === 'km' ? 'ពិភាក្សា' : 'Discussion',
    },
  ];

  const mentors = [
    { id: 'm1', name: 'Dr. Sok Vong', role: 'Mathematics & Calculus', active: true },
    { id: 'm2', name: 'Ms. Bopha Kim', role: 'Computer Science', active: true },
    { id: 'm3', name: 'Mr. Rithy Chan', role: 'Physics & Chemistry', active: false },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Bento Grid Header Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {t.welcomeBack}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.dashboardSubhead}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
          <Zap className="w-3.5 h-3.5 fill-blue-600" />
          <span>Bento Grid Hub</span>
        </div>
      </div>

      {/* Primary Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
        
        {/* Bento 1: Hero Welcome Banner (Span 2 col, 2 row) */}
        <div className="md:col-span-2 md:row-span-2 rounded-[24px] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 text-white p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden min-h-[280px]">
          <div className="relative z-10 space-y-4 max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-bold text-blue-100 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>LearnBridge AI Accelerator</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug tracking-tight">
              {language === 'km' 
                ? 'ពង្រឹងការសិក្សាជាមួយ AI និងស្ពានចំណេះដឹង' 
                : 'Accelerate Your Mastery with Smart Learning'}
            </h2>

            <p className="text-xs text-blue-100/90 leading-relaxed">
              {language === 'km'
                ? 'ចូលរៀនវគ្គសិក្សាស្ដង់ដារ អនុវត្ត Flashcards និងសួរ AI ផ្ទាល់ខ្លួន ២៤/៧'
                : 'Interactive courses, active recall flashcards, and 24/7 personal AI guidance.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                id="bento-hero-courses-btn"
                onClick={() => onNavigateTab('courses')}
                className="px-5 py-2.5 rounded-2xl bg-white text-blue-900 text-xs font-bold hover:bg-slate-100 transition-all shadow-sm flex items-center gap-2"
              >
                <span>{t.navCourses}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="bento-hero-tutor-btn"
                onClick={() => onNavigateTab('ai-tutor')}
                className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition-all flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-blue-200" />
                <span>{t.navAITutor}</span>
              </button>
            </div>
          </div>

          {/* Goal progress inside Hero Bento */}
          <div className="relative z-10 pt-6 border-t border-white/10 mt-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-200" />
              <span className="font-medium text-blue-100">{t.dailyGoal}:</span>
              <span className="font-bold">{todayMinutes}/{goalMinutes} {t.minutes}</span>
            </div>
            <span className="font-bold text-amber-300">{goalPercentage}% {language === 'km' ? 'សម្រេចបាន' : 'Done'}</span>
          </div>

          {/* Ambient Glow background */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Bento 2: Study Streak Badge */}
        <div className="md:col-span-1 rounded-[24px] bg-white border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.streakDays}
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Flame className="w-5 h-5 fill-amber-500 animate-pulse" />
            </div>
          </div>

          <div className="my-2">
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {userProfile.studyStreakDays} <span className="text-xs font-bold text-slate-400">{language === 'km' ? 'ថ្ងៃបន្ត' : 'Days'}</span>
            </div>
            <p className="text-xs text-amber-600 font-semibold mt-1">
              🔥 {language === 'km' ? 'រក្សាសន្ទុះសិក្សា!' : 'Keep the streak alive!'}
            </p>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-amber-500 h-1.5 rounded-full w-3/4" />
          </div>
        </div>

        {/* Bento 3: Active Mentors / Tutors */}
        <div className="md:col-span-1 rounded-[24px] bg-white border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {language === 'km' ? 'គ្រូសម្របសម្រួល' : 'Active Mentors'}
            </span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>

          <div className="space-y-2.5">
            {mentors.map((m) => (
              <div key={m.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-[10px]">
                      {m.name.charAt(4)}
                    </div>
                    {m.active && (
                      <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 leading-none">{m.name}</p>
                    <p className="text-[10px] text-slate-400">{m.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigateTab('ai-tutor')}
            className="w-full mt-3 py-1.5 text-center text-[11px] font-bold text-blue-600 hover:text-blue-800 transition-colors"
          >
            {language === 'km' ? 'ពិភាក្សាជាមួយ AI Tutor →' : 'Chat with AI Mentor →'}
          </button>
        </div>

        {/* Bento 4: Bridge Live Sessions / Calendar (Span 1 col, 2 row) */}
        <div className="md:col-span-1 md:row-span-2 rounded-[24px] bg-white border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between text-slate-500 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Bridge Sessions</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                Live
              </span>
            </div>

            <div className="space-y-3">
              {bridgeSessions.map((session) => (
                <div key={session.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-blue-600">
                    <span>{session.type}</span>
                    <span>{session.time}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">
                    {session.title}
                  </h4>
                  <p className="text-[10px] text-slate-500">
                    {session.tutor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => onNavigateTab('planner')}
              className="w-full py-2 rounded-xl bg-slate-900 hover:bg-blue-900 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t.navPlanner}</span>
            </button>
          </div>
        </div>

        {/* Bento 5: AI Quick Prompt Bar (Span 2 col) */}
        <div className="md:col-span-2 rounded-[24px] bg-gradient-to-r from-blue-50 via-indigo-50 to-white border border-blue-100 p-5 shadow-sm flex flex-col justify-center space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">{t.aiQuickPrompt}</h3>
              <p className="text-[11px] text-slate-500">
                {language === 'km' ? 'សួរ AI ដើម្បីបំភ្លឺ ឬពន្យល់លំហាត់ណាមួយភ្លាមៗ' : 'Ask Gemini Tutor any problem or lesson question'}
              </p>
            </div>
          </div>

          <form onSubmit={handleQuickAiSubmit} className="flex gap-2">
            <input
              id="dashboard-ai-quick-input"
              type="text"
              value={quickAiInput}
              onChange={(e) => setQuickAiInput(e.target.value)}
              placeholder={t.askAiPlaceholder}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.askButton}</span>
            </button>
          </form>
        </div>

        {/* Bento 6: Quick Categories Bento Pill Tag Box (Span 1 col) */}
        <div className="md:col-span-1 rounded-[24px] bg-white border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.allSubjects}
            </span>
            <Compass className="w-4 h-4 text-blue-600" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-100">
              {t.catMath}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold border border-indigo-100">
              {t.catCS}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-[11px] font-bold border border-teal-100">
              {t.catScience}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold border border-purple-100">
              {t.catLanguages}
            </span>
          </div>

          <button
            onClick={() => onNavigateTab('courses')}
            className="mt-2 text-left text-[11px] font-bold text-blue-600 hover:text-blue-800"
          >
            {language === 'km' ? 'រុករកមុខវិជ្ជាទាំងអស់ →' : 'Browse All Categories →'}
          </button>
        </div>

        {/* Bento 7: Enrolled Courses Section (Span 3 col) */}
        <div className="md:col-span-3 rounded-[24px] bg-white border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>{language === 'km' ? 'វគ្គសិក្សាកំពុងរៀន' : 'Enrolled Courses'}</span>
            </h2>
            <button
              onClick={() => onNavigateTab('courses')}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span>{language === 'km' ? 'មើលទាំងអស់' : 'View All'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrolledCourses.map((course) => (
              <div
                key={course.id}
                className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-4 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold">
                      {course.track === 'natural_science' 
                        ? (language === 'km' ? 'វិទ្យាសាស្ត្រពិត' : 'Natural Sci') 
                        : course.track === 'social_science' 
                        ? (language === 'km' ? 'វិទ្យាសាស្ត្រសង្គម' : 'Social Sci') 
                        : (language === 'km' ? 'វិទ្យាសាស្ត្រពិត & សង្គម' : 'Real & Social Sci')}
                    </span>
                    <span className="text-xs font-bold text-blue-600">
                      {course.progressPercentage}%
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1">
                    {language === 'km' ? course.titleKm : course.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {language === 'km' ? course.descriptionKm : course.description}
                  </p>

                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${course.progressPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    id={`bento-continue-course-${course.id}`}
                    onClick={() => onSelectCourse(course.id)}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>{t.continueCourse}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bento 8: Weekly Activity Chart (Span 1 col) */}
        <div className="md:col-span-1 rounded-[24px] bg-white border border-slate-200/80 p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.weeklyActivity}
            </span>
            <BarChart3 className="w-4 h-4 text-blue-600" />
          </div>

          <div className="grid grid-cols-7 gap-1.5 items-end h-28 pt-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
              const minutes = userProfile.weeklyMinutesSpent[idx] || 0;
              const heightPercent = Math.min(100, Math.max(12, (minutes / 90) * 100));
              const isToday = idx === 6;

              return (
                <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-md transition-all ${
                      isToday ? 'bg-blue-600 shadow-sm shadow-blue-500/30' : 'bg-slate-200'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className={`text-[10px] font-bold ${isToday ? 'text-blue-600' : 'text-slate-400'}`}>
                    {day}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-1 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-700">
              {userProfile.weeklyMinutesSpent.reduce((a, b) => a + b, 0)} {t.minutes} {language === 'km' ? 'សរុប' : 'total'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { 
  GraduationCap, 
  FileText, 
  Video, 
  Award, 
  Calendar, 
  Clock, 
  Plus, 
  CheckCircle2, 
  Download, 
  Users, 
  Send, 
  Sparkles, 
  CreditCard, 
  ShieldCheck, 
  Zap, 
  BookOpen, 
  Globe, 
  Layers, 
  MessageSquare, 
  Mic, 
  MicOff, 
  Share2,
  Tv,
  Check,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  ShieldAlert,
  Search,
  UserCheck,
  Copy,
  CheckCircle,
  HelpCircle,
  Lock,
  Play,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { Language, SubjectCategory, TeacherAssignment, TeacherSummaryNote, LiveClassSession, MoEYSExamPaper, MockExam } from '../types';
import { translations } from '../data/translations';
import { initialStudentClassrooms, initialStudentGradeRecords } from '../data/teacherData';
import { initialMockExams } from '../data/mockExamsData';

interface TeacherPortalViewProps {
  language: Language;
  userRole: 'student' | 'teacher';
  teacherSubscription?: {
    plan: 'monthly' | 'yearly' | 'none';
    priceFormatted: string;
    expiresAt: string;
    isActive: boolean;
  };
  onSubscribe: (plan: 'monthly' | 'yearly') => void;
  assignments: TeacherAssignment[];
  onAddAssignment: (assignment: TeacherAssignment) => void;
  summaryNotes: TeacherSummaryNote[];
  onAddSummaryNote: (note: TeacherSummaryNote) => void;
  liveSessions: LiveClassSession[];
  onAddLiveSession: (session: LiveClassSession) => void;
  moeysPapers: MoEYSExamPaper[];
  mockExams?: MockExam[];
  onToggleMockExamOpen?: (id: string) => void;
  onAddMockExam?: (exam: MockExam) => void;
  onUpdateMockExamSchedule?: (id: string, newSchedule: string) => void;
}

export const TeacherPortalView: React.FC<TeacherPortalViewProps> = ({
  language,
  userRole = 'teacher',
  teacherSubscription,
  onSubscribe,
  assignments = [],
  onAddAssignment,
  summaryNotes = [],
  onAddSummaryNote,
  liveSessions = [],
  onAddLiveSession,
  moeysPapers = [],
  mockExams = initialMockExams,
  onToggleMockExamOpen,
  onAddMockExam,
  onUpdateMockExamSchedule,
}) => {
  const t = translations[language];

  // Core tabs
  const [activeTab, setActiveTab] = useState<
    'summaries' | 'assignments' | 'classrooms' | 'live' | 'moeys_vault' | 'student_analytics' | 'mock_exams' | 'subscription'
  >('summaries');

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  // Local state for Mock Exams when props not fully connected
  const [localMockExams, setLocalMockExams] = useState<MockExam[]>(mockExams);

  // Form states for new mock exam
  const [showAddMockForm, setShowAddMockForm] = useState(false);
  const [newMockTitle, setNewMockTitle] = useState('');
  const [newMockTrack, setNewMockTrack] = useState<'natural_science' | 'social_science'>('natural_science');
  const [newMockSubject, setNewMockSubject] = useState<SubjectCategory>('math');
  const [newMockDuration, setNewMockDuration] = useState(90);
  const [newMockSchedule, setNewMockSchedule] = useState('ថ្ងៃនេះ ម៉ោង ៧:០០ ព្រឹក - ៩:០០ យប់');

  // Local state for Classrooms and Student Grade Records
  const [classrooms, setClassrooms] = useState(initialStudentClassrooms);
  const [gradeRecords, setGradeRecords] = useState(initialStudentGradeRecords);
  const [studentSearch, setStudentSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'at_risk' | 'medium' | 'safe'>('all');

  // Form states for new classroom
  const [showAddClassForm, setShowAddClassForm] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassSubject, setNewClassSubject] = useState<SubjectCategory>('math');
  const [newClassSchedule, setNewClassSchedule] = useState('ចន្ទ - ពុធ - សុក្រ (ម៉ោង ៥:៣០ ល្ងាច)');

  // Form states for new assignment
  const [newAsgnTitle, setNewAsgnTitle] = useState('');
  const [newAsgnSubject, setNewAsgnSubject] = useState<SubjectCategory>('math');
  const [newAsgnTrack, setNewAsgnTrack] = useState<'natural_science' | 'social_science' | 'both'>('natural_science');
  const [newAsgnDueDate, setNewAsgnDueDate] = useState('');
  const [newAsgnDesc, setNewAsgnDesc] = useState('');
  const [newAsgnMaxPoints, setNewAsgnMaxPoints] = useState(100);
  const [showAddAsgnForm, setShowAddAsgnForm] = useState(false);

  // Form states for new summary note
  const [newSumTitle, setNewSumTitle] = useState('');
  const [newSumSubject, setNewSumSubject] = useState<SubjectCategory>('physics');
  const [newSumTrack, setNewSumTrack] = useState<'natural_science' | 'social_science' | 'both'>('natural_science');
  const [newSumText, setNewSumText] = useState('');
  const [showAddSumForm, setShowAddSumForm] = useState(false);

  // Form states for live stream broadcast
  const [newLiveTitle, setNewLiveTitle] = useState('');
  const [newLiveTeacher, setNewLiveTeacher] = useState('លោកគ្រូ/អ្នកគ្រូ (សាស្ត្រាចារ្យ)');
  const [newLiveSubject, setNewLiveSubject] = useState<SubjectCategory>('math');
  const [newLiveTime, setNewLiveTime] = useState('Today, 8:00 PM');
  const [showAddLiveForm, setShowAddLiveForm] = useState(false);

  // Interactive Live Stream simulator state
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [liveChatMessages, setLiveChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'សិស្ស សុខា', text: 'ជម្រាបសួរលោកគ្រូ! សូមបង្រៀនរូបមន្តដេរីវេជំពូក២ឡើងវិញផង', time: '8:01 PM' },
    { sender: 'សិស្ស ពិសិដ្ឋ', text: 'សំឡេង និងរូបភាពច្បាស់ណាស់លោកគ្រូ', time: '8:02 PM' },
    { sender: 'សិស្ស Bopha', text: 'វិញ្ញាសានេះចេញបាក់ឌុបឆ្នាំមុនមែនទេ?', time: '8:03 PM' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyJoinCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleCreateClassroom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    const newCls = {
      id: `cls-${Date.now()}`,
      className: newClassName,
      subject: newClassSubject,
      joinCode: `JOIN-${Math.floor(1000 + Math.random() * 9000)}`,
      studentsCount: 1,
      scheduleTime: newClassSchedule,
    };

    setClassrooms((prev) => [newCls, ...prev]);
    setNewClassName('');
    setShowAddClassForm(false);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsgnTitle.trim() || !newAsgnDueDate) return;

    const created: TeacherAssignment = {
      id: `asgn-${Date.now()}`,
      title: newAsgnTitle,
      titleKm: newAsgnTitle,
      subject: newAsgnSubject,
      track: newAsgnTrack,
      dueDate: newAsgnDueDate,
      description: newAsgnDesc,
      descriptionKm: newAsgnDesc,
      attachmentName: 'Assignment_Document_MoEYS.pdf',
      submissionsCount: 0,
      maxPoints: newAsgnMaxPoints,
      createdDate: new Date().toISOString().split('T')[0],
    };

    onAddAssignment(created);
    setNewAsgnTitle('');
    setNewAsgnDesc('');
    setNewAsgnDueDate('');
    setShowAddAsgnForm(false);
  };

  const handleCreateSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSumTitle.trim() || !newSumText.trim()) return;

    const created: TeacherSummaryNote = {
      id: `sum-${Date.now()}`,
      title: newSumTitle,
      titleKm: newSumTitle,
      subject: newSumSubject,
      track: newSumTrack,
      summaryText: newSumText,
      summaryTextKm: newSumText,
      uploadedAt: new Date().toISOString().split('T')[0],
      downloadsCount: 1,
    };

    onAddSummaryNote(created);
    setNewSumTitle('');
    setNewSumText('');
    setShowAddSumForm(false);
  };

  const handleCreateLiveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLiveTitle.trim()) return;

    const created: LiveClassSession = {
      id: `live-${Date.now()}`,
      title: newLiveTitle,
      titleKm: newLiveTitle,
      teacherName: newLiveTeacher,
      subject: newLiveSubject,
      track: 'natural_science',
      scheduledTime: newLiveTime,
      isLive: true,
      viewerCount: 120,
    };

    onAddLiveSession(created);
    setNewLiveTitle('');
    setShowAddLiveForm(false);
  };

  const handleToggleMockExam = (id: string) => {
    if (onToggleMockExamOpen) {
      onToggleMockExamOpen(id);
    }
    setLocalMockExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, isOpen: !exam.isOpen } : exam))
    );
  };

  const handleCreateMockExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMockTitle.trim()) return;

    const createdExam: MockExam = {
      id: `mock-${Date.now()}`,
      title: newMockTitle,
      titleKm: newMockTitle,
      track: newMockTrack,
      subject: newMockSubject,
      teacherName: 'លោកគ្រូ/អ្នកគ្រូ (សាស្ត្រាចារ្យ)',
      durationMinutes: newMockDuration,
      totalQuestions: 3,
      isOpen: true,
      scheduledTimeKm: newMockSchedule || 'កំពុងបើកដំណើរការ',
      createdDate: new Date().toISOString().split('T')[0],
      questions: [
        {
          id: `q-${Date.now()}-1`,
          question: 'Sample Question 1',
          questionKm: 'សំណួរទី១៖ តើតម្លៃ X ស្មើនឹងប៉ុន្មាន?',
          options: ['A', 'B', 'C', 'D'],
          optionsKm: ['ចម្លើយ ក', 'ចម្លើយ ខ', 'ចម្លើយ គ', 'ចម្លើយ ឃ'],
          correctAnswer: 0,
          explanation: 'Detailed explanation.',
          explanationKm: 'ពន្យល់លម្អិតអំពីចម្លើយត្រឹមត្រូវ។'
        }
      ]
    };

    if (onAddMockExam) {
      onAddMockExam(createdExam);
    }
    setLocalMockExams((prev) => [createdExam, ...prev]);
    setNewMockTitle('');
    setShowAddMockForm(false);
  };

  const handleSendLiveChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setLiveChatMessages((prev) => [
      ...prev,
      { sender: 'លោកគ្រូ/អ្នកគ្រូ (អ្នក)', text: chatInput, time: 'Just now' }
    ]);
    setChatInput('');
  };

  const isSubActive = teacherSubscription?.isActive;

  // Filtered Grade Records
  const filteredGradeRecords = gradeRecords.filter((rec) => {
    const matchesSearch = rec.studentName.toLowerCase().includes(studentSearch.toLowerCase()) ||
                          rec.gradeClass.toLowerCase().includes(studentSearch.toLowerCase());
    if (riskFilter === 'all') return matchesSearch;
    return matchesSearch && rec.riskStatus === riskFilter;
  });

  const atRiskCount = gradeRecords.filter((r) => r.riskStatus === 'at_risk').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Teacher Workspace Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>{language === 'km' ? 'ប្រព័ន្ធគ្រប់គ្រងគ្រូបង្រៀន LearnBridge' : 'LearnBridge Educator Portal'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {language === 'km' 
              ? 'ផ្នែកលោកគ្រូ អ្នកគ្រូ & សាស្ត្រាចារ្យ' 
              : 'Teacher & Professor Workspace'}
          </h1>
          <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
            {language === 'km'
              ? 'គ្រប់គ្រងមេរៀនសង្ខេប លំហាត់កំណត់ថ្ងៃផុតកំណត់ ថ្នាក់រៀនសិស្ស ឡាយបន្តផ្ទាល់ វិញ្ញាសាសាស្ត្រាចារ្យក្រសួង និងតាមដានពិន្ទុសិស្សមានគ្រោះថ្នាក់។'
              : 'Manage summary notes, homework with deadlines, classrooms, live broadcast streaming, ministry exam papers, and student risk analytics.'}
          </p>
        </div>

        {/* Subscription Status Card inside Banner */}
        <div className="z-10 bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/20 w-full md:w-auto shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-300">
              {t.subscriptionStatus}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              isSubActive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
            }`}>
              {isSubActive 
                ? (language === 'km' ? 'កញ្ចប់សកម្ម (Active Pro)' : 'Active Membership') 
                : (language === 'km' ? 'មិនទាន់ជាវកញ្ចប់' : 'Inactive Plan')}
            </span>
          </div>

          <p className="text-xs font-bold text-white">
            {isSubActive 
              ? `${teacherSubscription?.plan === 'yearly' ? (language === 'km' ? 'កញ្ចប់ប្រចាំឆ្នាំ ($89.99/ឆ្នាំ)' : 'Yearly Pro ($89.99/yr)') : (language === 'km' ? 'កញ្ចប់ប្រចាំខែ ($9.99/ខែ)' : 'Monthly Pro ($9.99/mo)')}`
              : (language === 'km' ? 'ជាវកញ្ចប់ $9.99/ខែ ឬ $89.99/ឆ្នាំ ដើម្បីប្រើគ្រប់មុខងារ' : 'Subscribe $9.99/mo or $89.99/yr for full access')}
          </p>

          <button
            id="teacher-subscribe-hero-btn"
            onClick={() => setShowPaymentModal(true)}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>{isSubActive ? (language === 'km' ? 'បន្តសុពលភាព / ប្តូរកញ្ចប់' : 'Manage Subscription') : t.subscribeNow}</span>
          </button>
        </div>
      </div>

      {/* Main Feature Tabs Bar (Explicit 6 requested features) */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-1.5 overflow-x-auto scrollbar-none">
        <button
          id="teacher-tab-summaries"
          onClick={() => setActiveTab('summaries')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'summaries'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4 text-teal-300" />
          <span>{language === 'km' ? '១. ទំលាក់មេរៀនសង្ខេប' : '1. Summary Notes'}</span>
        </button>

        <button
          id="teacher-tab-assignments"
          onClick={() => setActiveTab('assignments')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'assignments'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-4 h-4 text-indigo-300" />
          <span>{language === 'km' ? '២. លំហាត់កំណត់ថ្ងៃផុតកំណត់' : '2. Assignments & Deadlines'}</span>
        </button>

        <button
          id="teacher-tab-classrooms"
          onClick={() => setActiveTab('classrooms')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'classrooms'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4 text-emerald-300" />
          <span>{language === 'km' ? '៣. ថ្នាក់រៀនសិស្ស' : '3. Classrooms'}</span>
        </button>

        <button
          id="teacher-tab-live"
          onClick={() => setActiveTab('live')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'live'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Tv className="w-4 h-4 text-rose-300" />
          <span>{language === 'km' ? '៤. ឡាយបន្តផ្ទាល់' : '4. Live Broadcast'}</span>
        </button>

        <button
          id="teacher-tab-moeys-vault"
          onClick={() => setActiveTab('moeys_vault')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'moeys_vault'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4 text-amber-300" />
          <span>{language === 'km' ? '៥. វិញ្ញាសាសាស្ត្រាចារ្យក្រសួង' : '5. Ministry Papers'}</span>
        </button>

        <button
          id="teacher-tab-student-analytics"
          onClick={() => setActiveTab('student_analytics')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap relative ${
            activeTab === 'student_analytics'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-purple-300" />
          <span>{language === 'km' ? '៦. តាមដានពិន្ទុ & សិស្សមានគ្រោះថ្នាក់' : '6. Grade & Risk Analytics'}</span>
          {atRiskCount > 0 && (
            <span className="ml-1 bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full animate-pulse">
              {atRiskCount}
            </span>
          )}
        </button>

        <button
          id="teacher-tab-mock-exams"
          onClick={() => setActiveTab('mock_exams')}
          className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'mock_exams'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-blue-300" />
          <span>{language === 'km' ? '៧. បើកវិញ្ញាសាប្រឡងសាកល្បង' : '7. Mock Exam Control'}</span>
        </button>
      </div>

      {/* FEATURE 1: 1. ទំលាក់មេរៀនសង្ខេប (PUBLISH SUMMARY NOTES) */}
      {activeTab === 'summaries' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-600" />
                <span>{language === 'km' ? 'ទំលាក់មេរៀនសង្ខេប និងរូបមន្តត្រៀមប្រឡង' : 'Publish Summary Notes & Formulas'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km' ? 'ចែករំលែកសន្លឹកកិច្ចការ មេរៀនសង្ខេប និងបណ្តុំរូបមន្តរំលឹកមេរៀនលឿនជូនកូនសិស្ស' : 'Upload cheat sheets and quick formulas for your students'}
              </p>
            </div>

            <button
              id="btn-open-create-summary"
              onClick={() => setShowAddSumForm(!showAddSumForm)}
              className="py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'km' ? '+ ទំលាក់មេរៀនសង្ខេបថ្មី' : '+ Upload Summary Note'}</span>
            </button>
          </div>

          {/* Form for Creating Summary Note */}
          {showAddSumForm && (
            <form onSubmit={handleCreateSummary} className="bg-white p-6 rounded-2xl border border-teal-200 shadow-md space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-teal-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-600" />
                <span>{language === 'km' ? 'ទម្រង់ទំលាក់មេរៀនសង្ខេបថ្មី (New Summary Note Upload)' : 'Upload New Summary Note'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ចំណងជើងមេរៀនសង្ខេប *
                  </label>
                  <input
                    type="text"
                    required
                    value={newSumTitle}
                    onChange={(e) => setNewSumTitle(e.target.value)}
                    placeholder="e.g. សង្ខេបរូបមន្តសំខាន់ៗ គណិតវិទ្យា ថ្នាក់ទី១២ (បាក់ឌុប)"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    មុខវិជ្ជា
                  </label>
                  <select
                    value={newSumSubject}
                    onChange={(e) => setNewSumSubject(e.target.value as SubjectCategory)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 text-slate-900"
                  >
                    <option value="math">{t.catMath}</option>
                    <option value="physics">{t.catPhysics}</option>
                    <option value="chemistry">{t.catChemistry}</option>
                    <option value="biology">{t.catBiology}</option>
                    <option value="khmer">{t.catKhmer}</option>
                    <option value="history">{t.catHistory}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  អត្ថបទសង្ខេបមេរៀន និងរូបមន្តសំខាន់ៗ (Summary Content & Formulas) *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newSumText}
                  onChange={(e) => setNewSumText(e.target.value)}
                  placeholder="បញ្ចូលចំណុចសំខាន់ៗ រូបមន្តសង្ខេប និងគន្លឹះដោះស្រាយ..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddSumForm(false)}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  {language === 'km' ? 'ផ្សព្វផ្សាយមេរៀនសង្ខេប' : 'Publish Summary Note'}
                </button>
              </div>
            </form>
          )}

          {/* Summaries List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {summaryNotes.map((note) => (
              <div key={note.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 text-[10px] font-bold uppercase">
                    {note.subject}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    {note.uploadedAt}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {language === 'km' ? note.titleKm : note.title}
                </h4>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {language === 'km' ? note.summaryTextKm : note.summaryText}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-md text-[11px]">
                    <Download className="w-3.5 h-3.5" /> {note.downloadsCount} ទាញយក
                  </span>
                  <button 
                    onClick={() => alert(`បានចែករំលែកមេរៀនសង្ខេបនេះទៅកាន់សិស្ស`)}
                    className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>ចែករំលែក</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 2: 2. លំហាត់កំណត់ថ្ងៃផុតកំណត់ (HOMEWORK ASSIGNMENTS WITH DEADLINES) */}
      {activeTab === 'assignments' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                <span>{language === 'km' ? 'បង្កើតលំហាត់កំណត់ថ្ងៃផុតកំណត់ (Homework Assignments with Due Dates)' : 'Homework Assignments with Deadlines'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km' ? 'ទំលាក់លំហាត់អនុវត្ត កំណត់ថ្ងៃផុតកំណត់ កំណត់ពិន្ទុអតិបរមា និងប្រមូលអត្ថបទចម្លើយពីសិស្ស' : 'Create assignments with strict due dates and grade submitted homework'}
              </p>
            </div>

            <button
              id="btn-open-create-assignment"
              onClick={() => setShowAddAsgnForm(!showAddAsgnForm)}
              className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'km' ? '+ បង្កើតលំហាត់កំណត់ថ្ងៃផុតកំណត់' : '+ Create Homework'}</span>
            </button>
          </div>

          {/* Form for Creating Assignment */}
          {showAddAsgnForm && (
            <form onSubmit={handleCreateAssignment} className="bg-white p-6 rounded-2xl border border-indigo-200 shadow-md space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>{language === 'km' ? 'ទម្រង់បង្កើតកិច្ចការលំហាត់ថ្មី (Homework with Due Date)' : 'Create New Homework Assignment'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.assignmentTitle} *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAsgnTitle}
                    onChange={(e) => setNewAsgnTitle(e.target.value)}
                    placeholder="e.g. លំហាត់រូបវិទ្យា៖ គណនាខួប T នៃប៉ោលទោល"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-rose-700 block mb-1">
                    {t.dueDateLabel} (ថ្ងៃផុតកំណត់ប្រគល់) *
                  </label>
                  <input
                    type="date"
                    required
                    value={newAsgnDueDate}
                    onChange={(e) => setNewAsgnDueDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-rose-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    មុខវិជ្ជា (Subject)
                  </label>
                  <select
                    value={newAsgnSubject}
                    onChange={(e) => setNewAsgnSubject(e.target.value as SubjectCategory)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 text-slate-900"
                  >
                    <option value="math">{t.catMath}</option>
                    <option value="physics">{t.catPhysics}</option>
                    <option value="chemistry">{t.catChemistry}</option>
                    <option value="biology">{t.catBiology}</option>
                    <option value="khmer">{t.catKhmer}</option>
                    <option value="history">{t.catHistory}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ពិន្ទុអតិបរមា (Max Points)
                  </label>
                  <input
                    type="number"
                    value={newAsgnMaxPoints}
                    onChange={(e) => setNewAsgnMaxPoints(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ការណែនាំ និងលម្អិតលំហាត់ (Instructions)
                </label>
                <textarea
                  rows={3}
                  value={newAsgnDesc}
                  onChange={(e) => setNewAsgnDesc(e.target.value)}
                  placeholder="សរសេរការណែនាំសម្រាប់ការធ្វើលំហាត់នេះ..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAsgnForm(false)}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  {language === 'km' ? 'ទំលាក់កិច្ចការជូនសិស្ស' : 'Publish Assignment'}
                </button>
              </div>
            </form>
          )}

          {/* Assignments List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignments.map((asgn) => (
              <div key={asgn.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-bold uppercase tracking-wider">
                    {asgn.subject} • {asgn.maxPoints} ពិន្ទុ
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-extrabold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                    <Clock className="w-3.5 h-3.5 text-rose-600" />
                    <span>ថ្ងៃផុតកំណត់: {asgn.dueDate}</span>
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900">
                  {language === 'km' ? asgn.titleKm : asgn.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {language === 'km' ? asgn.descriptionKm : asgn.description}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                    <Users className="w-3.5 h-3.5" />
                    <span>ទទួលបាន {asgn.submissionsCount} អត្ថបទចម្លើយ</span>
                  </span>

                  <button 
                    onClick={() => alert(`លោកគ្រូអាចពិនិត្យ និងដាក់ពិន្ទុកិច្ចការសិស្ស ${asgn.submissionsCount} នាក់`)}
                    className="text-xs font-bold text-indigo-600 hover:underline"
                  >
                    {language === 'km' ? 'ពិនិត្យ & ដាក់ពិន្ទុ →' : 'Grade Submissions →'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 3: 3. ថ្នាក់រៀនសម្រាប់សិស្សចូលរៀន (STUDENT CLASSROOMS WITH JOIN CODES) */}
      {activeTab === 'classrooms' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <span>{language === 'km' ? 'ថ្នាក់រៀនសម្រាប់កូនសិស្សចូលរៀន (Student Classrooms)' : 'Classrooms for Students'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km' ? 'បង្កើតបន្ទប់រៀន ចែករំលែកលេខកូដ (Join Code) ឱ្យសិស្សចូលរៀន និងតាមដានវត្តមានសិស្ស' : 'Create classrooms, share join codes with students, and manage enrollment'}
              </p>
            </div>

            <button
              id="btn-open-create-classroom"
              onClick={() => setShowAddClassForm(!showAddClassForm)}
              className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'km' ? '+ បង្កើតថ្នាក់រៀនថ្មី' : '+ Create Classroom'}</span>
            </button>
          </div>

          {/* Form for Creating Classroom */}
          {showAddClassForm && (
            <form onSubmit={handleCreateClassroom} className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-md space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600" />
                <span>{language === 'km' ? 'ទម្រង់បង្កើតថ្នាក់រៀនថ្មី' : 'Create New Classroom'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ឈ្មោះថ្នាក់រៀន *
                  </label>
                  <input
                    type="text"
                    required
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="e.g. ថ្នាក់ទី១២A១ (វិទ្យាសាស្ត្រពិត - ត្រៀមបាក់ឌុប)"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    មុខវិជ្ជាចម្បង
                  </label>
                  <select
                    value={newClassSubject}
                    onChange={(e) => setNewClassSubject(e.target.value as SubjectCategory)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  >
                    <option value="math">{t.catMath}</option>
                    <option value="physics">{t.catPhysics}</option>
                    <option value="chemistry">{t.catChemistry}</option>
                    <option value="biology">{t.catBiology}</option>
                    <option value="khmer">{t.catKhmer}</option>
                    <option value="history">{t.catHistory}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    កាលវិភាគសិក្សា
                  </label>
                  <input
                    type="text"
                    value={newClassSchedule}
                    onChange={(e) => setNewClassSchedule(e.target.value)}
                    placeholder="ចន្ទ - ពុធ - សុក្រ (ម៉ោង ៥:៣០ ល្ងាច)"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddClassForm(false)}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  {language === 'km' ? 'បង្កើតថ្នាក់រៀន' : 'Create Class'}
                </button>
              </div>
            </form>
          )}

          {/* Classrooms Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {classrooms.map((cls) => (
              <div key={cls.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-bold">
                    {cls.subject}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
                    <Users className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{cls.studentsCount} សិស្ស</span>
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {cls.className}
                </h3>

                <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{cls.scheduleTime}</span>
                </p>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">លេខកូដចូលរៀន (Join Code)</span>
                    <span className="text-xs font-black text-indigo-900 tracking-wider font-mono">{cls.joinCode}</span>
                  </div>

                  <button
                    onClick={() => handleCopyJoinCode(cls.joinCode)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    {copiedCode === cls.joinCode ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[11px] text-emerald-600">បានចម្លង</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">ចម្លង</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 4: 4. ឡាយបន្តផ្ទាល់ (LIVE STREAM BROADCAST STUDIO) */}
      {activeTab === 'live' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Tv className="w-5 h-5 text-rose-600" />
                <span>{language === 'km' ? 'ឡាយបន្តផ្ទាល់ជាមួយកូនសិស្ស (Live Broadcast Studio)' : 'Live Interactive Streaming with Students'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km' ? 'ឡាយបង្រៀនផ្ទាល់ ដោះស្រាយសំណួរ-ចម្លើយភ្លាមៗ និងឆ្លើយតបសារសិស្សក្នុង Chat ពេលកំពុងឡាយ' : 'Stream live video lessons, answer real-time student questions'}
              </p>
            </div>

            <button
              id="btn-schedule-live-stream"
              onClick={() => setShowAddLiveForm(!showAddLiveForm)}
              className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-2"
            >
              <Video className="w-4 h-4" />
              <span>{language === 'km' ? '+ បង្កើតកម្មវិធីឡាយថ្មី' : '+ Schedule Live Stream'}</span>
            </button>
          </div>

          {/* Form for Scheduling Live Session */}
          {showAddLiveForm && (
            <form onSubmit={handleCreateLiveSession} className="bg-white p-6 rounded-2xl border border-rose-200 shadow-md space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2">
                <Tv className="w-4 h-4 text-rose-600" />
                <span>{language === 'km' ? 'បង្កើតកាលវិភាគឡាយបន្តផ្ទាល់' : 'Create Live Stream Schedule'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ប្រធានបទឡាយបង្រៀន *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLiveTitle}
                    onChange={(e) => setNewLiveTitle(e.target.value)}
                    placeholder="e.g. ឡាយបន្តផ្ទាល់៖ ដោះស្រាយវិញ្ញាសារូបវិទ្យាបាក់ឌុប"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ម៉ោងឡាយ
                  </label>
                  <input
                    type="text"
                    value={newLiveTime}
                    onChange={(e) => setNewLiveTime(e.target.value)}
                    placeholder="Today, 8:00 PM"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddLiveForm(false)}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  {language === 'km' ? 'រក្សាទុក & ចាប់ផ្តើមឡាយ' : 'Save & Start Stream'}
                </button>
              </div>
            </form>
          )}

          {/* Interactive Live Streaming Room */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Stream Stage */}
            <div className="lg:col-span-2 bg-slate-950 rounded-3xl p-4 sm:p-6 border border-slate-800 text-white space-y-4 shadow-2xl relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${isBroadcasting ? 'bg-rose-500 animate-ping' : 'bg-slate-600'}`} />
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                    {isBroadcasting ? '🔴 កំពុងឡាយបន្តផ្ទាល់ (LIVE BROADCASTING)' : '⚪ ស្ទូឌីយោឡាយ (STREAM STUDIO)'}
                  </span>
                </div>

                <button
                  id="toggle-broadcast-btn"
                  onClick={() => setIsBroadcasting(!isBroadcasting)}
                  className={`py-1.5 px-4 rounded-xl text-xs font-black transition-all shadow-md ${
                    isBroadcasting 
                      ? 'bg-rose-600 hover:bg-rose-700 text-white' 
                      : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
                  }`}
                >
                  {isBroadcasting ? 'បញ្ឈប់ការឡាយ' : '▶ ចាប់ផ្តើមឡាយបន្តផ្ទាល់'}
                </button>
              </div>

              <div className="aspect-video bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden p-6 text-center">
                {isBroadcasting ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-16 h-16 mx-auto rounded-full bg-rose-600/20 text-rose-400 flex items-center justify-center ring-4 ring-rose-500/30 animate-pulse">
                      <Mic className="w-8 h-8" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      លោកគ្រូ ប៊ុនធឿន កំពុងឡាយបង្រៀនរូបវិទ្យា
                    </h3>
                    <p className="text-xs text-rose-300 font-medium">
                      👥 សិស្សកំពុងទស្សនាផ្ទាល់៖ <span className="font-bold text-white">342 នាក់</span>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 text-slate-400">
                    <Tv className="w-12 h-12 mx-auto text-slate-600" />
                    <p className="text-xs font-medium max-w-sm">
                      ចុច <strong className="text-white">"ចាប់ផ្តើមឡាយបន្តផ្ទាល់"</strong> ដើម្បីផ្សាយវីដេអូបង្រៀនផ្ទាល់ទៅកាន់សិស្សក្នុងថ្នាក់
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Live Chat Panel */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between h-[400px]">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-rose-600" />
                  <span>ប្រអប់សារឡាយ (Live Student Chat)</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  342 Online
                </span>
              </div>

              {/* Chat messages box */}
              <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs">
                {liveChatMessages.map((msg, idx) => (
                  <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-900 text-[11px]">{msg.sender}</span>
                      <span className="text-[9px] text-slate-400">{msg.time}</span>
                    </div>
                    <p className="text-slate-700 text-xs">{msg.text}</p>
                  </div>
                ))}
              </div>

              {/* Send message form */}
              <form onSubmit={handleSendLiveChat} className="pt-2 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="ឆ្លើយតបសារទៅសិស្ស..."
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 text-slate-900"
                />
                <button
                  type="submit"
                  className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 5: 5. វិញ្ញាសាសាស្ត្រាចារ្យក្រសួង (MINISTRY PROFESSORS EXAM VAULT) */}
      {activeTab === 'moeys_vault' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-amber-900 to-slate-900 text-white p-6 rounded-3xl shadow-lg">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{language === 'km' ? 'វិញ្ញាសាពិសេសពីសាស្ត្រាចារ្យក្រសួង (MoEYS Senior Professors Vault)' : 'Exclusive MoEYS Vault'}</span>
              </div>
              <h2 className="text-xl font-extrabold text-white">
                {language === 'km' ? 'កម្រងវិញ្ញាសានិងអត្រាកំណែផ្លូវការពីសាស្ត្រាចារ្យក្រសួង' : 'Official BAC II Model Papers & Solutions'}
              </h2>
              <p className="text-xs text-amber-100 max-w-2xl leading-relaxed">
                {language === 'km' 
                  ? 'ទទួលបានវិញ្ញាសាព្រាង និងអត្រាកំណែពិន្ទុផ្លូវការរៀបចំដោយសាស្ត្រាចារ្យជាន់ខ្ពស់នៃក្រសួងអប់រំ យុវជន និងកីឡា សម្រាប់លោកគ្រូអ្នកគ្រូយកទៅបង្រៀនសិស្ស។'
                  : 'Exclusive access to model papers and step-by-step solutions drafted by MoEYS senior committee members.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {moeysPapers.map((paper) => (
              <div key={paper.id} className="bg-white p-6 rounded-3xl border border-amber-200/80 shadow-xs space-y-4 hover:shadow-xl transition-all relative">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase tracking-wider border border-amber-200">
                    {paper.subject} • ឆ្នាំ {paper.year}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    {paper.paperType === 'BAC_II_Draft' ? 'វិញ្ញាសាព្រាង' : 'អត្រាកំណែផ្លូវការ'}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                  {language === 'km' ? paper.titleKm : paper.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {language === 'km' ? paper.descriptionKm : paper.description}
                </p>

                <div className="p-3 bg-amber-50/70 rounded-2xl border border-amber-200/60 text-xs">
                  <span className="text-[10px] font-bold text-amber-800 block">សាស្ត្រាចារ្យរៀបចំ៖</span>
                  <span className="font-extrabold text-amber-950">
                    {language === 'km' ? paper.sourceProfessorKm : paper.sourceProfessor}
                  </span>
                </div>

                <button
                  onClick={() => alert(`បានទាញយកវិញ្ញាសាផ្លូវការ៖ ${paper.titleKm}`)}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'km' ? 'ទាញយកវិញ្ញាសាផ្លូវការ (PDF)' : 'Download Official PDF'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 6: 6. តាមដានពិន្ទុ & សិស្សមានគ្រោះថ្នាក់ (STUDENT GRADE ANALYTICS & AT-RISK WARNING ALERTS) */}
      {activeTab === 'student_analytics' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span>{language === 'km' ? 'តាមដានពិន្ទុសិស្ស លំដាប់ថ្នាក់ និងសិស្សមានគ្រោះថ្នាក់' : 'Student Grade Analytics & At-Risk Warning Alerts'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km' ? 'ប្រព័ន្ធវិភាគពិន្ទុស្វ័យប្រវត្តិ បង្ហាញលំដាប់ថ្នាក់សិស្ស និងផ្តល់សញ្ញាអាសន្នលើសិស្សដែលមានគ្រោះថ្នាក់ធ្លាក់បាក់ឌុប' : 'Track rankings and automatically identify students at risk of failing BAC II'}
              </p>
            </div>

            {/* At-Risk Warning Alert Badge */}
            {atRiskCount > 0 && (
              <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3.5 py-1.5 rounded-xl text-rose-800 text-xs font-extrabold">
                <ShieldAlert className="w-4 h-4 text-rose-600 animate-pulse" />
                <span>មានសិស្ស {atRiskCount} នាក់ស្ថិតក្នុងស្ថានភាពគ្រោះថ្នាក់ (At-Risk)</span>
              </div>
            )}
          </div>

          {/* Filter and Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="ស្វែងរកឈ្មោះសិស្ស ឬថ្នាក់រៀន..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 text-slate-900"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="text-slate-500">តម្រងស្ថានភាព៖</span>
              <button
                onClick={() => setRiskFilter('all')}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  riskFilter === 'all' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ទាំងអស់ ({gradeRecords.length})
              </button>
              <button
                onClick={() => setRiskFilter('at_risk')}
                className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                  riskFilter === 'at_risk' ? 'bg-rose-600 text-white font-black' : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                ⚠️ គ្រោះថ្នាក់ ({atRiskCount})
              </button>
              <button
                onClick={() => setRiskFilter('safe')}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  riskFilter === 'safe' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ✅ សុវត្ថិភាព
              </button>
            </div>
          </div>

          {/* Grade Analytics & Ranking Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">លំដាប់ថ្នាក់ (Rank)</th>
                    <th className="p-4">ឈ្មោះសិស្ស</th>
                    <th className="p-4">ថ្នាក់រៀន</th>
                    <th className="p-4 text-center">ពិន្ទុមធ្យមភាគ</th>
                    <th className="p-4 text-center">កិច្ចការបានផ្ញើ</th>
                    <th className="p-4">ស្ថានភាពគ្រោះថ្នាក់ (Risk Status)</th>
                    <th className="p-4 text-right">សកម្មភាព</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredGradeRecords.map((std) => (
                    <tr key={std.id} className={`hover:bg-slate-50 transition-colors ${
                      std.riskStatus === 'at_risk' ? 'bg-rose-50/40' : ''
                    }`}>
                      <td className="p-4 font-black text-slate-900">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs ${
                          std.rank === 1 ? 'bg-amber-400 text-slate-950 font-black' :
                          std.rank === 2 ? 'bg-slate-200 text-slate-900 font-bold' :
                          std.rank === 3 ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-500'
                        }`}>
                          #{std.rank}
                        </span>
                      </td>

                      <td className="p-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-extrabold flex items-center justify-center text-xs">
                            {std.studentName.charAt(0)}
                          </div>
                          <div>
                            <div>{std.studentName}</div>
                            <div className="text-[10px] font-normal text-slate-400">សកម្ម៖ {std.lastActive}</div>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 text-slate-600 font-medium">{std.gradeClass}</td>

                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full font-black text-xs ${
                          std.averageScore >= 80 ? 'bg-emerald-100 text-emerald-800' :
                          std.averageScore >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {std.averageScore} / 100
                        </span>
                      </td>

                      <td className="p-4 text-center text-slate-700 font-bold">
                        {std.completedHomeworkPercent}%
                      </td>

                      <td className="p-4">
                        {std.riskStatus === 'at_risk' && (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-md shadow-xs">
                              <ShieldAlert className="w-3 h-3" /> ⚠️ គ្រោះថ្នាក់ធ្លាក់
                            </span>
                            {std.riskReasonKm && (
                              <p className="text-[10px] text-rose-700 font-medium leading-tight max-w-xs">
                                {std.riskReasonKm}
                              </p>
                            )}
                          </div>
                        )}

                        {std.riskStatus === 'medium' && (
                          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                            <AlertTriangle className="w-3 h-3 text-amber-600" /> ត្រូវប្រុងប្រយ័ត្ន
                          </span>
                        )}

                        {std.riskStatus === 'safe' && (
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> សុវត្ថិភាពល្អ
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-right">
                        <button
                          onClick={() => alert(`បានផ្ញើសាររំលឹក និងការណែនាំពិសេសទៅកាន់សិស្ស៖ ${std.studentName}`)}
                          className="py-1.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-colors"
                        >
                          ផ្ញើសាររំលឹក
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 7: បើកវិញ្ញាសាប្រឡងសាកល្បង (MOCK EXAMS CONTROL & SCHEDULE) */}
      {activeTab === 'mock_exams' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <span>{language === 'km' ? 'គ្រប់គ្រងវិញ្ញាសាប្រឡងសាកល្បង (វិទ្យាសាស្ត្រពិត & វិទ្យាសាស្ត្រសង្គម)' : 'Manage Mock Exams (Natural & Social Sciences)'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'km'
                  ? 'បើក/បិទ វិញ្ញាសា និងកំណត់ពេលវេលាដែលលោកគ្រូអ្នកគ្រូបើកឱ្យសិស្សចូលប្រឡងសាកល្បង'
                  : 'Open/close exam access and set scheduled times for students to participate in mock tests.'}
              </p>
            </div>

            <button
              id="teacher-add-mock-btn"
              onClick={() => setShowAddMockForm(!showAddMockForm)}
              className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddMockForm ? (language === 'km' ? 'បិទ ទម្រង់' : 'Close Form') : (language === 'km' ? 'បង្កើតវិញ្ញាសាថ្មី' : 'Create New Mock Exam')}</span>
            </button>
          </div>

          {/* Form Create New Mock Exam */}
          {showAddMockForm && (
            <form onSubmit={handleCreateMockExam} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-lg space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600" />
                <span>{language === 'km' ? 'បង្កើតវិញ្ញាសាប្រឡងសាកល្បងថ្មី' : 'Create New Mock Exam'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">{language === 'km' ? 'ចំណងជើងវិញ្ញាសា' : 'Exam Title'}</label>
                  <input
                    type="text"
                    value={newMockTitle}
                    onChange={(e) => setNewMockTitle(e.target.value)}
                    placeholder="ឧ. វិញ្ញាសាប្រឡងសាកល្បងគណិតវិទ្យា បាក់ឌុប២០២៦"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">{language === 'km' ? 'ផ្នែកសិក្សា (Track)' : 'Track'}</label>
                  <select
                    value={newMockTrack}
                    onChange={(e) => setNewMockTrack(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="natural_science">🔬 វិទ្យាសាស្ត្រពិត (Natural Science)</option>
                    <option value="social_science">📚 វិទ្យាសាស្ត្រសង្គម (Social Science)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">{language === 'km' ? 'មុខវិជ្ជា' : 'Subject'}</label>
                  <select
                    value={newMockSubject}
                    onChange={(e) => setNewMockSubject(e.target.value as SubjectCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="math">គណិតវិទ្យា (Math)</option>
                    <option value="physics">រូបវិទ្យា (Physics)</option>
                    <option value="chemistry">គីមីវិទ្យា (Chemistry)</option>
                    <option value="biology">ជីវវិទ្យា (Biology)</option>
                    <option value="khmer">អក្សរសាស្ត្រខ្មែរ (Khmer Literature)</option>
                    <option value="history">ប្រវត្តិវិទ្យា (History)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">{language === 'km' ? 'ពេលវេលាកំណត់បើក (Scheduled Time)' : 'Scheduled Time'}</label>
                  <input
                    type="text"
                    value={newMockSchedule}
                    onChange={(e) => setNewMockSchedule(e.target.value)}
                    placeholder="ឧ. ថ្ងៃចន្ទ ម៉ោង ៧:០០ ព្រឹក - ៩:០០ យប់"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMockForm(false)}
                  className="py-2 px-4 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  {language === 'km' ? 'បោះបង់' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20"
                >
                  {language === 'km' ? 'រក្សាទុក & បើកដំណើរការ' : 'Save & Publish Exam'}
                </button>
              </div>
            </form>
          )}

          {/* List of Mock Exams with Teacher Opening Switch */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {localMockExams.map((exam) => (
              <div
                key={exam.id}
                className={`bg-white p-5 rounded-3xl border transition-all space-y-4 ${
                  exam.isOpen
                    ? 'border-emerald-300 shadow-md ring-1 ring-emerald-400/20'
                    : 'border-slate-200/80 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                    exam.track === 'natural_science' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {exam.track === 'natural_science' ? 'វិទ្យាសាស្ត្រពិត' : 'វិទ្យាសាស្ត្រសង្គម'}
                  </span>

                  {/* Teacher Toggle Switch Button */}
                  <button
                    onClick={() => handleToggleMockExam(exam.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-xs ${
                      exam.isOpen
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {exam.isOpen ? (
                      <>
                        <ToggleRight className="w-4 h-4 text-white" />
                        <span>{language === 'km' ? 'កំពុងបើកឱ្យប្រឡង' : 'STATUS: OPEN'}</span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="w-4 h-4 text-slate-500" />
                        <span>{language === 'km' ? 'បានបិទ (បិទដំណើរការ)' : 'STATUS: CLOSED'}</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {language === 'km' ? exam.titleKm : exam.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {exam.teacherName}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">
                    {language === 'km' ? 'ពេលវេលាបើកដំណើរការ (Teacher Schedule)' : 'Access Schedule'}
                  </span>
                  <input
                    type="text"
                    defaultValue={exam.scheduledTimeKm}
                    onBlur={(e) => {
                      if (onUpdateMockExamSchedule) {
                        onUpdateMockExamSchedule(exam.id, e.target.value);
                      }
                    }}
                    className="w-full text-xs font-bold text-slate-800 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>⏱ {exam.durationMinutes} នាទី • {exam.questions.length} សំណួរ</span>
                  <span className="font-semibold text-slate-400">កាលបរិច្ឆេទបង្កើត៖ {exam.createdDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 8: SUBSCRIPTION MODAL & PLAN SELECTION */}
      {(showPaymentModal || activeTab === 'subscription') && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl space-y-5 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-amber-500" />
              <span>កញ្ចប់សមាជិកភាពលោកគ្រូអ្នកគ្រូ (Educator Pro Subscription)</span>
            </h3>
            {activeTab !== 'subscription' && (
              <button onClick={() => setShowPaymentModal(false)} className="text-slate-400 hover:text-slate-700 font-bold text-xs">
                ✕ បិទ
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              onClick={() => setSelectedPlan('monthly')}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all space-y-2 ${
                selectedPlan === 'monthly' ? 'border-indigo-600 bg-indigo-50/40 shadow-md' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-700">កញ្ចប់ប្រចាំខែ (Monthly Pro)</span>
                <span className="text-xs font-extrabold text-slate-900">$9.99 / ខែ</span>
              </div>
              <p className="text-xs text-slate-500">
                ស័ក្តិសមសម្រាប់ការសាកល្បងប្រើប្រាស់រយៈពេលខ្លី
              </p>
            </div>

            <div 
              onClick={() => setSelectedPlan('yearly')}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all space-y-2 relative ${
                selectedPlan === 'yearly' ? 'border-amber-500 bg-amber-50/40 shadow-md ring-2 ring-amber-400' : 'border-slate-200 bg-white'
              }`}
            >
              <span className="absolute -top-2.5 right-4 bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                ចំណេញ ២៥% ✨
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-amber-900">កញ្ចប់ប្រចាំឆ្នាំ (Yearly Pro)</span>
                <span className="text-xs font-extrabold text-slate-900">$89.99 / ឆ្នាំ</span>
              </div>
              <p className="text-xs text-slate-500">
                ទទួលបានសិទ្ធិប្រើប្រាស់ពេញមួយឆ្នាំសិក្សាសម្រាប់ការត្រៀមប្រឡងបាក់ឌុប
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onSubscribe(selectedPlan);
              setShowPaymentModal(false);
              alert('✨ អបអរសាទរ! លោកគ្រូអ្នកគ្រូបានជាវកញ្ចប់ Pro ដោយជោគជ័យ។');
            }}
            className="w-full py-3 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-all shadow-md flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5 text-slate-950" />
            <span>អះអាងការជាវកញ្ចប់ {selectedPlan === 'yearly' ? '$89.99 / ឆ្នាំ' : '$9.99 / ខែ'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { CoursesView } from './components/CoursesView';
import { AITutorView } from './components/AITutorView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizzesView } from './components/QuizzesView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { NotesView } from './components/NotesView';
import { TeacherPortalView } from './components/TeacherPortalView';
import { AuthModal } from './components/AuthModal';

import { 
  Language, 
  UserProfile, 
  Course, 
  ChatMessage, 
  FlashcardDeck, 
  QuizQuestion,
  TeacherAssignment,
  TeacherSummaryNote,
  LiveClassSession,
  MoEYSExamPaper,
  MockExam
} from './types';
import { mockCourses } from './data/coursesData';
import { mockFlashcardDecks } from './data/flashcardsData';
import { 
  initialTeacherAssignments, 
  initialTeacherSummaries, 
  initialLiveSessions, 
  initialMoEYSExamPapers 
} from './data/teacherData';
import { initialMockExams } from './data/mockExamsData';

export default function App() {
  const [language, setLanguage] = useState<Language>('km');
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Email Auth State
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('learnbridge_user_email') || 'teacher.bunthoeun@learnbridge.edu.kh';
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // User Profile & Gamification Stats (Supports Teacher vs Student Role & Subscription)
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'លោកគ្រូ ប៊ុនធឿន',
    role: 'teacher',
    email: 'teacher.bunthoeun@learnbridge.edu.kh',
    teacherSubscription: {
      plan: 'yearly',
      priceFormatted: '$89.99 / ឆ្នាំ (៣៦០,០០០ រៀល)',
      expiresAt: '2027-07-26',
      isActive: true,
    },
    xpPoints: 1250,
    level: 12,
    studyStreakDays: 14,
    weeklyMinutesSpent: [60, 90, 120, 80, 110, 95, 100],
    completedLessonsCount: 18,
    quizzesTakenCount: 10,
    averageQuizScore: 94,
  });

  // Teacher Workspace Data States
  const [teacherAssignments, setTeacherAssignments] = useState<TeacherAssignment[]>(initialTeacherAssignments);
  const [teacherSummaries, setTeacherSummaries] = useState<TeacherSummaryNote[]>(initialTeacherSummaries);
  const [teacherLiveSessions, setTeacherLiveSessions] = useState<LiveClassSession[]>(initialLiveSessions);
  const [moeysPapers, setMoeysPapers] = useState<MoEYSExamPaper[]>(initialMoEYSExamPapers);
  const [mockExams, setMockExams] = useState<MockExam[]>(initialMockExams);

  const handleToggleMockExamOpen = (id: string) => {
    setMockExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, isOpen: !exam.isOpen } : exam))
    );
  };

  const handleAddMockExam = (newExam: MockExam) => {
    setMockExams((prev) => [newExam, ...prev]);
  };

  const handleUpdateMockExamSchedule = (id: string, newSchedule: string) => {
    setMockExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, scheduledTimeKm: newSchedule } : exam))
    );
  };

  const handleLogin = (
    email: string, 
    role: 'student' | 'teacher' = 'student', 
    subscriptionPlan: 'monthly' | 'yearly' = 'yearly'
  ) => {
    setUserEmail(email);
    localStorage.setItem('learnbridge_user_email', email);

    setUserProfile((prev) => ({
      ...prev,
      email,
      role,
      teacherSubscription: role === 'teacher' ? {
        plan: subscriptionPlan,
        priceFormatted: subscriptionPlan === 'yearly' ? '$89.99 / ឆ្នាំ' : '$9.99 / ខែ',
        expiresAt: '2027-07-26',
        isActive: true,
      } : undefined,
    }));

    if (role === 'teacher') {
      setActiveTab('teacher-portal');
    }
  };

  const handleSubscribeTeacherPlan = (plan: 'monthly' | 'yearly') => {
    setUserProfile((prev) => ({
      ...prev,
      role: 'teacher',
      teacherSubscription: {
        plan,
        priceFormatted: plan === 'yearly' ? '$89.99 / ឆ្នាំ' : '$9.99 / ខែ',
        expiresAt: '2027-07-26',
        isActive: true,
      }
    }));
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem('learnbridge_user_email');
    setUserProfile((prev) => ({ ...prev, role: 'student', teacherSubscription: undefined }));
    setActiveTab('dashboard');
  };

  // Educational Data States
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // AI Tutor Chat State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Flashcards & Decks
  const [flashcardDecks, setFlashcardDecks] = useState<FlashcardDeck[]>(mockFlashcardDecks);
  const [isGeneratingDeck, setIsGeneratingDeck] = useState(false);

  // AI Quiz Generator State
  const [aiCustomQuiz, setAiCustomQuiz] = useState<{ title: string; questions: QuizQuestion[] } | null>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  // AI Lesson Summary State
  const [aiSummaryResult, setAiSummaryResult] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  // Handlers
  const handleToggleLessonCompleted = (courseId: string, lessonId: string) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) => {
        if (course.id !== courseId) return course;

        let totalLessonsCount = 0;
        let completedCount = 0;

        const updatedModules = course.modules.map((mod) => {
          const updatedLessons = mod.lessons.map((lesson) => {
            const isTarget = lesson.id === lessonId;
            const newCompleted = isTarget ? !lesson.completed : lesson.completed;
            totalLessonsCount++;
            if (newCompleted) completedCount++;
            return { ...lesson, completed: newCompleted };
          });
          return { ...mod, lessons: updatedLessons };
        });

        const newProgress = Math.round((completedCount / totalLessonsCount) * 100);

        return {
          ...course,
          modules: updatedModules,
          progressPercentage: newProgress,
        };
      })
    );

    setUserProfile((prev) => ({
      ...prev,
      completedLessonsCount: prev.completedLessonsCount + 1,
      xpPoints: prev.xpPoints + 25,
    }));
  };

  // Call Express API for Gemini Tutor
  const handleSendAiMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setIsAiLoading(true);

    try {
      const historyPayload = chatHistory.map((m) => ({
        role: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          language,
        }),
      });

      const data = await res.json();
      const aiReplyText = data.reply || (language === 'km' ? 'សូមអភ័យទោស មិនអាចតភ្ជាប់ទៅកាន់ AI បានទេ' : 'Sorry, could not process request.');

      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatHistory((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error sending AI message:', err);
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: language === 'km' ? 'មានបញ្ហាក្នុងការតភ្ជាប់ទៅកាន់ AI Server។' : 'Server connection error.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatHistory((prev) => [...prev, errorMsg]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAskAiQuick = (question: string) => {
    setActiveTab('ai-tutor');
    handleSendAiMessage(question);
  };

  // Generate Custom Deck with Gemini API
  const handleGenerateCustomDeckAI = async (topic: string) => {
    setIsGeneratingDeck(true);
    try {
      const res = await fetch('/api/gemini/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, count: 5, language }),
      });
      const data = await res.json();

      if (data?.cards && data.cards.length > 0) {
        const newDeck: FlashcardDeck = {
          id: `deck-ai-${Date.now()}`,
          title: data.deckTitle || topic,
          titleKm: data.deckTitle || topic,
          description: `AI-generated flashcards for ${topic}`,
          descriptionKm: `ប័ណ្ណសិក្សាបង្កើតដោយ AI សម្រាប់ ${topic}`,
          category: 'math',
          cards: data.cards,
        };
        setFlashcardDecks((prev) => [newDeck, ...prev]);
      }
    } catch (err) {
      console.error('Error generating AI flashcards:', err);
    } finally {
      setIsGeneratingDeck(false);
    }
  };

  // Generate Custom Quiz with Gemini API
  const handleGenerateCustomQuizAI = async (topic: string) => {
    setIsGeneratingQuiz(true);
    try {
      const res = await fetch('/api/gemini/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, difficulty: 'Intermediate', language }),
      });
      const data = await res.json();

      if (data?.questions && data.questions.length > 0) {
        setAiCustomQuiz({
          title: data.quizTitle || topic,
          questions: data.questions,
        });
      }
    } catch (err) {
      console.error('Error generating AI quiz:', err);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // Summarize Lesson with Gemini API
  const handleSummarizeLessonAI = async (text: string) => {
    setIsSummarizing(true);
    setAiSummaryResult(null);
    try {
      const res = await fetch('/api/gemini/summarize-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language }),
      });
      const data = await res.json();
      setAiSummaryResult(data.summary || 'Could not summarize lesson.');
    } catch (err) {
      console.error('Error summarizing lesson:', err);
      setAiSummaryResult('Failed to summarize lesson.');
    } finally {
      setIsSummarizing(false);
    }
  };

  // Enhance Note with Gemini API
  const handleEnhanceNoteAI = async (noteText: string) => {
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/gemini/summarize-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: noteText, language }),
      });
      const data = await res.json();
      if (data.summary) {
        alert(language === 'km' ? `✨ សេចក្តីសង្ខេប AI៖\n\n${data.summary}` : `✨ Gemini AI Enhanced Summary:\n\n${data.summary}`);
      }
    } catch (err) {
      console.error('Error enhancing note:', err);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleAwardXP = (amount: number) => {
    setUserProfile((prev) => ({
      ...prev,
      xpPoints: prev.xpPoints + amount,
      quizzesTakenCount: prev.quizzesTakenCount + 1,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50/80 font-sans text-slate-800 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Bar */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        userProfile={userProfile}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        isMobileMenuOpen={isMobileMenuOpen}
        onNavigateToCourses={() => {
          setActiveTab('courses');
          setSelectedCourseId(null);
        }}
        userEmail={userEmail}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            if (tab === 'courses') setSelectedCourseId(null);
          }}
          language={language}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          userRole={userProfile.role || 'student'}
        />

        {/* Content View Stage */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardView
              language={language}
              userProfile={userProfile}
              courses={courses}
              onSelectCourse={(id) => {
                setSelectedCourseId(id);
                setActiveTab('courses');
              }}
              onNavigateTab={setActiveTab}
              onAskAIQuick={handleAskAiQuick}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesView
              language={language}
              courses={courses}
              selectedCourseId={selectedCourseId}
              onSelectCourse={setSelectedCourseId}
              onToggleLessonCompleted={handleToggleLessonCompleted}
              onSummarizeLessonAI={handleSummarizeLessonAI}
              aiSummaryResult={aiSummaryResult}
              isSummarizing={isSummarizing}
            />
          )}

          {activeTab === 'ai-tutor' && (
            <AITutorView
              language={language}
              chatHistory={chatHistory}
              onSendMessage={handleSendAiMessage}
              isLoading={isAiLoading}
              onClearHistory={() => setChatHistory([])}
            />
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView
              language={language}
              decks={flashcardDecks}
              onGenerateCustomDeckAI={handleGenerateCustomDeckAI}
              isGeneratingDeck={isGeneratingDeck}
            />
          )}

          {activeTab === 'quizzes' && (
            <QuizzesView
              language={language}
              onAwardXP={handleAwardXP}
              onGenerateCustomQuizAI={handleGenerateCustomQuizAI}
              isGeneratingQuiz={isGeneratingQuiz}
              aiCustomQuiz={aiCustomQuiz}
              mockExams={mockExams}
            />
          )}

          {activeTab === 'planner' && (
            <StudyPlannerView language={language} />
          )}

          {activeTab === 'notes' && (
            <NotesView
              language={language}
              onEnhanceNoteAI={handleEnhanceNoteAI}
              isEnhancingNote={isSummarizing}
            />
          )}

          {activeTab === 'teacher-portal' && (
            <TeacherPortalView
              language={language}
              userRole={userProfile.role || 'teacher'}
              teacherSubscription={userProfile.teacherSubscription}
              onSubscribe={handleSubscribeTeacherPlan}
              assignments={teacherAssignments}
              onAddAssignment={(newAss) => setTeacherAssignments((prev) => [newAss, ...prev])}
              summaryNotes={teacherSummaries}
              onAddSummaryNote={(newNote) => setTeacherSummaries((prev) => [newNote, ...prev])}
              liveSessions={teacherLiveSessions}
              onAddLiveSession={(newSession) => setTeacherLiveSessions((prev) => [newSession, ...prev])}
              moeysPapers={moeysPapers}
              mockExams={mockExams}
              onToggleMockExamOpen={handleToggleMockExamOpen}
              onAddMockExam={handleAddMockExam}
              onUpdateMockExamSchedule={handleUpdateMockExamSchedule}
            />
          )}
        </main>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        language={language}
        onLogin={handleLogin}
      />
    </div>
  );
}

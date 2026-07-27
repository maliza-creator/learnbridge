import React, { useState } from 'react';
import { 
  HelpCircle, 
  Clock, 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  RotateCcw, 
  X, 
  ArrowRight,
  BookOpen,
  Calendar,
  Lock,
  Play,
  CheckCircle,
  Filter,
  GraduationCap,
  Award,
  AlertCircle
} from 'lucide-react';
import { Language, QuizQuestion, MockExam, SubjectCategory } from '../types';
import { translations } from '../data/translations';
import { initialMockExams } from '../data/mockExamsData';

interface QuizzesViewProps {
  language: Language;
  onAwardXP: (amount: number) => void;
  onGenerateCustomQuizAI: (topic: string) => void;
  isGeneratingQuiz: boolean;
  aiCustomQuiz: { title: string; questions: QuizQuestion[] } | null;
  mockExams?: MockExam[];
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  language,
  onAwardXP,
  onGenerateCustomQuizAI,
  isGeneratingQuiz,
  aiCustomQuiz,
  mockExams = initialMockExams,
}) => {
  const t = translations[language];

  // Builtin Quick General Quiz Questions
  const defaultQuestions: QuizQuestion[] = [
    {
      id: 'sq1',
      question: 'What is the Discriminant formula (△) for ax² + bx + c = 0?',
      questionKm: 'តើរូបមន្តឌីសគ្រីមីណង់ (△) នៃសមីការ ax² + bx + c = 0 ស្មើនឹងប៉ុន្មាន?',
      options: ['△ = b² - 4ac', '△ = b² + 4ac', '△ = 2b - ac', '△ = b - 4ac²'],
      optionsKm: ['△ = b² - 4ac', '△ = b² + 4ac', '△ = 2b - ac', '△ = b - 4ac²'],
      correctAnswer: 0,
      explanation: 'Discriminant △ = b² - 4ac determines the roots of quadratic equation.',
      explanationKm: 'ឌីសគ្រីមីណង់ △ = b² - 4ac ប្រើប្រាស់សម្រាប់កំណត់ចំនួន និងប្រភេទឫសនៃសមីការដឺក្រេទី២។'
    },
    {
      id: 'sq2',
      question: 'Which king built the iconic Angkor Wat temple in Cambodia?',
      questionKm: 'តើព្រះមហាក្សត្រអង្គណាដែលបានកសាងប្រាសាទអង្គរវត្ត?',
      options: ['King Jayavarman VII', 'King Suryavarman II', 'King Norodom', 'King Jayavarman II'],
      optionsKm: ['ព្រះបាទជ័យវរ្ម័នទី៧', 'ព្រះបាទសូរ្យវរ្ម័នទី២', 'ព្រះបាទនរោត្តម', 'ព្រះបាទជ័យវរ្ម័នទី២'],
      correctAnswer: 1,
      explanation: 'Angkor Wat was constructed in early 12th century by King Suryavarman II.',
      explanationKm: 'ប្រាសាទអង្គរវត្តត្រូវបានកសាងឡើងនាដើមសតវត្សរ៍ទី១២ ដោយព្រះបាទសូរ្យវរ្ម័នទី២។'
    },
    {
      id: 'sq3',
      question: 'What is the kinetic energy formula in Physics?',
      questionKm: 'តើរូបមន្តថាមពលស៊ីនេទិចក្នុងរូបវិទ្យាគឺអ្វី?',
      options: ['Ek = m · v', 'Ek = 1/2 · m · v²', 'Ek = m · g · h', 'Ek = F · d'],
      optionsKm: ['Ek = m · v', 'Ek = 1/2 · m · v²', 'Ek = m · g · h', 'Ek = F · d'],
      correctAnswer: 1,
      explanation: 'Kinetic energy Ek = 1/2 m v² where m is mass and v is velocity.',
      explanationKm: 'ថាមពលស៊ីនេទិច Ek = 1/2 m v² ដែល m ជាម៉ាស់ និង v ជាល្បឿន។'
    }
  ];

  // Active exam session state
  const [activeExam, setActiveExam] = useState<{
    id: string;
    title: string;
    questions: QuizQuestion[];
    isMock: boolean;
  } | null>(null);

  // Filters for Mock Exams
  const [trackFilter, setTrackFilter] = useState<'all' | 'natural_science' | 'social_science'>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  // Quiz execution state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [showAiModal, setShowAiModal] = useState(false);
  const [customTopic, setCustomTopic] = useState('');

  // Determine current active questions
  const activeQuestions = activeExam
    ? activeExam.questions
    : aiCustomQuiz?.questions && aiCustomQuiz.questions.length > 0
    ? aiCustomQuiz.questions
    : defaultQuestions;

  const currentQuizTitle = activeExam
    ? activeExam.title
    : aiCustomQuiz?.title || (language === 'km' ? 'តេស្តសមត្ថភាពលឿន (Quick Practice Quiz)' : 'Quick Practice Quiz');

  const currentQ = activeQuestions[currentIdx];

  const handleStartExam = (exam: MockExam) => {
    setActiveExam({
      id: exam.id,
      title: language === 'km' ? exam.titleKm : exam.title,
      questions: exam.questions,
      isMock: true,
    });
    setCurrentIdx(0);
    setSelectedOption(null);
    setUserAnswers([]);
    setIsSubmitted(false);
    setQuizFinished(false);
    setScore(0);
  };

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitQuestion = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    const isCorrect = selectedOption === currentQ.correctAnswer;
    if (isCorrect) setScore((prev) => prev + 1);
    setUserAnswers((prev) => [...prev, selectedOption]);
  };

  const handleNextQuestion = () => {
    if (currentIdx < activeQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
      const earnedXP = Math.round((score / activeQuestions.length) * 100);
      onAwardXP(earnedXP);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setUserAnswers([]);
    setIsSubmitted(false);
    setQuizFinished(false);
    setScore(0);
  };

  const handleExitExam = () => {
    setActiveExam(null);
    handleRestartQuiz();
  };

  const handleGenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim() || isGeneratingQuiz) return;
    onGenerateCustomQuizAI(customTopic.trim());
    setActiveExam(null);
    setCustomTopic('');
    setShowAiModal(false);
    handleRestartQuiz();
  };

  // Filtered Mock Exams
  const filteredMockExams = mockExams.filter((exam) => {
    if (trackFilter !== 'all' && exam.track !== trackFilter) return false;
    if (subjectFilter !== 'all' && exam.subject !== subjectFilter) return false;
    return true;
  });

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-indigo-600" />
            <span>{language === 'km' ? 'ការប្រឡងសាកល្បង & តេស្តសមត្ថភាព' : 'Mock Exams & Skill Quizzes'}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {language === 'km'
              ? 'វិញ្ញាសាប្រឡងសាកល្បងបាក់ឌុប បែងចែកតាមផ្នែកវិទ្យាសាស្ត្រពិត និងវិទ្យាសាស្ត្រសង្គម តាមពេលវេលាកំណត់ដោយលោកគ្រូអ្នកគ្រូ'
              : 'Bac II Mock Exams organized by Natural Science & Social Science tracks according to teacher schedule.'}
          </p>
        </div>

        <button
          id="quiz-generate-ai-btn"
          onClick={() => setShowAiModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/20 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{t.generateQuizAI}</span>
        </button>
      </div>

      {/* ACTIVE QUIZ STAGE (if an exam is selected/running) */}
      {activeExam ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6 animate-fade-in relative">
          <button
            onClick={handleExitExam}
            className="absolute top-6 right-6 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            <span>{language === 'km' ? 'ចាកចេញ' : 'Exit Exam'}</span>
          </button>

          {!quizFinished ? (
            <>
              {/* Exam Title & Counter */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 pr-20">
                <div>
                  <span className="text-[10px] uppercase font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {currentQuizTitle}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-500">
                  {t.question} {currentIdx + 1} {t.of} {activeQuestions.length}
                </div>
              </div>

              {/* Question Statement */}
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {language === 'km' ? currentQ?.questionKm || currentQ?.question : currentQ?.question}
                </h3>
              </div>

              {/* Options List */}
              <div className="space-y-3">
                {((language === 'km' ? currentQ?.optionsKm : currentQ?.options) || currentQ?.options || []).map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctAnswer;

                  let btnStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

                  if (isSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-teal-50 border-teal-500 text-teal-900 font-bold';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold ring-2 ring-indigo-500/20';
                  }

                  return (
                    <button
                      key={idx}
                      id={`quiz-option-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isSubmitted}
                      className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />}
                      {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box (when submitted) */}
              {isSubmitted && (
                <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1.5 animate-fade-in">
                  <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>{t.explanation}</span>
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {language === 'km' ? currentQ.explanationKm || currentQ.explanation : currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                {!isSubmitted ? (
                  <button
                    id="quiz-submit-btn"
                    onClick={handleSubmitQuestion}
                    disabled={selectedOption === null}
                    className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs transition-colors shadow-md shadow-indigo-600/20"
                  >
                    {t.submitAnswer}
                  </button>
                ) : (
                  <button
                    id="quiz-next-btn"
                    onClick={handleNextQuestion}
                    className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-indigo-900 text-white font-bold text-xs transition-colors flex items-center gap-2"
                  >
                    <span>{currentIdx < activeQuestions.length - 1 ? 'សំណួរបន្ទាប់ (Next)' : 'មើលពិន្ទុប្រឡង (View Results)'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </>
          ) : (
            /* Quiz Results View */
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center shadow-inner">
                <Trophy className="w-10 h-10 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">{t.scoreResult}</h2>
                <div className="text-4xl font-extrabold text-indigo-600">
                  {score} / {activeQuestions.length}
                </div>
                <p className="text-xs text-slate-500">
                  {language === 'km'
                    ? `អ្នកទទួលបាន +${Math.round((score / activeQuestions.length) * 100)} XP ពិន្ទុសម្រាប់ការប្រឡងនេះ!`
                    : `You earned +${Math.round((score / activeQuestions.length) * 100)} XP points!`}
                </p>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  id="quiz-back-list-btn"
                  onClick={handleExitExam}
                  className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  {language === 'km' ? 'ត្រឡប់ទៅបញ្ជីវិញ្ញាសា' : 'Back to Mock Exams List'}
                </button>
                <button
                  id="quiz-try-again-btn"
                  onClick={handleRestartQuiz}
                  className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.tryAgain}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* MOCK EXAMS LISTING BY TRACKS & SCHEDULE */
        <div className="space-y-6">
          {/* Track Filter Tabs */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-700">{language === 'km' ? 'ជ្រើសរើសផ្នែក៖' : 'Filter Track:'}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="filter-track-all"
                onClick={() => setTrackFilter('all')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${
                  trackFilter === 'all'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {language === 'km' ? 'ទាំងអស់ (All Tracks)' : 'All Tracks'}
              </button>

              <button
                id="filter-track-natural"
                onClick={() => setTrackFilter('natural_science')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  trackFilter === 'natural_science'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-blue-300" />
                <span>{language === 'km' ? '🔬 វិទ្យាសាស្ត្រពិត (Natural Science)' : 'Natural Science'}</span>
              </button>

              <button
                id="filter-track-social"
                onClick={() => setTrackFilter('social_science')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  trackFilter === 'social_science'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                <span>{language === 'km' ? '📚 វិទ្យាសាស្ត្រសង្គម (Social Science)' : 'Social Science'}</span>
              </button>
            </div>
          </div>

          {/* Quick Practice Sample Box */}
          <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 text-[11px] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'តេស្តសមត្ថភាពលឿន ២៤/៧' : 'Quick Diagnostic Quiz'}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {language === 'km' ? 'តេស្តល្បងសមត្ថភាពទូទៅ (Quick Practice Quiz)' : 'General Quick Skill Practice'}
              </h3>
              <p className="text-xs text-indigo-200">
                {language === 'km' ? 'សាកល្បងដោះស្រាយសំណួរទូទៅ ៣ សំណួរដើម្បីទទួលបាន XP ពិន្ទុរង្វាន់' : 'Try 3 quick practice questions to earn XP points immediately.'}
              </p>
            </div>

            <button
              onClick={() => {
                setActiveExam({
                  id: 'quick-practice',
                  title: language === 'km' ? 'តេស្តសមត្ថភាពលឿន' : 'Quick Practice',
                  questions: defaultQuestions,
                  isMock: false,
                });
                handleRestartQuiz();
              }}
              className="py-2.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-all shadow-md shrink-0 flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{language === 'km' ? 'សាកល្បងភ្លាមៗ' : 'Start Quick Quiz'}</span>
            </button>
          </div>

          {/* Mock Exams List */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>
                {language === 'km' 
                  ? 'បញ្ជីវិញ្ញាសាប្រឡងសាកល្បង (តាមពេលវេលាបើកដោយលោកគ្រូអ្នកគ្រូ)' 
                  : 'Scheduled Mock Exams (Opened by Teachers)'}
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMockExams.map((exam) => (
                <div 
                  key={exam.id}
                  className={`bg-white p-5 rounded-3xl border transition-all space-y-4 relative ${
                    exam.isOpen 
                      ? 'border-emerald-200 shadow-sm hover:shadow-md' 
                      : 'border-slate-200/80 bg-slate-50/60 opacity-80'
                  }`}
                >
                  {/* Track & Subject Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      exam.track === 'natural_science' 
                        ? 'bg-blue-50 text-blue-700 border border-blue-200/60' 
                        : 'bg-amber-50 text-amber-700 border border-amber-200/60'
                    }`}>
                      {exam.track === 'natural_science' 
                        ? (language === 'km' ? 'វិទ្យាសាស្ត្រពិត' : 'Natural Science') 
                        : (language === 'km' ? 'វិទ្យាសាស្ត្រសង្គម' : 'Social Science')}
                    </span>

                    {/* Teacher Opening Status Badge */}
                    <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 ${
                      exam.isOpen 
                        ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-300' 
                        : 'bg-amber-500/15 text-amber-800 border border-amber-300'
                    }`}>
                      {exam.isOpen ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{language === 'km' ? 'កំពុងបើកឱ្យប្រឡង' : 'OPEN NOW'}</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3 text-amber-600" />
                          <span>{language === 'km' ? 'មិនទាន់ដល់ម៉ោង' : 'SCHEDULED'}</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Title & Teacher Name */}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {language === 'km' ? exam.titleKm : exam.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {exam.teacherName}
                    </p>
                  </div>

                  {/* Schedule Time set by Teacher */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">
                      {language === 'km' ? 'កាលវិភាគបើកដំណើរការ (Teacher Schedule)' : 'Scheduled Access Time'}
                    </span>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{exam.scheduledTimeKm}</span>
                    </span>
                  </div>

                  {/* Meta info & Action */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium">
                      ⏱ {exam.durationMinutes} នាទី • {exam.questions.length} សំណួរ
                    </span>

                    {exam.isOpen ? (
                      <button
                        onClick={() => handleStartExam(exam)}
                        className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{language === 'km' ? 'ប្រឡងឥឡូវនេះ' : 'Take Exam Now'}</span>
                      </button>
                    ) : (
                      <button
                        disabled
                        className="py-2 px-4 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed flex items-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'រង់ចាំម៉ោងប្រឡង' : 'Waiting for Opening'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Custom Quiz Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>{t.generateQuizAI}</span>
              </h3>
              <button
                onClick={() => setShowAiModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {language === 'km'
                ? 'បញ្ចូលប្រធានបទមេរៀនដែលអ្នកចង់ឱ្យ Gemini AI បង្កើតសំណួរតេស្តសមត្ថភាព'
                : 'Enter any subject or lesson topic for Gemini AI to generate a quiz.'}
            </p>

            <form onSubmit={handleGenerateSubmit} className="space-y-4">
              <div>
                <input
                  id="ai-quiz-topic-input"
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder={t.quizTopicPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
                  required
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAiModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  {language === 'km' ? 'បោះបង់' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isGeneratingQuiz || !customTopic.trim()}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGeneratingQuiz ? 'AI Generating...' : 'Generate Quiz'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

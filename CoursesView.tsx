import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  ArrowLeft,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  Landmark,
  Globe,
  Globe2,
  Compass,
  ShieldCheck,
  BarChart2,
  Languages,
  Layers,
  Award,
  GraduationCap
} from 'lucide-react';
import { Language, Course, Lesson, SubjectCategory, TrackType } from '../types';
import { translations } from '../data/translations';

interface CoursesViewProps {
  language: Language;
  courses: Course[];
  selectedCourseId: string | null;
  onSelectCourse: (id: string | null) => void;
  onToggleLessonCompleted: (courseId: string, lessonId: string) => void;
  onSummarizeLessonAI: (lessonText: string) => void;
  aiSummaryResult: string | null;
  isSummarizing: boolean;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  language,
  courses,
  selectedCourseId,
  onSelectCourse,
  onToggleLessonCompleted,
  onSummarizeLessonAI,
  aiSummaryResult,
  isSummarizing,
}) => {
  const t = translations[language];
  const [selectedTrack, setSelectedTrack] = useState<TrackType>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const categories: { id: string; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: t.allSubjects, icon: <Layers className="w-4 h-4" /> },
    { id: 'math', label: t.catMath, icon: <Calculator className="w-4 h-4" /> },
    { id: 'physics', label: t.catPhysics, icon: <Zap className="w-4 h-4" /> },
    { id: 'chemistry', label: t.catChemistry, icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'biology', label: t.catBiology, icon: <Dna className="w-4 h-4" /> },
    { id: 'khmer', label: t.catKhmer, icon: <BookOpen className="w-4 h-4" /> },
    { id: 'history', label: t.catHistory, icon: <Landmark className="w-4 h-4" /> },
    { id: 'english', label: t.catEnglish, icon: <Languages className="w-4 h-4" /> },
    { id: 'french', label: t.catFrench, icon: <Globe className="w-4 h-4" /> },
    { id: 'moral_civics', label: t.catMoralCivics, icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'earth_science', label: t.catEarthScience, icon: <Globe2 className="w-4 h-4" /> },
    { id: 'geography', label: t.catGeography, icon: <Compass className="w-4 h-4" /> },
  ];

  const filteredCourses = (courses || []).filter((c) => {
    // Filter by Track
    if (selectedTrack !== 'all') {
      if (c.track !== selectedTrack && c.track !== 'both') return false;
    }
    // Filter by Category
    if (selectedCategory !== 'all') {
      if (c.category !== selectedCategory) return false;
    }
    return true;
  });

  const currentCourse = (courses || []).find((c) => c.id === selectedCourseId);

  // If a course is selected, find the active lesson or default to first lesson
  const allCourseLessons = currentCourse?.modules.flatMap((m) => m.lessons) || [];
  const currentLesson = allCourseLessons.find((l) => l.id === activeLessonId) || allCourseLessons[0];

  if (currentCourse) {
    return (
      <div className="space-y-6 pb-12">
        {/* Back Button & Header */}
        <div className="flex items-center gap-3">
          <button
            id="course-back-btn"
            onClick={() => {
              onSelectCourse(null);
              setActiveLessonId(null);
            }}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5 text-xs font-semibold shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'km' ? 'ត្រឡប់ទៅវគ្គសិក្សាទាំងអស់' : 'Back to All Courses'}</span>
          </button>
        </div>

        {/* Course Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-semibold">
                {language === 'km' ? currentCourse.levelKm : currentCourse.level}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
                {currentCourse.track === 'natural_science' 
                  ? (language === 'km' ? 'វិទ្យាសាស្ត្រពិត' : 'Natural Science') 
                  : currentCourse.track === 'social_science' 
                  ? (language === 'km' ? 'វិទ្យាសាស្ត្រសង្គម' : 'Social Science') 
                  : (language === 'km' ? 'វិទ្យាសាស្ត្រពិត & សង្គម' : 'Real & Social Science')}
              </span>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {allCourseLessons.length} {t.lessonsCount}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {language === 'km' ? currentCourse.titleKm : currentCourse.title}
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            {language === 'km' ? currentCourse.descriptionKm : currentCourse.description}
          </p>

          <div className="pt-2">
            <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
              <span>{t.completed}</span>
              <span>{currentCourse.progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${currentCourse.progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Course Layout: Module Sidebar & Lesson Content Reader */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Modules & Lessons Navigator */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider px-2">
              {language === 'km' ? 'មាតិកាវគ្គសិក្សា' : 'Course Curriculum'}
            </h3>

            <div className="space-y-4">
              {currentCourse.modules.map((module) => (
                <div key={module.id} className="space-y-2">
                  <div className="text-xs font-bold text-indigo-900 bg-indigo-50/70 p-2.5 rounded-xl border border-indigo-100">
                    {language === 'km' ? module.titleKm : module.title}
                  </div>

                  <div className="space-y-1 pl-1">
                    {module.lessons.map((lesson) => {
                      const isCurrent = currentLesson?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          id={`lesson-item-${lesson.id}`}
                          onClick={() => setActiveLessonId(lesson.id)}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-all ${
                            isCurrent
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 truncate pr-2">
                            <span onClick={(e) => {
                              e.stopPropagation();
                              onToggleLessonCompleted(currentCourse.id, lesson.id);
                            }}>
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 cursor-pointer ${
                                  lesson.completed
                                    ? 'text-teal-500 fill-teal-500/20'
                                    : 'text-slate-300 hover:text-teal-500'
                                }`}
                              />
                            </span>
                            <span className="truncate">
                              {language === 'km' ? lesson.titleKm : lesson.title}
                            </span>
                          </div>

                          <span className={`text-[10px] shrink-0 ${isCurrent ? 'text-slate-300' : 'text-slate-400'}`}>
                            {lesson.durationMinutes}m
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Active Lesson Content Reader */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
            {currentLesson ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-semibold text-indigo-600">
                      {t.moduleTitle} 1
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">
                      {language === 'km' ? currentLesson.titleKm : currentLesson.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id="lesson-mark-complete-btn"
                      onClick={() => onToggleLessonCompleted(currentCourse.id, currentLesson.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                        currentLesson.completed
                          ? 'bg-teal-50 text-teal-800 border border-teal-200'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{currentLesson.completed ? t.completed : t.markComplete}</span>
                    </button>

                    <button
                      id="lesson-ai-summarize-btn"
                      onClick={() => {
                        const lessonText = `${currentLesson.title}\n${currentLesson.content}`;
                        onSummarizeLessonAI(lessonText);
                      }}
                      disabled={isSummarizing}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>{isSummarizing ? 'AI Summarizing...' : t.summarizeAI}</span>
                    </button>
                  </div>
                </div>

                {/* AI Summary Result Card */}
                {aiSummaryResult && (
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-50 via-indigo-50 to-white border border-purple-200/80 shadow-xs space-y-3">
                    <div className="flex items-center gap-2 text-purple-900 font-bold text-sm">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span>{language === 'km' ? 'សេចក្តីសង្ខេប AI' : 'Gemini AI Lesson Summary'}</span>
                    </div>
                    <div className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
                      {aiSummaryResult}
                    </div>
                  </div>
                )}

                {/* Key Concepts Tags */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t.keyConcepts}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(language === 'km' ? currentLesson.keyConceptsKm : currentLesson.keyConcepts).map((concept, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/70"
                      >
                        #{concept}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body Text / Content */}
                <div className="prose prose-slate max-w-none text-sm leading-relaxed space-y-4 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
                  <div className="whitespace-pre-wrap font-sans text-slate-800">
                    {language === 'km' ? currentLesson.contentKm : currentLesson.content}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm">
                {language === 'km' ? 'សូមជ្រើសរើសមេរៀនដើម្បីចាប់ផ្តើមរៀន' : 'Select a lesson from the left panel to begin.'}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Course Catalog Grid View
  return (
    <div className="space-y-6 pb-12">
      {/* MoEYS Official Curriculum Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.moeysCurriculumBadge}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {language === 'km' 
              ? 'កម្មវិធីសិក្សាថ្នាក់ទី១២ ក្រសួងអប់រំ យុវជន និងកីឡា (BAC II)' 
              : 'Grade 12 MoEYS Official High School Curriculum (BAC II)'}
          </h2>
          <p className="text-xs text-blue-100 max-w-2xl leading-relaxed">
            {language === 'km'
              ? 'បែងចែកច្បាស់លាស់រវាងថ្នាក់វិទ្យាសាស្ត្រពិត និងថ្នាក់វិទ្យាសាស្ត្រសង្គម ដោយផ្តោតលើសៀវភៅគោលថ្នាក់ទី១២ និងវិញ្ញាសាប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។'
              : 'Structured directly according to Ministry Grade 12 textbooks for Natural Science and Social Science tracks to ensure BAC II exam readiness.'}
          </p>
        </div>
      </div>

      {/* Track Selector Tabs (វិទ្យាសាស្ត្រពិត vs វិទ្យាសាស្ត្រសង្គម) */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-2">
        <button
          id="track-tab-all"
          onClick={() => setSelectedTrack('all')}
          className={`flex-1 min-w-[130px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-2 ${
            selectedTrack === 'all'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" />
          <span>{t.trackAll}</span>
        </button>

        <button
          id="track-tab-natural-science"
          onClick={() => setSelectedTrack('natural_science')}
          className={`flex-1 min-w-[150px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-2 ${
            selectedTrack === 'natural_science'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
          }`}
        >
          <Zap className="w-4 h-4 text-cyan-300" />
          <span>{t.trackNaturalScience}</span>
        </button>

        <button
          id="track-tab-social-science"
          onClick={() => setSelectedTrack('social_science')}
          className={`flex-1 min-w-[150px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-2 ${
            selectedTrack === 'social_science'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
              : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700'
          }`}
        >
          <Globe2 className="w-4 h-4 text-amber-300" />
          <span>{t.trackSocialScience}</span>
        </button>
      </div>

      {/* Subject Categories Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`course-category-tab-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-slate-800 text-white shadow-xs'
                : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-44 overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Track Badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 shadow-xs">
                  {course.track === 'natural_science' 
                    ? (language === 'km' ? 'ថ្នាក់វិទ្យាសាស្ត្រពិត' : 'Natural Science Track') 
                    : course.track === 'social_science' 
                    ? (language === 'km' ? 'ថ្នាក់វិទ្យាសាស្ត្រសង្គម' : 'Social Science Track') 
                    : (language === 'km' ? 'ថ្នាក់ទាំងពីរ' : 'Both Tracks')}
                </span>

                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold shadow-xs">
                  {language === 'km' ? course.levelKm : course.level}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-bold text-slate-900 text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                  {language === 'km' ? course.titleKm : course.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {language === 'km' ? course.descriptionKm : course.description}
                </p>

                {course.enrolled && (
                  <div className="pt-2">
                    <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
                      <span>{t.completed}</span>
                      <span>{course.progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${course.progressPercentage}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                id={`course-select-btn-${course.id}`}
                onClick={() => onSelectCourse(course.id)}
                className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  course.enrolled
                    ? 'bg-slate-900 hover:bg-indigo-900 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
                }`}
              >
                <span>{course.enrolled ? t.continueCourse : t.startCourse}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


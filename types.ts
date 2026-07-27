export type Language = 'km' | 'en';

export type TrackType = 'all' | 'natural_science' | 'social_science';

export type SubjectCategory = 
  | 'math' 
  | 'physics' 
  | 'chemistry' 
  | 'biology' 
  | 'khmer' 
  | 'history' 
  | 'english' 
  | 'french' 
  | 'moral_civics' 
  | 'earth_science' 
  | 'geography'
  | 'computer_science';

export interface QuizQuestion {
  id: string;
  question: string;
  questionKm?: string;
  options: string[];
  optionsKm?: string[];
  correctAnswer: number; // 0-based index
  explanation: string;
  explanationKm?: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleKm: string;
  durationMinutes: number;
  completed: boolean;
  content: string; // Markdown or rich formatted string
  contentKm: string;
  keyConcepts: string[];
  keyConceptsKm: string[];
  quizQuestions?: QuizQuestion[];
}

export interface CourseModule {
  id: string;
  title: string;
  titleKm: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  titleKm: string;
  description: string;
  descriptionKm: string;
  category: SubjectCategory;
  track: 'natural_science' | 'social_science' | 'both';
  moeysGrade12?: boolean;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  levelKm: 'កម្រិតដំបូង' | 'កម្រិតមធ្យម' | 'កម្រិតជាន់ខ្ពស់';
  icon: string; // Lucide icon name
  color: string;
  thumbnail: string;
  modules: CourseModule[];
  enrolled: boolean;
  progressPercentage: number;
  rating: number;
  totalStudents: number;
}

export interface Flashcard {
  id: string;
  term: string;
  termKm?: string;
  definition: string;
  definitionKm?: string;
  example?: string;
  exampleKm?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface FlashcardDeck {
  id: string;
  title: string;
  titleKm: string;
  description: string;
  descriptionKm: string;
  category: SubjectCategory;
  cards: Flashcard[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedFollowups?: string[];
}

export interface StudyGoal {
  id: string;
  title: string;
  titleKm: string;
  targetMinutes: number;
  completedMinutes: number;
  isDone: boolean;
  dueDate: string;
}

export interface UserNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
  courseId?: string;
}

export interface UserProfile {
  name: string;
  role: 'student' | 'teacher';
  email?: string;
  teacherSubscription?: {
    plan: 'monthly' | 'yearly' | 'none';
    priceFormatted: string;
    expiresAt: string;
    isActive: boolean;
  };
  xpPoints: number;
  level: number;
  studyStreakDays: number;
  weeklyMinutesSpent: number[]; // 7 days (Mon-Sun)
  completedLessonsCount: number;
  quizzesTakenCount: number;
  averageQuizScore: number;
}

export interface TeacherAssignment {
  id: string;
  title: string;
  titleKm: string;
  subject: SubjectCategory;
  track: 'natural_science' | 'social_science' | 'both';
  dueDate: string;
  description: string;
  descriptionKm: string;
  attachmentName?: string;
  submissionsCount: number;
  maxPoints: number;
  createdDate: string;
}

export interface TeacherSummaryNote {
  id: string;
  title: string;
  titleKm: string;
  subject: SubjectCategory;
  track: 'natural_science' | 'social_science' | 'both';
  summaryText: string;
  summaryTextKm: string;
  uploadedAt: string;
  downloadsCount: number;
}

export interface LiveClassSession {
  id: string;
  title: string;
  titleKm: string;
  teacherName: string;
  subject: SubjectCategory;
  track: 'natural_science' | 'social_science' | 'both';
  scheduledTime: string;
  isLive: boolean;
  viewerCount: number;
  streamUrl?: string;
}

export interface StudentGradeRecord {
  id: string;
  studentName: string;
  avatarUrl?: string;
  gradeClass: string;
  rank: number;
  averageScore: number;
  completedHomeworkPercent: number;
  riskStatus: 'safe' | 'medium' | 'at_risk'; // 'at_risk' = គ្រោះថ្នាក់ក្នុងការធ្លាក់
  riskReasonKm?: string;
  lastActive: string;
}

export interface StudentClassroom {
  id: string;
  className: string;
  subject: SubjectCategory;
  joinCode: string;
  studentsCount: number;
  scheduleTime: string;
}

export interface MoEYSExamPaper {
  id: string;
  title: string;
  titleKm: string;
  subject: SubjectCategory;
  year: number;
  sourceProfessor: string;
  sourceProfessorKm: string;
  description: string;
  descriptionKm: string;
  paperType: 'BAC_II_Draft' | 'Official_Solution' | 'Ministry_Guide';
  downloadUrl: string;
}

export interface MockExam {
  id: string;
  title: string;
  titleKm: string;
  track: 'natural_science' | 'social_science';
  subject: SubjectCategory;
  teacherName: string;
  durationMinutes: number;
  totalQuestions: number;
  isOpen: boolean;
  scheduledTimeKm: string;
  questions: QuizQuestion[];
  createdDate: string;
}


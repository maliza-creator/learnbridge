import { TeacherAssignment, TeacherSummaryNote, LiveClassSession, MoEYSExamPaper } from '../types';

export const initialTeacherAssignments: TeacherAssignment[] = [
  {
    id: 'asgn-1',
    title: 'Grade 12 Calculus: Derivatives & Limit Exercises',
    titleKm: 'លំហាត់អនុវត្ត៖ គណនាលីមីត និងដេរីវេ អនុគមន៍អិចស្ប៉ូណង់ស្យែល (បាក់ឌុប)',
    subject: 'math',
    track: 'natural_science',
    dueDate: '2026-08-05',
    description: 'Solve problems 1 to 15 from MoEYS Chapter 2. Show all step-by-step limit calculations for BAC II exam preparation.',
    descriptionKm: 'ដោះស្រាយលំហាត់លេខ ១ ដល់ ១៥ ក្នុងជំពូកទី២ នៃសៀវភៅគោលក្រសួង។ បង្ហាញពីរបៀបដោះស្រាយលម្អិតសម្រាប់ត្រៀមប្រឡងបាក់ឌុប។',
    attachmentName: 'Math_Grade12_Limit_Sheet_2026.pdf',
    submissionsCount: 42,
    maxPoints: 100,
    createdDate: '2026-07-20',
  },
  {
    id: 'asgn-2',
    title: 'Khmer Literature Essay: Analysis of Tum Teav',
    titleKm: 'តែងសេចក្តី៖ វិភាគតួអង្គទុំ និងទាវ ក្នុងរឿងទុំទាវ',
    subject: 'khmer',
    track: 'both',
    dueDate: '2026-08-10',
    description: 'Write a 3-page literature analysis essay highlighting social conflict during the Longvek period.',
    descriptionKm: 'សរសេរអត្ថបទតែងសេចក្តីយ៉ាងតិច ៣ ទំព័រ វិភាគលើទំនាស់សង្គមក្នុងរឿងទុំទាវ តាមរចនាសម្ព័ន្ធបាក់ឌុប។',
    attachmentName: 'Khmer_Essay_Guide_Grade12.pdf',
    submissionsCount: 38,
    maxPoints: 100,
    createdDate: '2026-07-22',
  },
  {
    id: 'asgn-3',
    title: 'Physics Pendulum & Oscillation Lab Homework',
    titleKm: 'លំហាត់រូបវិទ្យា៖ គណនាខួប T នៃប៉ោលទោល និងលំញ័រ',
    subject: 'physics',
    track: 'natural_science',
    dueDate: '2026-08-12',
    description: 'Calculate period T and angular frequency for 5 oscillating systems given in the textbook.',
    descriptionKm: 'គណនាខួប T និងប្រេកង់កោណ នៃប្រព័ន្ធលំញ័រចំនួន ៥ តាមវិញ្ញាសាគំរូក្រសួង។',
    attachmentName: 'Physics_Oscillation_HW.pdf',
    submissionsCount: 29,
    maxPoints: 50,
    createdDate: '2026-07-25',
  }
];

export const initialTeacherSummaries: TeacherSummaryNote[] = [
  {
    id: 'sum-1',
    title: 'Essential Formulas for Grade 12 Real Science BAC II',
    titleKm: 'កម្រងរូបមន្តសង្ខេបសំខាន់ៗ ថ្នាក់ទី១២ វិទ្យាសាស្ត្រពិត (ត្រៀមប្រឡង)',
    subject: 'math',
    track: 'natural_science',
    summaryText: 'Complete cheat sheet covering Calculus limits, derivatives, integrals, complex numbers, and differential equations.',
    summaryTextKm: 'បណ្តុំរូបមន្តសង្ខេប គណិតវិទ្យា រូបវិទ្យា និងគីមីវិទ្យា សម្រាប់ការរំលឹកមេរៀនរហ័ស មុនប្រឡងបាក់ឌុប។',
    uploadedAt: '2026-07-18',
    downloadsCount: 1540,
  },
  {
    id: 'sum-2',
    title: 'History Timeline: Cambodian Independence to Modern Era',
    titleKm: 'កាលប្បវត្តិប្រវត្តិវិទ្យាខ្មែរ៖ ពីសម័យអាណាព្យាបាល ដល់បច្ចុប្បន្ន',
    subject: 'history',
    track: 'social_science',
    summaryText: 'Summary of major Cambodian historical events, Geneva Accord 1954, and Sangkum Reastr Niyum achievements.',
    summaryTextKm: 'សង្ខេបព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រសំខាន់ៗ ទិវាឯករាជ្យជាតិ ៩ វិច្ឆិកា សន្និសីទហ្សឺណែវ ១៩៥៤ និងសម័យសង្គមរាស្ត្រនិយម។',
    uploadedAt: '2026-07-21',
    downloadsCount: 980,
  },
  {
    id: 'sum-3',
    title: 'Biology DNA & Genetics Quick Summary',
    titleKm: 'មេរៀនសង្ខេបជីវវិទ្យា៖ ADN, ARN និងច្បាប់ម៉ែនដែល',
    subject: 'biology',
    track: 'natural_science',
    summaryText: 'Key mechanisms of protein synthesis, Chargaff rules, and Punnett squares for inheritance calculation.',
    summaryTextKm: 'សង្ខេបចំណុចសំខាន់ៗ ការស្វ័យតម្លើងតង់ ADN ការបកប្រែកូដប្រូតេអ៊ីន និងច្បាប់តំណពូជម៉ែនដែល។',
    uploadedAt: '2026-07-24',
    downloadsCount: 1210,
  }
];

export const initialLiveSessions: LiveClassSession[] = [
  {
    id: 'live-1',
    title: 'Grade 12 BAC II Physics Live Stream: Electricity & Electromagnetism',
    titleKm: 'ឡាយបន្តផ្ទាល់៖ ដោះស្រាយវិញ្ញាសារូបវិទ្យាបាក់ឌុប ជំពូកអគ្គិសនី និងម៉ាញេទិច',
    teacherName: 'លោកគ្រូ ប៊ុនធឿន (គ្រូបង្រៀនរូបវិទ្យាឆ្នើម)',
    subject: 'physics',
    track: 'natural_science',
    scheduledTime: 'Today, 8:00 PM',
    isLive: true,
    viewerCount: 342,
    streamUrl: 'https://www.youtube.com/embed/live_stream_demo'
  },
  {
    id: 'live-2',
    title: 'Grade 12 Khmer Essay Masterclass: Scoring Grade A in BAC II',
    titleKm: 'ថ្នាក់រៀនផ្ទាល់៖ បច្ចេកទេសសរសេរតែងសេចក្តីឱ្យបានពិន្ទុ A ក្នុងប្រឡងបាក់ឌុប',
    teacherName: 'អ្នកគ្រូ សុភា (គ្រូបង្រៀនអក្សរសាស្ត្រខ្មែរ)',
    subject: 'khmer',
    track: 'both',
    scheduledTime: 'Tomorrow, 7:00 PM',
    isLive: false,
    viewerCount: 0,
  },
  {
    id: 'live-3',
    title: 'Social Science Math: Statistics & Standard Deviation Special Review',
    titleKm: 'ឡាយបង្រៀន៖ គណិតវិទ្យាសង្គម គណនាស្ថិតិ វ៉ារ្យ៉ង់ និងគម្លាតស្តង់ដារ',
    teacherName: 'លោកគ្រូ សុខា (គ្រូបង្រៀនគណិតវិទ្យា)',
    subject: 'math',
    track: 'social_science',
    scheduledTime: 'Friday, 6:30 PM',
    isLive: false,
    viewerCount: 0,
  }
];

export const initialMoEYSExamPapers: MoEYSExamPaper[] = [
  {
    id: 'moeys-1',
    title: 'Official 2025 MoEYS BAC II Grade 12 Math Draft & Model Answer Key',
    titleKm: 'វិញ្ញាសាព្រាង និងអត្រាកំណែផ្លូវការ គណិតវិទ្យា បាក់ឌុប (ពីក្រសួងអប់រំ)',
    subject: 'math',
    year: 2025,
    sourceProfessor: 'Prof. Chan Veasna (MoEYS Senior Math Committee)',
    sourceProfessorKm: 'សាស្ត្រាចារ្យ ចាន់ វាសនា (គណៈកម្មការរៀបចំវិញ្ញាសាក្រសួងអប់រំ)',
    description: 'Exclusive draft paper with complete step-by-step solutions verified by senior Ministry examiners.',
    descriptionKm: 'វិញ្ញាសាគំរូពិសេស ព្រមទាំងអត្រាកំណែពិន្ទុម្អិតដែលរៀបចំដោយសាស្ត្រាចារ្យក្រសួងអប់រំផ្ទាល់។',
    paperType: 'BAC_II_Draft',
    downloadUrl: '#',
  },
  {
    id: 'moeys-2',
    title: 'Ministry Official Answer Key: Chemistry & Physics Grade 12',
    titleKm: 'អត្រាកំណែផ្លូវការ គីមីវិទ្យា និងរូបវិទ្យា ថ្នាក់ទី១២ ក្រសួងអប់រំ',
    subject: 'chemistry',
    year: 2025,
    sourceProfessor: 'Prof. Samnang Ly (Ministry Science Expert)',
    sourceProfessorKm: 'សាស្ត្រាចារ្យ លី សំណាង (អ្នកជំនាញផ្នែកវិទ្យាសាស្ត្រក្រសួងអប់រំ)',
    description: 'Official formula grading breakdowns and common error prevention guide for BAC II candidate students.',
    descriptionKm: 'គោលការណ៍ផ្តល់ពិន្ទុផ្លូវការ និងចំណុចប្រុងប្រយ័ត្នដើម្បីចៀសវាងការបាត់បង់ពិន្ទុក្នុងការប្រឡងបាក់ឌុប។',
    paperType: 'Official_Solution',
    downloadUrl: '#',
  },
  {
    id: 'moeys-3',
    title: 'Social Science BAC II Master Guide: History & Moral-Civics',
    titleKm: 'សៀវភៅណែនាំពិសេស វិទ្យាសាស្ត្រសង្គម៖ ប្រវត្តិវិទ្យា និងសីលធម៌-ពលរដ្ឋ',
    subject: 'history',
    year: 2025,
    sourceProfessor: 'Prof. Sovannareach (MoEYS Social Science Dept Head)',
    sourceProfessorKm: 'សាស្ត្រាចារ្យ សុវណ្ណរាជ (ប្រធាននាយកដ្ឋានវិទ្យាសាស្ត្រសង្គម)',
    description: 'Methodology for answering historical timeline questions and essay scoring matrix.',
    descriptionKm: 'បច្ចេកទេសឆ្លើយសំណួរប្រវត្តិវិទ្យា និងកម្រងសំណួរ-ចម្លើយគំរូសីលធម៌-ពលរដ្ឋវិទ្យា។',
    paperType: 'Ministry_Guide',
    downloadUrl: '#',
  }
];

export const initialStudentClassrooms: {
  id: string;
  className: string;
  subject: any;
  joinCode: string;
  studentsCount: number;
  scheduleTime: string;
}[] = [
  {
    id: 'cls-12a',
    className: 'ថ្នាក់ទី១២A១ (វិទ្យាសាស្ត្រពិត - ត្រៀមបាក់ឌុប)',
    subject: 'math',
    joinCode: 'BAC2026-A1',
    studentsCount: 45,
    scheduleTime: 'ចន្ទ - ពុធ - សុក្រ (ម៉ោង ៥:៣០ ល្ងាច)',
  },
  {
    id: 'cls-12b',
    className: 'ថ្នាក់ទី១២B២ (វិទ្យាសាស្ត្រសង្គម - ត្រៀមបាក់ឌុប)',
    subject: 'khmer',
    joinCode: 'BAC2026-B2',
    studentsCount: 38,
    scheduleTime: 'អង្គារ - ព្រហស្បតិ៍ (ម៉ោង ៦:០០ ល្ងាច)',
  },
  {
    id: 'cls-12c',
    className: 'ថ្នាក់រូបវិទ្យាពិសេស (លំហាត់ផ្កាយបី)',
    subject: 'physics',
    joinCode: 'PHYS-PRO-9',
    studentsCount: 30,
    scheduleTime: 'សៅរ៍ - អាទិត្យ (ម៉ោង ៨:០០ ព្រឹក)',
  }
];

export const initialStudentGradeRecords: {
  id: string;
  studentName: string;
  gradeClass: string;
  rank: number;
  averageScore: number;
  completedHomeworkPercent: number;
  riskStatus: 'safe' | 'medium' | 'at_risk';
  riskReasonKm?: string;
  lastActive: string;
}[] = [
  {
    id: 'std-1',
    studentName: 'សុខ មករា',
    gradeClass: '១២A១',
    rank: 1,
    averageScore: 98,
    completedHomeworkPercent: 100,
    riskStatus: 'safe',
    lastActive: '៥ នាទីមុន',
  },
  {
    id: 'std-2',
    studentName: 'ចាន់ ស្រីណុច',
    gradeClass: '១២A១',
    rank: 2,
    averageScore: 94,
    completedHomeworkPercent: 95,
    riskStatus: 'safe',
    lastActive: '២០ នាទីមុន',
  },
  {
    id: 'std-3',
    studentName: 'កែវ វិបុល',
    gradeClass: '១២B២',
    rank: 15,
    averageScore: 72,
    completedHomeworkPercent: 80,
    riskStatus: 'medium',
    riskReasonKm: 'ពិន្ទុតេស្តគណិតវិទ្យាធ្លាក់ចុះ និងខកខានផ្ញើលំហាត់ ១ ដង',
    lastActive: '២ ម៉ោងមុន',
  },
  {
    id: 'std-4',
    studentName: 'ហេង សុវណ្ណារ៉ា',
    gradeClass: '១២A១',
    rank: 38,
    averageScore: 42,
    completedHomeworkPercent: 30,
    riskStatus: 'at_risk',
    riskReasonKm: '⚠️ គ្រោះថ្នាក់ធ្លាក់បាក់ឌុប៖ ខកខានផ្ញើលំហាត់ ៤ លើកជាប់គ្នា និងពិន្ទុមធ្យមភាគក្រោម ៥០%',
    lastActive: '៣ ថ្ងៃមុន',
  },
  {
    id: 'std-5',
    studentName: 'ឡុង រតនា',
    gradeClass: '១២B២',
    rank: 41,
    averageScore: 38,
    completedHomeworkPercent: 25,
    riskStatus: 'at_risk',
    riskReasonKm: '⚠️ គ្រោះថ្នាក់ធ្លាក់បាក់ឌុប៖ ពិន្ទុតេស្តរូបវិទ្យានិងគណិតវិទ្យាទាបខ្លាំង ខកខានចូលរៀនឡាយ',
    lastActive: '៥ ថ្ងៃមុន',
  }
];


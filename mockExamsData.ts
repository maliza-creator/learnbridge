import { MockExam } from '../types';

export const initialMockExams: MockExam[] = [
  // 1. Natural Science - Math
  {
    id: 'mock-math-1',
    title: 'BAC II Math Mock Exam - Natural Science',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង គណិតវិទ្យា (ថ្នាក់វិទ្យាសាស្ត្រពិត)',
    track: 'natural_science',
    subject: 'math',
    teacherName: 'លោកគ្រូ សុខ វិបុល (គ្រូបង្រៀនថ្នាក់បាក់ឌុប)',
    durationMinutes: 90,
    totalQuestions: 4,
    isOpen: true,
    scheduledTimeKm: 'កំពុងបើកដំណើរការ (ថ្ងៃនេះ ម៉ោង ៧:០០ ព្រឹក - ៩:០០ យប់)',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-m1',
        question: 'What is the limit lim(x->0) (sin x / x)?',
        questionKm: 'គណនាលីមីត lim(x->0) (sin x / x) ៖',
        options: ['0', '1', '∞', 'Undefined'],
        optionsKm: ['0', '1', 'អនន្ត (∞)', 'មិនកំណត់'],
        correctAnswer: 1,
        explanation: 'Standard trigonometric limit: lim(x->0) (sin x / x) = 1.',
        explanationKm: 'លីមីតត្រីកោណមាត្រគ្រឹះ៖ lim(x->0) (sin x / x) = 1។'
      },
      {
        id: 'q-m2',
        question: 'What is the derivative of f(x) = e^(2x)?',
        questionKm: 'រកដេរីវេនៃអនុគមន៍ f(x) = e^(2x) ៖',
        options: ['e^(2x)', '2e^(2x)', '2e^x', 'x e^(2x)'],
        optionsKm: ['e^(2x)', '2e^(2x)', '2e^x', 'x e^(2x)'],
        correctAnswer: 1,
        explanation: 'Derivative of e^(u) is u` * e^(u). Here u = 2x, u` = 2, so derivative is 2e^(2x).',
        explanationKm: 'រូបមន្តដេរីវេ (e^u)` = u` · e^u ។ ចំពោះ u = 2x នោះ u` = 2 ដូចនេះ f`(x) = 2e^(2x)។'
      },
      {
        id: 'q-m3',
        question: 'Solve equation z² + 4 = 0 in complex numbers domain (C):',
        questionKm: 'ដោះស្រាយសមីការ z² + 4 = 0 ក្នុងសំណុំចំនួនកុំផ្លិច (C) ៖',
        options: ['z = ±2', 'z = ±2i', 'z = ±4i', 'z = ±i'],
        optionsKm: ['z = ±2', 'z = ±2i', 'z = ±4i', 'z = ±i'],
        correctAnswer: 1,
        explanation: 'z² = -4 = 4i², so z = ±2i.',
        explanationKm: 'z² = -4 ⇔ z² = (2i)² នាំឱ្យ z = ±2i ក្នុងសំណុំចំនួនកុំផ្លិច C។'
      },
      {
        id: 'q-m4',
        question: 'Calculate integral ∫ (2x + 1) dx:',
        questionKm: 'គណនាអាំងតេក្រាល ∫ (2x + 1) dx ៖',
        options: ['x² + x + C', '2x² + x + C', 'x² + C', 'x³ + x + C'],
        optionsKm: ['x² + x + C', '2x² + x + C', 'x² + C', 'x³ + x + C'],
        correctAnswer: 0,
        explanation: 'Integral of 2x is x², integral of 1 is x, so ∫ (2x + 1) dx = x² + x + C.',
        explanationKm: 'ព្រីមីទីវនៃ 2x គឺ x² និងព្រីមីទីវនៃ 1 គឺ x ដូចនេះ អាំងតេក្រាលគឺ x² + x + C។'
      }
    ]
  },

  // 2. Natural Science - Physics
  {
    id: 'mock-phys-1',
    title: 'BAC II Physics Mock Exam - Oscillations & Waves',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង រូបវិទ្យា (ប៉ោលទោល & រលក)',
    track: 'natural_science',
    subject: 'physics',
    teacherName: 'លោកគ្រូ ប៊ុនធឿន (សាស្ត្រាចារ្យរូបវិទ្យា)',
    durationMinutes: 75,
    totalQuestions: 3,
    isOpen: true,
    scheduledTimeKm: 'កំពុងបើកដំណើរការ (ចន្ទ-សុក្រ ម៉ោង ៦:០០ ល្ងាច)',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-p1',
        question: 'Formula for period T of a simple pendulum:',
        questionKm: 'រូបមន្តគណនាខួប T នៃប៉ោលទោលគឺ៖',
        options: ['T = 2π √(l/g)', 'T = 2π √(g/l)', 'T = 2π √(m/k)', 'T = 2π √(k/m)'],
        optionsKm: ['T = 2π √(l/g)', 'T = 2π √(g/l)', 'T = 2π √(m/k)', 'T = 2π √(k/m)'],
        correctAnswer: 0,
        explanation: 'Period T = 2π √(l/g) depends on length l and gravity g.',
        explanationKm: 'ខួប T នៃប៉ោលទោលគណនាតាម T = 2π √(l/g) ដែល l ជាប្រវែងប៉ោល និង g ជាសំទុះទាញដី។'
      },
      {
        id: 'q-p2',
        question: 'What is the relationship between frequency (f) and period (T)?',
        questionKm: 'តើទំនាក់ទំនងរវាងប្រេកង់ (f) និងខួប (T) ស្មើនឹងប៉ុន្មាន?',
        options: ['f = 1/T', 'f = T²', 'f = 2π T', 'f = T/2'],
        optionsKm: ['f = 1/T', 'f = T²', 'f = 2π T', 'f = T/2'],
        correctAnswer: 0,
        explanation: 'Frequency f = 1/T.',
        explanationKm: 'ប្រេកង់ f ជាចំនួនជុំក្នុងមួយវិនាទី ស្មើនឹង f = 1/T។'
      },
      {
        id: 'q-p3',
        question: 'Standard unit of Electric Current (I) in SI system:',
        questionKm: 'ខ្នាតអន្តរជាតិ (SI) នៃចរន្តអគ្គិសនី (I) គឺ៖',
        options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'],
        optionsKm: ['វ៉ុល (V)', 'អំពែ (A)', 'អូម (Ω)', 'វ៉ាត់ (W)'],
        correctAnswer: 1,
        explanation: 'Electric current is measured in Amperes (A).',
        explanationKm: 'ចរន្តអគ្គិសនីវាស់ជាខ្នាត អំពែ (A)។'
      }
    ]
  },

  // 3. Natural Science - Chemistry (Scheduled opening time)
  {
    id: 'mock-chem-1',
    title: 'BAC II Chemistry Mock Exam - Acids & Bases',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង គីមីវិទ្យា (អាស៊ីត-បាស & សរីរាង្គ)',
    track: 'natural_science',
    subject: 'chemistry',
    teacherName: 'អ្នកគ្រូ ចាន់ថន (គ្រូគីមីវិទ្យា)',
    durationMinutes: 60,
    totalQuestions: 3,
    isOpen: false,
    scheduledTimeKm: 'គ្រោងបើកដំណើរការ៖ ថ្ងៃសៅរ៍ ចុងសប្តាហ៍ ម៉ោង ៨:០០ ព្រឹក',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-c1',
        question: 'What is the pH value of a neutral solution at 25°C?',
        questionKm: 'តើតម្លៃ pH នៃសូលុយស្យុងណឺតនៅសីតុណ្ហភាព 25°C ស្មើនឹងប៉ុន្មាន?',
        options: ['pH = 0', 'pH = 7', 'pH = 14', 'pH = 1'],
        optionsKm: ['pH = 0', 'pH = 7', 'pH = 14', 'pH = 1'],
        correctAnswer: 1,
        explanation: 'Neutral solution has pH = 7.',
        explanationKm: 'សូលុយស្យុងណឺតមានតម្លៃ pH = 7 គត់។'
      },
      {
        id: 'q-c2',
        question: 'General formula of Alkanes:',
        questionKm: 'រូបមន្តទូទៅនៃអាល់កាន (Alkane) គឺ៖',
        options: ['CnH2n+2', 'CnH2n', 'CnH2n-2', 'CnH2n+1OH'],
        optionsKm: ['CnH2n+2', 'CnH2n', 'CnH2n-2', 'CnH2n+1OH'],
        correctAnswer: 0,
        explanation: 'Alkanes formula is CnH2n+2.',
        explanationKm: 'អាល់កានជាអ៊ីដ្រូកាបួរឆ្អែតមានរូបមន្តទូទៅ CnH2n+2។'
      },
      {
        id: 'q-c3',
        question: 'What type of chemical reaction is NaOH + HCl -> NaCl + H2O?',
        questionKm: 'តើប្រកិកម្ម NaOH + HCl -> NaCl + H2O ជាប្រតិកម្មអ្វី?',
        options: ['Combustion', 'Neutralization', 'Oxidation', 'Polymerization'],
        optionsKm: ['ប្រតិកម្មឆេះ', 'ប្រតិកម្មស្វ័យបន្សាប (Neutralization)', 'ប្រតិកម្មអុកស៊ីតកម្ម', 'ប្រតិកម្មប៉ូលីមែរ'],
        correctAnswer: 1,
        explanation: 'Acid + Base -> Salt + Water is Neutralization.',
        explanationKm: 'អន្តរកម្មរវាងអាស៊ីតនិងបាសបង្កើតបានអំបិលនិងទឹក ហៅថា ប្រតិកម្មបន្សាប។'
      }
    ]
  },

  // 4. Social Science - Khmer Literature
  {
    id: 'mock-khmer-1',
    title: 'BAC II Khmer Mock Exam - Social Science Track',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង អក្សរសាស្ត្រខ្មែរ (ថ្នាក់វិទ្យាសាស្ត្រសង្គម)',
    track: 'social_science',
    subject: 'khmer',
    teacherName: 'លោកគ្រូ សុវណ្ណារ៉ា (សាស្ត្រាចារ្យអក្សរសាស្ត្រ)',
    durationMinutes: 90,
    totalQuestions: 3,
    isOpen: true,
    scheduledTimeKm: 'កំពុងបើកដំណើរការ (ថ្ងៃនេះ ម៉ោង ៨:០០ ព្រឹក)',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-k1',
        question: 'Who wrote the famous novel "Kolab Pailin"?',
        questionKm: 'តើនរណាជាអ្នកនិពន្ធប្រលោមលោក "កុលាបប៉ៃលិន"?',
        options: ['Nhok Thaem', 'Rim Kin', 'Noum Hach', 'Soth Polin'],
        optionsKm: ['ញ៉ុក ថែម', 'រឹម គីន', 'ញ៉ុក ថែម / ញ៉ុក ថែម', 'ញ៉ុក ថែម (Nhok Thaem)'],
        correctAnswer: 0,
        explanation: 'Kolab Pailin was authored by Nhok Thaem in 1936.',
        explanationKm: 'រឿង កុលាបប៉ៃលិន ជាស្នាដៃនិពន្ធរបស់លោក ញ៉ុក ថែម ក្នុងឆ្នាំ ១៩៣៦។'
      },
      {
        id: 'q-k2',
        question: 'What is the primary theme of "Tum Teav" story?',
        questionKm: 'តើប្រធានរឿងចម្បងនៃរឿង "ទុំទាវ" គឺនិយាយអំពីអ្វី?',
        options: ['Tragic love & forced marriage', 'War and conquest', 'Business and trade', 'Farming life'],
        optionsKm: ['សេចក្តីស្នេហាសោកសៅ និងការបង្ខិតបង្ខំរៀបការ', 'សង្គ្រាមនិងការដណ្តើមទឹកដី', 'ពាណិជ្ជកម្ម', 'ជីវិតកសិករ'],
        correctAnswer: 0,
        explanation: 'Tum Teav highlights tragic love restricted by traditional forced marriage norms.',
        explanationKm: 'រឿងទុំទាវឆ្លុះបញ្ចាំងពីស្នេហាសោកសៅរវាងទុំនិងទាវ និងការរំលោភសិទ្ធិសេរីភាពស្នេហាពីសំណាក់ម្តាយទាវ។'
      },
      {
        id: 'q-k3',
        question: 'In Khmer grammar, what is "គុណនាម" (Adjective)?',
        questionKm: 'ក្នុងវចនានុក្រមនិងវេយ្យាករណ៍ខ្មែរ តើ "គុណនាម" ជាអ្វី?',
        options: ['Word describing noun qualities', 'Action verb', 'Pronoun', 'Preposition'],
        optionsKm: ['ពាក្យសម្រាប់បញ្ជាក់លក្ខណៈឱ្យនាម', 'ពាក្យសម្តែងសកម្មភាព', 'សព្វនាម', 'ធៀបបទ'],
        correctAnswer: 0,
        explanation: 'Adjective modifies and describes nouns.',
        explanationKm: 'គុណនាម គឺជាថ្នាក់ពាក្យដែលប្រើប្រាស់សម្រាប់បញ្ជាក់លក្ខណៈ ទំហំ ឬពណ៌ ឱ្យនាម។'
      }
    ]
  },

  // 5. Social Science - History
  {
    id: 'mock-hist-1',
    title: 'BAC II History Mock Exam - Angkorian & Modern Era',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង ប្រវត្តិវិទ្យា (សម័យអង្គរ & កម្ពុជាទំនើប)',
    track: 'social_science',
    subject: 'history',
    teacherName: 'លោកគ្រូ សម្បត្តិ (គ្រូប្រវត្តិវិទ្យា)',
    durationMinutes: 75,
    totalQuestions: 3,
    isOpen: true,
    scheduledTimeKm: 'កំពុងបើកដំណើរការ (ម៉ោង ៦:៣០ ល្ងាច)',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-h1',
        question: 'When was Jayavarman VII crowned as King of Angkor?',
        questionKm: 'តើព្រះបាទជ័យវរ្ម័នទី៧ ឡើងគ្រងរាជ្យនៅឆ្នាំណា?',
        options: ['1181 AD', '1113 AD', '802 AD', '1431 AD'],
        optionsKm: ['គ.ស ១១៨១', 'គ.ស ១១១៣', 'គ.ស ៨០២', 'គ.ស ១៤៣១'],
        correctAnswer: 0,
        explanation: 'Jayavarman VII was crowned in 1181 AD and built Bayon temple.',
        explanationKm: 'ព្រះបាទជ័យវរ្ម័នទី៧ ឡើងគ្រងរាជ្យនៅឆ្នាំ ១១៨១ នៃគ.ស ហើយបានកសាងប្រាសាទបាយ័ន និងអង្គរធំ។'
      },
      {
        id: 'q-h2',
        question: 'When did Cambodia gain full Independence from France?',
        questionKm: 'តើប្រទេសកម្ពុជាទទួលបានឯករាជ្យបរិបូរណ៍ពីបារាំងនៅថ្ងៃខែឆ្នាំណា?',
        options: ['November 9, 1953', 'January 7, 1979', 'October 23, 1991', 'April 17, 1975'],
        optionsKm: ['៩ វិច្ឆិកា ១៩៥៣', '៧ មករា ១៩៧៩', '២៣ តុលា ១៩៩១', '១៧ មេសា ១៩៧៥'],
        correctAnswer: 0,
        explanation: 'Cambodia achieved national independence on November 9, 1953 under King Norodom Sihanouk.',
        explanationKm: 'ព្រះរាជាណាចក្រកម្ពុជាទទួលបានឯករាជ្យបរិបូរណ៍នៅថ្ងៃទី ៩ វិច្ឆិកា ១៩៥៣ ក្រោមព្រះរាជបូជនីយកិច្ចព្រះបាទនរោត្តម សីហនុ។'
      },
      {
        id: 'q-h3',
        question: 'When was the Paris Peace Agreement signed?',
        questionKm: 'តើកិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅឆ្នាំណា?',
        options: ['October 23, 1991', 'November 9, 1953', 'January 7, 1979', 'December 2, 1998'],
        optionsKm: ['២៣ តុលា ១៩៩១', '៩ វិច្ឆិកា ១៩៥៣', '៧ មករា ១៩៧៩', '២ ធ្នូ ១៩៩៨'],
        correctAnswer: 0,
        explanation: 'Signed on October 23, 1991 for Cambodian peace settlement.',
        explanationKm: 'កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅថ្ងៃទី ២៣ តុលា ១៩៩១។'
      }
    ]
  },

  // 6. Social Science - Geography (Scheduled opening time)
  {
    id: 'mock-geo-1',
    title: 'BAC II Geography Mock Exam - Demographics & Economy',
    titleKm: 'វិញ្ញាសាប្រឡងសាកល្បង ភូមិវិទ្យា (ប្រជាសាស្ត្រ & សេដ្ឋកិច្ច)',
    track: 'social_science',
    subject: 'history', // categorized under social humanities
    teacherName: 'អ្នកគ្រូ សោភា (គ្រូភូមិវិទ្យា)',
    durationMinutes: 60,
    totalQuestions: 2,
    isOpen: false,
    scheduledTimeKm: 'គ្រោងបើកដំណើរការ៖ ថ្ងៃអាទិត្យ ម៉ោង ២:០០ រសៀល',
    createdDate: '2026-07-26',
    questions: [
      {
        id: 'q-g1',
        question: 'What is the main agricultural export crop of Cambodia?',
        questionKm: 'តើដំណាំកសិកម្មនាំចេញសំខាន់ជាងគេមួយរបស់កម្ពុជាគឺអ្វី?',
        options: ['Rice / Paddy', 'Wheat', 'Barley', 'Grapes'],
        optionsKm: ['ស្រូវ / អង្ករ', 'ស្រូវសាឡី', 'បារលី', 'ទំពាំងបាយជូរ'],
        correctAnswer: 0,
        explanation: 'Rice is the staple crop and major agricultural export of Cambodia.',
        explanationKm: 'ស្រូវនិងអង្ករជាដំណាំស្បៀង និងជាផលិតផលកសិកម្មនាំចេញយុទ្ធសាស្ត្ររបស់កម្ពុជា។'
      },
      {
        id: 'q-g2',
        question: 'Which lake is the largest freshwater lake in Southeast Asia located in Cambodia?',
        questionKm: 'តើបឹងទឹកសាបធំជាងគេបង្អស់នៅអាស៊ីអាគ្នេយ៍ដែលស្ថិតនៅក្នុងកម្ពុជាគឺបឹងអ្វី?',
        options: ['Tonle Sap Lake', 'Inle Lake', 'Lake Toba', 'Songkhla Lake'],
        optionsKm: ['បឹងទន្លេសាប', 'បឹងអ៊ីនឡេ', 'បឹងតូបា', 'បឹងសុងខ្លា'],
        correctAnswer: 0,
        explanation: 'Tonle Sap is the largest freshwater lake in SE Asia.',
        explanationKm: 'បឹងទន្លេសាបជាបឹងទឹកសាបធំជាងគេនៅអាស៊ីអាគ្នេយ៍ និងជាប្រភពមច្ឆជាតិដ៏សម្បូរបែប។'
      }
    ]
  }
];

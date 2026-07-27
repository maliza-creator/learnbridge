import { Course } from '../types';

export const mockCourses: Course[] = [
  // 1. MATHEMATICS - NATURAL SCIENCE (គណិតវិទ្យា - វិទ្យាសាស្ត្រពិត)
  {
    id: 'course-math-12-real',
    title: 'Grade 12 Mathematics (Natural Science Track)',
    titleKm: 'គណិតវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត)',
    description: 'Calculus, limits, complex numbers, integrals, and differential equations based on MoEYS Grade 12 textbook.',
    descriptionKm: 'សិក្សាលម្អិតអំពីលីមីត ដេរីវេ អាំងតេក្រាល ចំនួនកុំផ្លិច និងសមីការឌីផេរ៉ង់ស្យែល តាមសៀវភៅគោលក្រសួងអប់រំ។',
    category: 'math',
    track: 'natural_science',
    moeysGrade12: true,
    level: 'Advanced',
    levelKm: 'កម្រិតជាន់ខ្ពស់',
    icon: 'Calculator',
    color: 'from-blue-600 to-indigo-700',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 65,
    rating: 4.95,
    totalStudents: 3420,
    modules: [
      {
        id: 'm-math-1',
        title: 'Module 1: Limits & Continuity of Functions',
        titleKm: 'ជំពូក១៖ លីមីត និងភាពជាប់នៃអនុគមន៍',
        lessons: [
          {
            id: 'l-math-1',
            title: 'Indeterminate Forms 0/0 and ∞/∞',
            titleKm: 'ទម្រង់មិនកំណត់ 0/0 និង ∞/∞',
            durationMinutes: 20,
            completed: true,
            content: `
### MoEYS Grade 12 Calculus: Indeterminate Forms

In Grade 12 Mathematics (Natural Science), calculating limits often yields indeterminate forms like $\\left[\\frac{0}{0}\\right]$ or $\\left[\\frac{\\infty}{\\infty}\\right]$.

#### Key Techniques:
1. **Factoring Polynomials**: Factor numerator and denominator to simplify terms like $(x - a)$.
2. **Conjugate Method**: Multiply by the conjugate when square roots $\\sqrt{A} - \\sqrt{B}$ appear.
3. **Trigonometric Limit Identity**:
   $$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$

#### Formula Summary:
$$\\lim_{x \\to a} \\frac{P(x)}{Q(x)} = \\lim_{x \\to a} \\frac{(x - a) P_1(x)}{(x - a) Q_1(x)}$$
            `,
            contentKm: `
### គណិតវិទ្យាថ្នាក់ទី១២៖ ទម្រង់មិនកំណត់លីមីត

ក្នុងកម្មវិធីសិក្សាថ្នាក់ទី១២ វិទ្យាសាស្ត្រពិត ការគណនាលីមីតជួបប្រទះទម្រង់មិនកំណត់ $\\left[\\frac{0}{0}\\right]$ ឬ $\\left[\\frac{\\infty}{\\infty}\\right]$។

#### វិធីសាស្ត្រដោះស្រាយសំខាន់ៗ៖
១. **បំបែកជាកត្តា**៖ ដាក់ $(x - a)$ ជាកត្តារួមរវាងភាគយក និងភាគបែងដើម្បីសម្រួលចោល។
២. **គុណនឹងកន្សោមឆ្លាស់**៖ ប្រើពេលមានរ៉ាឌីកាល់ $\\sqrt{A} - \\sqrt{B}$។
៣. **រូបមន្តលីមីតត្រីកោណមាត្រ**៖
   $$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$

#### ឧទាហរណ៍៖
គណនា $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$។
            `,
            keyConcepts: ['Limit Indeterminate 0/0', 'Conjugate Rationalization', 'Trigonometric Limits', 'BAC II Formula'],
            keyConceptsKm: ['ទម្រង់មិនកំណត់ 0/0', 'ការគុណកន្សោមឆ្លាស់', 'លីមីតត្រីកោណមាត្រ', 'រូបមន្តប្រឡងបាក់ឌុប'],
            quizQuestions: [
              {
                id: 'q-m1',
                question: 'Calculate lim (x->0) (sin 3x) / x',
                questionKm: 'គណនាលីមីត lim (x->0) (sin 3x) / x',
                options: ['1', '3', '0', '1/3'],
                optionsKm: ['1', '3', '0', '1/3'],
                correctAnswer: 1,
                explanation: 'lim (x->0) (sin 3x)/x = 3 * lim (x->0) (sin 3x)/(3x) = 3 * 1 = 3.',
                explanationKm: 'lim (x->0) (sin 3x)/x = 3 * lim (x->0) (sin 3x)/(3x) = 3 * 1 = 3។'
              }
            ]
          }
        ]
      }
    ]
  },

  // 2. PHYSICS - NATURAL SCIENCE (រូបវិទ្យា)
  {
    id: 'course-physics-12',
    title: 'Grade 12 Physics (Natural Science Track)',
    titleKm: 'រូបវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត)',
    description: 'Electromagnetism, mechanical oscillations, waves, alternating current, and nuclear physics.',
    descriptionKm: 'សិក្សាអំពីអគ្គិសនី ម៉ាញេទិច លំញ័រមេកានិច រលក ចរន្តឆ្លាស់ និងរូបវិទ្យានុយក្លេអ៊ែរ។',
    category: 'physics',
    track: 'natural_science',
    moeysGrade12: true,
    level: 'Advanced',
    levelKm: 'កម្រិតជាន់ខ្ពស់',
    icon: 'Zap',
    color: 'from-purple-600 to-indigo-700',
    thumbnail: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 40,
    rating: 4.9,
    totalStudents: 2890,
    modules: [
      {
        id: 'm-phys-1',
        title: 'Module 1: Mechanical Oscillations & Pendulums',
        titleKm: 'ជំពូក១៖ លំញ័រមេកានិច និងប៉ោល',
        lessons: [
          {
            id: 'l-phys-1',
            title: 'Simple Pendulum Equations & Period T',
            titleKm: 'សមីការប៉ោលទោល និងខួប T',
            durationMinutes: 25,
            completed: true,
            content: `
### Simple Pendulum Period Formula

The period $T$ of a simple pendulum with length $L$ under acceleration due to gravity $g$ is:
$$T = 2\\pi \\sqrt{\\frac{L}{g}}$$

#### Frequency Formula:
$$f = \\frac{1}{T} = \\frac{1}{2\\pi} \\sqrt{\\frac{g}{L}}$$

#### Angular Frequency:
$$\\omega = \\sqrt{\\frac{g}{L}}$$
            `,
            contentKm: `
### រូបមន្តខួបប៉ោលទោល

ខួប $T$ នៃប៉ោលទោលដែលមានប្រវែងប្រឡោះ $L$ និងសំទុះទាញយក $g$ គណនាដោយ៖
$$T = 2\\pi \\sqrt{\\frac{L}{g}}$$

#### ប្រេកង់ $f$៖
$$f = \\frac{1}{T} = \\frac{1}{2\\pi} \\sqrt{\\frac{g}{L}}$$

#### ប្រេកង់កោណ $\\omega$៖
$$\\omega = \\sqrt{\\frac{g}{L}}$$
            `,
            keyConcepts: ['Pendulum Period T', 'Gravity g = 9.8m/s²', 'Angular Frequency ω', 'BAC II Physics'],
            keyConceptsKm: ['ខួប T នៃប៉ោល', 'សំទុះ g = 9.8m/s²', 'ប្រេកង់កោណ ω', 'រូបវិទ្យាបាក់ឌុប']
          }
        ]
      }
    ]
  },

  // 3. CHEMISTRY - NATURAL SCIENCE (គីមីវិទ្យា)
  {
    id: 'course-chemistry-12',
    title: 'Grade 12 Chemistry (Natural Science Track)',
    titleKm: 'គីមីវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត)',
    description: 'Reaction kinetics, chemical equilibrium, acid-base reactions, pH calculations, and organic chemistry.',
    descriptionKm: 'ល្បឿនប្រតិកម្មគីមី លំនឹងគីមី អាស៊ីត-បាស ការគណនា pH និងគីមីវិទ្យាសរីរាង្គ។',
    category: 'chemistry',
    track: 'natural_science',
    moeysGrade12: true,
    level: 'Advanced',
    levelKm: 'កម្រិតជាន់ខ្ពស់',
    icon: 'FlaskConical',
    color: 'from-emerald-600 to-teal-700',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.88,
    totalStudents: 2750,
    modules: [
      {
        id: 'm-chem-1',
        title: 'Module 1: Acid-Base Equilibrium & pH',
        titleKm: 'ជំពូក១៖ លំនឹងអាស៊ីត-បាស និង pH',
        lessons: [
          {
            id: 'l-chem-1',
            title: 'pH Calculation Formulas for Strong & Weak Acids',
            titleKm: 'រូបមន្តគណនា pH សម្រាប់អាស៊ីតខ្លាំង និងអាស៊ីតខ្សោយ',
            durationMinutes: 22,
            completed: false,
            content: `
### Key pH Formulas in MoEYS Chemistry

1. **Definition of pH**:
   $$\\text{pH} = -\\log[H_3O^+]$$
2. **Ion Product of Water at 25°C**:
   $$K_w = [H_3O^+][OH^-] = 1.0 \\times 10^{-14}$$
3. **Strong Acid pH**:
   $$\\text{pH} = -\\log C_a$$
4. **Weak Acid pH**:
   $$\\text{pH} = \\frac{1}{2} (pK_a - \\log C_a)$$
            `,
            contentKm: `
### រូបមន្ត pH សំខាន់ៗក្នុងគីមីវិទ្យាថ្នាក់ទី១២

១. **និយមន័យ pH**៖
   $$\\text{pH} = -\\log[H_3O^+]$$
២. **ផលគុណអ៊ីយ៉ុងនៃទឹកនៅ 25°C**៖
   $$K_w = [H_3O^+][OH^-] = 1.0 \\times 10^{-14}$$
៣. **pH អាស៊ីតខ្លាំង**៖
   $$\\text{pH} = -\\log C_a$$
៤. **pH អាស៊ីតខ្សោយ**៖
   $$\\text{pH} = \\frac{1}{2} (pK_a - \\log C_a)$$
            `,
            keyConcepts: ['pH Log Formula', 'Kw Water Constant', 'Ka Acid Dissociation', 'Titration'],
            keyConceptsKm: ['រូបមន្ត pH', 'ថេរទឹក Kw', 'ថេរអាស៊ីត Ka', 'អត្រាកម្មអាស៊ីត-បាស']
          }
        ]
      }
    ]
  },

  // 4. BIOLOGY - NATURAL SCIENCE (ជីវវិទ្យា)
  {
    id: 'course-biology-12',
    title: 'Grade 12 Biology (Natural Science Track)',
    titleKm: 'ជីវវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត)',
    description: 'Genetics, DNA structure, RNA transcription, protein synthesis, and Mendel laws of inheritance.',
    descriptionKm: 'សិក្សាអំពីពន្ធុវិទ្យា រចនាសម្ព័ន្ធ ADN សំយោគប្រូតេអ៊ីន ក្រូម៉ូសូម និងច្បាប់ម៉ែនដែល។',
    category: 'biology',
    track: 'natural_science',
    moeysGrade12: true,
    level: 'Advanced',
    levelKm: 'កម្រិតជាន់ខ្ពស់',
    icon: 'Dna',
    color: 'from-green-600 to-emerald-800',
    thumbnail: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.92,
    totalStudents: 2600,
    modules: [
      {
        id: 'm-bio-1',
        title: 'Module 1: DNA Replication & Protein Synthesis',
        titleKm: 'ជំពូក១៖ ការស្វ័យតម្លើងតង់ ADN និងការសំយោគប្រូតេអ៊ីន',
        lessons: [
          {
            id: 'l-bio-1',
            title: 'Nucleotide Base Pairing & Chargaff Rule',
            titleKm: 'ការផ្គុំបាសអាសូត និងច្បាប់ Chargaff',
            durationMinutes: 20,
            completed: false,
            content: `
### DNA Base Pairing Rules

- **Adenine (A)** pairs with **Thymine (T)** via 2 Hydrogen bonds: $A = T$
- **Guanine (G)** pairs with **Cytosine (C)** via 3 Hydrogen bonds: $G \\equiv C$

#### Chargaff Rule Formula:
$$\\%A = \\%T, \\quad \\%G = \\%C$$
$$\\text{Total Nucleotides } N = 2A + 2G = 2T + 2C$$
            `,
            contentKm: `
### គោលការណ៍ផ្គុំបាសអាសូត ADN

- **អាដេនីន (A)** ផ្គុំជាមួយ **ទីមីន (T)** ដោយសម្ព័ន្ធអ៊ីដ្រូសែន ២៖ $A = T$
- **ក្វានីន (G)** ផ្គុំជាមួយ **ស៊ីតូស៊ីន (C)** ដោយសម្ព័ន្ធអ៊ីដ្រូសែន ៣៖ $G \\equiv C$

#### ច្បាប់ Chargaff៖
$$\\%A = \\%T, \\quad \\%G = \\%C$$
$$\\text{ចំនួននុយក្លេអូទីតសរុប } N = 2A + 2G = 2T + 2C$$
            `,
            keyConcepts: ['DNA Double Helix', 'Hydrogen Bonds', 'Chargaff Rule', 'Protein Translation'],
            keyConceptsKm: ['ទម្រង់ស្ពីរ៉ាល់ឌុប ADN', 'សម្ព័ន្ធអ៊ីដ្រូសែន', 'ច្បាប់ Chargaff', 'ការបកប្រែកូដប្រូតេអ៊ីន']
          }
        ]
      }
    ]
  },

  // 5. KHMER LITERATURE - BOTH TRACKS (ភាសាខ្មែរ)
  {
    id: 'course-khmer-12',
    title: 'Grade 12 Khmer Literature & Essay Writing',
    titleKm: 'ភាសាខ្មែរ ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត & សង្គម)',
    description: 'Master Grade 12 literary masterpieces (Tum Teav, Kolab Pailin), rhetoric, and national exam essay structures.',
    descriptionKm: 'សិក្សាអក្សរសិល្ប៍ថ្នាក់ទី១២ (រឿងទុំទាវ កុលាបប៉ៃលិន) វិធីសាស្ត្រតែងសេចក្តី និងវិចារណកថាប្រឡងបាក់ឌុប។',
    category: 'khmer',
    track: 'both',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'BookOpen',
    color: 'from-amber-600 to-rose-700',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 50,
    rating: 4.96,
    totalStudents: 4120,
    modules: [
      {
        id: 'm-khmer-1',
        title: 'Module 1: MoEYS BAC II Essay Writing Structure',
        titleKm: 'ជំពូក១៖ រចនាសម្ព័ន្ធតែងសេចក្តីប្រឡងបាក់ឌុប',
        lessons: [
          {
            id: 'l-khmer-1',
            title: '3 Main Parts of BAC II Khmer Essay',
            titleKm: 'ផ្នែកទាំង៣ នៃអត្ថបទតែងសេចក្តី',
            durationMinutes: 25,
            completed: true,
            content: `
### Standard Essay Structure (MoEYS Standard)

1. **Introduction (ផ្តើមសេចក្តី)**:
   - Topic Context (លំនាំបញ្ហា)
   - Quotation / Thesis Statement (ចោទបញ្ហា)
   - Guiding Question (ទិសដៅដោះស្រាយ)
2. **Body (តួសេចក្តី)**:
   - Explanation of key terms (ពន្យល់ពាក្យសំខាន់)
   - Arguments & Quotes (ស្រាយបញ្ហា និងលើកភ័ស្តុតាងអក្សរសិល្ប៍)
3. **Conclusion (បញ្ចប់សេចក្តី)**:
   - Summary of arguments (វាយតម្លៃប្រធាន)
   - Personal reflections (មតិផ្ទាល់ខ្លួន)
            `,
            contentKm: `
### រចនាសម្ព័ន្ធតែងសេចក្តីស្តង់ដារក្រសួងអប់រំ

១. **ផ្តើមសេចក្តី**៖
   - លំនាំបញ្ហា (ទាញភ្ជាប់មកកាន់ប្រធាន)
   - ចោទបញ្ហា (លើកប្រធានបទ ឬសុភាសិតមកដាក់)
   - ទិសដៅដោះស្រាយ (ចោទជាសំណួរនាំមុខ)
២. **តួសេចក្តី**៖
   - ពន្យល់ពាក្យពិបាក និងន័យប្រធាន
   - ស្រាយបញ្ហា ដោយលើកភ័ស្តុតាងអក្សរសិល្ប៍ (ទុំទាវ កុលាបប៉ៃលិន...)
៣. **បញ្ចប់សេចក្តី**៖
   - វាយតម្លៃប្រធាន (សរុបន័យ)
   - មតិ និងការអប់រំផ្ទាល់ខ្លួន
            `,
            keyConcepts: ['Khmer Essay Structure', 'Tum Teav Literature', 'Kolab Pailin', 'Rhetoric'],
            keyConceptsKm: ['រចនាសម្ព័ន្ធតែងសេចក្តី', 'រឿងទុំទាវ', 'រឿងកុលាបប៉ៃលិន', 'កម្រងវោហារ']
          }
        ]
      }
    ]
  },

  // 6. HISTORY - BOTH TRACKS (ប្រវត្តិវិទ្យា)
  {
    id: 'course-history-12',
    title: 'Grade 12 History (Cambodian & World History)',
    titleKm: 'ប្រវត្តិវិទ្យា ថ្នាក់ទី១២ (ប្រវត្តិសាស្ត្រកម្ពុជា & ពិភពលោក)',
    description: 'Angkor civilization heritage, French protectorate, Sangkum Reastr Niyum, Pol Pot regime, and Modern World.',
    descriptionKm: 'សិក្សាប្រវត្តិសាស្ត្រខ្មែរ សម័យអាណាព្យាបាលបារាំង សង្គមរាស្ត្រនិយម លទ្ធិប្រជាធិបតេយ្យ និងសង្គ្រាមត្រជាក់។',
    category: 'history',
    track: 'both',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'Landmark',
    color: 'from-rose-600 to-red-800',
    thumbnail: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 30,
    rating: 4.93,
    totalStudents: 3800,
    modules: [
      {
        id: 'm-hist-1',
        title: 'Module 1: Independence Movement & King Norodom Sihanouk',
        titleKm: 'ជំពូក១៖ ចលនាទាមទារឯករាជ្យ និងព្រះមហាវីរក្សត្រ នរោត្តម សីហនុ',
        lessons: [
          {
            id: 'l-hist-1',
            title: 'Royal Crusade for Independence (9 Nov 1953)',
            titleKm: 'ព្រះរាជបូជនីយកិច្ចទាមទារឯករាជ្យ (៩ វិច្ឆិកា ១៩៥៣)',
            durationMinutes: 20,
            completed: true,
            content: `
### Cambodian Independence from France

In 1953, King Norodom Sihanouk led the historic **Royal Crusade for Independence**, successfully securing full sovereignty from France on **November 9, 1953**.

#### Key Milestones:
1. **Geneva Accord (1954)**: International recognition of Cambodian neutrality and independence.
2. **Sangkum Reastr Niyum Era**: Rapid economic, cultural, and educational modernization.
            `,
            contentKm: `
### ទិវាឯករាជ្យជាតិ ៩ វិច្ឆិកា ១៩៥៣

នៅឆ្នាំ១៩៥៣ ព្រះបាទនរោត្តម សីហនុ បានដឹកនាំ **ព្រះរាជបូជនីយកិច្ចទាមទារឯករាជ្យ** យ៉ាងក្លាហាន រហូតទទួលបានឯករាជ្យពេញលេញពីប្រទេសបារាំងនៅថ្ងៃទី **៩ វិច្ឆិកា ១៩៥៣**។

#### ព្រឹត្តិការណ៍សំខាន់ៗ៖
១. **សន្និសីទហ្សឺណែវ ១៩៥៤**៖ ការទទួលស្គាល់អធិបតេយ្យភាព និងអព្យាក្រឹតភាពកម្ពុជាលើឆាកអន្តរជាតិ។
២. **សម័យសង្គមរាស្ត្រនិយម**៖ ការអភិវឌ្ឍន៍សេដ្ឋកិច្ច វប្បធម៌ និងការសិក្សាធិការយ៉ាងលឿនលោតផ្លោះ។
            `,
            keyConcepts: ['Nov 9 Independence', 'King Sihanouk', 'Geneva Conference 1954', 'Sangkum Reastr Niyum'],
            keyConceptsKm: ['ឯករាជ្យជាតិ ៩ វិច្ឆិកា', 'ព្រះបាទនរោត្តម សីហនុ', 'សន្និសីទហ្សឺណែវ ១៩៥៤', 'សម័យសង្គមរាស្ត្រនិយម']
          }
        ]
      }
    ]
  },

  // 7. ENGLISH - BOTH TRACKS (ភាសាអង់គ្លេស)
  {
    id: 'course-english-12',
    title: 'Grade 12 English Language (MoEYS BAC II Curriculum)',
    titleKm: 'ភាសាអង់គ្លេស ថ្នាក់ទី១២ (កម្មវិធីសិក្សាក្រសួងអប់រំ)',
    description: 'Grade 12 official English grammar, reading comprehension, vocabulary, and BAC II test-taking strategies.',
    descriptionKm: 'ពង្រឹងវេយ្យាករណ៍ភាសាអង់គ្លេសថ្នាក់ទី១២ ការអានអត្ថបទ និងបច្ចេកទេសធ្វើវិញ្ញាសាប្រឡងបាក់ឌុប។',
    category: 'english',
    track: 'both',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'Languages',
    color: 'from-sky-600 to-blue-800',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.89,
    totalStudents: 3100,
    modules: [
      {
        id: 'm-eng-1',
        title: 'Module 1: Passive Voice & Conditionals for BAC II',
        titleKm: 'ជំពូក១៖ វេយ្យាករណ៍ Passive Voice & Conditionals',
        lessons: [
          {
            id: 'l-eng-1',
            title: 'Active vs Passive Voice Transformations',
            titleKm: 'ការបំប្លែងល្បះ Active ទៅជា Passive Voice',
            durationMinutes: 18,
            completed: false,
            content: `
### Passive Voice Structure

$$\\text{Subject} + \\text{Be} + \\text{Past Participle (V3)} + (\\text{by Agent})$$

#### Examples for BAC II Exam:
- **Active**: *The government built new schools in rural areas.*
- **Passive**: *New schools were built in rural areas by the government.*
            `,
            contentKm: `
### រចនាសម្ព័ន្ធ Passive Voice

$$\\text{ប្រធាន (Subject)} + \\text{To Be} + \\text{កិរិយាស័ព្ទជួរទី៣ (V3)} + (\\text{by ...})$$

#### ឧទាហរណ៍វិញ្ញាសាប្រឡងបាក់ឌុប៖
- **Active**: *The government built new schools in rural areas.*
- **Passive**: *New schools were built in rural areas by the government.*
            `,
            keyConcepts: ['Passive Voice Rules', 'Conditional Sentences', 'MoEYS English BAC II', 'Grammar Focus'],
            keyConceptsKm: ['វិធាន Passive Voice', 'ល្បះលក្ខខណ្ឌ Conditionals', 'អង់គ្លេសបាក់ឌុប', 'វេយ្យាករណ៍សំខាន់']
          }
        ]
      }
    ]
  },

  // 8. FRENCH - NATURAL SCIENCE TRACK (ភាសាបារាំង)
  {
    id: 'course-french-12',
    title: 'Grade 12 French Language (Français Classe de 12è)',
    titleKm: 'ភាសាបារាំង ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រពិត)',
    description: 'French grammar, scientific terminology, comprehension, and oral-written expression.',
    descriptionKm: 'រៀនវេយ្យាករណ៍ភាសាបារាំង ពាក្យបច្ចេកទេសវិទ្យាសាស្ត្រ និងការបកប្រែអត្ថបទថ្នាក់ទី១២។',
    category: 'french',
    track: 'natural_science',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'Globe',
    color: 'from-indigo-600 to-purple-800',
    thumbnail: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.85,
    totalStudents: 1450,
    modules: [
      {
        id: 'm-fr-1',
        title: 'Module 1: Concordance des Temps & Vocabulaire Scientifique',
        titleKm: 'ជំពូក១៖ វេយ្យាករណ៍ និងពាក្យបច្ចេកទេសវិទ្យាសាស្ត្រ',
        lessons: [
          {
            id: 'l-fr-1',
            title: 'Le Subjonctif Présent et le Conditionnel',
            titleKm: 'កាល Subjonctif Présent និង Conditionnel',
            durationMinutes: 20,
            completed: false,
            content: `
### Le Subjonctif Présent en Français

Le subjonctif est utilisé pour exprimer le doute, la nécessité ou la volonté:
> *"Il faut que les élèves **fassent** leurs devoirs de mathématiques."*
            `,
            contentKm: `
### ការប្រើប្រាស់ Subjonctif Présent ក្នុងភាសាបារាំង

Subjonctif ប្រើប្រាស់សម្រាប់សម្តែងពីការសង្ស័យ កាតព្វកិច្ច ឬបំណងប្រាថ្នា៖
> *"Il faut que les élèves **fassent** leurs devoirs de mathématiques."*
            `,
            keyConcepts: ['Subjonctif Present', 'Conditionnel Passé', 'Scientific Vocabulary', 'BAC II French'],
            keyConceptsKm: ['កាល Subjonctif', 'កាល Conditionnel', 'ពាក្យវិទ្យាសាស្ត្រ', 'បារាំងបាក់ឌុប']
          }
        ]
      }
    ]
  },

  // 9. MATHEMATICS - SOCIAL SCIENCE TRACK (គណិតវិទ្យា - វិទ្យាសាស្ត្រសង្គម)
  {
    id: 'course-math-12-social',
    title: 'Grade 12 Mathematics (Social Science Track)',
    titleKm: 'គណិតវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រសង្គម)',
    description: 'Statistics, probability, applied functions, financial math, and graphs tailored for Social Science BAC II.',
    descriptionKm: 'សិក្សាអំពីស្ថិតិ ប្រូបាប៊ីលីតេ អនុគមន៍អនុវត្តន៍ និងគណិតវិទ្យាហិរញ្ញវត្ថុ សម្រាប់ថ្នាក់វិទ្យាសាស្ត្រសង្គម។',
    category: 'math',
    track: 'social_science',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'BarChart2',
    color: 'from-teal-600 to-cyan-800',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 40,
    rating: 4.91,
    totalStudents: 2980,
    modules: [
      {
        id: 'm-math-soc-1',
        title: 'Module 1: Statistics & Standard Deviation',
        titleKm: 'ជំពូក១៖ ស្ថិតិ និងគម្លាតស្តង់ដារ',
        lessons: [
          {
            id: 'l-math-soc-1',
            title: 'Mean (x̄) and Variance Calculation',
            titleKm: 'ការគណនាមធ្យមភាគ (x̄) និងវ៉ារ្យ៉ង់',
            durationMinutes: 20,
            completed: true,
            content: `
### MoEYS Social Science Statistics Formula

#### Mean Formula (មធ្យមភាគ):
$$\\bar{x} = \\frac{\\sum f_i x_i}{N}$$

#### Variance $V$ (វ៉ារ្យ៉ង់):
$$V = \\frac{\\sum f_i (x_i - \\bar{x})^2}{N}$$

#### Standard Deviation $\\sigma$ (គម្លាតស្តង់ដារ):
$$\\sigma = \\sqrt{V}$$
            `,
            contentKm: `
### រូបមន្តស្ថិតិ ថ្នាក់វិទ្យាសាស្ត្រសង្គម

#### មធ្យមភាគ $\\bar{x}$៖
$$\\bar{x} = \\frac{\\sum f_i x_i}{N}$$

#### វ៉ារ្យ៉ង់ $V$៖
$$V = \\frac{\\sum f_i (x_i - \\bar{x})^2}{N}$$

#### គម្លាតស្តង់ដារ $\\sigma$៖
$$\\sigma = \\sqrt{V}$$
            `,
            keyConcepts: ['Mean x̄', 'Variance V', 'Standard Deviation σ', 'Social Science Math'],
            keyConceptsKm: ['មធ្យមភាគ x̄', 'វ៉ារ្យ៉ង់ V', 'គម្លាតស្តង់ដារ σ', 'គណិតវិទ្យាសង្គម']
          }
        ]
      }
    ]
  },

  // 10. MORAL & CIVICS - SOCIAL SCIENCE TRACK (សីលធម៌-ពលរដ្ឋវិទ្យា)
  {
    id: 'course-moral-civics-12',
    title: 'Grade 12 Moral & Civics Education',
    titleKm: 'សីលធម៌-ពលរដ្ឋវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រសង្គម)',
    description: 'Human rights, Constitution of Cambodia, Rule of law, Ethics, and Global Citizenship.',
    descriptionKm: 'សិក្សាអំពីសិទ្ធិមនុស្ស រដ្ឋធម្មនុញ្ញនៃព្រះរាជាណាចក្រកម្ពុជា នីតិរដ្ឋ សីលធម៌សង្គម និងពលរដ្ឋសកល។',
    category: 'moral_civics',
    track: 'social_science',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'ShieldCheck',
    color: 'from-amber-600 to-yellow-800',
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.94,
    totalStudents: 3200,
    modules: [
      {
        id: 'm-civ-1',
        title: 'Module 1: Constitution & Separation of Powers',
        titleKm: 'ជំពូក១៖ រដ្ឋធម្មនុញ្ញ និងការបែងចែកអំណាចរដ្ឋ',
        lessons: [
          {
            id: 'l-civ-1',
            title: '3 Pillars of State Power in Cambodia',
            titleKm: 'អំណាចទាំង៣ នៃរដ្ឋកម្ពុជា',
            durationMinutes: 20,
            completed: false,
            content: `
### Cambodian State Powers (Constitution)

1. **Legislative Power (អំណាចនីតិបញ្ញត្តិ)**: National Assembly & Senate (រដ្ឋសភា និងព្រឹទ្ធសភា).
2. **Executive Power (អំណាចនីតិប្រតិបត្តិ)**: Royal Government headed by Prime Minister (រាជរដ្ឋាភិបាល).
3. **Judicial Power (អំណាចតុលាការ)**: Independent Courts & Supreme Council of Magistracy (តុលាការ និងក្រុមប្រឹក្សានៃអង្គចៅក្រម).
            `,
            contentKm: `
### អំណាចបីយ៉ាងនៃរដ្ឋកម្ពុជា (តាមរដ្ឋធម្មនុញ្ញ)

១. **អំណាចនីតិបញ្ញត្តិ**៖ ទទួលខុសត្រូវដោយរដ្ឋសភា និងព្រឹទ្ធសភា ក្នុងការអនុម័តច្បាប់។
២. **អំណាចនីតិប្រតិបត្តិ**៖ ទទួលខុសត្រូវដោយរាជរដ្ឋាភិបាល ក្នុងការដឹកនាំ និងអនុវត្តច្បាប់។
៣. **អំណាចតុលាការ**៖ ទទួលខុសត្រូវដោយតុលាការឯករាជ្យ ក្នុងការវិនិច្ឆ័យក្តី និងផ្តល់យុត្តិធម៌។
            `,
            keyConcepts: ['Constitution of Cambodia', 'Legislative', 'Executive', 'Judicial Power'],
            keyConceptsKm: ['រដ្ឋធម្មនុញ្ញកម្ពុជា', 'អំណាចនីតិបញ្ញត្តិ', 'អំណាចនីតិប្រតិបត្តិ', 'អំណាចតុលាការ']
          }
        ]
      }
    ]
  },

  // 11. EARTH SCIENCE - SOCIAL SCIENCE TRACK (ផែនដីវិទ្យា)
  {
    id: 'course-earth-science-12',
    title: 'Grade 12 Earth Science & Ecology',
    titleKm: 'ផែនដី និងបរិស្ថានវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រសង្គម)',
    description: 'Geology, plate tectonics, natural hazards, climate change, and environmental preservation.',
    descriptionKm: 'សិក្សាអំពីភូគព្ភវិទ្យា ចលនាផ្លាកតិចតូនិច គ្រោះធម្មជាតិ បម្រែបម្រួលអាកាសធាតុ និងការអភិរក្សបរិស្ថាន។',
    category: 'earth_science',
    track: 'social_science',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'Globe2',
    color: 'from-emerald-700 to-green-900',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    enrolled: false,
    progressPercentage: 0,
    rating: 4.87,
    totalStudents: 2800,
    modules: [
      {
        id: 'm-earth-1',
        title: 'Module 1: Plate Tectonics & Earthquakes',
        titleKm: 'ជំពូក១៖ ចលនាផ្លាកតិចតូនិច និងរញ្ជួយដី',
        lessons: [
          {
            id: 'l-earth-1',
            title: 'Types of Plate Boundaries & Richter Scale',
            titleKm: 'ប្រភេទព្រំដែនផ្លាកតិចតូនិច និងមាត្រដ្ឋានរិចទ័រ',
            durationMinutes: 20,
            completed: false,
            content: `
### Plate Boundaries in Earth Science

1. **Divergent Boundaries**: Plates move apart (e.g., Mid-Atlantic Ridge).
2. **Convergent Boundaries**: Plates collide forming mountain ranges and subduction zones.
3. **Transform Boundaries**: Plates slide past horizontally causing earthquakes.
            `,
            contentKm: `
### ប្រភេទព្រំដែនផ្លាកតិចតូនិច

១. **ព្រំដែនពង្រីក (Divergent)**៖ ផ្លាកផ្លាស់ទីឃ្លាតចេញពីគ្នា បង្កើតជាក្របាសសមុទ្រ។
២. **ព្រំដែនបង្រួម (Convergent)**៖ ផ្លាកបុកទង្គិចគ្នា បង្កើតជាជួរភ្នំ និងតំបន់ស្ទុះចូលក្រោម។
៣. **ព្រំដែនរំកិល (Transform)**៖ ផ្លាកខិតកកិតកាត់គ្នា បង្កើតជាការរញ្ជួយដីខ្លាំង។
            `,
            keyConcepts: ['Plate Tectonics', 'Richter Scale', 'Earthquake Focus', 'Subduction Zone'],
            keyConceptsKm: ['ផ្លាកតិចតូនិច', 'មាត្រដ្ឋានរិចទ័រ', 'ទ្វាររញ្ជួយដី', 'តំបន់ស្ទុះចូលក្រោម']
          }
        ]
      }
    ]
  },

  // 12. GEOGRAPHY - SOCIAL SCIENCE TRACK (ភូមិវិទ្យា)
  {
    id: 'course-geography-12',
    title: 'Grade 12 Geography of Cambodia & ASEAN',
    titleKm: 'ភូមិវិទ្យា ថ្នាក់ទី១២ (វិទ្យាសាស្ត្រសង្គម)',
    description: 'Demographics, agriculture, Mekong ecosystem, Tonle Sap hydrology, and economic integration in ASEAN.',
    descriptionKm: 'សិក្សាអំពីប្រជាសាស្ត្រកម្ពុជា កសិកម្ម ប្រព័ន្ធអេកូឡូស៊ីទន្លេមេគង្គ បឹងទន្លេសាប និងសេដ្ឋកិច្ចអាស៊ាន។',
    category: 'geography',
    track: 'social_science',
    moeysGrade12: true,
    level: 'Intermediate',
    levelKm: 'កម្រិតមធ្យម',
    icon: 'Compass',
    color: 'from-orange-600 to-amber-800',
    thumbnail: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&auto=format&fit=crop&q=80',
    enrolled: true,
    progressPercentage: 35,
    rating: 4.92,
    totalStudents: 3150,
    modules: [
      {
        id: 'm-geo-1',
        title: 'Module 1: Tonle Sap Hydrology & Cambodian Agriculture',
        titleKm: 'ជំពូក១៖ ជលសាស្ត្របឹងទន្លេសាប និងកសិកម្មកម្ពុជា',
        lessons: [
          {
            id: 'l-geo-1',
            title: 'Reversal Flow Phenomenon of Tonle Sap River',
            titleKm: 'បាតុភូតហូរច្រាសទិសនៃទន្លេសាប',
            durationMinutes: 20,
            completed: true,
            content: `
### Tonle Sap Lake Hydrology

During the monsoon season (May-October), heavy rains and snowmelt from the Mekong River cause the **Tonle Sap River to reverse its flow**, pushing water back into Tonle Sap Lake, expanding its area from 2,500 km² to over 12,000 km².

#### Key Economic Benefits:
1. **Freshwater Fishery**: Top fish breeding ground in Southeast Asia.
2. **Sediment & Rice Cultivation**: Nutrient-rich silt supports wet-rice farming.
            `,
            contentKm: `
### ជលសាស្ត្របឹងទន្លេសាប

នៅរដូវវស្សា (ឧសភា-តុលា) ទឹកជំនន់ទន្លេមេគង្គធ្វើឱ្យ **ទន្លេសាបហូរច្រាសទិស** ចូលទៅក្នុងបឹងទន្លេសាប ដោយពង្រីកផ្ទៃទឹកបឹងពី ២.៥០០ គីឡូម៉ែត្រការ៉េ ទៅដល់ជាង ១២.០០០ គីឡូម៉ែត្រការ៉េ។

#### ផលប្រយោជន៍សេដ្ឋកិច្ច៖
១. **ជលផលទឹកសាប**៖ ជាជំរុំពងកូនត្រីដ៏ធំបំផុតក្នុងអាស៊ីអាគ្នេយ៍។
២. **ភក់ល្បាប់ដីជាតិ**៖ ផ្តល់ដីល្បាប់ជីជាតិខ្ពស់សម្រាប់បង្កបង្កើនផលស្រូវ។
            `,
            keyConcepts: ['Tonle Sap Reversal', 'Mekong River System', 'Wet-Rice Farming', 'Cambodian Economy'],
            keyConceptsKm: ['ការហូរច្រាសនៃទន្លេសាប', 'ប្រព័ន្ធទន្លេមេគង្គ', 'ការធ្វើស្រែវស្សា', 'សេដ្ឋកិច្ជាកម្ពុជា']
          }
        ]
      }
    ]
  }
];

import { FlashcardDeck } from '../types';

export const mockFlashcardDecks: FlashcardDeck[] = [
  {
    id: 'deck-math-1',
    title: 'High School Math Formulas',
    titleKm: 'រូបមន្តគណិតវិទ្យាថ្នាក់ទី១០-១២',
    description: 'Essential algebra, calculus derivatives, and trigonometric identities.',
    descriptionKm: 'រូបមន្តពិជគណិត ដេរីវេ និងត្រីកោណមាត្រសំខាន់ៗសម្រាប់ការប្រឡង។',
    category: 'math',
    cards: [
      {
        id: 'c1',
        term: 'Discriminant Formula △',
        termKm: 'រូបមន្តឌីសគ្រីមីណង់ △',
        definition: '△ = b² - 4ac for ax² + bx + c = 0',
        definitionKm: '△ = b² - 4ac សម្រាប់សមីការ ax² + bx + c = 0',
        example: 'If △ > 0, there are 2 real distinct roots.',
        exampleKm: 'បើ △ > 0 សមីការមានឫសពីរផ្សេងគ្នា។'
      },
      {
        id: 'c2',
        term: 'Pythagorean Theorem',
        termKm: 'ទ្រឹស្តីបទពីតាក័រ',
        definition: 'c² = a² + b² in a right-angled triangle.',
        definitionKm: 'c² = a² + b² ក្នុងត្រីកោណកែង (c ជាអ៊ីបូតែនុស)។',
        example: 'If a=3 and b=4, then c = √(9+16) = 5.',
        exampleKm: 'បើ a=3 និង b=4 នោះ c = √(9+16) = 5។'
      },
      {
        id: 'c3',
        term: 'Derivative of xⁿ',
        termKm: 'ដេរីវេនៃ xⁿ',
        definition: 'd/dx (xⁿ) = n · xⁿ⁻¹',
        definitionKm: 'd/dx (xⁿ) = n · xⁿ⁻¹',
        example: 'd/dx (x³) = 3x²',
        exampleKm: 'd/dx (x³) = 3x²'
      },
      {
        id: 'c4',
        term: 'Logarithm Product Identity',
        termKm: 'លោការីតនៃផលគុណ',
        definition: 'log_a(x · y) = log_a(x) + log_a(y)',
        definitionKm: 'log_a(x · y) = log_a(x) + log_a(y)',
        example: 'log₂(4 · 8) = log₂(4) + log₂(8) = 2 + 3 = 5',
        exampleKm: 'log₂(4 · 8) = log₂(4) + log₂(8) = 2 + 3 = 5'
      }
    ]
  },
  {
    id: 'deck-physics-1',
    title: 'Grade 12 Physics Formulas & Terms',
    titleKm: 'ពាក្យគន្លឹះ និងរូបមន្តរូបវិទ្យា ថ្នាក់ទី១២',
    description: 'Core concepts of mechanical oscillations, waves, simple pendulums, and magnetic fields.',
    descriptionKm: 'គំនិតសំខាន់ៗនៃលំញ័រមេកានិច រលក ប៉ោលទោល និងដែនម៉ាញេទិច សម្រាប់ប្រឡងបាក់ឌុប។',
    category: 'physics',
    cards: [
      {
        id: 'phys1',
        term: 'Simple Pendulum Period (T)',
        termKm: 'ខួប T នៃប៉ោលទោល',
        definition: 'T = 2π √(L/g) where L is pendulum length and g is acceleration due to gravity.',
        definitionKm: 'T = 2π √(L/g) ដែល L ជាប្រវែងខ្សែប៉ោល និង g ជាសំទុះទាញដី (g ≈ 9.8 m/s²)។',
        example: 'Calculating oscillations in BAC II physics exam.',
        exampleKm: 'គណនាខួបលំញ័រក្នុងវិញ្ញាសារូបវិទ្យាបាក់ឌុប។'
      },
      {
        id: 'phys2',
        term: 'Wave Velocity Formula v',
        termKm: 'ល្បឿនរលក v',
        definition: 'v = λ · f or v = λ / T where λ is wavelength and f is frequency.',
        definitionKm: 'v = λ · f ឬ v = λ / T ដែល λ ជាប្រវែងរលក និង f ជាប្រេកង់។',
        example: 'Relationship between speed, wavelength, and frequency.',
        exampleKm: 'ទំនាក់ទំនងរវាងល្បឿន ប្រវែងរលក និងប្រេកង់។'
      },
      {
        id: 'phys3',
        term: 'Lorentz Force F',
        termKm: 'កម្លាំងឡូរ៉ង់ F',
        definition: 'F = |q| · v · B · sin(α) on a moving charge in a magnetic field.',
        definitionKm: 'F = |q| · v · B · sin(α) អំពើលើបន្ទុកអគ្គិសនីផ្លាស់ទីក្នុងដែនម៉ាញេទិច។',
        example: 'Deflection of electron beam in magnetic field.',
        exampleKm: 'ការងាកនៃកាំរស្មីអេឡិចត្រុងក្នុងដែនម៉ាញេទិចឯកសណ្ឋាន។'
      }
    ]
  },
  {
    id: 'deck-english-1',
    title: 'Essential IELTS & Academic Vocabulary',
    titleKm: 'ពាក្យគន្លឹះភាសាអង់គ្លេស IELTS & Academic',
    description: 'High-scoring vocabulary terms with Cambodian translations and examples.',
    descriptionKm: 'ពាក្យពេចន៍កម្រិតខ្ពស់សម្រាប់ប្រឡង IELTS ព្រមទាំងឧទាហរណ៍។',
    category: 'english',
    cards: [
      {
        id: 'eng1',
        term: 'Ubiquitous (adj)',
        termKm: 'Ubiquitous (គុណនាម)',
        definition: 'Present, appearing, or found everywhere.',
        definitionKm: 'ដែលមាននៅគ្រប់ទីកន្លែង ឬប្រទះឃើញទូទៅ។',
        example: 'Smartphones have become ubiquitous in modern society.',
        exampleKm: 'ទូរស័ព្ទដៃស្មាតហ្វូនបានក្លាយជាឧបករណ៍ដែលមាននៅគ្រប់ទីកន្លែង។'
      },
      {
        id: 'eng2',
        term: 'Mitigate (verb)',
        termKm: 'Mitigate (កិរិយាសព្ទ)',
        definition: 'To make less severe, serious, or painful.',
        definitionKm: 'កាត់បន្ថយភាពធ្ងន់ធ្ងរ ឬកាត់បន្ថយផលប៉ះពាល់។',
        example: 'Planting trees helps mitigate the effects of global warming.',
        exampleKm: 'ការដាំដើមឈើជួយកាត់បន្ថយផលប៉ះពាល់នៃការឡើងកម្ដៅផែនដី។'
      },
      {
        id: 'eng3',
        term: 'Pragmatic (adj)',
        termKm: 'Pragmatic (គុណនាម)',
        definition: 'Dealing with things sensibly and realistically based on practical experience.',
        definitionKm: 'ដែលមានចរិតប្រាកដនិយម និងផ្អែកលើការអនុវត្តជាក់ស្តែង។',
        example: 'We need a pragmatic solution to solve this issue.',
        exampleKm: 'យើងត្រូវការដំណោះស្រាយប្រាកដនិយមដើម្បីដោះស្រាយបញ្ហានេះ។'
      }
    ]
  }
];

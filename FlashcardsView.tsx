import React, { useState } from 'react';
import { 
  Layers, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Check, 
  X, 
  Plus,
  BookOpen
} from 'lucide-react';
import { Language, FlashcardDeck, Flashcard } from '../types';
import { translations } from '../data/translations';

interface FlashcardsViewProps {
  language: Language;
  decks: FlashcardDeck[];
  onGenerateCustomDeckAI: (topic: string) => void;
  isGeneratingDeck: boolean;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  language,
  decks,
  onGenerateCustomDeckAI,
  isGeneratingDeck,
}) => {
  const t = translations[language];
  const [activeDeckId, setActiveDeckId] = useState<string>(decks[0]?.id || '');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showAiModal, setShowAiModal] = useState<boolean>(false);
  const [customTopic, setCustomTopic] = useState<string>('');

  const activeDeck = decks.find((d) => d.id === activeDeckId) || decks[0];
  const currentCard: Flashcard | undefined = activeDeck?.cards[currentCardIndex];

  const handleNext = () => {
    setIsFlipped(false);
    if (activeDeck && currentCardIndex < activeDeck.cards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setCurrentCardIndex(0); // loop back
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentCardIndex > 0) {
      setCurrentCardIndex((prev) => prev - 1);
    } else if (activeDeck) {
      setCurrentCardIndex(activeDeck.cards.length - 1);
    }
  };

  const handleGenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim() || isGeneratingDeck) return;
    onGenerateCustomDeckAI(customTopic.trim());
    setCustomTopic('');
    setShowAiModal(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header & AI Deck Generator Callout */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-600" />
            <span>{t.flashcardsTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {t.flashcardsSub}
          </p>
        </div>

        <button
          id="flashcards-generate-ai-btn"
          onClick={() => setShowAiModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/20 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{t.generateCardsAI}</span>
        </button>
      </div>

      {/* Deck Selection Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {decks.map((deck) => (
          <button
            key={deck.id}
            id={`deck-tab-${deck.id}`}
            onClick={() => {
              setActiveDeckId(deck.id);
              setCurrentCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              activeDeckId === deck.id
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {language === 'km' ? deck.titleKm : deck.title} ({deck.cards.length})
          </button>
        ))}
      </div>

      {/* Main Flashcard Card Flip Stage */}
      {currentCard ? (
        <div className="space-y-6">
          {/* Card Counter Progress */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-2">
            <span>
              {language === 'km' ? activeDeck.titleKm : activeDeck.title}
            </span>
            <span>
              {currentCardIndex + 1} {t.of} {activeDeck.cards.length}
            </span>
          </div>

          {/* Interactive Flip Card Box */}
          <div
            id="flashcard-interactive-box"
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-80 rounded-3xl cursor-pointer perspective-1000 group relative"
          >
            <div
              className={`w-full h-full duration-500 rounded-3xl transition-transform transform-style-3d relative shadow-lg ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT SIDE (Term) */}
              <div className="absolute inset-0 w-full h-full rounded-3xl bg-white border-2 border-indigo-100 p-8 flex flex-col justify-between items-center text-center backface-hidden shadow-xs">
                <div className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  {language === 'km' ? 'ពាក្យ / គោលគំនិត' : 'Term / Concept'}
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {language === 'km' ? currentCard.termKm || currentCard.term : currentCard.term}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-indigo-600 transition-colors">
                  <RotateCw className="w-4 h-4 animate-spin-slow" />
                  <span>{t.flipCard}</span>
                </div>
              </div>

              {/* BACK SIDE (Definition & Explanation) */}
              <div className="absolute inset-0 w-full h-full rounded-3xl bg-slate-900 text-white p-8 flex flex-col justify-between items-center text-center rotate-y-180 backface-hidden shadow-xl border-2 border-slate-800">
                <div className="text-[10px] uppercase font-bold tracking-widest text-teal-400 bg-teal-950 px-3 py-1 rounded-full border border-teal-800">
                  {language === 'km' ? 'អត្ថន័យ / ការពន្យល់' : 'Definition & Meaning'}
                </div>

                <div className="space-y-3 max-w-lg">
                  <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
                    {language === 'km' ? currentCard.definitionKm || currentCard.definition : currentCard.definition}
                  </p>
                  {(currentCard.example || currentCard.exampleKm) && (
                    <p className="text-xs text-indigo-200 bg-white/10 p-3 rounded-2xl italic">
                      💡 {language === 'km' ? currentCard.exampleKm || currentCard.example : currentCard.example}
                    </p>
                  )}
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <RotateCw className="w-4 h-4" />
                  <span>{t.flipCard}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls & Rating */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              id="flashcard-prev-btn"
              onClick={handlePrev}
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="hidden sm:inline">{t.prevCard}</span>
            </button>

            {/* Ease Rating Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleNext}
                className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors"
              >
                {t.hard}
              </button>
              <button
                onClick={handleNext}
                className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-bold transition-colors"
              >
                {t.medium}
              </button>
              <button
                onClick={handleNext}
                className="px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 text-xs font-bold transition-colors"
              >
                {t.easy}
              </button>
            </div>

            <button
              id="flashcard-next-btn"
              onClick={handleNext}
              className="p-3 rounded-2xl bg-slate-900 hover:bg-indigo-900 text-white text-xs font-semibold transition-colors flex items-center gap-1"
            >
              <span className="hidden sm:inline">{t.nextCard}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-slate-400">
          {language === 'km' ? 'គ្មាន Flashcards នៅក្នុងប្រធានបទនេះទេ' : 'No flashcards available in this deck.'}
        </div>
      )}

      {/* AI Custom Deck Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>{t.generateCardsAI}</span>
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
                ? 'បញ្ចូលប្រធានបទ ឬមេរៀនដែលអ្នកចង់បង្កើត Flashcards សម្រាប់ការចងចាំ'
                : 'Enter any topic or subject to auto-generate customized study flashcards.'}
            </p>

            <form onSubmit={handleGenerateSubmit} className="space-y-4">
              <div>
                <input
                  id="ai-flashcard-topic-input"
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder={t.deckTopicPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                  disabled={isGeneratingDeck || !customTopic.trim()}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGeneratingDeck ? 'AI Generating...' : 'Create Deck'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

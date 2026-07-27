import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Trash2, 
  User, 
  HelpCircle,
  BookOpen,
  Lightbulb,
  Check
} from 'lucide-react';
import { Language, ChatMessage } from '../types';
import { translations } from '../data/translations';

interface AITutorViewProps {
  language: Language;
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onClearHistory: () => void;
}

export const AITutorView: React.FC<AITutorViewProps> = ({
  language,
  chatHistory,
  onSendMessage,
  isLoading,
  onClearHistory,
}) => {
  const t = translations[language];
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    language === 'km' 
      ? 'ពន្យល់ទ្រឹស្តីបទ Pythagoras និងផ្តល់ឧទាហរណ៍គណនា'
      : 'Explain the Pythagorean Theorem step-by-step with an example',
    language === 'km'
      ? 'តើត្រូវរៀបចំកាលវិភាគសិក្សាសម្រាប់ការប្រឡងសញ្ញាបត្រយ៉ាងដូចម្តេច?'
      : 'How should I organize a study timetable for national exams?',
    language === 'km'
      ? 'សូមពន្យល់ពីរបៀបប្រើប្រាស់ Async/Await ក្នុង JavaScript'
      : 'Explain how Async/Await works in JavaScript with code examples',
    language === 'km'
      ? 'តើប្រាសាទអង្គរវត្តត្រូវបានកសាងឡើងក្នុងសម័យកាលណា?'
      : 'Which century and king built Angkor Wat temple?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/30 border border-indigo-400/30 flex items-center justify-center text-white shadow-inner">
            <Bot className="w-7 h-7 text-indigo-200" />
          </div>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <span>{t.aiTutorTitle}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/40 text-indigo-200 text-xs font-semibold border border-indigo-400/30">
                Gemini 3.6
              </span>
            </h1>
            <p className="text-xs text-indigo-200/90 mt-0.5">
              {t.aiTutorSub}
            </p>
          </div>
        </div>

        {chatHistory.length > 0 && (
          <button
            id="ai-tutor-clear-btn"
            onClick={onClearHistory}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-medium border border-white/10 transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearChat}</span>
          </button>
        )}
      </div>

      {/* Main Chat Box */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs flex flex-col h-[580px] overflow-hidden">
        {/* Messages List Container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {chatHistory.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {language === 'km' ? 'សួស្តី! តើខ្ញុំអាចជួយអ្វីអ្នកក្នុងថ្ងៃនេះ?' : 'Hello! How can I assist your learning today?'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {language === 'km'
                  ? 'អ្នកអាចសួរអំពីលំហាត់ គណិតវិទ្យា ភាសាអង់គ្លេស ការសរសេរកូដ ឬសុំឱ្យ AI ជួយពន្យល់មេរៀនបានយ៉ាងងាយស្រួល។'
                  : 'Ask math problems, language tips, coding bugs, or request lesson summaries.'}
              </p>

              {/* Prompt Suggestions */}
              <div className="w-full pt-4 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider text-left">
                  {t.suggestedQuestions}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                  {suggestedPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      id={`ai-tutor-prompt-suggestion-${idx}`}
                      onClick={() => onSendMessage(prompt)}
                      className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/70 text-slate-700 hover:text-indigo-900 text-xs font-medium transition-all text-left line-clamp-2"
                    >
                      💡 {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl shrink-0 flex items-center justify-center text-xs font-bold ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 text-white'
                      : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed space-y-2 shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-tl-none font-sans'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.text}
                  </div>
                  <div
                    className={`text-[10px] text-right font-medium ${
                      msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 mr-auto max-w-md">
              <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-3xl rounded-tl-none bg-slate-100 text-slate-600 text-xs font-medium flex items-center gap-2 animate-pulse">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
                <span>{t.aiThinking}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200/80">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              id="ai-tutor-message-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.typeMessage}
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs transition-colors shadow-md shadow-indigo-600/20 flex items-center gap-2"
            >
              <span>{t.send}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

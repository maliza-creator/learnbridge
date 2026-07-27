import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Sparkles, 
  Tag, 
  Trash2, 
  Edit3, 
  Check, 
  BookOpen
} from 'lucide-react';
import { Language, UserNote } from '../types';
import { translations } from '../data/translations';

interface NotesViewProps {
  language: Language;
  onEnhanceNoteAI: (noteText: string) => void;
  isEnhancingNote: boolean;
}

export const NotesView: React.FC<NotesViewProps> = ({
  language,
  onEnhanceNoteAI,
  isEnhancingNote,
}) => {
  const t = translations[language];

  const [notes, setNotes] = useState<UserNote[]>([
    {
      id: 'n1',
      title: language === 'km' ? 'កំណត់ត្រាឌីសគ្រីមីណង់ Delta' : 'Discriminant Formula Notes',
      content: language === 'km'
        ? 'រូបមន្តសមីការដឺក្រេទី២ ax² + bx + c = 0:\n១. Delta = b² - 4ac\n២. បើ Delta > 0 មានឫស x1 = (-b - √Delta)/2a, x2 = (-b + √Delta)/2a\n៣. ត្រូវប្រយ័ត្នសញ្ញាបូកដកពេលគណនា។'
        : 'Quadratic Equation ax² + bx + c = 0:\n1. Delta = b² - 4ac\n2. If Delta > 0, x1 = (-b - √Delta)/2a, x2 = (-b + √Delta)/2a\n3. Double check signs when substituting numbers.',
      tags: ['Math', 'Algebra'],
      updatedAt: 'Today'
    },
    {
      id: 'n2',
      title: language === 'km' ? 'ចំណុចសំខាន់ៗនៃរលក និងប៉ោលទោល (រូបវិទ្យា)' : 'Physics: Oscillations & Pendulum Period Key Notes',
      content: language === 'km'
        ? 'រូបមន្តខួបប៉ោលទោល T = 2π √(l/g):\n- T ជាខួបគិតជាវិនាទី (s)\n- l ជាប្រវែងខ្សែប៉ោលគិតជាម៉ែត្រ (m)\n- g ជាសំទុះទាញដី (g ≈ 9.8 m/s²)'
        : 'Simple Pendulum Period T = 2π √(l/g):\n- T is period in seconds (s)\n- l is pendulum length in meters (m)\n- g is gravitational acceleration (g ≈ 9.8 m/s²)',
      tags: ['Physics', 'BAC II'],
      updatedAt: 'Yesterday'
    }
  ]);

  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes[0]?.id || null);
  const [editTitle, setEditTitle] = useState(notes[0]?.title || '');
  const [editContent, setEditContent] = useState(notes[0]?.content || '');

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const handleSelectNote = (note: UserNote) => {
    setActiveNoteId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleCreateNewNote = () => {
    const newNote: UserNote = {
      id: `note-${Date.now()}`,
      title: language === 'km' ? 'កំណត់ត្រាថ្មី' : 'Untitled Study Note',
      content: '',
      tags: ['Study'],
      updatedAt: 'Just now'
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setEditTitle(newNote.title);
    setEditContent(newNote.content);
  };

  const handleSaveNote = () => {
    if (!activeNoteId) return;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNoteId
          ? { ...n, title: editTitle, content: editContent, updatedAt: 'Just now' }
          : n
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    if (filtered.length > 0) {
      handleSelectNote(filtered[0]);
    } else {
      setActiveNoteId(null);
      setEditTitle('');
      setEditContent('');
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-600" />
            <span>{t.notesTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {t.notesSub}
          </p>
        </div>

        <button
          id="notes-create-new-btn"
          onClick={handleCreateNewNote}
          className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-md shadow-indigo-600/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newNote}</span>
        </button>
      </div>

      {/* Editor & Notes List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Notes List */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-4 space-y-2 max-h-[550px] overflow-y-auto">
          {notes.map((note) => {
            const isSelected = activeNoteId === note.id;
            return (
              <div
                key={note.id}
                id={`note-item-${note.id}`}
                onClick={() => handleSelectNote(note)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-indigo-50/80 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                    {note.title}
                  </h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteNote(note.id);
                    }}
                    className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {note.content || '(Empty note content)'}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>{note.tags.join(', ')}</span>
                  <span>{note.updatedAt}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Note Active Editor */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          {activeNoteId ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <input
                  id="note-title-input"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Note Title..."
                  className="text-lg font-bold text-slate-900 bg-transparent focus:outline-none flex-1 border-b border-transparent focus:border-indigo-500"
                />

                <div className="flex items-center gap-2">
                  <button
                    id="note-ai-enhance-btn"
                    onClick={() => onEnhanceNoteAI(editContent)}
                    disabled={isEnhancingNote || !editContent.trim()}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold hover:opacity-95 transition-opacity flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isEnhancingNote ? 'AI Enhancing...' : t.aiEnhanceNote}</span>
                  </button>

                  <button
                    id="note-save-btn"
                    onClick={handleSaveNote}
                    className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-900 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.saveNote}</span>
                  </button>
                </div>
              </div>

              <textarea
                id="note-content-textarea"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={14}
                placeholder="Write your study notes, key takeaways, and formulas here..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-sans"
              />
            </>
          ) : (
            <div className="text-center py-20 text-slate-400 text-xs">
              {t.noNotesYet}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

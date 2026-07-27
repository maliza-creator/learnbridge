import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Plus, 
  CheckCircle2, 
  Circle, 
  Sparkles,
  Music
} from 'lucide-react';
import { Language, StudyGoal } from '../types';
import { translations } from '../data/translations';

interface StudyPlannerViewProps {
  language: Language;
}

export const StudyPlannerView: React.FC<StudyPlannerViewProps> = ({ language }) => {
  const t = translations[language];

  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60); // 25 mins work
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [selectedSound, setSelectedSound] = useState<'none' | 'rain' | 'library' | 'forest'>('none');
  const [goals, setGoals] = useState<StudyGoal[]>([
    {
      id: 'g1',
      title: 'Math: Limits & Derivatives Formulas Practice',
      titleKm: '🔬 គណិតវិទ្យា៖ រំលឹក និងអនុវត្តរូបមន្តលីមីត និងដេរីវេ',
      targetMinutes: 30,
      completedMinutes: 30,
      isDone: true,
      dueDate: 'Today'
    },
    {
      id: 'g2',
      title: 'Physics: Pendulum Oscillations & Waves Exercises',
      titleKm: '🔬 រូបវិទ្យា៖ ដោះស្រាយលំហាត់ខួបប៉ោលទោល និងរលក',
      targetMinutes: 45,
      completedMinutes: 20,
      isDone: false,
      dueDate: 'Today'
    },
    {
      id: 'g3',
      title: 'Khmer Literature: Novel Analysis - Kolab Pailin & Tum Teav',
      titleKm: '📚 អក្សរសាស្ត្រខ្មែរ៖ វិភាគប្រធានរឿងកុលាបប៉ៃលិន និងទុំទាវ',
      targetMinutes: 40,
      completedMinutes: 0,
      isDone: false,
      dueDate: 'Today'
    },
    {
      id: 'g4',
      title: 'History: Angkorian Kingdom & Modern Cambodia Era',
      titleKm: '📚 ប្រវត្តិវិទ្យា៖ សិក្សាព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រសម័យអង្គរ និងកម្ពុជាទំនើប',
      targetMinutes: 35,
      completedMinutes: 0,
      isDone: false,
      dueDate: 'Tomorrow'
    },
    {
      id: 'g5',
      title: 'Chemistry: Acid-Base pH Solutions & Organic Alkanes',
      titleKm: '🔬 គីមីវិទ្យា៖ គណនាតម្លៃ pH អាស៊ីត-បាស និងអាល់កាន',
      targetMinutes: 40,
      completedMinutes: 0,
      isDone: false,
      dueDate: 'Tomorrow'
    }
  ]);
  const [newGoalTitle, setNewGoalTitle] = useState('');

  // AudioContext Ref for Synthesized Ambient Sounds
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundNodeRef = useRef<AudioNode | null>(null);

  // Timer interval effect
  useEffect(() => {
    let timer: any = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Switch mode when time reaches 0
      if (mode === 'work') {
        setMode('break');
        setTimeLeft(5 * 60); // 5 mins break
      } else {
        setMode('work');
        setTimeLeft(25 * 60);
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  // Handle ambient sound synthesis using Web Audio API
  useEffect(() => {
    // Stop existing sound
    if (soundNodeRef.current) {
      try {
        (soundNodeRef.current as any).stop?.();
        soundNodeRef.current.disconnect();
      } catch (e) {}
      soundNodeRef.current = null;
    }

    if (selectedSound === 'none') return;

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Generate soft ambient noise (White/Pink noise filter for rain/forest simulation)
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter settings for ambient textures
      const filter = ctx.createBiquadFilter();
      filter.type = selectedSound === 'rain' ? 'lowpass' : selectedSound === 'forest' ? 'bandpass' : 'peaking';
      filter.frequency.setValueAtTime(selectedSound === 'rain' ? 800 : 1200, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.05, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
      soundNodeRef.current = whiteNoise as any;
    } catch (err) {
      console.warn('AudioContext ambient audio initialized:', err);
    }
  }, [selectedSound]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode: 'work' | 'break') => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(newMode === 'work' ? 25 * 60 : 5 * 60);
  };

  const formatMinutesSeconds = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleGoalDone = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isDone: !g.isDone } : g))
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    const newG: StudyGoal = {
      id: `g-${Date.now()}`,
      title: newGoalTitle.trim(),
      titleKm: newGoalTitle.trim(),
      targetMinutes: 30,
      completedMinutes: 0,
      isDone: false,
      dueDate: 'Today'
    };
    setGoals((prev) => [...prev, newG]);
    setNewGoalTitle('');
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-6 h-6 text-indigo-600" />
          <span>{t.plannerTitle}</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          {t.plannerSub}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Pomodoro Clock & Ambient Audio */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6 text-center">
          {/* Mode Tabs */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 gap-1">
            <button
              id="pomodoro-work-mode-btn"
              onClick={() => switchMode('work')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'work'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.workTime} (25m)
            </button>
            <button
              id="pomodoro-break-mode-btn"
              onClick={() => switchMode('break')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'break'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.breakTime} (5m)
            </button>
          </div>

          {/* Huge Timer Ring display */}
          <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
            <div className={`w-full h-full rounded-full border-8 flex items-center justify-center transition-colors ${
              mode === 'work' ? 'border-indigo-100' : 'border-teal-100'
            }`}>
              <div className="space-y-1">
                <span className="text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                  {formatMinutesSeconds(timeLeft)}
                </span>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  {mode === 'work' ? (language === 'km' ? 'កំពុងសិក្សា...' : 'Focus Session') : (language === 'km' ? 'កំពុងសម្រាក...' : 'Rest Break')}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              id="pomodoro-toggle-btn"
              onClick={toggleTimer}
              className={`px-8 py-3.5 rounded-2xl font-bold text-xs text-white transition-colors shadow-lg flex items-center gap-2 ${
                isRunning
                  ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                  : mode === 'work'
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20'
                  : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/20'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              <span>{isRunning ? t.pauseTimer : t.startTimer}</span>
            </button>

            <button
              id="pomodoro-reset-btn"
              onClick={resetTimer}
              className="p-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title={t.resetTimer}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Ambient Sound Selector */}
          <div className="pt-4 border-t border-slate-100 text-left space-y-2">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Music className="w-4 h-4 text-indigo-600" />
              <span>{t.ambientSound}</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: t.soundNone },
                { id: 'rain', label: t.soundRain },
                { id: 'library', label: t.soundLibrary },
                { id: 'forest', label: t.soundForest },
              ].map((sound) => (
                <button
                  key={sound.id}
                  id={`sound-btn-${sound.id}`}
                  onClick={() => setSelectedSound(sound.id as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all text-center ${
                    selectedSound === sound.id
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {sound.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Daily Study Goals Checklist */}
        <div className="md:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-600" />
            <span>{language === 'km' ? 'គោលដៅសិក្សាប្រចាំថ្ងៃ' : 'Daily Goals & Tasks'}</span>
          </h3>

          <form onSubmit={handleAddGoal} className="flex gap-2">
            <input
              id="add-goal-input"
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder={language === 'km' ? 'បន្ថែមគោលដៅរៀនថ្មី...' : 'Add a new study task...'}
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="space-y-2 pt-2">
            {goals.map((goal) => (
              <div
                key={goal.id}
                onClick={() => handleToggleGoalDone(goal.id)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  goal.isDone
                    ? 'bg-slate-50 border-slate-200 opacity-60 line-through text-slate-400'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {goal.isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                  )}
                  <span className="text-xs font-semibold">
                    {language === 'km' ? goal.titleKm : goal.title}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                  {goal.targetMinutes}m
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

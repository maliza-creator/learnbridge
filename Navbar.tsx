import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  Flame, 
  Trophy, 
  Globe, 
  Bell, 
  Menu, 
  X,
  BookOpen,
  User,
  LogIn,
  LogOut,
  Mail
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  userProfile: UserProfile;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
  onNavigateToCourses: () => void;
  userEmail: string | null;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  userProfile,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  isMobileMenuOpen,
  onNavigateToCourses,
  userEmail,
  onOpenAuthModal,
  onLogout,
}) => {
  const t = translations[language];
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-toggle-btn"
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div 
            onClick={onNavigateToCourses}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                Learn<span className="text-indigo-600">Bridge</span>
              </span>
              <p className="text-[10px] font-medium text-slate-500 hidden sm:block">
                {t.brandTagline}
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md items-center relative">
          <Search className="w-4 h-4 absolute left-3.5 text-slate-400" />
          <input
            id="navbar-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/80 border border-slate-200/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Right Quick Tools & Auth */}
        <div className="flex items-center gap-2.5">
          {/* Daily Streak Badge */}
          <div 
            id="streak-badge" 
            title={`${userProfile.studyStreakDays} ${t.streakDays}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <span>{userProfile.studyStreakDays} {language === 'km' ? 'ថ្ងៃ' : 'Days'}</span>
          </div>

          {/* XP Points Badge */}
          <div 
            id="xp-badge" 
            title={`${userProfile.xpPoints} ${t.xpPoints}`}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold"
          >
            <Trophy className="w-4 h-4 text-indigo-600 fill-indigo-200" />
            <span>{userProfile.xpPoints} XP</span>
          </div>

          {/* Language Switcher */}
          <button
            id="language-switcher-btn"
            onClick={() => onLanguageChange(language === 'km' ? 'en' : 'km')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium border border-slate-200/80 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-600" />
            <span>{t.switchLanguage}</span>
          </button>

          {/* Email Log In / Log Out Section */}
          {userEmail ? (
            <div className="relative">
              <button
                id="user-profile-menu-btn"
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className={`flex items-center gap-2 p-1.5 pr-3 rounded-full transition-colors border ${
                  userProfile.role === 'teacher' 
                    ? 'bg-amber-50 border-amber-300 hover:bg-amber-100' 
                    : 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                <div className={`w-7 h-7 rounded-full text-white font-bold text-xs flex items-center justify-center uppercase ${
                  userProfile.role === 'teacher' ? 'bg-amber-600' : 'bg-indigo-600'
                }`}>
                  {userEmail.charAt(0)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 max-w-[100px] sm:max-w-[140px] truncate leading-tight">
                    {userEmail}
                  </span>
                  <span className={`text-[9px] font-bold ${
                    userProfile.role === 'teacher' ? 'text-amber-700' : 'text-indigo-600'
                  }`}>
                    {userProfile.role === 'teacher' 
                      ? (language === 'km' ? 'លោកគ្រូ/អ្នកគ្រូ' : 'Teacher') 
                      : (language === 'km' ? 'សិស្ស' : 'Student')}
                  </span>
                </div>
              </button>

              {/* User Dropdown Menu */}
              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 space-y-3 z-50 animate-fade-in">
                  <div className="border-b border-slate-100 pb-2">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {t.signedInAs}
                      </p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        userProfile.role === 'teacher' ? 'bg-amber-100 text-amber-900' : 'bg-indigo-100 text-indigo-900'
                      }`}>
                        {userProfile.role === 'teacher' 
                          ? (language === 'km' ? 'លោកគ្រូ/អ្នកគ្រូ' : 'Teacher') 
                          : (language === 'km' ? 'សិស្ស' : 'Student')}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate mt-1">
                      {userEmail}
                    </p>
                  </div>

                  <button
                    id="auth-switch-account-btn"
                    onClick={() => {
                      setShowUserDropdown(false);
                      onOpenAuthModal();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4 text-indigo-600" />
                    <span>{language === 'km' ? 'ប្តូរគណនី / ផ្លាស់ប្តូរតួនាទី' : 'Switch Account / Role'}</span>
                  </button>

                  <button
                    id="auth-logout-btn"
                    onClick={() => {
                      setShowUserDropdown(false);
                      onLogout();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t.logout}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              id="auth-login-trigger-btn"
              onClick={onOpenAuthModal}
              className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t.login}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};


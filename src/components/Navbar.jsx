import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Menu, Search, Sun, Moon, Languages, Bell, Plus,
  User, LogOut, ChevronDown, X, ExternalLink
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Navbar({ onToggleSidebar, onOpenVoice }) {
  const {
    language, toggleLanguage,
    theme, toggleTheme,
    user, isLoggedIn, logoutUser,
    notifications, unreadCount, markNotificationRead, markAllNotificationsRead
  } = useApp();

  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);

  const searchablePages = [
    { title: 'Dashboard', path: '/' },
    { title: 'Weather Forecast & Advisories', path: '/weather' },
    { title: 'Crop Management (Paddy, Maize, Tomato)', path: '/crops' },
    { title: 'Soil Health & IoT Sensors', path: '/soil' },
    { title: 'Smart Irrigation & Water Pump', path: '/irrigation' },
    { title: 'AI Assistant & Telugu Voice', path: '/assistant' },
    { title: 'AI Crop Disease Detection Scanner', path: '/disease' },
    { title: 'APMC Mandi Market Prices', path: '/market' },
    { title: 'Government Schemes & Subsidies', path: '/schemes' },
    { title: 'Satellite NDVI Crop Monitoring', path: '/satellite' },
    { title: 'AI Crop Recommendations & Fertilizer Calculator', path: '/recommendations' },
    { title: 'Farmer Profile & Land Records', path: '/profile' },
    { title: 'Settings & Units', path: '/settings' },
  ];

  const filteredSearch = searchQuery.trim()
    ? searchablePages.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-white/85 dark:bg-[#091a12]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-emerald-500/15 transition-colors">
        {/* Left: Hamburger & Pill Search */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-emerald-950/50 lg:hidden transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={() => setShowSearchModal(true)}
            className="flex items-center gap-2.5 px-4 py-2 w-48 sm:w-72 md:w-80 rounded-full text-xs bg-slate-100 dark:bg-emerald-950/60 text-slate-500 dark:text-slate-300/80 hover:bg-slate-200/70 dark:hover:bg-emerald-900/50 transition-all border border-slate-200/80 dark:border-emerald-500/20"
          >
            <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate">
              {language === 'te' ? 'పంటలు, పొలాలు, నివేదికలు వెతకండి...' : 'Search fields, crops, reports...'}
            </span>
          </button>
        </div>

        {/* Right: Actions, Quick Add, Notifications & Farmer Profile */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-emerald-500/20 bg-white/60 dark:bg-emerald-950/50 text-xs font-bold text-slate-700 dark:text-emerald-200 hover:bg-slate-100 dark:hover:bg-emerald-900/60 transition-colors"
            title={language === 'te' ? 'Switch to English' : 'తెలుగులోకి మార్చండి'}
          >
            <Languages className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{language === 'te' ? 'తెలుగు' : 'EN'}</span>
          </button>

          {/* Dark / Light Mode Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-slate-200 dark:border-emerald-500/20 bg-white/60 dark:bg-emerald-950/50 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-emerald-900/60 transition-colors"
            aria-label="Toggle Dark Mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative p-2 rounded-full border border-slate-200 dark:border-emerald-500/20 bg-white/60 dark:bg-emerald-950/50 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-emerald-900/60 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#0d2117] shadow-2xl border border-slate-200 dark:border-emerald-500/20 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-emerald-500/15">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                      {language === 'te' ? 'నోటిఫికేషన్లు' : 'Notifications'}
                    </span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-100 dark:divide-emerald-500/10 max-h-72 overflow-y-auto my-2">
                  {notifications.slice(0, 4).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        setShowNotifications(false);
                        navigate(n.link || '/notifications');
                      }}
                      className={`p-2.5 rounded-xl transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-emerald-950/60 ${
                        !n.isRead ? 'bg-emerald-50/50 dark:bg-emerald-950/30' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {language === 'te' && n.teluguTitle ? n.teluguTitle : n.title}
                        </h4>
                        {!n.isRead && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                        {n.message}
                      </p>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        {n.timestamp}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-emerald-500/15 text-center">
                  <Link
                    to="/notifications"
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline block"
                  >
                    View All Notifications →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Green '+' Quick Add Crop Button (from reference UI) */}
          <button
            onClick={() => navigate('/crops')}
            className="p-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/30 transition-all active:scale-95"
            title={language === 'te' ? 'కొత్త పంట జోడించండి' : 'Add New Crop'}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Farmer Profile Pill (Initials Avatar - No Photo) */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full border border-slate-200 dark:border-emerald-500/20 bg-white/60 dark:bg-emerald-950/50 hover:bg-slate-100 dark:hover:bg-emerald-900/60 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-xs font-extrabold">
                {(user.name || 'RV').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <span className="text-xs font-bold text-slate-800 dark:text-white block">
                  {language === 'te' && user.teluguName ? user.teluguName : user.name}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-emerald-400/80 block">
                  Farm Manager
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-[#0d2117] shadow-2xl border border-slate-200 dark:border-emerald-500/20 p-2 z-50 text-sm">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-emerald-500/15 mb-1">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {language === 'te' && user.teluguName ? user.teluguName : user.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user.kisanId}
                  </p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-emerald-950/60 transition-colors"
                >
                  <User className="w-4 h-4 text-emerald-500" />
                  <span>{language === 'te' ? 'రైతు ప్రొఫైల్' : 'Farmer Profile'}</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-emerald-950/60 transition-colors"
                >
                  <Sun className="w-4 h-4 text-emerald-500" />
                  <span>{language === 'te' ? 'సెట్టింగులు' : 'Settings'}</span>
                </Link>

                <div className="border-t border-slate-100 dark:border-emerald-500/15 my-1 pt-1">
                  {isLoggedIn ? (
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logoutUser();
                        navigate('/login');
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{language === 'te' ? 'లాగౌట్' : 'Sign Out'}</span>
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-emerald-600 font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span>{language === 'te' ? 'లాగిన్' : 'Sign In'}</span>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global Quick Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#0d2117] rounded-3xl shadow-2xl border border-slate-200 dark:border-emerald-500/20 overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-emerald-500/15">
              <Search className="w-5 h-5 text-emerald-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'te' ? 'పంట, వాతావరణం, మార్కెట్ లేదా ఫీచర్ టైప్ చేయండి...' : 'Search fields, crops, reports...'}
                className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
                autoFocus
              />
              <button
                onClick={() => {
                  setShowSearchModal(false);
                  setSearchQuery('');
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 max-h-80 overflow-y-auto">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
                {searchQuery ? 'Search Results' : 'Quick Navigation'}
              </span>
              <div className="space-y-1">
                {(searchQuery ? filteredSearch : searchablePages.slice(0, 7)).map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setShowSearchModal(false);
                      setSearchQuery('');
                      navigate(item.path);
                    }}
                    className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    <span>{item.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, CloudSun, Wheat, FlaskConical, Droplets,
  Bot, ScanSearch, Globe, Sparkles, TrendingUp, Landmark,
  Bell, User, Settings, X, ChevronRight, Sprout, Tractor
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { language, t, unreadCount } = useApp();
  const navigate = useNavigate();

  const navItems = [
    { name: t('dashboard'), path: '/', icon: LayoutDashboard },
    { name: t('crops'), path: '/crops', icon: Wheat },
    { name: t('satellite'), path: '/satellite', icon: Globe },
    { name: t('soil'), path: '/soil', icon: FlaskConical },
    { name: t('weather'), path: '/weather', icon: CloudSun },
    { name: t('irrigation'), path: '/irrigation', icon: Droplets },
    { name: language === 'te' ? 'డ్రోన్ & ట్రాక్టర్' : 'Autonomous Fleet', path: '/fleet', icon: Tractor },
    { name: t('disease'), path: '/disease', icon: ScanSearch },
    { name: t('recommendations'), path: '/recommendations', icon: Sparkles },
    { name: t('market'), path: '/market', icon: TrendingUp },
    { name: t('schemes'), path: '/schemes', icon: Landmark },
    { name: t('notifications'), path: '/notifications', icon: Bell, count: unreadCount },
    { name: t('profile'), path: '/profile', icon: User },
    { name: t('settings'), path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 flex flex-col bg-white dark:bg-[#091911]/90 backdrop-blur-xl border-r border-slate-200/80 dark:border-emerald-500/15 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-200/80 dark:border-emerald-500/10">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-600 dark:text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.25)]">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white block leading-none">
                Smart Agriculture
              </span>
              <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400/90 tracking-wide">
                {language === 'te' ? 'స్మార్ట్ వ్యవసాయం' : 'AI Farming Platform'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-emerald-950/50 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-emerald-600 text-white dark:bg-gradient-to-r dark:from-emerald-500/30 dark:to-emerald-500/5 dark:text-white dark:border-l-2 dark:border-emerald-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300/80 hover:bg-slate-100 dark:hover:bg-emerald-950/50 hover:text-slate-900 dark:hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                            isActive
                              ? 'text-white dark:text-emerald-400'
                              : 'text-slate-500 dark:text-emerald-500/70'
                          }`}
                        />
                        <span className="truncate">{item.name}</span>
                      </div>

                      {item.count > 0 && (
                        <span className="flex items-center justify-center h-4 min-w-[16px] px-1 rounded-full bg-red-500 text-[10px] font-bold text-white">
                          {item.count}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom AI Assistant Card (matching reference UI) */}
        <div className="p-3">
          <div className="relative overflow-hidden p-4 rounded-2xl bg-emerald-50 dark:bg-gradient-to-br dark:from-[#122d1e] dark:to-[#0c1f15] border border-emerald-200 dark:border-emerald-500/20 shadow-lg">
            {/* Subtle decorative leaf glow */}
            <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-emerald-500/15 blur-xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-bold text-xs text-slate-900 dark:text-white">
                {language === 'te' ? 'AI సహాయకుడు' : 'AI Assistant'}
              </span>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-300/80 leading-relaxed mb-3">
              {language === 'te'
                ? 'నమస్కారం! మీ పొలానికి సంబంధించి ఏదైనా అడగండి.'
                : "Hello! I'm your AI farming assistant. Ask me anything about your farm."}
            </p>

            <button
              onClick={() => {
                navigate('/assistant');
                if (window.innerWidth < 1024) onClose();
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500/20 dark:hover:bg-emerald-500/30 text-white dark:text-emerald-300 border border-transparent dark:border-emerald-400/30 text-xs font-bold transition-all"
            >
              <span>{language === 'te' ? 'AIని అడగండి' : 'Ask AI Assistant'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

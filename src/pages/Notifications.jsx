import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, CheckCircle2, CloudRain, Droplets, TrendingUp, 
  Landmark, ArrowRight, Trash2, Filter, Sparkles 
} from 'lucide-react';

export default function Notifications() {
  const { 
    language, notifications, markNotificationRead, 
    markAllNotificationsRead, t 
  } = useApp();
  const navigate = useNavigate();

  const [filterType, setFilterType] = useState('ALL');
  const [unreadOnly, setUnreadOnly] = useState(false);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'weather': return <CloudRain className="w-5 h-5 text-blue-500" />;
      case 'irrigation': return <Droplets className="w-5 h-5 text-cyan-500" />;
      case 'market': return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'scheme': return <Landmark className="w-5 h-5 text-purple-500" />;
      default: return <Bell className="w-5 h-5 text-amber-500" />;
    }
  };

  const filteredNotes = notifications.filter((n) => {
    const matchesCategory = filterType === 'ALL' || n.category === filterType;
    const matchesRead = !unreadOnly || !n.isRead;
    return matchesCategory && matchesRead;
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-7 h-7 text-emerald-600" />
            {t('notificationsTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('notificationsSub')}
          </p>
        </div>

        <button
          onClick={markAllNotificationsRead}
          className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all active:scale-95"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{t('markAllRead')}</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['ALL', 'weather', 'irrigation', 'market', 'scheme'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[11px] transition-all ${
                filterType === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={unreadOnly}
            onChange={(e) => setUnreadOnly(e.target.checked)}
            className="rounded text-emerald-600 accent-emerald-500"
          />
          <span>{t('filterUnread')}</span>
        </label>
      </div>

      {/* Notifications List */}
      {filteredNotes.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
            {t('noNotifications')}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            All your farm alerts and automated triggers are up to date.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => {
                markNotificationRead(note.id);
                if (note.link) navigate(note.link);
              }}
              className={`p-5 rounded-3xl border transition-all cursor-pointer hover:shadow-md flex items-start gap-4 ${
                !note.isRead
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
              }`}
            >
              {/* Category Icon */}
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs shrink-0">
                {getCategoryIcon(note.category)}
              </div>

              {/* Message Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {language === 'te' && note.teluguTitle ? note.teluguTitle : note.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono shrink-0">
                    {note.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {note.message}
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {note.category}
                  </span>

                  {note.link && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 hover:underline ml-auto">
                      <span>View Feature</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>

              {/* Unread indicator dot */}
              {!note.isRead && (
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-2 ring-4 ring-emerald-500/20" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

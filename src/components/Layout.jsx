import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import VoiceModal from './VoiceModal';
import Toast from './Toast';
import { useApp } from '../context/AppContext';
import { Mic } from 'lucide-react';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const { language } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07150e] text-slate-800 dark:text-slate-100 flex transition-colors relative overflow-x-hidden">
      {/* Lush Aerial Farmland Backdrop (Dark Mode) */}
      <div
        className="fixed inset-0 pointer-events-none hidden dark:block z-0"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(7, 21, 14, 0.92) 0%, rgba(10, 32, 20, 0.78) 50%, rgba(7, 21, 14, 0.94) 100%), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 relative z-10">
        {/* Top Navigation */}
        <Navbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenVoice={() => setVoiceOpen(true)}
        />

        {/* Page Container */}
        <main className="flex-1 p-4 md:p-6 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Floating Voice Assistant Trigger (bottom-right) */}
      <button
        onClick={() => setVoiceOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-2xl shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all"
        title="Open Telugu / English Voice Assistant"
      >
        <Mic className="w-4 h-4 animate-pulse" />
        <span className="text-xs hidden sm:inline">
          {language === 'te' ? 'మాట్లాడండి' : 'Voice AI'}
        </span>
      </button>

      {/* Voice Assistant Modal */}
      <VoiceModal isOpen={voiceOpen} onClose={() => setVoiceOpen(false)} />

      {/* Toast Notification Container */}
      <Toast />
    </div>
  );
}

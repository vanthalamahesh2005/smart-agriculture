import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Sprout, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Auth() {
  const { language, loginUser, setUser, showToast } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'forgot') {
      setResetSent(true);
      showToast(
        language === 'te'
          ? 'పాస్‌వర్డ్ రీసెట్ లింక్ పంపబడింది!'
          : 'Password reset instructions sent!'
      );
      return;
    }

    if (mode === 'register') {
      const savedAccounts = JSON.parse(localStorage.getItem('agri_accounts') || '[]');
      const newAcc = {
        username: identifier.trim(),
        password,
        name: name.trim() || identifier.trim()
      };
      localStorage.setItem('agri_accounts', JSON.stringify([...savedAccounts, newAcc]));
      loginUser({ name: newAcc.name, phone: '+91 98480 22334' });
      navigate('/');
      return;
    }

    // Login mode: validate the Smart Agriculture demo account or registered accounts
    const cleanUser = identifier.trim().toLowerCase();
    const savedAccounts = JSON.parse(localStorage.getItem('agri_accounts') || '[]');
    const matchedSaved = savedAccounts.find(
      (a) => a.username.toLowerCase() === cleanUser && a.password === password
    );

    if (cleanUser === 'smart agriculture' && password === 'agri@123') {
      setUser((prev) => ({
        ...prev,
        name: 'Smart Agriculture',
        teluguName: 'Smart Agriculture',
        village: ''
      }));
      loginUser({ name: 'Smart Agriculture', phone: '+91 98480 22334' });
      navigate('/');
    } else if (matchedSaved) {
      loginUser({ name: matchedSaved.name, phone: '+91 98480 22334' });
      navigate('/');
    } else {
      setError(
        language === 'te'
          ? 'తప్పు పేరు లేదా పాస్‌వర్డ్. దయచేసి Smart Agriculture / agri@123 ఉపయోగించండి.'
          : 'Invalid username or password. Use Smart Agriculture / agri@123'
      );
    }
  };

  const handleQuickFill = () => {
    setIdentifier('Smart Agriculture');
    setPassword('agri@123');
    setError('');
  };

  const handleSocialLogin = (provider) => {
    setUser((prev) => ({
      ...prev,
      name: 'Smart Agriculture',
      teluguName: 'Smart Agriculture',
      village: ''
    }));
    loginUser({ name: 'Smart Agriculture', phone: '+91 98480 22334' });
    showToast(
      language === 'te'
        ? `${provider} ద్వారా విజయవంతంగా లాగిన్ అయ్యారు!`
        : `Signed in with ${provider}!`
    );
    navigate('/');
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 relative bg-emerald-950"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=85')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle natural brightness vignette */}
      <div className="absolute inset-0 bg-emerald-950/20 pointer-events-none" />

      {/* Centered White Card matching reference UI */}
      <div className="relative z-10 w-full max-w-[420px] bg-white rounded-3xl shadow-2xl px-8 py-10 sm:px-10 sm:py-11 text-slate-900">
        {/* Brand Logo Header */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-[#147021]/10 flex items-center justify-center text-[#147021]">
            <Sprout className="w-6 h-6 stroke-[2.2]" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#147021]">
            Smart Agriculture
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl font-extrabold text-center text-slate-900 tracking-tight mb-6">
          {mode === 'login'
            ? (language === 'te' ? 'లాగిన్' : 'Log in')
            : mode === 'register'
            ? (language === 'te' ? 'సైన్ అప్' : 'Sign up')
            : (language === 'te' ? 'పాస్‌వర్డ్ రీసెట్' : 'Reset Password')}
        </h1>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'te' ? 'పూర్తి పేరు' : 'Full Name'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-slate-100/90 border border-slate-200/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#147021] focus:bg-white transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {language === 'te' ? 'పేరు / ఇమెయిల్' : 'Username or Email'}
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Smart Agriculture"
              className="w-full px-4 py-3 rounded-xl bg-slate-100/90 border border-slate-200/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#147021] focus:bg-white transition-all"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'te' ? 'పాస్‌వర్డ్' : 'Password'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl bg-slate-100/90 border border-slate-200/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#147021] focus:bg-white transition-all"
              />
            </div>
          )}

          {/* Forgot password + Quick-fill */}
          {mode === 'login' && (
            <div className="flex items-center justify-between pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setResetSent(false);
                  setError('');
                }}
                className="text-xs font-semibold text-[#147021] underline hover:text-[#0f5719]"
              >
                {language === 'te' ? 'పాస్‌వర్డ్ మర్చిపోయారా?' : 'Forgot password?'}
              </button>

              <button
                type="button"
                onClick={handleQuickFill}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-[#147021] hover:bg-emerald-100 transition-colors"
              >
                Fill demo account
              </button>
            </div>
          )}

          {mode === 'forgot' && resetSent && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Reset link sent! Check your inbox.</span>
            </div>
          )}

          {/* Primary Green Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#0e701e] hover:bg-[#0b5a18] text-white font-bold text-sm shadow-md transition-all active:scale-[0.99] mt-2"
          >
            {mode === 'login'
              ? (language === 'te' ? 'లాగిన్ అవ్వండి' : 'Log in')
              : mode === 'register'
              ? (language === 'te' ? 'నమోదు చేయండి' : 'Create account')
              : 'Send reset link'}
          </button>
        </form>

        {/* Divider: or */}
        <div className="relative flex items-center justify-center my-5">
          <div className="border-t border-slate-200 w-full" />
          <span className="px-3 text-xs text-slate-400 bg-white font-medium">or</span>
          <div className="border-t border-slate-200 w-full" />
        </div>

        {/* Social Buttons (Black pills matching reference) */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => handleSocialLogin('Google')}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#111111] hover:bg-black text-white font-semibold text-xs sm:text-sm shadow-sm transition-all active:scale-[0.99]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
            </svg>
            <span>Sign up with Google</span>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin('Apple')}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#111111] hover:bg-black text-white font-semibold text-xs sm:text-sm shadow-sm transition-all active:scale-[0.99]"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <span>Sign up with Apple</span>
          </button>
        </div>

        {/* Toggle Login / Register */}
        <div className="mt-5 text-center text-xs text-slate-500">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className="font-bold text-[#147021] hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className="font-bold text-[#147021] hover:underline"
              >
                Log in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import { Search, Bell, Menu, Sun, Moon, Languages, ChevronDown } from 'lucide-react'

export default function Header({ title, subtitle, onMenu, language, setLanguage, dark, setDark, t }) {
  return <header className="topbar">
    <button className="icon-button menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={21}/></button>
    <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>
    <div className="top-actions">
      <label className="global-search"><Search size={17}/><input placeholder={t('search')} /><kbd>⌘ K</kbd></label>
      <button className="icon-button theme-button" onClick={() => setDark(!dark)} title="Toggle theme">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
      <div className="language-select"><Languages size={17}/><select value={language} onChange={e => setLanguage(e.target.value)} aria-label="Language"><option value="en">EN</option><option value="te">తెలుగు</option></select><ChevronDown size={13}/></div>
      <button className="icon-button notification-button" title="Notifications"><Bell size={19}/><i /></button>
      <div className="header-avatar">RV</div>
    </div>
  </header>
}
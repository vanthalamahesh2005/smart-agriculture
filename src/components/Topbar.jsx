import { Menu, Search, Sun, Moon, Languages, Bell, ChevronDown } from 'lucide-react'

export default function Topbar({ t, lang, setLang, dark, setDark, onMenu, setPage }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={21}/></button>
      <div className="top-search"><Search size={17}/><input placeholder={t.search} aria-label={t.search}/><kbd>⌘ K</kbd></div>
      <div className="top-actions">
        <button className="top-action language-action" onClick={() => setLang(lang === 'en' ? 'te' : 'en')} title="Change language"><Languages size={17}/><span>{lang === 'en' ? 'EN' : 'తె'}</span><ChevronDown size={13}/></button>
        <button className="icon-button" onClick={() => setDark(!dark)} title={t.darkMode}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="icon-button notification-button" onClick={() => setPage('notifications')} title={t.notifications}><Bell size={18}/><i/></button>
        <div className="top-divider"/>
        <button className="user-mini" onClick={() => setPage('profile')}><span className="user-avatar">RV</span><span><b>Ravi Kumar</b><small>Farmer</small></span><ChevronDown size={14}/></button>
      </div>
    </header>
  )
}
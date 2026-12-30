import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../data/content';

export function Brand({ light = false, onClick }) {
  return (
    <a href="#top" className={`brand ${light ? 'brand--light' : ''}`} onClick={onClick} aria-label="세탁특공대 홈">
      <img className="brand-mark" src={`${import.meta.env.BASE_URL}images/washswat_logo.svg`} alt="" />
      <span className="brand-name">세탁특공대
        <small>{Array.from('WASH SWAT', (letter, index) => (
          <span key={index}>{letter === ' ' ? '\u00a0' : letter}</span>
        ))}</small>
      </span>
    </a>
  );
}

export default function Header({ openDownload }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onEscape = (event) => { if (event.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 900) setOpen(false); };
    window.addEventListener('keydown', onEscape);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onEscape);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return (
    <header className="header">
      <div className="header-inner container">
        <Brand onClick={() => setOpen(false)} />
        <nav className={`nav ${open ? 'nav--open' : ''}`} id="main-nav" aria-label="주 메뉴">
          {navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}
          <button className="button button--primary nav-mobile-cta" onClick={() => { setOpen(false); openDownload(); }}>앱 다운로드 <ArrowUpRight size={17} /></button>
        </nav>
        <button className="button button--primary header-cta" onClick={openDownload}>앱 다운로드 <ArrowUpRight size={17} /></button>
        <button className="menu-toggle" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(v => !v)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

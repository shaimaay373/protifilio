import { useEffect, useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { me, ui } from '../data/portfolio';
import { useUI } from '../ui';

export default function Navbar() {
  const { t, lang, mode, toggleLang, toggleMode } = useUI();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);

  return (
    <header className="nav">
      <div className="wrap">
        <a href="#top" className="logo" onClick={() => setOpen(false)}><img src="images/logo.webp" width="48" height="48" alt="" />{t(me.name)}</a>
        <nav id="menu" className={open ? 'open' : ''} aria-label={t(ui.menu)}>
          {ui.nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t(label)}</a>)}
        </nav>
        <button type="button" className="icon" onClick={toggleMode} aria-label={t(mode === 'dark' ? ui.light : ui.dark)} title={t(mode === 'dark' ? ui.light : ui.dark)}>{mode === 'dark' ? <FiSun /> : <FiMoon />}</button>
        <button type="button" className="icon lang" onClick={toggleLang} lang={lang === 'ar' ? 'en' : 'ar'} aria-label={lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'}>{lang === 'ar' ? 'EN' : 'ع'}</button>
        <button type="button" className="icon burger" onClick={() => setOpen(!open)} aria-label={t(ui.menu)} aria-expanded={open} aria-controls="menu">{open ? <FiX /> : <FiMenu />}</button>
      </div>
    </header>
  );
}

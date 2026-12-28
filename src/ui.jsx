import { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';

/* اللغة والوضع. الوضع في data-mode عشان ما يتعارضش مع أي صفحة بتعرض الموقع جواها */
const Ctx = createContext(null);
const root = document.documentElement;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* التخزين مقفول */ } };

export function UIProvider({ children }) {
  const [lang, setLang] = useState(root.lang === 'ar' ? 'ar' : 'en');
  const [mode, setMode] = useState(root.dataset.mode === 'light' ? 'light' : 'dark');
  useEffect(() => { root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = lang === 'ar' ? 'شيماء ياسر | Full-Stack Developer ومدرّبة برمجة' : 'Shaimaa Yasser | Full-Stack Developer & Programming Instructor'; }, [lang]);
  useEffect(() => { root.dataset.mode = mode; }, [mode]);
  const t = (v) => (Array.isArray(v) ? v[lang === 'ar' ? 1 : 0] : v);
  const value = {
    lang, mode, t,
    toggleLang: () => { const l = lang === 'ar' ? 'en' : 'ar'; save('sy-lang', l); setLang(l); },
    toggleMode: () => { const m = mode === 'dark' ? 'light' : 'dark'; save('sy-mode', m); setMode(m); },
  };
  return <Ctx.Provider value={value}><MotionConfig reducedMotion="user">{children}</MotionConfig></Ctx.Provider>;
}
export const useUI = () => useContext(Ctx);
export const wa = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
export const Ext = (p) => <a target="_blank" rel="noopener noreferrer" {...p} />;

export const Reveal = ({ children, delay = 0, ...p }) => (
  <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }} {...p}>{children}</motion.div>
);
export function Section({ id, head, children, className = '' }) {
  const { t } = useUI();
  return <section id={id} className={`section ${className}`}><div className="wrap"><Reveal className="head"><h2>{t(head[0])}</h2><p>{t(head[1])}</p></Reveal>{children}</div></section>;
}

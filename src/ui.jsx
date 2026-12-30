import { createContext, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Rise } from './fx';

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
    /* الوضع الجديد بيتفتح كدايرة من مكان الزرار */
    toggleMode: (e) => {
      const m = mode === 'dark' ? 'light' : 'dark';
      const go = () => { root.dataset.mode = m; setMode(m); };
      save('sy-mode', m);
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
      const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add('switching');
      const v = document.startViewTransition(() => flushSync(go));
      v.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
      v.finished.finally(() => root.classList.remove('switching'));
    },
  };
  return <Ctx.Provider value={value}><MotionConfig reducedMotion="user">{children}</MotionConfig></Ctx.Provider>;
}
export const useUI = () => useContext(Ctx);
export const wa = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
export const Ext = (p) => <a target="_blank" rel="noopener noreferrer" {...p} />;

export const Reveal = ({ children, delay = 0, ...p }) => (
  <motion.div initial={{ opacity: 0, y: 46, rotateX: 24, transformPerspective: 900 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 900 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }} {...p}>{children}</motion.div>
);
export function Section({ id, head, children, className = '' }) {
  const { t } = useUI();
  return <section id={id} className={`section ${className}`}><div className="wrap"><div className="head"><h2><Rise text={t(head[0])} letters inView /></h2><Reveal delay={0.12}><p>{t(head[1])}</p></Reveal></div>{children}</div></section>;
}

/* السكرول الناعم (Lenis). على الموبايل بنسيب سكرول الجهاز، ولو الزائر مقفّل الحركة مش بنشغله */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const NAV = 68;
const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export function startScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lenis = new Lenis({ lerp: 0.07, autoRaf: true });
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const hash = e.target.closest?.('a[href^="#"]')?.getAttribute('href');
    const el = hash?.length > 1 && document.getElementById(hash.slice(1));
    if (!el) return;
    e.preventDefault();
    if (location.hash !== hash) history.pushState(null, '', hash);
    lenis.resize();
    const y = el.id === 'top' ? 0 : el.offsetTop - NAV;
    lenis.scrollTo(y, { duration: Math.min(1 + (Math.abs(y - lenis.scroll) / innerHeight) * 0.2, 2), easing: ease, force: true });
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  });
}

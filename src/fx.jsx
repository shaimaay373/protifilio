import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SiExpress, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiReact } from 'react-icons/si';

/* كل حركات الـ 3D هنا. أي حركة مستمرة بتقف لما تخرج من الشاشة، ولو الزائر مقفّل الحركة من جهازه */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = [0.22, 1, 0.36, 1];

function useLoop(ref, setup, deps = []) {
  useEffect(() => {
    const el = ref.current;
    const { draw, stop } = setup(el);
    let id = 0;
    const tick = (now) => { draw(now / 1000); id = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) { if (calm()) draw(0); else id = requestAnimationFrame(tick); }
    });
    io.observe(el);
    return () => { cancelAnimationFrame(id); io.disconnect(); stop?.(); };
    // eslint-disable-next-line react/exhaustive-deps
  }, deps);
}

/* شريط التقدم فوق الصفحة */
export function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="progress" aria-hidden="true" style={{ scaleX: useSpring(scrollYProgress, { stiffness: 120, damping: 28 }) }} />;
}

/* عنوان كلماته بتقوم من تحت. الاسم بالإنجليزي بيتقسم حروف، والعربي كلمات عشان الحروف متوصلة */
export function Rise({ text, letters = false, delay = 0, inView = false }) {
  const parts = letters && !/[\u0600-\u06ff]/.test(text) ? text.split(' ').map((w) => [...w]) : text.split(' ').map((w) => [w]);
  const to = { opacity: 1, y: 0, rotateX: 0 };
  let n = 0;
  return (
    <span key={text}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {parts.map((w, i) => (
          <span key={i}>{i > 0 && ' '}<span className="rise">
            {w.map((c, k) => <motion.span key={k} initial={{ opacity: 0, y: '0.6em', rotateX: -95 }} {...(inView ? { whileInView: to, viewport: { once: true, margin: '-40px' } } : { animate: to })} transition={{ duration: 0.75, delay: delay + n++ * (letters ? 0.045 : 0.09), ease: EASE }}>{c}</motion.span>)}
          </span></span>
        ))}
      </span>
    </span>
  );
}

/* كارت بيميل ناحية الماوس ومعاه لمعة */
export function Tilt({ max = 9, className = '', children, ...p }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse' || calm()) return;
    const el = ref.current, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${(x - 0.5) * 2 * max}deg`);
    el.style.setProperty('--rx', `${(0.5 - y) * 2 * max}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };
  const leave = () => ['--rx', '--ry'].forEach((k) => ref.current.style.setProperty(k, '0deg'));
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...p}>{children}<i className="glare" aria-hidden="true" /></div>;
}

/* صورة المشروع بتبقى نايمة لورا وتقوم مع السكرول */
export function Stand({ children }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.6'] });
  const k = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const rotateX = useTransform(k, [0, 1], [38, 0]);
  const scale = useTransform(k, [0, 1], [0.86, 1]);
  return <div ref={ref} className="stand"><motion.div style={still ? undefined : { rotateX, scale, transformPerspective: 1100, transformOrigin: '50% 100%' }}>{children}</motion.div></div>;
}

/* خط المسيرة بيترسم مع السكرول */
export function Line({ children }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <ol ref={ref}><motion.i className="line-fill" aria-hidden="true" style={{ scaleY: still ? 1 : scaleY }} />{children}</ol>;
}

/* موجة نقط مجسمة */
export function Wave({ className = '', color = '--p' }) {
  const ref = useRef(null);
  useLoop(ref, (cv) => {
    const g = cv.getContext('2d');
    let w = 0, h = 0, fill = '', mx = 0, tx = 0;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
    const paint = () => { fill = getComputedStyle(cv).getPropertyValue(color); };
    const move = (e) => { tx = e.clientX / innerWidth - 0.5; };
    const ro = new ResizeObserver(size), mo = new MutationObserver(paint);
    size(); paint();
    ro.observe(cv); mo.observe(document.documentElement, { attributeFilter: ['data-mode'] });
    addEventListener('pointermove', move, { passive: true });
    return {
      draw(t) {
        mx += (tx - mx) * 0.05;
        g.clearRect(0, 0, w, h);
        g.fillStyle = fill;
        const cols = w < 700 ? 26 : 46;
        for (let r = 0; r < 20; r++) {
          const z = 1 + r * 0.2, s = 1 / z, y0 = h * 0.12 + h * 0.8 * s;
          g.globalAlpha = 0.75 * s;
          for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1) - 0.5, x = w / 2 + (u * 2.6 + mx * 0.35 * (z - 1)) * w * s;
            if (x < -6 || x > w + 6) continue;
            const y = y0 + Math.sin(u * 13 + t * 1.1 + r * 0.35) * 20 * s + Math.cos(r * 0.6 - t * 0.9) * 14 * s, d = 5.4 * s;
            g.fillRect(x - d / 2, y - d / 2, d, d);
          }
        }
      },
      stop() { ro.disconnect(); mo.disconnect(); removeEventListener('pointermove', move); },
    };
  });
  return <canvas ref={ref} className={`wave ${className}`} aria-hidden="true" />;
}

/* أيقونات الأدوات بتلف حوالين الصورة: ورا وقدام */
const TOOLS = [SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiNextdotjs, SiExpress];
export function Orbit() {
  const ref = useRef(null);
  useLoop(ref, (box) => {
    const items = [...box.children];
    let rx = 0, ry = 0;
    const size = () => { const w = box.clientWidth; rx = Math.min(w * 0.8, document.documentElement.clientWidth / 2 - 34); ry = w * 0.17; };
    size();
    addEventListener('resize', size);
    return {
      draw(t) {
        items.forEach((el, i) => {
          const a = t * 0.55 + (i / items.length) * Math.PI * 2, x = Math.cos(a) * rx, z = Math.sin(a), k = 0.74 + (z + 1) * 0.17;
          el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${z * ry - x * 0.16}px, 0) scale(${k}) rotateY(${Math.cos(a) * -38}deg) rotateZ(${Math.sin(t + i) * 6}deg)`;
          el.style.zIndex = z > 0 ? 3 : 1;
          el.style.opacity = 0.6 + (z + 1) * 0.2;
        });
      },
      stop() { removeEventListener('resize', size); },
    };
  });
  return <div ref={ref} className="orbit" aria-hidden="true">{TOOLS.map((I, i) => <span key={i}><I /></span>)}</div>;
}

/* كورة المهارات: بتلف لوحدها وتتسحب بالماوس أو الإيد */
export function Sphere({ words }) {
  const ref = useRef(null);
  useLoop(ref, (box) => {
    const items = [...box.children], N = items.length;
    const pts = items.map((_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
    let ax = -0.25, ay = 0, vx = 0, vy = 0.006, held = null, R = 0;
    const size = () => { R = Math.min(box.clientWidth * 0.37, box.clientHeight * 0.42); };
    const down = (e) => { held = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!held) return; vy = (e.clientX - held[0]) * 0.006; vx = (e.clientY - held[1]) * -0.006; ay += vy; ax += vx; held = [e.clientX, e.clientY]; };
    const up = () => { held = null; };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);
    const ev = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up]];
    ev.forEach(([n, f]) => box.addEventListener(n, f));
    return {
      draw() {
        if (!held) { vy += (0.006 - vy) * 0.03; vx *= 0.95; ay += vy; ax += vx; ax += (-0.25 - ax) * 0.01; }
        const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
        items.forEach((el, i) => {
          const [x, y, z] = pts[i], X = x * cy + z * sy, Z0 = z * cy - x * sy, Y = y * cx - Z0 * sx, Z = y * sx + Z0 * cx, s = 1 / (1.55 - Z * 0.55);
          el.style.transform = `translate(-50%, -50%) translate(${X * R}px, ${Y * R}px) scale(${s})`;
          el.style.opacity = 0.34 + (Z + 1) * 0.33;
          el.style.zIndex = Math.round((Z + 1) * 50);
        });
      },
      stop() { ro.disconnect(); ev.forEach(([n, f]) => box.removeEventListener(n, f)); },
    };
  }, [words.join()]);
  return <div ref={ref} className="sphere" aria-hidden="true" dir="ltr">{words.map((w) => <span key={w}>{w}</span>)}</div>;
}

/* مكعبات كود بتلف في الخلفية */
const FACES = ['</>', '{ }', 'SY', '( )', '=>', '#'];
export const Cubes = () => <div className="cubes" aria-hidden="true">{[0, 1, 2, 3].map((n) => <div key={n} className={`cube c${n}`}>{FACES.map((f) => <b key={f} dir="ltr">{f}</b>)}</div>)}</div>;

/* الصورة بتتحرك مع الماوس بعمق */
export function useParallax() {
  const ref = useRef(null);
  useLoop(ref, (el) => {
    let x = 0, y = 0, tx = 0, ty = 0;
    const move = (e) => { if (e.pointerType === 'mouse') { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; } };
    addEventListener('pointermove', move, { passive: true });
    return { draw() { x += (tx - x) * 0.07; y += (ty - y) * 0.07; el.style.setProperty('--mx', x.toFixed(4)); el.style.setProperty('--my', y.toFixed(4)); }, stop() { removeEventListener('pointermove', move); } };
  });
  return ref;
}

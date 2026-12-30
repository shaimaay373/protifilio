import { useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { Stand, Tilt } from '../fx';
import { more, projects, ui } from '../data/portfolio';
import { Ext, Reveal, Section, useUI } from '../ui';

/* الصور بتتسحب بالإيد على الموبايل، وبالأسهم على الكمبيوتر */
function Gallery({ images, title }) {
  const { t } = useUI();
  const box = useRef(null);
  const [i, setI] = useState(0);
  const go = (n) => { const k = (n + images.length) % images.length; box.current.scrollTo({ left: k * box.current.clientWidth, behavior: 'smooth' }); };
  /* الصور بتلف زي المكعب وانتي بتقلبي */
  const turn = (el) => {
    const at = el.scrollLeft / el.clientWidth;
    setI(Math.round(at));
    [...el.children].forEach((im, n) => { const d = Math.max(-1, Math.min(1, n - at)); im.style.transform = d ? `rotateY(${d * 52}deg)` : ''; im.style.transformOrigin = d > 0 ? '0 50%' : '100% 50%'; });
  };
  return (
    <div className="gallery" dir="ltr">
      <div className="strip" ref={box} tabIndex={images.length > 1 ? 0 : undefined} role="group" aria-label={title} onScroll={(e) => turn(e.currentTarget)}>
        {images.map((src, n) => <img key={src} src={src} loading="lazy" decoding="async" width="1200" height="675" alt={`${title}, ${t(ui.shot)} ${n + 1}`} />)}
      </div>
      {images.length > 1 && <>
        <button type="button" className="arr l" onClick={() => go(i - 1)} aria-label={t(ui.prev)}><FiChevronLeft /></button>
        <button type="button" className="arr r" onClick={() => go(i + 1)} aria-label={t(ui.next)}><FiChevronRight /></button>
        <span className="count" aria-hidden="true">{i + 1} / {images.length}</span>
      </>}
    </div>
  );
}
function Links({ p }) {
  const { t } = useUI();
  return <div className="row">{p.demo && <Ext className="btn sm" href={p.demo}><FiExternalLink aria-hidden="true" />{t(ui.live)}</Ext>}{p.github && <Ext className="btn sm line" href={p.github}><FiGithub aria-hidden="true" />{t(ui.code)}</Ext>}{p.status && <span className="soon">{t(p.status)}</span>}</div>;
}
export default function Projects() {
  const { t } = useUI();
  return (
    <Section id="projects" head={ui.projects}>
      <div className="works">
        {projects.map((p, n) => (
          <div key={p.id} className={n === 0 ? 'work wide' : 'work'}>
            <Stand><Tilt max={n === 0 ? 5 : 7}><Gallery images={p.images} title={t(p.title)} /></Tilt></Stand>
            <Reveal className="work-text"><small>{t(p.kind)}</small><h3>{t(p.title)}</h3><p>{t(p.text)}</p>{p.tech.length > 0 && <p className="tech" dir="ltr">{p.tech.join(' · ')}</p>}<Links p={p} /></Reveal>
          </div>
        ))}
      </div>
      <h3 className="sub">{t(ui.more)}</h3>
      <ul className="more">{more.map((p) => <li key={p.title[0]}><Reveal className="more-row"><div><b>{t(p.title)}</b><p>{t(p.text)}</p></div><span className="tech" dir="ltr">{p.tech}</span><Links p={p} /></Reveal></li>)}</ul>
    </Section>
  );
}

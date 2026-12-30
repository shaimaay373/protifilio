import { useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { Stand, Tilt } from '../fx';
import { more, projects, ui } from '../data/portfolio';
import { Ext, Reveal, Section } from '../ui';

/* الصور بتتسحب بالإيد على الموبايل، وبالأسهم على الكمبيوتر */
function Gallery({ images, title }) {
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
    <div className="gallery">
      <div className="strip" ref={box} tabIndex={images.length > 1 ? 0 : undefined} role="group" aria-label={title} onScroll={(e) => turn(e.currentTarget)}>
        {images.map((src, n) => <img key={src} src={src} loading="lazy" decoding="async" width="1200" height="675" alt={`${title}, ${ui.shot} ${n + 1}`} />)}
      </div>
      {images.length > 1 && <>
        <button type="button" className="arr l" onClick={() => go(i - 1)} aria-label={ui.prev}><FiChevronLeft /></button>
        <button type="button" className="arr r" onClick={() => go(i + 1)} aria-label={ui.next}><FiChevronRight /></button>
        <span className="count" aria-hidden="true">{i + 1} / {images.length}</span>
      </>}
    </div>
  );
}
function Links({ p }) {
  return <div className="row">{p.demo && <Ext className="btn sm" href={p.demo}><FiExternalLink aria-hidden="true" />{ui.live}</Ext>}{p.github && <Ext className="btn sm line" href={p.github}><FiGithub aria-hidden="true" />{ui.code}</Ext>}{p.status && <span className="soon">{p.status}</span>}</div>;
}
export default function Projects() {
  return (
    <Section id="projects" head={ui.projects}>
      <div className="works">
        {projects.map((p, n) => (
          <div key={p.id} className={n === 0 ? 'work wide' : 'work'}>
            <Stand><Tilt max={n === 0 ? 5 : 7}><Gallery images={p.images} title={p.title} /></Tilt></Stand>
            <Reveal className="work-text"><small>{p.kind}</small><h3>{p.title}</h3><p>{p.text}</p>{p.tech.length > 0 && <p className="tech">{p.tech.join(' · ')}</p>}<Links p={p} /></Reveal>
          </div>
        ))}
      </div>
      <h3 className="sub">{ui.more}</h3>
      <ul className="more">{more.map((p) => <li key={p.title}><Reveal className="more-row"><div><b>{p.title}</b><p>{p.text}</p></div><span className="tech">{p.tech}</span><Links p={p} /></Reveal></li>)}</ul>
    </Section>
  );
}

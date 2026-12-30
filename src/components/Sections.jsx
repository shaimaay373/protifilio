import { FiAward, FiCheck, FiCode, FiCpu, FiGithub, FiLinkedin, FiMail, FiMonitor, FiSmile } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { certificates, courses, journey, me, skills, ui } from '../data/portfolio';
import { Cubes, Line, Rise, Sphere, Tilt, Wave } from '../fx';
import { Ext, Reveal, Section, wa } from '../ui';

const ICONS = { kids: FiSmile, code: FiCode, ai: FiCpu, online: FiMonitor };

export function Courses() {
  return (
    <Section id="courses" head={ui.courses} className="tint">
      <div className="courses">
        {courses.map((c, n) => {
          const Icon = ICONS[c.icon];
          return <Reveal key={c.icon} delay={n * 0.09}><Tilt max={11} className="course"><span className="big" aria-hidden="true"><Icon /></span><h3>{c.title}</h3><p>{c.text}</p><ul>{c.points.map((x) => <li key={x}><FiCheck aria-hidden="true" />{x}</li>)}</ul><Ext className="wa" href={wa(me.whatsapp, c.ask)}><FaWhatsapp aria-hidden="true" />{ui.book}</Ext></Tilt></Reveal>;
        })}
      </div>
    </Section>
  );
}
export function Skills() {
  return <Section id="skills" head={ui.skills}><div className="skills-3d"><Sphere words={skills.slice(0, 3).flatMap((s) => s.items.filter((x) => !['JWT authentication', 'Arabic (native)', 'English'].includes(x)))} /><dl className="skills">{skills.map((s, n) => <Reveal key={s.title} delay={n * 0.05}><dt>{s.title}</dt><dd>{s.items.map((x) => <span key={x}>{x}</span>)}</dd></Reveal>)}</dl></div></Section>;
}
export function Journey() {
  return (
    <Section id="journey" head={ui.journey} className="tint">
      <div className="journey">
        <Line>{journey.map((j) => <li key={j.title}><Reveal><time>{j.when}</time><h3>{j.title}</h3>{j.text && <p>{j.text}</p>}</Reveal></li>)}</Line>
        <Reveal><Tilt max={6} className="certs"><h3>{ui.certs}</h3><ul>{certificates.map((c) => <li key={c}><FiAward aria-hidden="true" /><span>{c}</span></li>)}</ul></Tilt></Reveal>
      </div>
    </Section>
  );
}
export function Contact() {
  return (
    <section id="contact" className="contact">
      <Wave className="low" color="--wave" />
      <Cubes />
      <div className="wrap">
        <div><h2><Rise text={ui.contact[0]} inView /></h2><Reveal delay={0.12}><p>{ui.contact[1]}</p></Reveal></div>
        <Reveal delay={0.1} className="ways">
          <Ext href={wa(me.whatsapp, ui.hireMsg)}><FaWhatsapp aria-hidden="true" /><span>{ui.whatsapp}<b>{me.phone}</b></span></Ext>
          <a href={`mailto:${me.email}`}><FiMail aria-hidden="true" /><span>{ui.email}<b>{me.email}</b></span></a>
          <Ext href={me.linkedin}><FiLinkedin aria-hidden="true" /><span>LinkedIn<b>shaimaa-yasser</b></span></Ext>
          <Ext href={me.github}><FiGithub aria-hidden="true" /><span>GitHub<b>shaimaay373</b></span></Ext>
        </Reveal>
        <footer>© {new Date().getFullYear()} {me.name}, {me.place}</footer>
      </div>
    </section>
  );
}

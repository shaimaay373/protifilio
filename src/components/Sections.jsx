import { FiAward, FiCheck, FiCode, FiCpu, FiGithub, FiLinkedin, FiMail, FiMonitor, FiSmile } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { certificates, courses, journey, me, skills, ui } from '../data/portfolio';
import { Cubes, Line, Rise, Sphere, Tilt, Wave } from '../fx';
import { Ext, Reveal, Section, useUI, wa } from '../ui';

const ICONS = { kids: FiSmile, code: FiCode, ai: FiCpu, online: FiMonitor };

export function Courses() {
  const { t } = useUI();
  return (
    <Section id="courses" head={ui.courses} className="tint">
      <div className="courses">
        {courses.map((c, n) => {
          const Icon = ICONS[c.icon];
          return <Reveal key={c.icon} delay={n * 0.09}><Tilt max={11} className="course"><span className="big" aria-hidden="true"><Icon /></span><h3>{t(c.title)}</h3><p>{t(c.text)}</p><ul>{c.points.map((x) => <li key={x[0]}><FiCheck aria-hidden="true" />{t(x)}</li>)}</ul><Ext className="wa" href={wa(me.whatsapp, c.ask)}><FaWhatsapp aria-hidden="true" />{t(ui.book)}</Ext></Tilt></Reveal>;
        })}
      </div>
    </Section>
  );
}
export function Skills() {
  const { t } = useUI();
  return <Section id="skills" head={ui.skills}><div className="skills-3d"><Sphere words={skills.slice(0, 3).flatMap((s) => s.items.filter((x) => !Array.isArray(x)))} /><dl className="skills">{skills.map((s, n) => <Reveal key={s.title[0]} delay={n * 0.05}><dt>{t(s.title)}</dt><dd>{s.items.map((x) => <span key={t(x)} dir="auto">{t(x)}</span>)}</dd></Reveal>)}</dl></div></Section>;
}
export function Journey() {
  const { t } = useUI();
  return (
    <Section id="journey" head={ui.journey} className="tint">
      <div className="journey">
        <Line>{journey.map((j) => <li key={j.title[0]}><Reveal><time>{t(j.when)}</time><h3>{t(j.title)}</h3>{j.text && <p>{t(j.text)}</p>}</Reveal></li>)}</Line>
        <Reveal><Tilt max={6} className="certs"><h3>{t(ui.certs)}</h3><ul>{certificates.map((c) => <li key={c[0]}><FiAward aria-hidden="true" /><span>{t(c)}</span></li>)}</ul></Tilt></Reveal>
      </div>
    </Section>
  );
}
export function Contact() {
  const { t } = useUI();
  return (
    <section id="contact" className="contact">
      <Wave className="low" color="--wave" />
      <Cubes />
      <div className="wrap">
        <div><h2><Rise text={t(ui.contact[0])} inView /></h2><Reveal delay={0.12}><p>{t(ui.contact[1])}</p></Reveal></div>
        <Reveal delay={0.1} className="ways">
          <Ext href={wa(me.whatsapp, ui.hireMsg)}><FaWhatsapp aria-hidden="true" /><span>{t(ui.whatsapp)}<b dir="ltr">{me.phone}</b></span></Ext>
          <a href={`mailto:${me.email}`}><FiMail aria-hidden="true" /><span>{t(ui.email)}<b dir="ltr">{me.email}</b></span></a>
          <Ext href={me.linkedin}><FiLinkedin aria-hidden="true" /><span>LinkedIn<b dir="ltr">shaimaa-yasser</b></span></Ext>
          <Ext href={me.github}><FiGithub aria-hidden="true" /><span>GitHub<b dir="ltr">shaimaay373</b></span></Ext>
        </Reveal>
        <footer>© {new Date().getFullYear()} {t(me.name)}, {t(me.place)}</footer>
      </div>
    </section>
  );
}

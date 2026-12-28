import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { facts, me, ui } from '../data/portfolio';
import { Ext, useUI, wa } from '../ui';

const up = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } });

export default function Hero() {
  const { t } = useUI();
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <motion.h1 {...up(0)}>{t(me.name)}</motion.h1>
          <motion.p className="roles" {...up(0.08)}>{t(me.roles).map((r) => <span key={r}>{r}</span>)}</motion.p>
          <motion.p className="intro" {...up(0.16)}>{t(me.intro)}</motion.p>
          <motion.div className="row" {...up(0.24)}>
            <a className="btn" href="#projects">{t(ui.seeWork)}<FiArrowDown aria-hidden="true" /></a>
            <Ext className="btn line" href={wa(me.whatsapp, 'السلام عليكم، عايز أسأل عن كورسات البرمجة')}><FaWhatsapp aria-hidden="true" />{t(ui.askCourse)}</Ext>
          </motion.div>
          <motion.div className="row links" {...up(0.32)}>
            <span><FiMapPin aria-hidden="true" />{t(me.place)}</span>
            <Ext href={me.github}><FiGithub aria-hidden="true" />GitHub</Ext>
            <Ext href={me.linkedin}><FiLinkedin aria-hidden="true" />LinkedIn</Ext>
            <a href={`mailto:${me.email}`}><FiMail aria-hidden="true" />{t(ui.email)}</a>
          </motion.div>
        </div>
        <motion.div className="portrait" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <img src="images/shaimaa.webp" width="536" height="820" alt={t(ui.photo)} fetchPriority="high" />
        </motion.div>
      </div>
      <div className="facts"><dl className="wrap">{facts.map((f) => <div key={f.value[0]}><dt>{t(f.value)}</dt><dd>{t(f.label)}</dd></div>)}</dl></div>
    </section>
  );
}

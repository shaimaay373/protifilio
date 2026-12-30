import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { facts, me, ui } from '../data/portfolio';
import { Orbit, Rise, Wave, useParallax } from '../fx';
import { Ext, wa } from '../ui';

const up = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: delay + 0.35, ease: [0.22, 1, 0.36, 1] } });

export default function Hero() {
  const ref = useParallax();
  return (
    <section id="top" className="hero" ref={ref}>
      <Wave />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1><Rise text={me.name} letters /></h1>
          <motion.p className="roles" {...up(0.08)}>{me.roles.map((r) => <span key={r}>{r}</span>)}</motion.p>
          <motion.p className="intro" {...up(0.16)}>{me.intro}</motion.p>
          <motion.div className="row" {...up(0.24)}>
            <a className="btn" href="#projects">{ui.seeWork}<FiArrowDown aria-hidden="true" /></a>
            <Ext className="btn line" href={wa(me.whatsapp, 'Hi Shaimaa, I would like to ask about your programming courses.')}><FaWhatsapp aria-hidden="true" />{ui.askCourse}</Ext>
          </motion.div>
          <motion.div className="row links" {...up(0.32)}>
            <span><FiMapPin aria-hidden="true" />{me.place}</span>
            <Ext href={me.github}><FiGithub aria-hidden="true" />GitHub</Ext>
            <Ext href={me.linkedin}><FiLinkedin aria-hidden="true" />LinkedIn</Ext>
            <a href={`mailto:${me.email}`}><FiMail aria-hidden="true" />{ui.email}</a>
          </motion.div>
        </div>
        <motion.div className="portrait" initial={{ opacity: 0, y: 90, rotateY: -35, transformPerspective: 1000 }} animate={{ opacity: 1, y: 0, rotateY: 0, transformPerspective: 1000 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <Orbit />
          <img src="images/shaimaa.webp" width="536" height="820" alt={ui.photo} fetchPriority="high" />
        </motion.div>
      </div>
      <div className="facts"><dl className="wrap">{facts.map((f) => <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}</dl></div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { FiBookOpen, FiCpu, FiMonitor, FiUsers, FiCheck, FiArrowRight } from 'react-icons/fi';
import { services, teachingHighlight } from '../../data/portfolio';
import ScrollReveal from '../ui/ScrollReveal';
import SectionHeader from '../ui/SectionHeader';

const iconMap = {
  children: FiUsers,
  bac1: FiBookOpen,
  bac2: FiCpu,
  online: FiMonitor,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <SectionHeader
        tag="Services"
        title="Services"
        subtitle="Programming Courses & Educational Support"
      />

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] || FiBookOpen;

          return (
            <ScrollReveal key={service.id} delay={index * 0.08}>
              <article className="service-card glass-card">
                <div className="service-icon-wrap" aria-hidden="true">
                  <Icon />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <FiCheck aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <motion.a
                  href="#contact"
                  className="btn-outline service-cta"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Me
                  <FiArrowRight aria-hidden="true" />
                </motion.a>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.15}>
        <div className="teaching-highlight glass-card">
          <div className="teaching-highlight-content">
            <h3 className="teaching-highlight-title">{teachingHighlight.title}</h3>
            <p className="teaching-highlight-text">{teachingHighlight.text}</p>
          </div>
          <motion.a
            href={teachingHighlight.href}
            className="btn-primary"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {teachingHighlight.cta}
          </motion.a>
        </div>
      </ScrollReveal>
    </section>
  );
}

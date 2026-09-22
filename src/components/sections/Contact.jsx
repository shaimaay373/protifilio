import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiBookOpen, FiCode } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolio';
import ScrollReveal from '../ui/ScrollReveal';
import SectionHeader from '../ui/SectionHeader';

const contactLinks = [
  {
    href: `mailto:${personalInfo.email}`,
    label: 'Email',
    icon: FiMail,
    text: personalInfo.email,
  },
  {
    href: `tel:${personalInfo.phone.replace(/\s/g, '')}`,
    label: 'Phone',
    icon: FiPhone,
    text: personalInfo.phone,
  },
  {
    href: personalInfo.linkedin,
    label: 'LinkedIn',
    icon: FiLinkedin,
    text: 'LinkedIn Profile',
    external: true,
  },
  {
    href: personalInfo.github,
    label: 'GitHub',
    icon: FiGithub,
    text: 'GitHub Profile',
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <SectionHeader
        tag="Contact"
        title="Let's Connect"
        subtitle="Development opportunities, programming courses, and collaborations"
      />

      <ScrollReveal>
        <div className="contact-card glass-card">
          <p className="contact-intro">
            Whether you are looking for a junior full-stack developer, interested in programming
            courses, or want to discuss a project or collaboration, feel free to get in touch.
          </p>

          <div className="contact-cta-row">
            <motion.a
              href={`mailto:${personalInfo.email}?subject=Programming%20Courses%20Inquiry`}
              className="btn-primary contact-cta-btn"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiBookOpen aria-hidden="true" />
              Programming Courses
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}?subject=Developer%20Opportunities`}
              className="btn-outline contact-cta-btn"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiCode aria-hidden="true" />
              Developer Opportunities
            </motion.a>
          </div>

          <p className="contact-location">
            <FiMapPin aria-hidden="true" />
            {personalInfo.location}
          </p>

          <div className="contact-links">
            {contactLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="contact-link"
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <link.icon aria-hidden="true" />
                <span>{link.text}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

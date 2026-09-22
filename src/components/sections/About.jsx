import { personalInfo, aboutContent, highlights, skillCategories } from '../../data/portfolio';
import LazyImage from '../ui/LazyImage';
import ScrollReveal from '../ui/ScrollReveal';
import SectionHeader from '../ui/SectionHeader';

export default function About() {
  const topSkills = skillCategories
    .filter((c) => ['Frontend', 'Backend', 'Database', 'Tools'].includes(c.title))
    .flatMap((c) => c.skills)
    .slice(0, 12);

  return (
    <section id="about" className="section section-alt">
      <SectionHeader
        tag="About Me"
        title="About Me"
        subtitle="Developer, Instructor, and Technology Enthusiast"
      />

      <div className="about-grid">
        <ScrollReveal className="about-photo-wrap">
          <div className="about-photo-frame glass-card">
            <LazyImage
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} - About Me`}
              className="about-photo"
            />
          </div>
          <div className="about-contact-quick">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="about-text">
          {aboutContent.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}

          <div className="skills-list">
            {topSkills.map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="about-metrics">
          {highlights.map((item) => (
            <div key={item.label} className="metric-card glass-card">
              <span className="metric-num">{item.value}</span>
              <span className="metric-label">{item.label}</span>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

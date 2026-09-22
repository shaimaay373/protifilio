import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { experience } from '../../data/portfolio';
import ScrollReveal from '../ui/ScrollReveal';
import SectionHeader from '../ui/SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <SectionHeader
        tag="Experience & Training"
        title="My Journey"
        subtitle="Teaching, internships, training programs, and community involvement"
      />

      <div className="timeline">
        {experience.map((item, index) => {
          const Icon = item.type === 'Teaching' ? FiBookOpen : FiBriefcase;

          return (
            <ScrollReveal key={`${item.title}-${item.period}`} delay={index * 0.08}>
              <article className="timeline-item glass-card">
                <div className="timeline-marker" aria-hidden="true">
                  <Icon />
                </div>
                <div className="timeline-content">
                  <span className="timeline-type">{item.type}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <time className="timeline-period">{item.period}</time>
                  {item.description && <p className="timeline-desc">{item.description}</p>}
                  {item.responsibilities?.length > 0 && (
                    <ul className="timeline-list">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

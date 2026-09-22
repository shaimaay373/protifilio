import { personalInfo } from '../../data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Built with React &amp; ❤️ by {personalInfo.name} — 2026
      </p>
      <p className="footer-sub">
        Full-Stack Developer · Programming &amp; AI Instructor · {personalInfo.location}
      </p>
    </footer>
  );
}

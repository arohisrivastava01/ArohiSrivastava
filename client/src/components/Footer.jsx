import { profile } from '../data/profile';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand" aria-label="Arohi Srivastava brand">
          <Logo size="sm" title="AS — Arohi Srivastava" />
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}

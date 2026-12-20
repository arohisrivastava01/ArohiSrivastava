import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import Logo from './Logo';

const titles = ['Full-Stack Developer', 'MCA Student at MIT Manipal', 'Python & Django Intern', 'React & Node.js Builder'];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setTitleIndex((index) => (index + 1) % titles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero section">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <div className="status-badge"><span /> Available for opportunities</div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <div className="role-line"><span key={titleIndex}>{titles[titleIndex]}</span></div>
          <p className="hero-about">Software developer and MCA candidate at MIT Manipal, focused on building scalable full-stack applications, clean databases, and practical AI experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View Projects</a>
            <a className="button button-secondary" href="#contact">Contact Me</a>
          </div>
          <div className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
        <div className="hero-visual reveal" aria-label="Developer profile illustration">
          <div className="hero-logo-accent" aria-hidden="true">
            <Logo size="lg" title="AS" decorative />
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-bar"><i /><i /><i /></div>
            <pre><span>const</span> developer = {'{'}{'\n'}  name: <b>"Arohi"</b>,{'\n'}  stack: <b>"Full-Stack"</b>,{'\n'}  curious: <em>true</em>{'\n'}{'}'};
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

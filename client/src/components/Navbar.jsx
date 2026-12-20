import { useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import Logo from './Logo';

const links = [
  ['home', 'Home'], ['skills', 'Skills'], ['journey', 'Journey'],
  ['projects', 'Projects'], ['contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links.map(([id]) => id));

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Primary navigation">
        <a className="nav-brand" href="#home" aria-label="Arohi Srivastava home" onClick={() => setOpen(false)}>
          <Logo size="sm" title="AS — Arohi Srivastava home" />
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-resume" href="https://github.com/arohisrivastava01" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </nav>
    </header>
  );
}

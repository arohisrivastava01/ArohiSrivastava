import { skills } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="section section-tinted">
      <div className="container">
        <header className="section-heading reveal">
          <p className="eyebrow">Technical toolkit</p>
          <h2>Skills & Technologies</h2>
        </header>
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skills-card reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-badges">
                {group.items.map((item) => <span className="skill-badge" key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

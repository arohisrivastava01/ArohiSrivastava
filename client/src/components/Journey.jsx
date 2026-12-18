export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <header className="section-heading reveal">
          <p className="eyebrow">Learning & experience</p>
          <h2>My Journey</h2>
        </header>
        <div className="journey-grid">
          <div className="journey-column reveal">
            <h3>Experience</h3>
            <article className="timeline-item">
              <div className="timeline-dot" />
              <p className="timeline-date">Industry Experience</p>
              <h4>Python & Django Intern</h4>
              <a href="https://in.linkedin.com/company/hindtechitsolutions" target="_blank" rel="noreferrer">Hindtech IT Solutions</a>
              <p>Built and maintained backend features using Python and Django, working with REST endpoints, database models, and web application workflows.</p>
            </article>
          </div>
          <div className="journey-column reveal">
            <h3>Education</h3>
            <article className="timeline-item">
              <div className="timeline-dot" />
              <p className="timeline-date">First Year · Ongoing</p>
              <h4>Master of Computer Applications</h4>
              <span>MIT Manipal</span>
            </article>
            <article className="timeline-item">
              <div className="timeline-dot" />
              <p className="timeline-date">2023</p>
              <h4>Bachelor of Computer Applications</h4>
              <span>Babu Banarasi Das University (BBDU)</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

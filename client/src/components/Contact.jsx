import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';
const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => setForm((value) => ({ ...value, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus(null);
    if (Object.values(form).some((value) => !value.trim())) {
      setStatus({ type: 'error', text: 'Please complete every field.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Message could not be sent.');
      setForm(initialForm);
      setStatus({ type: 'success', text: data.message });
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="section-heading reveal">
          <p className="eyebrow">Let's connect</p>
          <h2>Get in Touch</h2>
        </header>
        <div className="contact-grid">
          <aside className="contact-info reveal">
            <h3>Have a project or opportunity?</h3>
            <p>I'm open to software development roles, internships, and collaborative projects.</p>
            <a href="mailto:as.arohi0112@gmail.com">as.arohi0112@gmail.com</a>
            <span>Manipal, Karnataka, India</span>
          </aside>
          <form className="contact-form reveal" onSubmit={submit} noValidate>
            <div className="form-row">
              <label>Name<input name="name" value={form.name} onChange={update} placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What is this about?" /></label>
            <label>Message<textarea name="message" rows="5" value={form.message} onChange={update} placeholder="Tell me about your project..." /></label>
            {status && <div className={`form-status ${status.type}`} role="status" aria-live="polite">{status.text}</div>}
            <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'}</button>
          </form>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

/**
 * Story + form (used in hero scroll embed; field ids can be prefixed for a second instance on the page).
 * @param {string} [idPrefix] — prepended to field ids (e.g. `hero-contact-`) for duplicate forms on one page.
 */
export function ContactBento({ idPrefix = '' }) {
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const fid = (base) => (idPrefix ? `${idPrefix}${base}` : base);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        'service_mj32lpj',
        'template_gpct5sj',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          reply_to: form.email,
        },
        'H_axnzhVirlhCYuAt'
      );
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="contact-bento">
      <div className="contact-story">
        <div className="contact-story__mesh" aria-hidden="true" />
        <p className="contact-story__lede">
          Freelance, full-time, or a focused sprint—if the problem is interesting and the team values craft, I want to hear
          about it.
        </p>

        <ul className="contact-signals" aria-label="How I work with you">
          <li className="contact-signal">
            <span className="contact-signal__k">Reply</span>
            <span className="contact-signal__v">Within ~24 hours</span>
          </li>
          <li className="contact-signal">
            <span className="contact-signal__k">Format</span>
            <span className="contact-signal__v">Remote-first</span>
          </li>
          <li className="contact-signal">
            <span className="contact-signal__k">Overlap</span>
            <span className="contact-signal__v">EU / US morning hours</span>
          </li>
        </ul>

        <div className="contact-link-grid">
          <a href="mailto:muqeetahmad25@gmail.com" className="contact-tile">
            <span className="contact-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
            </span>
            <span className="contact-tile__label">Email</span>
            <span className="contact-tile__value">muqeetahmad25@gmail.com</span>
          </a>
          <a href="https://github.com/MuqeetJanjua/" target="_blank" rel="noopener noreferrer" className="contact-tile">
            <span className="contact-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </span>
            <span className="contact-tile__label">GitHub</span>
            <span className="contact-tile__value">MuqeetJanjua</span>
          </a>
          <a
            href="https://www.linkedin.com/in/muqeet-ahmad-523650214/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-tile"
          >
            <span className="contact-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </span>
            <span className="contact-tile__label">LinkedIn</span>
            <span className="contact-tile__value">muqeet-ahmad</span>
          </a>
        </div>

        <p className="contact-footnote">
          Prefer a call? Mention two windows in your message—I&apos;ll confirm by email.
        </p>
      </div>

      <div className="contact-form-card">
        <div className="contact-form-card__stripe" aria-hidden="true" />
        <div className="contact-form-card__inner">
          <h3 className="contact-form-card__h">Compose</h3>
          <p className="contact-form-card__sub">Scope, stack, timeline—short is fine.</p>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor={fid('name')}>Name</label>
                <input
                  id={fid('name')}
                  name="name"
                  type="text"
                  placeholder=" "
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="form-group">
                <label htmlFor={fid('email')}>Email</label>
                <input
                  id={fid('email')}
                  name="email"
                  type="email"
                  placeholder=" "
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor={fid('message')}>Message</label>
              <textarea
                id={fid('message')}
                name="message"
                rows={5}
                placeholder="What are we building, and by when?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary btn-submit contact-submit ${status === 'sending' ? 'btn--loading' : ''}`}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent — thank you' : 'Send message'}
            </button>

            {status === 'error' && (
              <p className="form-error" role="alert">
                Something went wrong. Please email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

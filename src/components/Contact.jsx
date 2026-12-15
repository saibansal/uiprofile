'use client';

import { useState } from 'react';

const TARGET_EMAIL = 'saibansal87@gmail.com';

export default function Contact({ contact = {} }) {
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [feedback, setFeedback] = useState('');
  const [mailtoFallback, setMailtoFallback] = useState('');

  const recipient = contact?.email || TARGET_EMAIL;

  const sendViaClientFormSubmit = async (payload) => {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone || 'Not provided',
          subject: payload.subject || 'Portfolio Inquiry',
          message: payload.message,
          _subject: payload.subject
            ? `[Portfolio] ${payload.subject} — ${payload.name}`
            : `[Portfolio] New Inquiry from ${payload.name}`,
          _replyto: payload.email,
          _template: 'table',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === true || data.success === 'true')) {
        return { ok: true };
      }
      return { ok: false, message: data.message || '' };
    } catch {
      return { ok: false, message: '' };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');
    setMailtoFallback('');

    const form = e.target;
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      _gotcha: form._gotcha.value,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resData = await response.json().catch(() => ({}));

      if (response.ok && resData.success) {
        setStatus('success');
        setFeedback(`Thank you! Your message has been sent to ${recipient}.`);
        form.reset();
        setTimeout(() => {
          setStatus('idle');
          setFeedback('');
        }, 6000);
        return;
      }

      if (resData.fallbackClient) {
        const directResult = await sendViaClientFormSubmit(payload);
        if (directResult.ok) {
          setStatus('success');
          setFeedback(`Thank you! Your message has been sent to ${recipient}.`);
          form.reset();
          setTimeout(() => {
            setStatus('idle');
            setFeedback('');
          }, 6000);
          return;
        }
        if (directResult.message) {
          setStatus('error');
          setFeedback(`${directResult.message} (Check ${recipient} Inbox/Spam or send directly below.)`);
          const mailSubject = encodeURIComponent(payload.subject || `Portfolio Inquiry from ${payload.name}`);
          const mailBody = encodeURIComponent(
            `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\n${payload.message}`
          );
          setMailtoFallback(`mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`);
          return;
        }
      }

      setStatus('error');
      setFeedback(resData.error || 'Could not send message automatically. You can email directly below.');
      const mailSubject = encodeURIComponent(payload.subject || `Portfolio Inquiry from ${payload.name}`);
      const mailBody = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\n${payload.message}`
      );
      setMailtoFallback(`mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`);
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setFeedback('Network error while sending message. Please try again or email directly.');
      const mailSubject = encodeURIComponent(payload.subject || `Portfolio Inquiry from ${payload.name}`);
      const mailBody = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\n${payload.message}`
      );
      setMailtoFallback(`mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`);
    }
  };

  return (
    <section id="contact" style={{ paddingTop: '20px' }}>
      <div className="container">
        <div className="spot contact-wrap reveal">
          <div>
            <span className="eyebrow">05 — Contact</span>
            <h2 style={{ marginTop: '14px' }}>
              Let&apos;s make something <span className="grad">remarkable.</span>
            </h2>
            <p className="contact-lead">
              Open to Senior UI &amp; UI/UX Development opportunities and freelance web projects. Reach out directly or send a message.
            </p>

            <div className="info">
              <div className="contact-info-row">
                <i className="fas fa-envelope"></i>
                <a href={`mailto:${recipient}`}>{recipient}</a>
              </div>
              {contact.phone && (
                <div className="contact-info-row">
                  <i className="fas fa-phone-alt"></i>
                  <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                </div>
              )}
              {(contact.whatsappUrl || contact.whatsapp) && (
                <div className="contact-info-row">
                  <i className="fab fa-whatsapp" style={{ color: '#25D366' }}></i>
                  <a
                    href={contact.whatsappUrl || `https://wa.me/91${contact.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp: {contact.whatsapp || '7009348182'}
                  </a>
                </div>
              )}
              {contact.location && (
                <div className="contact-info-row">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{contact.location} — working worldwide</span>
                </div>
              )}
              {contact.linkedin && (
                <div className="contact-info-row">
                  <i className="fab fa-linkedin-in"></i>
                  <a href={contact.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn Profile
                  </a>
                </div>
              )}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="_gotcha"
              tabIndex="-1"
              autoComplete="off"
              className="honeypot-field"
              aria-hidden="true"
            />
            <div className="row">
              <div className="field">
                <input type="text" id="name" name="name" placeholder=" " required />
                <label htmlFor="name">Your name *</label>
              </div>
              <div className="field">
                <input type="email" id="email" name="email" placeholder=" " required />
                <label htmlFor="email">Email address *</label>
              </div>
            </div>
            <div className="row">
              <div className="field">
                <input type="tel" id="phone" name="phone" placeholder=" " />
                <label htmlFor="phone">Phone (Optional)</label>
              </div>
              <div className="field">
                <input type="text" id="subject" name="subject" placeholder=" " />
                <label htmlFor="subject">Subject (Optional)</label>
              </div>
            </div>
            <div className="field">
              <textarea id="message" name="message" placeholder=" " required></textarea>
              <label htmlFor="message">Tell me about your project *</label>
            </div>

            {feedback && (
              <div
                className={`form-feedback ${status === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
              >
                <i
                  className={`fas ${status === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}
                ></i>
                <div>
                  <span>{feedback}</span>
                  {mailtoFallback && (
                    <a href={mailtoFallback} className="form-fallback-link">
                      Open in Email App <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
                </div>
              </div>
            )}

            <button
              className="btn btn-primary magnet"
              type="submit"
              disabled={status === 'sending'}
              style={{ justifySelf: 'start', opacity: status === 'sending' ? 0.8 : 1 }}
            >
              {status === 'idle' && (
                <>
                  Send message <span className="arrow">→</span>
                </>
              )}
              {status === 'sending' && (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Sending...
                </>
              )}
              {status === 'success' && (
                <>
                  <i className="fas fa-check"></i> Message Sent!
                </>
              )}
              {status === 'error' && (
                <>
                  Try Again <i className="fas fa-redo"></i>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

'use client';
import { useState } from 'react';

const TARGET_EMAIL = 'saibansal87@gmail.com';

export default function Contact({ contact }) {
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

      // If server relay could not send, try direct browser relay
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
    <section id="contact" className="contact section">
        <div className="container">
            <div className="section-parallax-head" data-parallax="-0.035">
              <div className="section-header reveal" style={{marginBottom: '3rem'}}>
                  <span className="section-eyebrow">04 / Get In Touch</span>
                  <h2 className="section-title">Let&apos;s <span className="text-gradient">Connect</span></h2>
                  <p className="section-subtitle">Have a role, product, or website in mind? Reach out directly or send a message.</p>
              </div>
            </div>
            <div className="contact-wrapper glass-card reveal">
                <div className="contact-info">
                    <h3>Let&apos;s build something <span className="text-gradient">meaningful</span> together.</h3>
                    <p>Open to Senior UI &amp; UI/UX Development opportunities. If you have a project or role where my skills can add value, I&apos;d love to hear from you.</p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <i className="fas fa-envelope"></i>
                            <div>
                                <h4>Email</h4>
                                <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <i className="fas fa-phone-alt"></i>
                            <div>
                                <h4>Phone</h4>
                                <p><a href={`tel:${contact.phone}`}>{contact.phone}</a></p>
                            </div>
                        </div>
                        {(contact.whatsappUrl || contact.whatsapp) && (
                          <div className="contact-item">
                              <i className="fab fa-whatsapp" style={{color: '#25D366'}}></i>
                              <div>
                                  <h4>WhatsApp</h4>
                                  <p>
                                    <a
                                      href={contact.whatsappUrl || `https://wa.me/91${contact.whatsapp}`}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {contact.whatsapp || '7009348182'}
                                    </a>
                                  </p>
                              </div>
                          </div>
                        )}
                        <div className="contact-item">
                            <i className="fas fa-map-marker-alt"></i>
                            <div>
                                <h4>Location</h4>
                                <p>{contact.location}</p>
                            </div>
                        </div>
                        {contact.linkedin && (
                          <div className="contact-item">
                              <i className="fab fa-linkedin-in"></i>
                              <div>
                                  <h4>LinkedIn</h4>
                                  <p><a href={contact.linkedin} target="_blank" rel="noreferrer">{contact.linkedin}</a></p>
                              </div>
                          </div>
                        )}
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="honeypot-field" aria-hidden="true" />
                    <div className="form-row-2">
                        <div className="form-group">
                            <input type="text" id="name" name="name" placeholder="Your Name *" required />
                        </div>
                        <div className="form-group">
                            <input type="email" id="email" name="email" placeholder="Your Email *" required />
                        </div>
                    </div>
                    <div className="form-row-2">
                        <div className="form-group">
                            <input type="tel" id="phone" name="phone" placeholder="Phone Number (Optional)" />
                        </div>
                        <div className="form-group">
                            <input type="text" id="subject" name="subject" placeholder="Subject (Optional)" />
                        </div>
                    </div>
                    <div className="form-group">
                        <textarea id="message" name="message" rows="5" placeholder="Your Message *" required></textarea>
                    </div>

                    {feedback && (
                      <div className={`form-feedback ${status === 'success' ? 'is-success' : 'is-error'}`} role="status">
                          <i className={`fas ${status === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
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
                      type="submit"
                      disabled={status === 'sending'}
                      className={`btn w-100 ${status === 'success' ? 'btn-outline' : 'btn-primary'}`}
                      style={{opacity: status === 'sending' ? 0.8 : 1}}
                    >
                        {status === 'idle' && <>Send Message <i className="fas fa-paper-plane"></i></>}
                        {status === 'sending' && <><i className="fas fa-spinner fa-spin"></i> Sending...</>}
                        {status === 'success' && <><i className="fas fa-check"></i> Message Sent!</>}
                        {status === 'error' && <>Try Again <i className="fas fa-redo"></i></>}
                    </button>
                </form>
            </div>
        </div>
    </section>
  );
}

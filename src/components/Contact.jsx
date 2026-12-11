'use client';
import { useState } from 'react';

export default function Contact({ contact }) {
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: e.target.name.value,
          email: e.target.email.value,
          message: e.target.message.value,
        }),
      });

      if (response.ok) {
        setStatus('success');
        e.target.reset();
        setTimeout(() => {
          setStatus('idle');
        }, 3000);
      } else {
        setStatus('idle');
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('idle');
      alert('An error occurred. Please try again later.');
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
                    <div className="form-group">
                        <input type="text" id="name" name="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" id="email" name="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
                    </div>
                    <button type="submit" className={`btn w-100 ${status === 'success' ? 'btn-outline' : 'btn-primary'}`} style={{opacity: status === 'sending' ? 0.8 : 1}}>
                        {status === 'idle' && <>Send Message <i className="fas fa-paper-plane"></i></>}
                        {status === 'sending' && <><i className="fas fa-spinner fa-spin"></i> Sending...</>}
                        {status === 'success' && <><i className="fas fa-check"></i> Message Sent!</>}
                    </button>
                </form>
            </div>
        </div>
    </section>
  );
}

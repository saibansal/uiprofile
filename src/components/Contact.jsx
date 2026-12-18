const TARGET_EMAIL = 'saibansal87@gmail.com';

const CONFETTI_ITEMS = [
  { left: '4%', bg: '#ffd23f', dur: '7.5s', delay: '-1.2s', size: '12px' },
  { left: '9%', bg: '#ff6b9d', dur: '9.2s', delay: '-4.5s', size: '16px' },
  { left: '14%', bg: '#2ee6a6', dur: '6.8s', delay: '-2.8s', size: '10px' },
  { left: '19%', bg: '#4d7cff', dur: '11.4s', delay: '-6.1s', size: '18px' },
  { left: '24%', bg: '#ff8a3d', dur: '8.3s', delay: '-0.9s', size: '14px' },
  { left: '29%', bg: '#ffd23f', dur: '10.1s', delay: '-7.3s', size: '11px' },
  { left: '34%', bg: '#ff6b9d', dur: '7.9s', delay: '-3.4s', size: '15px' },
  { left: '39%', bg: '#2ee6a6', dur: '12.0s', delay: '-5.6s', size: '13px' },
  { left: '44%', bg: '#4d7cff', dur: '6.4s', delay: '-1.9s', size: '9px' },
  { left: '49%', bg: '#ff8a3d', dur: '9.8s', delay: '-8.2s', size: '17px' },
  { left: '54%', bg: '#ffd23f', dur: '8.6s', delay: '-2.1s', size: '14px' },
  { left: '59%', bg: '#ff6b9d', dur: '10.7s', delay: '-6.7s', size: '12px' },
  { left: '64%', bg: '#2ee6a6', dur: '7.2s', delay: '-4.0s', size: '16px' },
  { left: '69%', bg: '#4d7cff', dur: '11.1s', delay: '-0.5s', size: '10px' },
  { left: '74%', bg: '#ff8a3d', dur: '8.9s', delay: '-5.3s', size: '15px' },
  { left: '79%', bg: '#ffd23f', dur: '6.9s', delay: '-3.1s', size: '13px' },
  { left: '84%', bg: '#ff6b9d', dur: '12.4s', delay: '-7.8s', size: '18px' },
  { left: '89%', bg: '#2ee6a6', dur: '9.4s', delay: '-2.4s', size: '11px' },
  { left: '93%', bg: '#4d7cff', dur: '7.7s', delay: '-6.4s', size: '14px' },
  { left: '96%', bg: '#ff8a3d', dur: '10.5s', delay: '-1.6s', size: '12px' },
];

export default function Contact({ contact = {} }) {
  const recipient = contact?.email || TARGET_EMAIL;

  return (
    <section id="contact" style={{ paddingTop: '20px' }}>
      <div className="wrap">
        <div className="box contact rv">
          <div className="conf" aria-hidden="true">
            {CONFETTI_ITEMS.map((c, idx) => (
              <i
                key={idx}
                style={{
                  left: c.left,
                  background: c.bg,
                  animationDuration: c.dur,
                  animationDelay: c.delay,
                  width: c.size,
                  height: c.size,
                }}
              />
            ))}
          </div>

          <div className="contact-inner">
            <span className="mono">Got a project?</span>
            <h2>
              Let&apos;s make something <span>awesome</span>
            </h2>
            <p className="lead">
              Open to freelance, contract and full-time opportunities. Tell me
              about your idea and I&apos;ll get back to you.
            </p>

            <div className="contact-links">
              {contact.phone && (
                <a href={`tel:${contact.phone}`} className="contact-chip">
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  <span>{contact.phone}</span>
                </a>
              )}
              {(contact.whatsappUrl || contact.whatsapp) && (
                <a
                  href={
                    contact.whatsappUrl || `https://wa.me/91${contact.whatsapp}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  <span>WhatsApp: {contact.whatsapp || '7009348182'}</span>
                </a>
              )}
              {contact.location && (
                <span className="contact-chip">
                  <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                  <span>{contact.location}</span>
                </span>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip"
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                  <span>LinkedIn</span>
                </a>
              )}
            </div>

            <a className="btn cta-mail" href={`mailto:${recipient}`}>
              {recipient} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

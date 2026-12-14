'use client';

import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Expertise from '../components/Expertise';
import Experience from '../components/Experience';
import Work from '../components/Work';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Background from '../components/Background';

export default function Home() {
  const [data, setData] = useState(null);

  useScrollReveal(data);

  useEffect(() => {
    fetch('/api/portfolio')
      .then(res => res.json())
      .then(d => setData(d));
  }, []);

  if (!data) return <div style={{height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Loading Portfolio...</div>;

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true"></div>
      <Background />
      <Navbar settings={data.settings} resumeUrl={data.hero.resumeUrl} />
      <Hero hero={data.hero} />
      <Expertise expertise={data.expertise} />
      <Experience experience={data.experience} hero={data.hero} />
      <Work projects={data.projects} projectLinks={data.projectLinks} />
      <Contact contact={data.contact} />
      <Footer settings={data.settings} socials={data.hero.socials} />
      <a
        href={data.contact?.whatsappUrl || data.hero?.socials?.whatsapp || 'https://wa.me/917009348182'}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp: 7009348182"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}

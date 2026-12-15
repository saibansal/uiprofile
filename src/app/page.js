'use client';

import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Expertise from '../components/Expertise';
import Work from '../components/Work';
import StatsProcess from '../components/StatsProcess';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Background from '../components/Background';

export default function Home() {
  const [data, setData] = useState(null);

  useScrollReveal(data);

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  if (!data) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-mono)',
          color: 'var(--muted)',
        }}
      >
        Loading Portfolio...
      </div>
    );
  }

  return (
    <>
      <Background />
      <Navbar settings={data.settings} resumeUrl={data.hero.resumeUrl} />
      <main id="home">
        <Hero hero={data.hero} projectCount={(data.projects || []).length} />
        <Marquee />
        <Expertise expertise={data.expertise} />
        <Work projects={data.projects} />
        <StatsProcess
          projectCount={(data.projects || []).length}
          yearsExperience={data.hero?.yearsExperience}
        />
        <Experience experience={data.experience} hero={data.hero} />
        <Contact contact={data.contact} />
      </main>
      <Footer settings={data.settings} socials={data.hero.socials} />
      <a
        href={
          data.contact?.whatsappUrl ||
          data.hero?.socials?.whatsapp ||
          'https://wa.me/917009348182'
        }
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

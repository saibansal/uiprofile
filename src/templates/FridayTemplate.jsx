'use client';

import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Expertise from '../components/Expertise';
import Work from '../components/Work';
import StatsProcess from '../components/StatsProcess';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Background from '../components/Background';
import { FRIDAY_CSS } from './fridayStyles';

export default function FridayTemplate({ data }) {
  useScrollReveal(data);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FRIDAY_CSS }} />
      <Background />
      <Navbar settings={data.settings} resumeUrl={data.hero?.resumeUrl} />
      <main id="top">
        <Hero hero={data.hero} />
        <Marquee />
        <About hero={data.hero} />
        <Expertise />
        <Work projects={data.projects} />
        <StatsProcess />
        <Experience experience={data.experience} />
        <Contact contact={data.contact} />
      </main>
      <Footer socials={data.hero?.socials} />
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

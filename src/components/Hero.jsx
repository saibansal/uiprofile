'use client';

import { useState } from 'react';

const ROW_ONE_SKILLS = [
  'ReactJS',
  'AngularJS',
  'Ionic',
  'WordPress',
  'UI/UX',
  'HTML5',
  'CSS3',
  'JavaScript',
];

const ROW_TWO_SKILLS = [
  'Responsive',
  'Design Systems',
  'Accessibility',
  'Performance',
  'Prototyping',
];

export default function Hero({ hero = {} }) {
  const [imgError, setImgError] = useState(false);
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;
  const showPhoto = Boolean(hero.profileImage) && !imgError;

  return (
    <section className="hero">
      <div className="wrap bento">
        <div className="box a rv">
          <span className="sticker" aria-hidden="true">
            ✺
          </span>
          <span className="tagline mono">
            <i aria-hidden="true"></i>Available for projects
          </span>
          <h1>
            Hey, I&apos;m Vishal — I make <u>interfaces</u> people love.
          </h1>
          <p>
            {hero.description ||
              'Senior UI & UI/UX Developer with 10+ years of experience in front-end development, React, Angular, Ionic and WordPress.'}
          </p>
          <div className="cta">
            <a href="#work" className="btn dark">
              See my work →
            </a>
            <a href="#contact" className="btn">
              Let&apos;s talk
            </a>
          </div>
        </div>

        <div className="box b rv">
          <span className="cap mono">Vishal Bansal</span>
          <div className="blob" aria-hidden="true"></div>
          {showPhoto ? (
            <div className="photo-wrap">
              <img
                src={hero.profileImage}
                alt="Vishal Bansal"
                onError={() => setImgError(true)}
              />
            </div>
          ) : (
            <svg className="av" viewBox="0 0 300 330" aria-hidden="true">
              <circle
                cx="150"
                cy="122"
                r="62"
                fill="#f3d0bd"
                stroke="#14110f"
                strokeWidth="5"
              />
              <path
                d="M84 116c2-56 40-76 78-70 40 6 60 38 56 74-12-26-36-38-68-36-26 2-48 12-66 32z"
                fill="#14110f"
              />
              <path
                d="M22 330c4-88 52-130 128-130s124 42 128 130z"
                fill="#ffd23f"
                stroke="#14110f"
                strokeWidth="5"
              />
              <path
                d="M118 206l32 42 32-42"
                fill="#f3d0bd"
                stroke="#14110f"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <circle cx="128" cy="124" r="5" fill="#14110f" />
              <circle cx="172" cy="124" r="5" fill="#14110f" />
              <path
                d="M134 148q16 14 32 0"
                stroke="#14110f"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          )}
          <span className="note">&lt;/&gt; code + design</span>
        </div>

        <div className="box c rv">
          <span className="mono">Experience</span>
          <div>
            <big data-count={numericYears} data-suf="+">
              0
            </big>
            <br />
            <span>years in front-end</span>
          </div>
        </div>

        <div className="box d rv" aria-hidden="true">
          <div className="rowm">
            <div className="tr">
              {ROW_ONE_SKILLS.map((skill) => (
                <b key={`r1a-${skill}`}>{skill}</b>
              ))}
              {ROW_ONE_SKILLS.map((skill) => (
                <b key={`r1b-${skill}`}>{skill}</b>
              ))}
            </div>
          </div>
          <div className="rowm rev">
            <div className="tr">
              {ROW_TWO_SKILLS.map((skill) => (
                <b key={`r2a-${skill}`}>{skill}</b>
              ))}
              {ROW_TWO_SKILLS.map((skill) => (
                <b key={`r2b-${skill}`}>{skill}</b>
              ))}
            </div>
          </div>
        </div>

        <div className="box e rv" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path
                id="cp"
                d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
              />
            </defs>
            <text
              fontFamily="Space Mono"
              fontWeight="700"
              fontSize="15.5"
              letterSpacing="2.2"
              fill="#14110f"
            >
              <textPath href="#cp">
                SENIOR UI/UX DEVELOPER • {yearsExp} YEARS •{' '}
              </textPath>
            </text>
          </svg>
          <span className="star">✦</span>
        </div>

        <a href="#contact" className="box f rv">
          <span className="mono">Got an idea?</span>
          <h3>Let&apos;s build it together</h3>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </a>

        <div className="box g rv">
          <span className="mono">Design → Code</span>
          <div className="wf" aria-hidden="true">
            <div></div>
            <div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

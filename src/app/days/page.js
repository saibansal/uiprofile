'use client';

import { useEffect, useState } from 'react';
import { TEMPLATE_META, getTemplateForDate } from '../../templates/registry';

const DAY_STYLES = {
  mondayTemplate: {
    accent: '#6366f1',
    bg: 'linear-gradient(135deg, #11131c 0%, #1b1f30 100%)',
  },
  tuesdayTemplate: {
    accent: '#2dd4bf',
    bg: 'linear-gradient(135deg, #0f292b 0%, #1b4346 100%)',
  },
  WednesdayTemplate: {
    accent: '#38bdf8',
    bg: 'linear-gradient(135deg, #0b1426 0%, #172554 100%)',
  },
  ThursdayTemplate: {
    accent: '#a855f7',
    bg: 'linear-gradient(135deg, #160c28 0%, #2e1065 100%)',
  },
  FridayTemplate: {
    accent: '#facc15',
    bg: 'linear-gradient(135deg, #1c1917 0%, #292524 100%)',
  },
  SaturdayTemplate: {
    accent: '#fb923c',
    bg: 'linear-gradient(135deg, #271710 0%, #431407 100%)',
  },
  SundayTemplate: {
    accent: '#f472b6',
    bg: 'linear-gradient(135deg, #1e092b 0%, #4a044e 100%)',
  },
};

export default function DaysDirectoryPage() {
  const [todayTemplate, setTodayTemplate] = useState(null);

  useEffect(() => {
    setTodayTemplate(getTemplateForDate(new Date()));
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#08090e',
        color: '#f4f4f6',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        padding: '48px 20px 64px',
      }}
    >
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <header
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '36px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: '24px',
          }}
        >
          <div>
            <p
              style={{
                margin: '0 0 8px',
                fontSize: '12px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#94a3b8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              Weekly Theme Directory
            </p>
            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(28px, 4vw, 40px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
            >
              7 Days, 7 Portfolio Themes
            </h1>
            <p style={{ margin: '10px 0 0', color: '#a1a1aa', fontSize: '15px' }}>
              Click any day of the week below to open its theme in a new window.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                background: '#ffffff',
                color: '#09090b',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              Open Live Auto Theme ↗
            </a>
            <a
              href="/admin"
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#f4f4f6',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              Admin Panel
            </a>
          </div>
        </header>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '18px',
          }}
        >
          {TEMPLATE_META.map((tpl) => {
            const themeStyle = DAY_STYLES[tpl.name] || {
              accent: '#6366f1',
              bg: '#13141c',
            };
            const isToday = todayTemplate === tpl.name;

            return (
              <a
                key={tpl.name}
                href={`/?template=${tpl.name}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px',
                  padding: '24px',
                  borderRadius: '14px',
                  background: themeStyle.bg,
                  border: isToday
                    ? `2px solid ${themeStyle.accent}`
                    : '1px solid rgba(255,255,255,0.12)',
                  textDecoration: 'none',
                  color: '#f8fafc',
                  boxShadow: isToday
                    ? `0 0 0 1px ${themeStyle.accent}40, 0 14px 32px rgba(0,0,0,0.45)`
                    : '0 8px 24px rgba(0,0,0,0.35)',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '14px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: themeStyle.accent,
                      }}
                    >
                      {tpl.source}
                    </span>

                    {isToday && (
                      <span
                        style={{
                          padding: '3px 9px',
                          borderRadius: '999px',
                          background: themeStyle.accent,
                          color: '#09090b',
                          fontSize: '11px',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Today
                      </span>
                    )}
                  </div>

                  <h2
                    style={{
                      margin: '0 0 6px',
                      fontSize: '26px',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {tpl.day}
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '14px',
                      color: '#cbd5e1',
                    }}
                  >
                    {tpl.label}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '13px',
                    fontFamily: 'JetBrains Mono, monospace',
                    color: '#94a3b8',
                  }}
                >
                  <span>{tpl.name}</span>
                  <span style={{ color: '#ffffff', fontWeight: 600 }}>Open in New Window ↗</span>
                </div>
              </a>
            );
          })}
        </section>
      </div>
    </main>
  );
}

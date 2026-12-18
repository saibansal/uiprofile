'use client';

import { useState, useEffect } from 'react';
import mondayTemplate from '../templates/mondayTemplate';
import tuesdayTemplate from '../templates/tuesdayTemplate';
import WednesdayTemplate from '../templates/WednesdayTemplate';
import ThursdayTemplate from '../templates/ThursdayTemplate';
import FridayTemplate from '../templates/FridayTemplate';
import SaturdayTemplate from '../templates/SaturdayTemplate';
import SundayTemplate from '../templates/SundayTemplate';
import { resolveActiveTemplate } from '../templates/registry';

const TEMPLATES = {
  mondayTemplate,
  tuesdayTemplate,
  WednesdayTemplate,
  ThursdayTemplate,
  FridayTemplate,
  SaturdayTemplate,
  SundayTemplate,
};

export default function Home() {
  const [data, setData] = useState(null);
  const [templateName, setTemplateName] = useState(() =>
    resolveActiveTemplate({ date: new Date() })
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryParam = params.get('template') || params.get('day');

    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setTemplateName(
          resolveActiveTemplate({
            queryParam,
            settingsTemplate: d?.settings?.activeTemplate,
            date: new Date(),
          })
        );
      });
  }, []);

  if (!data) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
        }}
      >
        Loading Portfolio...
      </div>
    );
  }

  const ActiveTemplate = TEMPLATES[templateName] || FridayTemplate;
  return <ActiveTemplate data={data} />;
}

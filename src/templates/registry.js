export const TEMPLATE_BY_DAY = {
  0: 'SundayTemplate',
  1: 'mondayTemplate',
  2: 'tuesdayTemplate',
  3: 'WednesdayTemplate',
  4: 'ThursdayTemplate',
  5: 'FridayTemplate',
  6: 'SaturdayTemplate',
};

export const TEMPLATE_META = [
  { name: 'mondayTemplate', day: 'Monday', dayIndex: 1, source: '1.html', label: 'Aurora Glass (Dark/Light)' },
  { name: 'tuesdayTemplate', day: 'Tuesday', dayIndex: 2, source: '2.html', label: 'Vishal.os Retro Desktop' },
  { name: 'WednesdayTemplate', day: 'Wednesday', dayIndex: 3, source: '3.html', label: 'Aurora Constellation' },
  { name: 'ThursdayTemplate', day: 'Thursday', dayIndex: 4, source: '4.html', label: 'Violet Gradient Minimal' },
  { name: 'FridayTemplate', day: 'Friday', dayIndex: 5, source: '5.html', label: 'Neo-Brutalist Bento' },
  { name: 'SaturdayTemplate', day: 'Saturday', dayIndex: 6, source: '6.html', label: 'Editorial Kinetic Serif' },
  { name: 'SundayTemplate', day: 'Sunday', dayIndex: 0, source: '7.html', label: 'Synthwave Arcade' },
];

const NORMALIZED_MAP = {
  mondaytemplate: 'mondayTemplate',
  monday: 'mondayTemplate',
  '1': 'mondayTemplate',
  tuesdaytemplate: 'tuesdayTemplate',
  tuesday: 'tuesdayTemplate',
  '2': 'tuesdayTemplate',
  wednesdaytemplate: 'WednesdayTemplate',
  wednesday: 'WednesdayTemplate',
  '3': 'WednesdayTemplate',
  thursdaytemplate: 'ThursdayTemplate',
  thursday: 'ThursdayTemplate',
  '4': 'ThursdayTemplate',
  fridaytemplate: 'FridayTemplate',
  friday: 'FridayTemplate',
  '5': 'FridayTemplate',
  saturdaytemplate: 'SaturdayTemplate',
  saturday: 'SaturdayTemplate',
  '6': 'SaturdayTemplate',
  sundaytemplate: 'SundayTemplate',
  sunday: 'SundayTemplate',
  '7': 'SundayTemplate',
  '0': 'SundayTemplate',
};

export function normalizeTemplateName(input) {
  if (!input) return null;
  const key = String(input).trim().toLowerCase();
  return NORMALIZED_MAP[key] || null;
}

export function getTemplateForDate(date = new Date()) {
  const day = date.getDay();
  return TEMPLATE_BY_DAY[day] || 'FridayTemplate';
}

export function resolveActiveTemplate({ queryParam, settingsTemplate, date = new Date() } = {}) {
  const fromQuery = normalizeTemplateName(queryParam);
  if (fromQuery) return fromQuery;

  if (settingsTemplate && settingsTemplate !== 'auto') {
    const fromSettings = normalizeTemplateName(settingsTemplate);
    if (fromSettings) return fromSettings;
  }

  return getTemplateForDate(date);
}

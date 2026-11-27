/** Regional-indicator flag emoji for a two-letter country code. */
export const flagFor = (code) => String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)));

// Egypt first: it is the default in the design.
export const COUNTRIES = [
  { code: 'EG', name: 'Egypt', dial: '+20' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971' },
  { code: 'KW', name: 'Kuwait', dial: '+965' },
  { code: 'QA', name: 'Qatar', dial: '+974' },
  { code: 'JO', name: 'Jordan', dial: '+962' },
  { code: 'LB', name: 'Lebanon', dial: '+961' },
  { code: 'MA', name: 'Morocco', dial: '+212' },
  { code: 'GB', name: 'United Kingdom', dial: '+44' },
  { code: 'US', name: 'United States', dial: '+1' },
  { code: 'DE', name: 'Germany', dial: '+49' },
  { code: 'FR', name: 'France', dial: '+33' },
];

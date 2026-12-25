export const SITE = { name: 'Heatsun', url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000' };

// Replace with real company names before launch (postcode area -> installer)
const INSTALLERS = {
  boiler: { LU: 'Luton Boiler Installer Ltd', B: 'Birmingham Boiler Installer Ltd', LE: 'Leicester Boiler Installer Ltd', NG: 'Nottingham Boiler Installer Ltd' },
  solar: { LU: 'Luton Solar Installer Ltd', B: 'Birmingham Solar Installer Ltd', LE: 'Leicester Solar Installer Ltd', NG: 'Nottingham Solar Installer Ltd' },
};

export function installerFor(service, postcode) {
  const m = String(postcode).toUpperCase().replace(/\s/g, '').match(/^([A-Z]{1,2})\d[A-Z\d]?\d[A-Z]{2}$/);
  return (m && INSTALLERS[service][m[1]]) || null;
}

export const consentText = (service, installer) =>
  `I agree that ${SITE.name} may share my details with ${installer}, and that both may contact me by phone, text or email about a ${service} quote. I can withdraw my consent at any time.`;

export const SERVICES = {
  boiler: {
    title: 'New boiler quotes in Luton, Birmingham, Leicester and Nottingham',
    description: 'Request a free, no-obligation quote for a replacement boiler from a local installer.',
    heading: 'Need a new boiler?',
    questions: [
      { id: 'problem', label: 'What is happening with your boiler?', options: ['It has broken down', 'It keeps having faults', 'I want to upgrade it'] },
      { id: 'timeframe', label: 'When do you need it?', options: ['As soon as possible', 'Within a month', 'Just researching'] },
    ],
    faqs: [
      ['Is the quote free?', 'Yes. You are not obliged to accept it.'],
      ['Who fits the boiler?', 'A local installer, named on the form. Gas work must be done by a Gas Safe registered engineer.'],
    ],
  },
  solar: {
    title: 'Solar panel quotes in Luton, Birmingham, Leicester and Nottingham',
    description: 'Request a free, no-obligation solar panel quote from a local installer.',
    heading: 'Thinking about solar panels?',
    questions: [
      { id: 'bill', label: 'Monthly electricity bill', options: ['Under £75', '£75 to £150', 'Over £150'] },
      { id: 'roof', label: 'Which way does your roof face?', options: ['South', 'East or west', 'North', 'Not sure'] },
      { id: 'battery', label: 'Do you want a battery?', options: ['Yes', 'No', 'Not sure'] },
    ],
    faqs: [
      ['What size system do I need?', 'It depends on your usage and roof. The installer confirms it after a survey.'],
      ['Is the quote free?', 'Yes. You are not obliged to accept it.'],
    ],
  },
};

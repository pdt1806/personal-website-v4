export const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

export const getUTCOffset = (timeZone: string) => {
  const now = new Date();
  const tzDate = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  }).formatToParts(now);

  const offset = tzDate.find((part) => part.type === 'timeZoneName')?.value;
  return offset || 'UTC';
};

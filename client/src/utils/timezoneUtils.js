const timezoneMap = {
  'EST': 'America/New_York',
  'CST': 'America/Chicago',
  'MST': 'America/Denver',
  'PST': 'America/Los_Angeles',
  'GMT': 'Europe/London',
  'CET': 'Europe/Paris',
  'IST': 'Asia/Kolkata',
  'JST': 'Asia/Tokyo',
  'AEST': 'Australia/Sydney',
  'NZST': 'Pacific/Auckland',
};

export const getTimezoneFromAbbr = (abbr) => {
  return timezoneMap[abbr.toUpperCase()] || null;
};

export const formatTime = (timeData, format = '24h') => {
  if (format === '12h') {
    return timeData.formatted12h;
  }
  return timeData.time;
};

export const getTimezoneCity = (timezone) => {
  const parts = timezone.split('/');
  return parts[parts.length - 1].replace(/_/g, ' ');
};

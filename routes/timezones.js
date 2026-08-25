const express = require('express');
const router = express.Router();
const moment = require('moment-timezone');

// Get list of all available timezones with major cities
router.get('/list', (req, res) => {
  const majorTimezones = [
    { timezone: 'America/New_York', city: 'New York', country: 'USA' },
    { timezone: 'America/Chicago', city: 'Chicago', country: 'USA' },
    { timezone: 'America/Denver', city: 'Denver', country: 'USA' },
    { timezone: 'America/Los_Angeles', city: 'Los Angeles', country: 'USA' },
    { timezone: 'America/Anchorage', city: 'Anchorage', country: 'USA' },
    { timezone: 'Pacific/Honolulu', city: 'Honolulu', country: 'USA' },
    { timezone: 'Europe/London', city: 'London', country: 'UK' },
    { timezone: 'Europe/Paris', city: 'Paris', country: 'France' },
    { timezone: 'Europe/Berlin', city: 'Berlin', country: 'Germany' },
    { timezone: 'Europe/Madrid', city: 'Madrid', country: 'Spain' },
    { timezone: 'Europe/Rome', city: 'Rome', country: 'Italy' },
    { timezone: 'Europe/Moscow', city: 'Moscow', country: 'Russia' },
    { timezone: 'Asia/Dubai', city: 'Dubai', country: 'UAE' },
    { timezone: 'Asia/Kolkata', city: 'New Delhi', country: 'India' },
    { timezone: 'Asia/Bangkok', city: 'Bangkok', country: 'Thailand' },
    { timezone: 'Asia/Hong_Kong', city: 'Hong Kong', country: 'Hong Kong' },
    { timezone: 'Asia/Shanghai', city: 'Shanghai', country: 'China' },
    { timezone: 'Asia/Tokyo', city: 'Tokyo', country: 'Japan' },
    { timezone: 'Asia/Seoul', city: 'Seoul', country: 'South Korea' },
    { timezone: 'Australia/Sydney', city: 'Sydney', country: 'Australia' },
    { timezone: 'Australia/Melbourne', city: 'Melbourne', country: 'Australia' },
    { timezone: 'Pacific/Auckland', city: 'Auckland', country: 'New Zealand' },
    { timezone: 'Africa/Cairo', city: 'Cairo', country: 'Egypt' },
    { timezone: 'Africa/Johannesburg', city: 'Johannesburg', country: 'South Africa' },
    { timezone: 'America/Sao_Paulo', city: 'São Paulo', country: 'Brazil' },
    { timezone: 'America/Buenos_Aires', city: 'Buenos Aires', country: 'Argentina' },
  ];

  const timezoneData = majorTimezones.map(tz => ({
    ...tz,
    offset: moment.tz(tz.timezone).format('Z'),
  }));

  res.json(timezoneData);
});

// Get current time for a specific timezone
router.get('/time/:timezone', (req, res) => {
  try {
    const timezone = decodeURIComponent(req.params.timezone);
    
    // Validate timezone
    if (!moment.tz.zone(timezone)) {
      return res.status(400).json({ error: 'Invalid timezone' });
    }

    const now = moment.tz(timezone);
    const nextHour = moment.tz(timezone).clone().add(1, 'hour');

    res.json({
      timezone: timezone,
      time: now.format('HH:mm:ss'),
      date: now.format('dddd, MMMM D, YYYY'),
      offset: now.format('Z'),
      isDST: now.isDST(),
      unix: now.unix(),
      formatted12h: now.format('hh:mm:ss A'),
      hour: now.hour(),
      minute: now.minute(),
      second: now.second(),
      dayOfWeek: now.format('dddd'),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get time' });
  }
});

// Get multiple timezones data at once
router.post('/times', (req, res) => {
  try {
    const { timezones } = req.body;

    if (!Array.isArray(timezones)) {
      return res.status(400).json({ error: 'timezones must be an array' });
    }

    const times = timezones.map(tz => {
      if (!moment.tz.zone(tz)) {
        return { timezone: tz, error: 'Invalid timezone' };
      }

      const now = moment.tz(tz);
      return {
        timezone: tz,
        time: now.format('HH:mm:ss'),
        date: now.format('dddd, MMMM D, YYYY'),
        offset: now.format('Z'),
        isDST: now.isDST(),
        unix: now.unix(),
        hour: now.hour(),
        minute: now.minute(),
        second: now.second(),
      };
    });

    res.json(times);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get times' });
  }
});

// Search timezones
router.get('/search/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();
    const allTimezones = moment.tz.names();
    
    const results = allTimezones
      .filter(tz => tz.toLowerCase().includes(query))
      .slice(0, 10)
      .map(tz => ({
        timezone: tz,
        offset: moment.tz(tz).format('Z'),
      }));

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// Get timezone info
router.get('/info/:timezone', (req, res) => {
  try {
    const timezone = decodeURIComponent(req.params.timezone);
    
    if (!moment.tz.zone(timezone)) {
      return res.status(400).json({ error: 'Invalid timezone' });
    }

    const zone = moment.tz.zone(timezone);
    const now = moment.tz(timezone);

    res.json({
      timezone: timezone,
      name: timezone,
      offset: now.format('Z'),
      offsetMinutes: now.utcOffset(),
      isDST: now.isDST(),
      dstName: now.isDST() ? 'Yes' : 'No',
      abbr: now.format('z'),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get timezone info' });
  }
});

module.exports = router;

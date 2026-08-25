# Digital Clock - Multi Timezone

🕐 A real-time digital clock application that displays the current time across multiple time zones with a beautiful, responsive interface.

## ✨ Features

- **🌍 Multiple Time Zones** - Display time for cities around the world
- **🔄 Real-Time Updates** - Clock updates every second
- **➕ Add/Remove Timezones** - Customize which cities to display
- **🎨 Beautiful UI** - Modern, responsive design
- **💾 Local Storage** - Save your timezone preferences
- **🌙 Dark Mode** - Eye-friendly dark theme
- **📱 Mobile Responsive** - Works on all devices
- **⚡ Lightweight** - Fast and efficient

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/oriland123/digital-clock-timezones.git
cd digital-clock-timezones

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Running the Application

**Terminal 1 - Start Backend:**
```bash
npm start
```

Expected output:
```
Server running on http://localhost:5000
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```

Browser opens automatically to `http://localhost:3000`

### Development Mode

**With auto-reload:**
```bash
npm run dev
```

## 📖 Usage

### Adding a Timezone
1. Click the "➕ Add Timezone" button
2. Select a city from the dropdown
3. Click "Add" to add it to your list

### Removing a Timezone
1. Click the "✕" button on any timezone card
2. Confirm removal

### Saving Preferences
- Your timezone selections are automatically saved
- They persist when you refresh the page

### Viewing Details
- Click on any timezone card to see:
  - Current time (HH:MM:SS)
  - Date
  - UTC offset
  - Timezone name

## 🏗️ Project Structure

```
digital-clock-timezones/
├── server.js              # Express server
├── package.json          # Backend dependencies
├── .env.example          # Environment template
├── routes/
│   └── timezones.js      # Timezone API endpoints
│
└── client/               # React frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── App.css
        ├── components/
        │   ├── Clock.js
        │   ├── TimezoneCard.js
        │   ├── TimezoneSelector.js
        │   └── TimezoneList.js
        └── utils/
            └── timezoneUtils.js
```

## 🔌 API Endpoints

### Get All Timezones
```http
GET /api/timezones/list
```

Response:
```json
[
  {
    "timezone": "America/New_York",
    "city": "New York",
    "country": "USA",
    "offset": "-04:00"
  }
]
```

### Get Current Time for Timezone
```http
GET /api/timezones/time/:timezone
```

Response:
```json
{
  "timezone": "America/New_York",
  "time": "2024-01-15 14:30:45",
  "date": "Monday, January 15, 2024",
  "offset": "-05:00",
  "isDST": false
}
```

## 🛠️ Technologies Used

### Backend
- **Express.js** - Web framework
- **moment-timezone** - Timezone management
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Icon components

## ⚙️ Configuration

Create `.env` file:

```env
PORT=5000
NODE_ENV=development
TIMEZONE_DEFAULT=UTC
```

## 📋 Supported Timezones

The application supports all IANA timezone identifiers including:

- **Americas**: America/New_York, America/Chicago, America/Los_Angeles, etc.
- **Europe**: Europe/London, Europe/Paris, Europe/Berlin, etc.
- **Asia**: Asia/Tokyo, Asia/Shanghai, Asia/Singapore, etc.
- **Australia**: Australia/Sydney, Australia/Melbourne, etc.
- **Africa**: Africa/Cairo, Africa/Johannesburg, etc.
- **And 400+ more...**

## 🎯 Features Breakdown

### Real-Time Clock
- Updates every second
- Shows hours, minutes, seconds
- 24-hour format

### Timezone Management
- Add/remove timezones dynamically
- Reorder timezones (drag & drop ready)
- Search for cities

### Data Display
- Current time
- Full date
- UTC offset
- DST status
- Timezone name

### Persistence
- Local storage for preferences
- Auto-save on changes
- Restore on page load

## 📱 Responsive Design

- **Desktop**: 4 clocks per row
- **Tablet**: 2 clocks per row
- **Mobile**: 1 clock per row

## 🔒 Privacy

- All processing done locally
- No data sent to external servers
- Timezone data stored in browser

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env or kill process
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows
```

### CORS Errors
- Ensure backend is running on port 5000
- Check frontend is trying to connect to correct URL

### Clock Not Updating
- Check browser console for errors
- Verify JavaScript is enabled
- Try refreshing the page

## 🚀 Deployment

### Heroku

```bash
heroku create your-app-name
heroku config:set PORT=5000
git push heroku main
```

### Docker

```bash
docker build -t digital-clock .
docker run -p 5000:5000 digital-clock
```

## 📈 Future Enhancements

- [ ] 12-hour/24-hour format toggle
- [ ] Analog clock display
- [ ] Alarms for specific timezones
- [ ] Weather integration
- [ ] Custom theme colors
- [ ] World map view
- [ ] Timezone conversion tool
- [ ] Meeting planner (find best time)
- [ ] Time difference calculator
- [ ] Export schedule as calendar

## 📝 License

MIT License - see LICENSE file

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions:
- Open an issue on GitHub
- Check documentation
- Review FAQ section

---

**Made with ❤️ by the Digital Clock Team**

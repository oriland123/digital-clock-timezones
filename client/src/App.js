import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Clock from './components/Clock';
import TimezoneList from './components/TimezoneList';
import TimezoneSelector from './components/TimezoneSelector';
import './App.css';

function App() {
  const [timezones, setTimezones] = useState([]);
  const [selectedTimezone, setSelectedTimezone] = useState('UTC');
  const [showSelector, setShowSelector] = useState(false);
  const [availableTimezones, setAvailableTimezones] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load timezones from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('selectedTimezones');
    if (saved) {
      try {
        setTimezones(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading timezones:', error);
        setTimezones(['UTC', 'America/New_York', 'Asia/Tokyo']);
      }
    } else {
      setTimezones(['UTC', 'America/New_York', 'Asia/Tokyo']);
    }
  }, []);

  // Save timezones to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('selectedTimezones', JSON.stringify(timezones));
  }, [timezones]);

  // Fetch available timezones
  useEffect(() => {
    fetchAvailableTimezones();
  }, []);

  const fetchAvailableTimezones = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/timezones/list');
      setAvailableTimezones(response.data);
    } catch (error) {
      console.error('Error fetching timezones:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTimezone = (timezone) => {
    if (!timezones.includes(timezone)) {
      setTimezones([...timezones, timezone]);
      setShowSelector(false);
    }
  };

  const handleRemoveTimezone = (timezone) => {
    setTimezones(timezones.filter(tz => tz !== timezone));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-black bg-opacity-50 border-b border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white digital-font mb-2">
                🕐 Digital Clock
              </h1>
              <p className="text-gray-400">Real-time display across multiple time zones</p>
            </div>
            <button
              onClick={() => setShowSelector(!showSelector)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
            >
              <span>➕ Add Timezone</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Clock Selector */}
        {showSelector && (
          <TimezoneSelector
            available={availableTimezones}
            selected={timezones}
            onSelect={handleAddTimezone}
            onClose={() => setShowSelector(false)}
            loading={loading}
          />
        )}

        {/* Clocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {timezones.map((tz) => (
            <Clock
              key={tz}
              timezone={tz}
              onRemove={handleRemoveTimezone}
            />
          ))}
        </div>

        {/* Empty State */}
        {timezones.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">No timezones selected</p>
            <button
              onClick={() => setShowSelector(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Add a Timezone
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 border-t border-gray-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2024 Digital Clock - Multi Timezone. Built with React & Express.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiX } from 'react-icons/fi';

const Clock = ({ timezone, onRemove }) => {
  const [timeData, setTimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTime = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/timezones/time/${encodeURIComponent(timezone)}`
        );
        setTimeData(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching time:', err);
        setError('Failed to load time');
      } finally {
        setLoading(false);
      }
    };

    fetchTime();
    const interval = setInterval(fetchTime, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  if (error) {
    return (
      <div className="bg-red-900 bg-opacity-30 border border-red-700 rounded-lg p-6 relative">
        <button
          onClick={() => onRemove(timezone)}
          className="absolute top-3 right-3 text-red-400 hover:text-red-300"
        >
          <FiX size={20} />
        </button>
        <p className="text-red-300">{error}</p>
        <p className="text-red-400 text-sm mt-2">{timezone}</p>
      </div>
    );
  }

  if (loading || !timeData) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex items-center justify-center h-48">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="clock-card bg-gradient-to-br from-gray-800 to-gray-900 border border-blue-500 border-opacity-30 rounded-lg p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>

      {/* Close button */}
      <button
        onClick={() => onRemove(timezone)}
        className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition z-10"
      >
        <FiX size={16} />
      </button>

      {/* Content */}
      <div className="relative z-5">
        {/* Timezone name */}
        <h2 className="text-lg font-semibold text-blue-400 mb-4 truncate">
          {timezone}
        </h2>

        {/* Digital clock */}
        <div className="mb-6">
          <div className="digital-font text-5xl font-bold clock-glow text-blue-300 mb-2 font-mono">
            {timeData.time}
          </div>
          <div className="text-sm text-gray-400">
            {timeData.dayOfWeek}
          </div>
        </div>

        {/* Date */}
        <div className="mb-4">
          <p className="text-sm text-gray-300">
            {timeData.date}
          </p>
        </div>

        {/* Timezone info */}
        <div className="space-y-2 text-sm border-t border-gray-700 pt-4">
          <div className="flex justify-between">
            <span className="text-gray-400">UTC Offset:</span>
            <span className="text-blue-300 font-mono">{timeData.offset}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">DST:</span>
            <span className={`font-semibold ${
              timeData.isDST ? 'text-green-400' : 'text-gray-400'
            }`}>
              {timeData.isDST ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clock;

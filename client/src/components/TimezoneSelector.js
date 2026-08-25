import React, { useState } from 'react';
import axios from 'axios';
import { FiSearch, FiX } from 'react-icons/fi';

const TimezoneSelector = ({ available, selected, onSelect, onClose, loading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState(available);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (value) => {
    setSearchTerm(value);

    if (value.trim() === '') {
      setFilteredResults(available);
      return;
    }

    try {
      setSearching(true);
      const response = await axios.get(
        `http://localhost:5000/api/timezones/search/${encodeURIComponent(value)}`
      );
      setFilteredResults(response.data);
    } catch (error) {
      console.error('Search error:', error);
      setFilteredResults([]);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-2xl w-full max-h-96 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">➕ Add Timezone</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-700">
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search cities or timezones..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {loading || searching ? (
            <div className="flex items-center justify-center h-40">
              <div className="text-gray-400">Loading...</div>
            </div>
          ) : filteredResults.length > 0 ? (
            <div className="divide-y divide-gray-700">
              {filteredResults.map((tz) => (
                <button
                  key={tz.timezone}
                  onClick={() => onSelect(tz.timezone)}
                  disabled={selected.includes(tz.timezone)}
                  className={`w-full text-left px-6 py-4 hover:bg-gray-700 transition ${
                    selected.includes(tz.timezone)
                      ? 'bg-gray-600 opacity-50 cursor-not-allowed'
                      : 'hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">
                        {tz.city || tz.timezone}
                      </p>
                      <p className="text-sm text-gray-400">
                        {tz.country ? `${tz.country} - ` : ''}{tz.timezone}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-blue-300 font-mono text-sm">{tz.offset}</p>
                      {selected.includes(tz.timezone) && (
                        <p className="text-green-400 text-xs">✓ Added</p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40">
              <p className="text-gray-400">No timezones found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TimezoneSelector;

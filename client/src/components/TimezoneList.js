import React from 'react';

const TimezoneList = ({ timezones, onRemove }) => {
  return (
    <div className="space-y-2">
      {timezones.map((tz) => (
        <div
          key={tz}
          className="flex items-center justify-between bg-gray-700 px-4 py-2 rounded-lg"
        >
          <span className="text-white">{tz}</span>
          <button
            onClick={() => onRemove(tz)}
            className="text-red-400 hover:text-red-300 transition"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default TimezoneList;

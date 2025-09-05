import React from 'react';

interface LocationSelectorProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ 
  selectedLocation, 
  onLocationChange 
}) => {
  return (
    <div className="mb-8">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-blue-800">Select your location to view available equipment.</p>
      </div>
      
      <div className="flex gap-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="location"
            value="New Bund"
            checked={selectedLocation === 'New Bund'}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-4 h-4 text-green-600 focus:ring-green-500"
          />
          <span className="text-gray-700 font-medium">New Bund</span>
        </label>
        
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="location"
            value="RDC"
            checked={selectedLocation === 'RDC'}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-4 h-4 text-green-600 focus:ring-green-500"
          />
          <span className="text-gray-700 font-medium">RDC</span>
        </label>
      </div>
    </div>
  );
};

export default LocationSelector;

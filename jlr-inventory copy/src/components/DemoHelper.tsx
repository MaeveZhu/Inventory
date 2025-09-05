import React, { useState } from 'react';

interface DemoHelperProps {
  onReset: () => void;
  onAddSampleData: () => void;
}

const DemoHelper: React.FC<DemoHelperProps> = ({ onReset, onAddSampleData }) => {
  const [showHelper, setShowHelper] = useState(false);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all demo data? This will clear all pending requests and checked out items.')) {
      onReset();
    }
  };

  const handleAddSampleData = () => {
    onAddSampleData();
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {/* Demo Helper Toggle Button */}
      <button
        onClick={() => setShowHelper(!showHelper)}
        className="bg-green-800 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>Demo Tools</span>
      </button>

      {/* Demo Helper Panel */}
      {showHelper && (
        <div className="absolute bottom-16 left-0 bg-white rounded-lg shadow-xl border p-4 min-w-64">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Demo Helper</h3>
            <button
              onClick={() => setShowHelper(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Quick Actions:</h4>
              <div className="space-y-2">
                <button
                  onClick={handleAddSampleData}
                  className="w-full text-left px-3 py-2 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors text-sm"
                >
                  + Add Sample Pending Requests
                </button>
                <button
                  onClick={handleReset}
                  className="w-full text-left px-3 py-2 bg-red-50 text-red-700 rounded-md hover:bg-red-100 transition-colors text-sm"
                >
                  🗑️ Reset All Demo Data
                </button>
              </div>
            </div>
            
            <div className="border-t pt-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Demo Tips:</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Double-click forms to auto-fill</li>
                <li>• Use Employee Portal to create requests</li>
                <li>• Use Manager Portal to approve/assign</li>
                <li>• Check localStorage for data persistence</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoHelper;

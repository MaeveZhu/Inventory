import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              © 2024 Jaguar Land Rover. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6 text-sm">
            <span className="text-gray-300">Equipment Management System</span>
            <span className="text-gray-300">Version 1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

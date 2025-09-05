import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  
  return (
    <header className="jlr-header shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            {/* JLR Logo Placeholder */}
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-green-800 font-bold text-lg">JLR</span>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-xl md:text-2xl font-bold text-white">JLR Inventory Management</h1>
              <p className="text-green-200 text-xs md:text-sm">Equipment & Asset Tracking System</p>
            </div>
          </Link>
          
          <nav className="flex flex-wrap justify-center space-x-1 md:space-x-2">
            <Link 
              to="/" 
              className={`jlr-nav-link px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                location.pathname === '/' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/employee" 
              className={`jlr-nav-link px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                location.pathname === '/employee' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'
              }`}
            >
              Reserve Equipment
            </Link>
            <Link 
              to="/manager" 
              className={`jlr-nav-link px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                location.pathname === '/manager' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'
              }`}
            >
              Manage Requests
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

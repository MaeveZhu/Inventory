import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-green-800 mb-6">
            JLR Equipment Management System
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Streamline your equipment reservations and inventory management. 
            Reserve tools, manage requests, and track equipment across all JLR locations.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Employee Portal Card */}
            <div className="jlr-card p-8 text-center hover:scale-105 transform transition-all duration-200">
              <div className="mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-green-800 mb-3">Employee Portal</h2>
                <p className="text-gray-600 mb-6">
                  Browse and reserve equipment from available inventory. 
                  Filter by location and category to find exactly what you need.
                </p>
                <ul className="text-sm text-gray-500 mb-6 space-y-2">
                  <li>✓ Browse equipment by location</li>
                  <li>✓ Filter by category</li>
                  <li>✓ Submit reservation requests</li>
                  <li>✓ Track booking status</li>
                </ul>
              </div>
              <Link to="/employee" className="jlr-button-primary inline-block w-full">
                Access Employee Portal
              </Link>
            </div>

            {/* Manager Portal Card */}
            <div className="jlr-card p-8 text-center hover:scale-105 transform transition-all duration-200">
              <div className="mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-green-800 mb-3">Manager Portal</h2>
                <p className="text-gray-600 mb-6">
                  Review and approve equipment requests. 
                  Assign specific equipment models and manage inventory status.
                </p>
                <ul className="text-sm text-gray-500 mb-6 space-y-2">
                  <li>✓ Review pending requests</li>
                  <li>✓ Assign specific equipment models</li>
                  <li>✓ Approve/reject reservations</li>
                  <li>✓ Track equipment status</li>
                </ul>
              </div>
              <Link to="/manager" className="jlr-button-primary inline-block w-full">
                Access Manager Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-green-800 mb-12">
            System Features
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-green-800 mb-2">Multi-Location Support</h4>
              <p className="text-gray-600">Manage equipment across New Bund and RDC locations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-green-800 mb-2">Real-time Tracking</h4>
              <p className="text-gray-600">Track equipment availability and booking status in real-time</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-green-800 mb-2">Secure Access</h4>
              <p className="text-gray-600">Role-based access control for employees and managers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

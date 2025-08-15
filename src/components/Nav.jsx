import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold hover:text-gray-200 transition">
            Trip Booking
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium hover:text-gray-200 ${
                isActive("/") ? "bg-blue-700 text-white" : "hover:bg-blue-500"
              }`}
            >
              Home
            </Link>
            
            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium hover:text-gray-200 ${
                isActive("/dashboard") ? "bg-blue-700 text-white" : "hover:bg-blue-500"
              }`}
            >
              Dashboard
            </Link>

            <Link
              to="/event-form"
              className={`px-3 py-2 rounded-md text-sm font-medium hover:text-gray-200 ${
                isActive("/event-form") ? "bg-blue-700 text-white" : "hover:bg-blue-500"
              }`}
            >
              Events
            </Link>

            <div className="flex space-x-2 ml-4">
              <Link
                to="/register"
                className="bg-white text-blue-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition hover:shadow-md"
              >
                Register
              </Link>
              <Link
                to="/register1"
                className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-400 transition hover:shadow-md"
              >
                Register1
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-200 focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link
            to="/"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              isActive("/") ? "bg-blue-700 text-white" : "text-white hover:bg-blue-500"
            }`}
            onClick={toggleMenu}
          >
            Home
          </Link>
          
          <Link
            to="/dashboard"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              isActive("/dashboard") ? "bg-blue-700 text-white" : "text-white hover:bg-blue-500"
            }`}
            onClick={toggleMenu}
          >
            Dashboard
          </Link>

          <Link
            to="/event-form"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              isActive("/event-form") ? "bg-blue-700 text-white" : "text-white hover:bg-blue-500"
            }`}
            onClick={toggleMenu}
          >
            Events
          </Link>

          <div className="mt-4 space-y-2">
            <Link
              to="/register"
              className="block w-full px-3 py-2 rounded-md text-base font-medium bg-white text-blue-600 hover:bg-gray-100"
              onClick={toggleMenu}
            >
              Register
            </Link>
            <Link
              to="/register1"
              className="block w-full px-3 py-2 rounded-md text-base font-medium bg-blue-500 text-white hover:bg-blue-400"
              onClick={toggleMenu}
            >
              Register1
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
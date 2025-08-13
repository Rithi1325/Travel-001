import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo / Brand */}
        <Link to="/" className="text-2xl font-bold">
          Trip Booking
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-6">
          <Link
            to="/"
            className="hover:text-gray-200 transition-colors duration-300"
          >
            Home
          </Link>

          {/* Registration Button */}
          <Link
            to="/register"
            className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Nav;

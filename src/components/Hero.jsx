import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100 px-4 text-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Explore the World with Us 🌍
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Book your dream trip, discover new destinations, and travel hassle-free.
        </p>
        <Link to="/create-trip">
          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition duration-300">
            Create a Trip
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Hero;
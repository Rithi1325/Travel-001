import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook
import travelLogo from "../assets/travel-logo.png";
import bgImage from "../assets/travel.jpg"; // ✅ your background image path
import { FcGoogle } from "react-icons/fc";

// ✅ Import Google Font in JS
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function TravelRegistrationForm() {
  const [loginMethod, setLoginMethod] = useState("email");
  const [language, setLanguage] = useState("");
  const navigate = useNavigate(); // ✅ initialize navigate

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-fixed relative"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "'Cormorant Garamond', serif", // ✅ Apply font here
      }}
    >
      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div
        className="relative max-w-4xl w-full p-8 rounded-2xl shadow-lg bg-white/20 backdrop-blur-xl border border-white/30"
        style={{ fontFamily: "'Cormorant Garamond', serif" }} // ✅ Font inside card too
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center">
          <img src={travelLogo} alt="Travel Logo" className="w-32 mb-4" />
          <h1 className="text-6xl font-bold text-black">
            Travel Registration Form
          </h1>
          <p className="text-black text-center mt-2">
            Please fill out the form below to register for the upcoming travel
            event.
          </p>
        </div>

        {/* Register Form */}
        <div className="mt-8">
          <h2 className="text-4xl font-bold mb-8 text-center text-black">
            Register
          </h2>

          {/* Login Method Switch */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={() => setLoginMethod("email")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                loginMethod === "email"
                  ? "bg-blue-600 text-black shadow-md"
                  : "bg-white/40 text-black hover:bg-white/60"
              }`}
            >
              Email Address
            </button>
            <button
              type="button"
              onClick={() => setLoginMethod("userid")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                loginMethod === "userid"
                  ? "bg-blue-600 text-black shadow-md"
                  : "bg-white/40 text-black hover:bg-white/60"
              }`}
            >
              User ID
            </button>
          </div>

          <form className="space-y-6">
            {/* Conditional Login Field */}
            {loginMethod === "email" ? (
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  User ID
                </label>
                <input
                  type="text"
                  placeholder="Enter your user ID"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
            )}

            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Enter first name"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Enter last name"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter phone number"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Alternative Phone (optional)
              </label>
              <input
                type="tel"
                placeholder="Enter alternative phone"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Gender
              </label>
              <select
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none"
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* DOB */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              />
            </div>

            {/* ID Proofs */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Driving Licence
                </label>
                <input
                  type="file"
                  className="w-full px-4 py-2 border border-white/30 rounded-lg bg-white/40 backdrop-blur-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                  accept=".jpg,.jpeg,.png,.pdf"
                />
                <input
                  type="text"
                  placeholder="Licence Number"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Aadhaar
                </label>
                <input
                  type="file"
                  className="w-full px-4 py-2 border border-white/30 rounded-lg bg-white/40 backdrop-blur-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                  accept=".jpg,.jpeg,.png,.pdf"
                />
                <input
                  type="text"
                  placeholder="Aadhaar Number"
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-2"
                />
              </div>
            </div>

            {/* Professional Info */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Professional / Activities
              </label>
              <input
                type="text"
                placeholder="Enter your profession or activities"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Skills (comma separated)
              </label>
              <input
                type="text"
                placeholder="Enter your skills"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Languages */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Languages
              </label>
              <select
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="">Select a language</option>
                <option>English</option>
                <option>Hindi</option>
                <option>Tamil</option>
                <option>Telugu</option>
                <option>Malayalam</option>
                <option>Kannada</option>
              </select>
            </div>

            {/* New Fields */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Group Name
              </label>
              <input
                type="text"
                placeholder="Enter your group name"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black placeholder-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Short Bio
              </label>
              <textarea
                placeholder="Write a short bio"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Instagram or YouTube link for self intro
              </label>
              <input
                type="url"
                placeholder="Enter link"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Previous hosting experience
              </label>
              <input
                type="text"
                placeholder="Describe your previous hosting experience"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                How many trips hosted so far
              </label>
              <input
                type="number"
                placeholder="Enter number of trips"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Your destinations
              </label>
              <input
                type="text"
                placeholder="List your destinations"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Social Media Links (Instagram / YouTube / Facebook)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="url"
                  placeholder="Instagram link"
                  className="px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                />
                <input
                  type="url"
                  placeholder="YouTube link"
                  className="px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                />
                <input
                  type="url"
                  placeholder="Facebook link"
                  className="px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Single batch / Multiple groups at a time
              </label>
              <select className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-black">
                <option value="">Select option</option>
                <option>Single Batch</option>
                <option>Multiple Groups</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Trip Category / Event
              </label>
              <input
                type="text"
                placeholder="Enter category or event name"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
              />
            </div>

            {/* Passwords */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/30 backdrop-blur-sm text-black"
                required
              />
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={() => navigate("/payment")} // ✅ go to payment page
              className="w-full bg-blue-600 text-black py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-md"
            >
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TravelRegistrationForm;

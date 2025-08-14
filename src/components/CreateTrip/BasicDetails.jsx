import React, { useCallback } from "react";
import PropTypes from "prop-types";

const BasicDetails = ({ tripData, updateTripData }) => {
  const handleImageUpload = useCallback(
    (e) => {
      const file = e.target.files[0];
      if (!file) return;

      // Validate image type
      if (!file.type.match("image.*")) {
        alert("Please upload an image file");
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        updateTripData("bannerImage", event.target.result);
      };
      reader.readAsDataURL(file);
    },
    [updateTripData]
  );

  return (
    <div className="px-2 sm:px-4 md:px-8 lg:px-16 xl:px-32 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Basic Trip Details</h2>
      <p className="text-gray-600 mb-8">
        Let's start with the essentials of your adventure
      </p>

      <div className="space-y-6">
        {/* 1. Trip Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Trip Title *
          </label>
          <input
            type="text"
            value={tripData.tripTitle}
            onChange={(e) => updateTripData("tripTitle", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your trip title"
            maxLength={100}
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            {tripData.tripTitle.length}/100
          </p>
        </div>

        {/* Banner Image */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Banner Image *
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="bannerImageUpload"
              required
            />
            <label
              htmlFor="bannerImageUpload"
              className="px-4 py-2 bg-blue-500 text-white rounded-md cursor-pointer hover:bg-blue-600"
            >
              Upload Image
            </label>
            {tripData.bannerImage && (
              <button
                type="button"
                onClick={() => updateTripData("bannerImage", "")}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Remove
              </button>
            )}
          </div>
          <div className="mt-2 p-4 border border-gray-200 rounded-md">
            {tripData.bannerImage ? (
              <img
                src={tripData.bannerImage}
                alt="Banner preview"
                className="w-full h-40 object-cover rounded"
              />
            ) : (
              <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded">
                Banner preview will appear here
              </div>
            )}
          </div>
        </div>

        {/* Trip Category */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Trip Category *
          </label>
          <select
            value={tripData.category}
            onChange={(e) => updateTripData("category", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select a category</option>
            <option value="adventure">Adventure</option>
            <option value="cultural">Cultural</option>
            <option value="beach">Beach</option>
            <option value="wildlife">Wildlife</option>
            <option value="trekking">Trekking</option>
            <option value="roadtrip">Road Trip</option>
            <option value="spiritual">Spiritual</option>
            <option value="family">Family</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>

        {/* Group Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Group Type *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { type: "public", icon: "🌍", description: "Open to all" },
              { type: "private", icon: "🔒", description: "Invite only" },
              { type: "closed", icon: "📝", description: "Application required" },
            ].map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => updateTripData("groupType", item.type)}
                className={`p-4 border rounded-md text-center ${
                  tripData.groupType === item.type
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="capitalize">{item.type}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {item.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Booking Process */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Booking Process *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => updateTripData("bookingProcess", "instant")}
              className={`p-4 border rounded-md text-center ${
                tripData.bookingProcess === "instant"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <div className="text-xl mb-1">⚡</div>
              <div>Instant Booking</div>
            </button>
            <button
              type="button"
              onClick={() => updateTripData("bookingProcess", "approval")}
              className={`p-4 border rounded-md text-center ${
                tripData.bookingProcess === "approval"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <div className="text-xl mb-1">👋</div>
              <div>Host Approval</div>
            </button>
          </div>
        </div>

        {/* Trip Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Start Date *
            </label>
            <input
              type="date"
              value={tripData.tripStartDate}
              onChange={(e) => updateTripData("tripStartDate", e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Bookings will be enabled 40 days before the trip
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              End Date *
            </label>
            <input
              type="date"
              value={tripData.tripEndDate}
              onChange={(e) => updateTripData("tripEndDate", e.target.value)}
              min={
                tripData.tripStartDate ||
                new Date().toISOString().split("T")[0]
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        {/* Trip Locations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Pick-up Location *
            </label>
            <input
              type="text"
              value={tripData.meetingLocation}
              onChange={(e) => updateTripData("meetingLocation", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter pick-up location"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Destination *
            </label>
            <input
              type="text"
              value={tripData.destination}
              onChange={(e) => updateTripData("destination", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter destination"
              required
            />
          </div>
        </div>

        {/* Trip Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Trip Description / Highlights *
          </label>
          <textarea
            value={tripData.description}
            onChange={(e) => updateTripData("description", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
            placeholder="Share what makes your trip unique and exciting"
            required
          ></textarea>
        </div>

        {/* Payment Options */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Payment Options *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: "full", label: "Full Payment" },
              { type: "partial", label: "Partial Payment" },
              {
                type: "semi-partial",
                label: "Semi Partial",
                note: "(Trip fee less than ₹1000)",
              },
              { type: "offline", label: "Offline Collection" },
            ].map((opt) => (
              <button
                key={opt.type}
                type="button"
                onClick={() => updateTripData("paymentOption", opt.type)}
                className={`p-4 border rounded-md text-center ${
                  tripData.paymentOption === opt.type
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="font-medium">{opt.label}</div>
                {opt.note && (
                  <div className="text-xs text-gray-500">{opt.note}</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Social Group Links */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Social Group Links
          </label>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1">
                WhatsApp/Telegram Group 1 (Post-payment)
              </label>
              <input
                type="url"
                value={tripData.socialGroupLink1}
                onChange={(e) =>
                  updateTripData("socialGroupLink1", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter group link"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">
                WhatsApp/Telegram Group 2 (Visa processing)
              </label>
              <input
                type="url"
                value={tripData.socialGroupLink2}
                onChange={(e) =>
                  updateTripData("socialGroupLink2", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter group link"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">
                Instagram Link (Past trips)
              </label>
              <input
                type="url"
                value={tripData.instagramLink}
                onChange={(e) =>
                  updateTripData("instagramLink", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Instagram link"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

BasicDetails.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired,
};

export default BasicDetails;

import React from "react";

export default function PricingLogistics({ tripData, updateTripData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Pricing & Logistics</h2>
      <p className="text-gray-600 mb-8">Set your pricing and manage the details</p>
      
      <div className="space-y-6">
        {/* Base Price */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Base Price per Person *</label>
          <div className="flex items-center">
            <span className="mr-2">$</span>
            <input
              type="number"
              value={tripData.basePrice}
              onChange={(e) => updateTripData("basePrice", Number(e.target.value))}
              className="w-32 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">This should cover all major expenses for the trip.</p>
        </div>
        
        {/* Participants */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Minimum Participants *</label>
            <input
              type="number"
              value={tripData.minParticipants}
              onChange={(e) => updateTripData("minParticipants", Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
            <p className="text-sm text-gray-500 mt-1">Minimum needed for trip to proceed</p>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Maximum Participants *</label>
            <input
              type="number"
              value={tripData.maxParticipants}
              onChange={(e) => updateTripData("maxParticipants", Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={tripData.minParticipants || 1}
            />
            <p className="text-sm text-gray-500 mt-1">Maximum capacity for the trip</p>
          </div>
        </div>
        
        {/* Gender Preferences */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Gender Preferences (Optional)</label>
          <p className="text-sm text-gray-500 mb-2">Specify gender distribution if needed</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-sm mb-1">Maximum Male Participants</label>
              <select
                value={tripData.genderPreferences?.male || "no-limit"}
                onChange={(e) => updateTripData("genderPreferences", {
                  ...tripData.genderPreferences,
                  male: e.target.value === "no-limit" ? undefined : Number(e.target.value)
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="no-limit">No limit</option>
                {Array.from({ length: tripData.maxParticipants }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-600 text-sm mb-1">Maximum Female Participants</label>
              <select
                value={tripData.genderPreferences?.female || "no-limit"}
                onChange={(e) => updateTripData("genderPreferences", {
                  ...tripData.genderPreferences,
                  female: e.target.value === "no-limit" ? undefined : Number(e.target.value)
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="no-limit">No limit</option>
                {Array.from({ length: tripData.maxParticipants }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Leave blank for no gender restrictions. Total should not exceed maximum participants ({tripData.maxParticipants}).
          </p>
        </div>
        
        {/* Booking Deadline */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Booking Deadline *</label>
          <input
            type="date"
            value={tripData.bookingDeadline}
            onChange={(e) => updateTripData("bookingDeadline", e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            max={tripData.tripStartDate}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        {/* Payment Options */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Payment Options *</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => updateTripData("paymentOption", "full")}
              className={`px-4 py-2 rounded-md flex items-center ${
                tripData.paymentOption === "full"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              <span className="text-xl mr-2">💳</span>
              <span>Full Payment</span>
            </button>
            <button
              type="button"
              onClick={() => updateTripData("paymentOption", "partial")}
              className={`px-4 py-2 rounded-md flex items-center ${
                tripData.paymentOption === "partial"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              <span className="text-xl mr-2">📊</span>
              <span>Partial Payment</span>
            </button>
          </div>
        </div>
        
        {/* Social Group Link */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Social Group Link (Optional)</label>
          <input
            type="url"
            value={tripData.socialGroupLinks[0] || ""}
            onChange={(e) => updateTripData("socialGroupLinks", [e.target.value])}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://chat.whatsapp.com/..."
          />
          <p className="text-sm text-gray-500 mt-1">
            WhatsApp, Telegram, or Discord group for trip coordination
          </p>
        </div>
        
        {/* Trip Tags */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Trip Tags (Optional)</label>
          <input
            type="text"
            value={tripData.tripTags.join(", ")}
            onChange={(e) => updateTripData("tripTags", e.target.value.split(",").map(tag => tag.trim()))}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="nature, adventure, beach, cultural, photography, backpacking, luxury, budget-friendly"
          />
          <p className="text-sm text-gray-500 mt-1">
            Help travelers find your trip with relevant tags (separate with commas)
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {['adventure', 'nature', 'mountains', 'beach', 'cultural', 'photography', 'backpacking', 'luxury', 'budget-friendly', 'family-friendly'].map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  if (!tripData.tripTags.includes(tag)) {
                    updateTripData("tripTags", [...tripData.tripTags, tag]);
                  }
                }}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
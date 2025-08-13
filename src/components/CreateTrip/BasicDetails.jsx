import React from "react";

export default function BasicDetails({ tripData, updateTripData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Basic Trip Details</h2>
      <p className="text-gray-600 mb-8">Let's start with the essentials of your adventure</p>
      
      <div className="space-y-6">
        {/* Trip Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Trip Title *</label>
          <input
            type="text"
            value={tripData.tripTitle}
            onChange={(e) => updateTripData("tripTitle", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your trip title"
            maxLength={100}
          />
          <p className="text-sm text-gray-500 mt-1">{tripData.tripTitle.length}/100</p>
        </div>
        
        {/* Banner Image */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Banner Image *</label>
          <input
            type="text"
            value={tripData.bannerImage}
            onChange={(e) => updateTripData("bannerImage", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter image URL"
          />
          <div className="mt-2 p-4 border border-gray-200 rounded-md">
            {tripData.bannerImage ? (
              <img src={tripData.bannerImage} alt="Banner preview" className="w-full h-40 object-cover rounded" />
            ) : (
              <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded">
                Banner preview will appear here
              </div>
            )}
          </div>
        </div>
        
        {/* Group Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Group Type *</label>
          <div className="grid grid-cols-3 gap-4">
            {['public', 'private', 'closed'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => updateTripData("groupType", type)}
                className={`p-4 border rounded-md text-center ${
                  tripData.groupType === type
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="text-xl mb-1">
                  {type === 'public' ? '🌍' : type === 'private' ? '🔒' : '📝'}
                </div>
                <div className="capitalize">{type}</div>
                {type === 'private' && <div className="text-xs text-gray-500">Invite only</div>}
                {type === 'closed' && <div className="text-xs text-gray-500">Application required</div>}
              </button>
            ))}
          </div>
        </div>
        
        {/* Trip Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Start Date *</label>
            <input
              type="date"
              value={tripData.tripStartDate}
              onChange={(e) => updateTripData("tripStartDate", e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">End Date *</label>
            <input
              type="date"
              value={tripData.tripEndDate}
              onChange={(e) => updateTripData("tripEndDate", e.target.value)}
              min={tripData.tripStartDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        {/* Trip Locations */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Pick-up Location *</label>
          <input
            type="text"
            value={tripData.meetingLocation}
            onChange={(e) => updateTripData("meetingLocation", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter pick-up location"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 font-medium mb-2">Destination *</label>
          <input
            type="text"
            value={tripData.destination}
            onChange={(e) => updateTripData("destination", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter destination"
          />
        </div>
        
        {/* Trip Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Trip Description *</label>
          <textarea
            value={tripData.description}
            onChange={(e) => updateTripData("description", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
            placeholder="Share what makes your trip unique and exciting"
          ></textarea>
        </div>
      </div>
    </div>
  );
}
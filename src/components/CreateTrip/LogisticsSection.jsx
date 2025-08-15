import React, { useState } from "react";
import PropTypes from 'prop-types';

export default function LogisticsSection({ tripData, updateTripData, addArrayField }) {
  const [newVisaDoc, setNewVisaDoc] = useState("");
  const [newTripTag, setNewTripTag] = useState("");

  const handleAddVisaDoc = () => {
    if (newVisaDoc) {
      addArrayField("visaDocuments", newVisaDoc);
      setNewVisaDoc("");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-6">Logistics Details</h2>
      
      {/* Participants Section */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold mb-4">Participants</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Minimum Participants *</label>
            <input
              type="number"
              value={tripData.minParticipants || ""}
              onChange={(e) => updateTripData("minParticipants", Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
              required
            />
            <p className="text-sm text-gray-500 mt-1">Minimum needed for trip to proceed</p>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Maximum Participants *</label>
            <input
              type="number"
              value={tripData.maxParticipants || ""}
              onChange={(e) => updateTripData("maxParticipants", Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={tripData.minParticipants || 1}
              required
            />
            <p className="text-sm text-gray-500 mt-1">Maximum capacity for the trip</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="allowEarlyParticipants"
            checked={tripData.allowEarlyParticipants || false}
            onChange={(e) => updateTripData("allowEarlyParticipants", e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="allowEarlyParticipants" className="text-gray-700">
            Allow early participants (before booking process starts)
          </label>
        </div>
      </div>
      
      {/* Gender Preferences */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold mb-4">Gender Preferences</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-gray-600 text-sm mb-1">Maximum Male</label>
            <select
              value={tripData.genderPreferences?.male || "no-limit"}
              onChange={(e) => updateTripData("genderPreferences", {
                ...tripData.genderPreferences,
                male: e.target.value === "no-limit" ? undefined : Number(e.target.value)
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="no-limit">No limit</option>
              {Array.from({ length: tripData.maxParticipants || 10 }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-1">Maximum Female</label>
            <select
              value={tripData.genderPreferences?.female || "no-limit"}
              onChange={(e) => updateTripData("genderPreferences", {
                ...tripData.genderPreferences,
                female: e.target.value === "no-limit" ? undefined : Number(e.target.value)
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="no-limit">No limit</option>
              {Array.from({ length: tripData.maxParticipants || 10 }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-1">Others</label>
            <select
              value={tripData.genderPreferences?.others || "no-limit"}
              onChange={(e) => updateTripData("genderPreferences", {
                ...tripData.genderPreferences,
                others: e.target.value === "no-limit" ? undefined : Number(e.target.value)
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="no-limit">No limit</option>
              {Array.from({ length: tripData.maxParticipants || 10 }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="text-sm text-gray-500">
          Leave as "No limit" for no gender restrictions. Total should not exceed maximum participants.
        </p>
      </div>
      
      {/* Booking Process */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold mb-4">Booking Process</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Booking Start Date *</label>
            <input
              type="date"
              value={tripData.bookingStartDate}
              onChange={(e) => updateTripData("bookingStartDate", e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              max={tripData.tripStartDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Booking End Date *</label>
            <input
              type="date"
              value={tripData.bookingEndDate}
              onChange={(e) => updateTripData("bookingEndDate", e.target.value)}
              min={tripData.bookingStartDate || new Date().toISOString().split('T')[0]}
              max={tripData.tripStartDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="noTimelines"
            checked={tripData.noBookingTimelines || false}
            onChange={(e) => updateTripData("noBookingTimelines", e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="noTimelines" className="text-gray-700">
            No timelines - can be booked anytime (until trip starts)
          </label>
        </div>
      </div>
      
      {/* Visa Process */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold mb-4">Visa Process (Optional)</h3>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Documents Required</label>
          <div className="space-y-2 mb-4">
            {tripData.visaDocuments?.map((doc, index) => (
              <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                <span className="mr-2">•</span>
                <span>{doc}</span>
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...tripData.visaDocuments];
                    updated.splice(index, 1);
                    updateTripData("visaDocuments", updated);
                  }}
                  className="ml-auto text-red-500"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row">
            <input
              type="text"
              value={newVisaDoc}
              onChange={(e) => setNewVisaDoc(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md"
              placeholder="Add required document"
            />
            <button
              type="button"
              onClick={handleAddVisaDoc}
              className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Processing Assistance Fee (₹)</label>
            <input
              type="number"
              value={tripData.visaProcess?.assistanceFee || ""}
              onChange={(e) => updateTripData("visaProcess", {
                ...tripData.visaProcess,
                assistanceFee: Number(e.target.value)
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              min="0"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Processing Time (Days)</label>
            <input
              type="number"
              value={tripData.visaProcess?.processingTime || ""}
              onChange={(e) => updateTripData("visaProcess", {
                ...tripData.visaProcess,
                processingTime: Number(e.target.value)
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              min="1"
            />
          </div>
        </div>
      </div>
      
      {/* Transport Options */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold mb-4">Transport Options</h3>
        
        <div className="space-y-4">
          {tripData.transportOptions?.map((option, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3">
                <div>
                  <label className="block text-gray-600 text-sm mb-1">Transport Type *</label>
                  <select
                    value={option.type}
                    onChange={(e) => {
                      const updated = [...tripData.transportOptions];
                      updated[index].type = e.target.value;
                      updateTripData("transportOptions", updated);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="flight">Flight</option>
                    <option value="train">Train</option>
                    <option value="bus">Bus</option>
                    <option value="cruise">Cruise</option>
                    <option value="local">Local Transport</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 text-sm mb-1">Departure Time</label>
                  <input
                    type="time"
                    value={option.departureTime}
                    onChange={(e) => {
                      const updated = [...tripData.transportOptions];
                      updated[index].departureTime = e.target.value;
                      updateTripData("transportOptions", updated);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 text-sm mb-1">Cost per Person (₹)</label>
                  <input
                    type="number"
                    value={option.cost}
                    onChange={(e) => {
                      const updated = [...tripData.transportOptions];
                      updated[index].cost = Number(e.target.value);
                      updateTripData("transportOptions", updated);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    min="0"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex-1 mr-2">
                  <label className="block text-gray-600 text-sm mb-1">Description</label>
                  <input
                    type="text"
                    value={option.description}
                    onChange={(e) => {
                      const updated = [...tripData.transportOptions];
                      updated[index].description = e.target.value;
                      updateTripData("transportOptions", updated);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholder="Flight number, bus type, etc."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...tripData.transportOptions];
                    updated.splice(index, 1);
                    updateTripData("transportOptions", updated);
                  }}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          <button
            type="button"
            onClick={() => addArrayField("transportOptions", {
              type: "flight",
              departureTime: "",
              cost: 0,
              description: ""
            })}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Add Transport Option
          </button>
        </div>
      </div>
      
      {/* Social & Tags */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Social & Tags</h3>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Social Group Links</label>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 text-sm mb-1">Group 1 (Post-payment)</label>
              <input
                type="url"
                value={tripData.socialGroupLinks?.[0] || ""}
                onChange={(e) => {
                  const links = [...(tripData.socialGroupLinks || [])];
                  links[0] = e.target.value;
                  updateTripData("socialGroupLinks", links);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="WhatsApp/Telegram link"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm mb-1">Group 2 (Visa processing)</label>
              <input
                type="url"
                value={tripData.socialGroupLinks?.[1] || ""}
                onChange={(e) => {
                  const links = [...(tripData.socialGroupLinks || [])];
                  links[1] = e.target.value;
                  updateTripData("socialGroupLinks", links);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="WhatsApp/Telegram link"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm mb-1">Instagram Link</label>
              <input
                type="url"
                value={tripData.socialGroupLinks?.[2] || ""}
                onChange={(e) => {
                  const links = [...(tripData.socialGroupLinks || [])];
                  links[2] = e.target.value;
                  updateTripData("socialGroupLinks", links);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="Instagram profile/link"
              />
            </div>
          </div>
        </div>
        
        {/* Enhanced Trip Tags Section */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Trip Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tripData.tripTags?.map((tag, index) => (
              <div key={index} className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => {
                    const updatedTags = [...tripData.tripTags];
                    updatedTags.splice(index, 1);
                    updateTripData("tripTags", updatedTags);
                  }}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newTripTag}
              onChange={(e) => setNewTripTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newTripTag.trim()) {
                  updateTripData("tripTags", [...(tripData.tripTags || []), newTripTag.trim()]);
                  setNewTripTag("");
                }
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
              placeholder="Add custom tag (press Enter)"
            />
            <button
              type="button"
              onClick={() => {
                if (newTripTag.trim()) {
                  updateTripData("tripTags", [...(tripData.tripTags || []), newTripTag.trim()]);
                  setNewTripTag("");
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Add
            </button>
          </div>
          
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Popular Tags</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {[
                { category: 'Experience', tags: ['adventure', 'luxury', 'backpacking', 'photography', 'wellness'] },
                { category: 'Destination', tags: ['mountains', 'beach', 'desert', 'forest', 'urban'] },
                { category: 'Activity', tags: ['hiking', 'scuba', 'safari', 'cultural', 'culinary'] },
                { category: 'Group Type', tags: ['solo', 'couples', 'family', 'friends', 'corporate'] },
                { category: 'Season', tags: ['summer', 'winter', 'monsoon', 'spring', 'autumn'] },
              ].map((group, groupIndex) => (
                <div key={groupIndex} className="space-y-1">
                  <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{group.category}</h5>
                  <div className="flex flex-wrap gap-1">
                    {group.tags.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          if (!tripData.tripTags?.includes(tag)) {
                            updateTripData("tripTags", [...(tripData.tripTags || []), tag]);
                          }
                        }}
                        className={`px-2 py-1 text-xs rounded-full ${
                          tripData.tripTags?.includes(tag) 
                            ? 'bg-green-100 text-green-800 border border-green-300' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tripData.tripTags?.includes(tag) ? '✓ ' + tag : tag}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={tripData.allowCustomTags || false}
                onChange={(e) => updateTripData("allowCustomTags", e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Allow participants to add their own tags</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

LogisticsSection.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired,
  addArrayField: PropTypes.func.isRequired
};
import React, { useState } from "react";

export default function ItineraryDetails({ tripData, updateTripData, addArrayField }) {
  const [newStop, setNewStop] = useState({
    name: "",
    time: "",
    description: "",
    additionalCost: 0,
    image: ""
  });

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: ""
  });

  const handleAddStop = () => {
    if (newStop.name) {
      addArrayField("stops", newStop);
      setNewStop({
        name: "",
        time: "",
        description: "",
        additionalCost: 0,
        image: ""
      });
    }
  };

  const handleAddFaq = () => {
    if (newFaq.question && newFaq.answer) {
      addArrayField("faqs", newFaq);
      setNewFaq({
        question: "",
        answer: ""
      });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Itinerary & Details</h2>
      <p className="text-gray-600 mb-8">Plan your adventure day by day</p>
      
      <div className="space-y-8">
        {/* Itinerary Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Detailed Itinerary *</label>
          <div className="flex space-x-4 mb-4">
            <button
              type="button"
              onClick={() => updateTripData("itineraryType", "freeText")}
              className={`px-4 py-2 rounded-md ${
                tripData.itineraryType === "freeText"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Free Text
            </button>
            <button
              type="button"
              onClick={() => updateTripData("itineraryType", "structured")}
              className={`px-4 py-2 rounded-md ${
                tripData.itineraryType === "structured"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Structured
            </button>
          </div>
          
          {tripData.itineraryType === "freeText" ? (
            <textarea
              value={tripData.itineraryText}
              onChange={(e) => updateTripData("itineraryText", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={8}
              placeholder="Paste your complete itinerary here with day-by-day breakdown"
            ></textarea>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600">Structured itinerary input would go here...</p>
            </div>
          )}
        </div>
        
        {/* Trip Stops */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Trip Stops (Optional)</label>
          <div className="space-y-4">
            {tripData.stops.map((stop, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-md">
                <h3 className="font-medium">{stop.name}</h3>
                <p className="text-sm text-gray-600">{stop.time}</p>
                <p className="mt-2">{stop.description}</p>
                {stop.additionalCost > 0 && (
                  <p className="text-sm mt-2">Additional Cost: ${stop.additionalCost}</p>
                )}
              </div>
            ))}
            
            <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
              <h3 className="font-medium mb-4">Add New Stop</h3>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={newStop.name}
                    onChange={(e) => setNewStop({...newStop, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Stop name (e.g., Scenic Viewpoint)"
                  />
                </div>
                <div>
                  <input
                    type="time"
                    value={newStop.time}
                    onChange={(e) => setNewStop({...newStop, time: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <textarea
                    value={newStop.description}
                    onChange={(e) => setNewStop({...newStop, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Describe what happens at this stop..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Additional Cost (Optional)</label>
                  <div className="flex items-center">
                    <span className="mr-2">$</span>
                    <input
                      type="number"
                      value={newStop.additionalCost}
                      onChange={(e) => setNewStop({...newStop, additionalCost: Number(e.target.value)})}
                      className="w-24 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddStop}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Add Stop
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Accommodation */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Accommodation Options *</label>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-md">
              <div className="flex items-center mb-2">
                <span className="text-xl mr-2">👥</span>
                <span>Shared Rooms</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Multiple beds per room - great for making friends</p>
              <div className="flex items-center">
                <span className="mr-2">Price per person per night</span>
                <span>$</span>
                <input
                  type="number"
                  value={tripData.accommodation.sharedPrice || 0}
                  onChange={(e) => updateTripData("accommodation", {
                    ...tripData.accommodation,
                    sharedPrice: Number(e.target.value)
                  })}
                  className="w-20 px-2 py-1 border border-gray-300 rounded-md ml-2"
                  min="0"
                />
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-md">
              <div className="flex items-center mb-2">
                <span className="text-xl mr-2">🏠</span>
                <span>Private Rooms</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Individual rooms for privacy and comfort</p>
              <div className="flex items-center">
                <span className="mr-2">Price per person per night</span>
                <span>$</span>
                <input
                  type="number"
                  value={tripData.accommodation.privatePrice || 0}
                  onChange={(e) => updateTripData("accommodation", {
                    ...tripData.accommodation,
                    privatePrice: Number(e.target.value)
                  })}
                  className="w-20 px-2 py-1 border border-gray-300 rounded-md ml-2"
                  min="0"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* FAQs */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Frequently Asked Questions (Optional)</label>
          <div className="space-y-4">
            {tripData.faqs.map((faq, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-md">
                <h3 className="font-medium">{faq.question}</h3>
                <p className="mt-2 text-gray-700">{faq.answer}</p>
              </div>
            ))}
            
            <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
              <h3 className="font-medium mb-4">Add New FAQ</h3>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={newFaq.question}
                    onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="What's a common question travelers might ask?"
                  />
                </div>
                <div>
                  <textarea
                    value={newFaq.answer}
                    onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Provide a helpful and detailed answer..."
                  ></textarea>
                </div>
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Add FAQ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
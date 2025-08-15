import React, { useState, useCallback } from "react";
import PropTypes from 'prop-types';

export default function ItineraryDetails({ tripData, updateTripData, addArrayField }) {
  const [newStop, setNewStop] = useState({
    name: "",
    time: "",
    description: "",
    additionalCost: 0,
    image: ""
  });

  const validateStop = useCallback(() => {
    if (!newStop.name.trim()) {
      alert('Stop name is required');
      return false;
    }
    if (!newStop.description.trim()) {
      alert('Stop description is required');
      return false;
    }
    return true;
  }, [newStop]);

  const handleAddStop = useCallback(() => {
    if (!validateStop()) return;
    
    addArrayField("stops", {
      ...newStop,
      additionalCost: Number(newStop.additionalCost) || 0
    });
    
    setNewStop({
      name: "",
      time: "",
      description: "",
      additionalCost: 0,
      image: ""
    });
  }, [newStop, addArrayField, validateStop]);

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: ""
  });

  const [newMeal, setNewMeal] = useState({
    day: "",
    type: "breakfast",
    details: ""
  });

  const [newInclusion, setNewInclusion] = useState("");
  const [newExclusion, setNewExclusion] = useState("");

  const handleAddFaq = () => {
    if (newFaq.question && newFaq.answer) {
      addArrayField("faqs", newFaq);
      setNewFaq({
        question: "",
        answer: ""
      });
    }
  };

  const handleAddMeal = () => {
    if (newMeal.day && newMeal.details) {
      addArrayField("meals", newMeal);
      setNewMeal({
        day: "",
        type: "breakfast",
        details: ""
      });
    }
  };

  const handleAddInclusion = () => {
    if (newInclusion) {
      addArrayField("inclusions", newInclusion);
      setNewInclusion("");
    }
  };

  const handleAddExclusion = () => {
    if (newExclusion) {
      addArrayField("exclusions", newExclusion);
      setNewExclusion("");
    }
  };

  return (
    <div className="px-2 py-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Itinerary & Details</h2>
      <p className="text-gray-600 mb-8">Plan your adventure day by day</p>
      
      <div className="space-y-8">
        {/* Itinerary Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Detailed Itinerary *</label>
          <div className="flex flex-wrap gap-2 mb-4">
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
          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="partialItinerary"
              checked={tripData.showPartialItinerary || false}
              onChange={(e) => updateTripData("showPartialItinerary", e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="partialItinerary" className="text-gray-700">
              Show partial itinerary before payment (full itinerary will be visible after payment)
            </label>
          </div>

          {tripData.itineraryType === "freeText" ? (
            <textarea
              value={tripData.itineraryText || ""}
              onChange={(e) => updateTripData("itineraryText", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={8}
              placeholder="Paste your complete itinerary here with day-by-day breakdown"
              required
            ></textarea>
          ) : (
            <div className="space-y-4">
              {tripData.structuredItinerary?.map((day, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-md">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-2">
                    <h3 className="font-medium">Day {day.day}: {day.date}</h3>
                    <button 
                      type="button"
                      onClick={() => {
                        const updated = [...(tripData.structuredItinerary || [])];
                        updated.splice(index, 1);
                        updateTripData("structuredItinerary", updated);
                      }}
                      className="text-red-500 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-600 text-sm">Time</label>
                      <input
                        type="time"
                        value={day.time || ""}
                        onChange={(e) => {
                          const updated = [...(tripData.structuredItinerary || [])];
                          updated[index].time = e.target.value;
                          updateTripData("structuredItinerary", updated);
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm">Activity Type</label>
                      <select
                        value={day.activityType || "sightseeing"}
                        onChange={(e) => {
                          const updated = [...(tripData.structuredItinerary || [])];
                          updated[index].activityType = e.target.value;
                          updateTripData("structuredItinerary", updated);
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded-md"
                      >
                        <option value="travel">Travel</option>
                        <option value="sightseeing">Sightseeing</option>
                        <option value="meal">Meal</option>
                        <option value="activity">Activity</option>
                        <option value="free-time">Free Time</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm">Description</label>
                      <input
                        type="text"
                        value={day.description || ""}
                        onChange={(e) => {
                          const updated = [...(tripData.structuredItinerary || [])];
                          updated[index].description = e.target.value;
                          updateTripData("structuredItinerary", updated);
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded-md"
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                onClick={() => {
                  const newDay = {
                    day: (tripData.structuredItinerary?.length || 0) + 1,
                    date: "",
                    time: "",
                    activityType: "sightseeing",
                    description: ""
                  };
                  addArrayField("structuredItinerary", newDay);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Add Day
              </button>
            </div>
          )}
        </div>
        
        {/* Trip Stops */}
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-2">
            <label className="block text-gray-700 font-medium">Trip Stops *</label>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="extraDays"
                checked={tripData.allowExtraDays || false}
                onChange={(e) => updateTripData("allowExtraDays", e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="extraDays" className="text-sm text-gray-700">
                Allow extra days after trip (with additional cost)
              </label>
            </div>
          </div>
          
          <div className="space-y-4">
            {tripData.stops?.map((stop, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-md relative">
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...(tripData.stops || [])];
                    updated.splice(index, 1);
                    updateTripData("stops", updated);
                  }}
                  className="absolute top-2 right-2 text-red-500"
                >
                  ×
                </button>
                <h3 className="font-medium">{stop.name}</h3>
                <p className="text-sm text-gray-600">{stop.time}</p>
                <p className="mt-2">{stop.description}</p>
                {stop.additionalCost > 0 && (
                  <p className="text-sm mt-2">Additional Cost: ₹{stop.additionalCost}</p>
                )}
                {stop.image && (
                  <img src={stop.image} alt={stop.name} className="mt-2 w-full h-32 object-cover rounded" />
                )}
              </div>
            ))}
            
            <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
              <h3 className="font-medium mb-4">Add New Stop</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-600 mb-1">Stop Name *</label>
                  <input
                    type="text"
                    value={newStop.name}
                    onChange={(e) => setNewStop({...newStop, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Main stop name as route"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 mb-1">Time</label>
                    <input
                      type="time"
                      value={newStop.time}
                      onChange={(e) => setNewStop({...newStop, time: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1">Additional Cost (₹)</label>
                    <input
                      type="number"
                      value={newStop.additionalCost}
                      onChange={(e) => setNewStop({...newStop, additionalCost: Number(e.target.value)})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Description *</label>
                  <textarea
                    value={newStop.description}
                    onChange={(e) => setNewStop({...newStop, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Describe this stop..."
                    required
                  ></textarea>
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Image (Optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setNewStop({...newStop, image: event.target.result});
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full"
                  />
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
        
        {/* Accommodation - Updated with Image Upload */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Accommodation Options *</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {/* Shared Rooms */}
            <div className="p-4 border border-gray-200 rounded-md">
              <div className="flex items-center mb-2">
                <span className="text-xl mr-2">👥</span>
                <span>Shared Rooms</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Multiple beds per room - great for making friends</p>
              
              {/* Image Preview or Upload */}
              <div className="mb-4">
                {tripData.accommodation?.sharedImage ? (
                  <div className="relative">
                    <img 
                      src={tripData.accommodation.sharedImage} 
                      alt="Shared room preview" 
                      className="w-full h-40 object-cover rounded-md mb-2"
                    />
                    <button
                      type="button"
                      onClick={() => updateTripData("accommodation", {
                        ...(tripData.accommodation || {}),
                        sharedImage: null
                      })}
                      className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              updateTripData("accommodation", {
                                ...(tripData.accommodation || {}),
                                sharedImage: event.target.result
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center">
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm text-gray-600">Upload shared room image</span>
                        <span className="text-xs text-gray-500">Recommended: 800x600px</span>
                      </div>
                    </label>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center">
                <span className="mr-2">Price per person per night (₹)</span>
                <input
                  type="number"
                  value={tripData.accommodation?.sharedPrice || ""}
                  onChange={(e) => updateTripData("accommodation", {
                    ...(tripData.accommodation || {}),
                    sharedPrice: Number(e.target.value)
                  })}
                  className="w-full sm:w-24 px-2 py-1 border border-gray-300 rounded-md ml-0 sm:ml-2 mt-2 sm:mt-0"
                  min="0"
                  required
                />
              </div>
            </div>

            {/* Private Rooms */}
            <div className="p-4 border border-gray-200 rounded-md">
              <div className="flex items-center mb-2">
                <span className="text-xl mr-2">🏠</span>
                <span>Private Rooms</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Individual rooms for privacy and comfort</p>
              
              {/* Image Preview or Upload */}
              <div className="mb-4">
                {tripData.accommodation?.privateImage ? (
                  <div className="relative">
                    <img 
                      src={tripData.accommodation.privateImage} 
                      alt="Private room preview" 
                      className="w-full h-40 object-cover rounded-md mb-2"
                    />
                    <button
                      type="button"
                      onClick={() => updateTripData("accommodation", {
                        ...(tripData.accommodation || {}),
                        privateImage: null
                      })}
                      className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              updateTripData("accommodation", {
                                ...(tripData.accommodation || {}),
                                privateImage: event.target.result
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center">
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm text-gray-600">Upload private room image</span>
                        <span className="text-xs text-gray-500">Recommended: 800x600px</span>
                      </div>
                    </label>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center">
                <span className="mr-2">Price per person per night (₹)</span>
                <input
                  type="number"
                  value={tripData.accommodation?.privatePrice || ""}
                  onChange={(e) => updateTripData("accommodation", {
                    ...(tripData.accommodation || {}),
                    privatePrice: Number(e.target.value)
                  })}
                  className="w-full sm:w-24 px-2 py-1 border border-gray-300 rounded-md ml-0 sm:ml-2 mt-2 sm:mt-0"
                  min="0"
                  required
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="settleToVendor"
              checked={tripData.accommodation?.settleToVendor || false}
              onChange={(e) => updateTripData("accommodation", {
                ...(tripData.accommodation || {}),
                settleToVendor: e.target.checked
              })}
              className="mr-2"
            />
            <label htmlFor="settleToVendor" className="text-gray-700">
              Settle accommodation payment directly to vendor
            </label>
          </div>
        </div>
        
        {/* Meal Plan */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Meal Plan *</label>
          <div className="space-y-4">
            {tripData.meals?.map((meal, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-md">
                <div className="flex flex-col sm:flex-row justify-between">
                  <h3 className="font-medium">Day {meal.day} - {meal.type}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...(tripData.meals || [])];
                      updated.splice(index, 1);
                      updateTripData("meals", updated);
                    }}
                    className="text-red-500"
                  >
                    ×
                  </button>
                </div>
                <p className="mt-2">{meal.details}</p>
              </div>
            ))}
            
            <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
              <h3 className="font-medium mb-4">Add Meal</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1">Day *</label>
                  <input
                    type="text"
                    value={newMeal.day}
                    onChange={(e) => setNewMeal({...newMeal, day: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholder="Day number or date"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Meal Type *</label>
                  <select
                    value={newMeal.type}
                    onChange={(e) => setNewMeal({...newMeal, type: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snacks">Snacks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Details *</label>
                  <input
                    type="text"
                    value={newMeal.details}
                    onChange={(e) => setNewMeal({...newMeal, details: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholder="Meal details"
                    required
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddMeal}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Add Meal
              </button>
            </div>
          </div>
        </div>
        
        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Inclusions *</label>
            <div className="space-y-2 mb-4">
              {tripData.inclusions?.map((item, index) => (
                <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                  <span className="mr-2">✓</span>
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...(tripData.inclusions || [])];
                      updated.splice(index, 1);
                      updateTripData("inclusions", updated);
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
                value={newInclusion}
                onChange={(e) => setNewInclusion(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add inclusion"
              />
              <button
                type="button"
                onClick={handleAddInclusion}
                className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition mt-2 sm:mt-0"
              >
                Add
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-2">Exclusions *</label>
            <div className="space-y-2 mb-4">
              {tripData.exclusions?.map((item, index) => (
                <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                  <span className="mr-2">✗</span>
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...(tripData.exclusions || [])];
                      updated.splice(index, 1);
                      updateTripData("exclusions", updated);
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
                value={newExclusion}
                onChange={(e) => setNewExclusion(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add exclusion"
              />
              <button
                type="button"
                onClick={handleAddExclusion}
                className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition mt-2 sm:mt-0"
              >
                Add
              </button>
            </div>
          </div>
        </div>
        
        {/* FAQs */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Frequently Asked Questions *</label>
          <div className="space-y-4">
            {tripData.faqs?.map((faq, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-md">
                <div className="flex flex-col sm:flex-row justify-between">
                  <h3 className="font-medium">{faq.question}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...(tripData.faqs || [])];
                      updated.splice(index, 1);
                      updateTripData("faqs", updated);
                    }}
                    className="text-red-500"
                  >
                    ×
                  </button>
                </div>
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
                    required
                  />
                </div>
                <div>
                  <textarea
                    value={newFaq.answer}
                    onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Provide a helpful and detailed answer..."
                    required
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

ItineraryDetails.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired,
  addArrayField: PropTypes.func.isRequired
};
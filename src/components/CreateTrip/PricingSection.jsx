import React, { useState } from "react";
import PropTypes from 'prop-types';

export default function PricingSection({ tripData, updateTripData }) {
  const [currency, setCurrency] = useState("EUR");

  const handleCostChange = (field, value) => {
    updateTripData("pricing", {
      ...tripData.pricing,
      [field]: Number(value)
    });
  };

  const handleBufferChange = (e) => {
    const value = Number(e.target.value);
    updateTripData("pricing", {
      ...tripData.pricing,
      bufferPercentage: value
    });
  };

  const handleFeeChange = (e) => {
    const value = Number(e.target.value);
    updateTripData("pricing", {
      ...tripData.pricing,
      yourFee: value
    });
  };

  const calculateTotal = () => {
    const { accommodation = 0, transportation = 0, activities = 0, bufferPercentage = 10, yourFee = 0 } = tripData.pricing || {};
    const subtotal = accommodation + transportation + activities;
    const bufferAmount = subtotal * (bufferPercentage / 100);
    return subtotal + bufferAmount + yourFee;
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Cost per TripMate</h2>
      
      {/* Currency Selector */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Currency</label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
          <option value="GBP">GBP</option>
          <option value="INR">INR</option>
        </select>
        <p className="text-sm text-gray-500 mt-1">
          Keep in mind cost of accommodation + local transport + any other activities if applicable. 
          Exclude flight costs to/from the destination.
        </p>
      </div>

      {/* Cost Calculator */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Cost calculator</h3>
          <button 
            type="button" 
            className="text-blue-600 hover:text-blue-800"
            onClick={() => updateTripData("pricing", {})}
          >
            RESET
          </button>
        </div>

        {/* Accommodation */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Accommodation (per TripMate)</h4>
          <div className="space-y-3">
            {tripData.pricing?.accommodationItems?.map((item, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.accommodationItems];
                    updated[index].name = e.target.value;
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      accommodationItems: updated
                    });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md"
                  placeholder="Location"
                />
                <input
                  type="number"
                  value={item.cost || ""}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.accommodationItems];
                    updated[index].cost = Number(e.target.value);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      accommodationItems: updated,
                      accommodation: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="w-24 px-3 py-2 border-t border-b border-gray-300"
                  placeholder="Cost"
                />
                <span className="px-3 py-2 border border-gray-300 bg-gray-100 rounded-r-md">
                  {currency}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...tripData.pricing.accommodationItems];
                    updated.splice(index, 1);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      accommodationItems: updated,
                      accommodation: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const currentItems = tripData.pricing?.accommodationItems || [];
                updateTripData("pricing", {
                  ...tripData.pricing,
                  accommodationItems: [...currentItems, { name: "", cost: 0 }]
                });
              }}
              className="flex items-center text-blue-600 hover:text-blue-800"
            >
              <span className="mr-1">+</span> ADD COST
            </button>
          </div>
        </div>

        {/* Transportation */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Transportation (per TripMate)</h4>
          <div className="space-y-3">
            {tripData.pricing?.transportationItems?.map((item, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.transportationItems];
                    updated[index].name = e.target.value;
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      transportationItems: updated
                    });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md"
                  placeholder="Route (e.g., FROM INDIA TO INDIA)"
                />
                <input
                  type="number"
                  value={item.cost || ""}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.transportationItems];
                    updated[index].cost = Number(e.target.value);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      transportationItems: updated,
                      transportation: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="w-24 px-3 py-2 border-t border-b border-gray-300"
                  placeholder="Cost"
                />
                <span className="px-3 py-2 border border-gray-300 bg-gray-100 rounded-r-md">
                  {currency}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...tripData.pricing.transportationItems];
                    updated.splice(index, 1);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      transportationItems: updated,
                      transportation: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const currentItems = tripData.pricing?.transportationItems || [];
                updateTripData("pricing", {
                  ...tripData.pricing,
                  transportationItems: [...currentItems, { name: "", cost: 0 }]
                });
              }}
              className="flex items-center text-blue-600 hover:text-blue-800"
            >
              <span className="mr-1">+</span> ADD COST
            </button>
          </div>
        </div>

        {/* Other Activities */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Other Activities (per TripMate)</h4>
          <div className="space-y-3">
            {tripData.pricing?.activityItems?.map((item, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.activityItems];
                    updated[index].name = e.target.value;
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      activityItems: updated
                    });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md"
                  placeholder="Activity name"
                />
                <input
                  type="number"
                  value={item.cost || ""}
                  onChange={(e) => {
                    const updated = [...tripData.pricing.activityItems];
                    updated[index].cost = Number(e.target.value);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      activityItems: updated,
                      activities: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="w-24 px-3 py-2 border-t border-b border-gray-300"
                  placeholder="Cost"
                />
                <span className="px-3 py-2 border border-gray-300 bg-gray-100 rounded-r-md">
                  {currency}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...tripData.pricing.activityItems];
                    updated.splice(index, 1);
                    updateTripData("pricing", {
                      ...tripData.pricing,
                      activityItems: updated,
                      activities: updated.reduce((sum, item) => sum + (item.cost || 0), 0)
                    });
                  }}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const currentItems = tripData.pricing?.activityItems || [];
                updateTripData("pricing", {
                  ...tripData.pricing,
                  activityItems: [...currentItems, { name: "", cost: 0 }]
                });
              }}
              className="flex items-center text-blue-600 hover:text-blue-800"
            >
              <span className="mr-1">+</span> ADD COST
            </button>
          </div>
        </div>

        {/* Buffer */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Buffer(%)</h4>
          <div className="flex items-center">
            <input
              type="number"
              value={tripData.pricing?.bufferPercentage || 10}
              onChange={handleBufferChange}
              className="w-24 px-3 py-2 border border-gray-300 rounded-l-md"
              min="0"
              max="100"
            />
            <span className="px-3 py-2 border border-gray-300 bg-gray-100 rounded-r-md">
              %
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">Cover unexpected costs (10% recommended)</p>
        </div>

        {/* Your Fee */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Your Fee</h4>
          <div className="flex items-center">
            <input
              type="number"
              value={tripData.pricing?.yourFee || ""}
              onChange={handleFeeChange}
              className="w-24 px-3 py-2 border border-gray-300 rounded-l-md"
              placeholder="0"
              min="0"
            />
            <span className="px-3 py-2 border border-gray-300 bg-gray-100 rounded-r-md">
              {currency}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">You can add an extra fee</p>
        </div>

        {/* Total Cost */}
        <div className="mt-8 pt-4 border-t border-gray-200">
          <h3 className="font-bold text-lg mb-2">Cost per TripMate</h3>
          <div className="flex justify-between items-center">
            <span>Total:</span>
            <span className="font-bold text-xl">
              {currency} {calculateTotal().toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          type="button"
          className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          BACK
        </button>
        <button
          type="button"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          NEXT
        </button>
      </div>
    </div>
  );
}

PricingSection.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired
};
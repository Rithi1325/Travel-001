import React, { useState } from "react";

export default function VendorPaymentSection() {
  const [currency, setCurrency] = useState("INR");
  const [settleToVendor, setSettleToVendor] = useState(false);

  // Costs
  const [accommodation, setAccommodation] = useState(0);
  const [transport, setTransport] = useState(0);
  const [activities, setActivities] = useState(0);
  const [bufferPercent, setBufferPercent] = useState(10);
  const [fee, setFee] = useState(0);
  const [tripMates, setTripMates] = useState(1);

  // Reset everything
  const resetCalculator = () => {
    setAccommodation(0);
    setTransport(0);
    setActivities(0);
    setBufferPercent(10);
    setFee(0);
    setTripMates(1);
  };

  // Total Calculation
  const calculateTotal = () => {
    const acc = Number(accommodation) || 0;
    const trn = Number(transport) || 0;
    const act = Number(activities) || 0;
    const buf = ((Number(bufferPercent) || 0) / 100) * (acc + trn + act);
    const serviceFee = Number(fee) || 0;

    const total = acc + trn + act + buf + serviceFee;
    return {
      total,
      perMate: tripMates > 0 ? total / tripMates : total,
    };
  };

  const { total, perMate } = calculateTotal();

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded-2xl space-y-6">
      {/* Currency Dropdown */}
      <div>
        <label className="block text-sm font-medium mb-1">Currency</label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="w-full border rounded-lg p-2"
        >
          <option value="INR">INR (₹)</option>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
        </select>
      </div>

      {/* Settle with Vendor Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Settle directly with vendor</span>
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settleToVendor}
            onChange={() => setSettleToVendor(!settleToVendor)}
            className="sr-only"
          />
          <div
            className={`w-11 h-6 rounded-full transition-colors duration-300 ${
              settleToVendor ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${
                settleToVendor ? "translate-x-6" : "translate-x-1"
              }`}
            ></div>
          </div>
        </label>
      </div>

      {/* If checked → Vendor Instructions */}
      {settleToVendor && (
        <div className="space-y-3">
          <h3 className="text-md font-semibold">Vendor Payment Instructions</h3>
          <p className="text-sm text-gray-600">
            Travelers will pay the vendor directly instead of through the
            platform. Ensure settlement is made within 3 business days.
          </p>
          <p className="text-sm font-medium">
            Estimated Cost Range: {currency} 5,000 – 10,000
          </p>
        </div>
      )}

      {/* If unchecked → Cost Calculator */}
      {!settleToVendor && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-md font-semibold">Cost Calculator</h3>
            <button
              onClick={resetCalculator}
              className="px-3 py-1 bg-gray-200 rounded-lg text-sm hover:bg-gray-300"
            >
              RESET
            </button>
          </div>

          {/* Cost Inputs */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium">
                Accommodation (per TripMate)
              </label>
              <input
                type="number"
                value={accommodation}
                onChange={(e) => setAccommodation(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">
                Transportation (per TripMate)
              </label>
              <input
                type="number"
                value={transport}
                onChange={(e) => setTransport(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">
                Other Activities (per TripMate)
              </label>
              <input
                type="number"
                value={activities}
                onChange={(e) => setActivities(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Buffer (%)</label>
              <input
                type="number"
                value={bufferPercent}
                onChange={(e) => setBufferPercent(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="0"
              />
              <p className="text-xs text-gray-500">
                Cover unexpected costs (10% recommended)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium">Your Fee</label>
              <input
                type="number"
                value={fee}
                onChange={(e) => setFee(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="0"
              />
              <p className="text-xs text-gray-500">Optional extra fee</p>
            </div>

            <div>
              <label className="block text-sm font-medium">
                Number of TripMates
              </label>
              <input
                type="number"
                value={tripMates}
                onChange={(e) => setTripMates(Number(e.target.value))}
                className="w-full border rounded-lg p-2"
                min="1"
              />
            </div>
          </div>

          {/* Results */}
          <div className="pt-4 border-t">
            <p className="text-sm font-medium">
              Cost per TripMate: {currency} {perMate.toFixed(2)}
            </p>
            <p className="text-lg font-semibold">
              Total: {currency} {total.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
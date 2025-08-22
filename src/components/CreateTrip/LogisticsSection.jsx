import React, { useState } from "react";
import PropTypes from "prop-types";

export default function LogisticsSection({ tripData, updateTripData, addArrayField }) {
  const [newVisaDoc, setNewVisaDoc] = useState("");

  const handleAddVisaDoc = () => {
    if (newVisaDoc.trim() !== "") {
      addArrayField("visaDocuments", newVisaDoc);
      setNewVisaDoc(""); // clear after adding
    }
  };

  return (
    <div className="space-y-6">
      {/* Visa Process */}
      <div>
        <h2 className="text-lg font-semibold">Visa Process</h2>

        {/* Processing Time */}
        <div className="mt-2">
          <label className="block text-sm font-medium text-gray-700">
            Processing Time
          </label>
          <input
            type="text"
            value={tripData.visaProcess?.processingTime ?? ""}
            onChange={(e) =>
              updateTripData("visaProcess.processingTime", e.target.value)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Documents Required */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">
            Documents Required
          </label>
          <div className="flex mt-2">
            <input
              type="text"
              value={newVisaDoc}
              onChange={(e) => setNewVisaDoc(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-l-md"
            />
            <button
              type="button"
              onClick={handleAddVisaDoc}
              className="px-4 py-2 bg-blue-500 text-white rounded-r-md"
            >
              Add
            </button>
          </div>
          <ul className="mt-2 list-disc list-inside text-gray-700">
            {tripData.visaDocuments?.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Travel Insurance */}
      <div>
        <h2 className="text-lg font-semibold">Travel Insurance</h2>
        <div className="mt-2">
          <label className="block text-sm font-medium text-gray-700">
            Insurance Provider
          </label>
          <input
            type="text"
            value={tripData.travelInsurance?.provider ?? ""}
            onChange={(e) =>
              updateTripData("travelInsurance.provider", e.target.value)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      {/* Local Transportation */}
      <div>
        <h2 className="text-lg font-semibold">Local Transportation</h2>
        <div className="mt-2">
          <label className="block text-sm font-medium text-gray-700">
            Transportation Mode
          </label>
          <input
            type="text"
            value={tripData.localTransport?.mode ?? ""}
            onChange={(e) =>
              updateTripData("localTransport.mode", e.target.value)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

LogisticsSection.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired,
  addArrayField: PropTypes.func.isRequired,
};

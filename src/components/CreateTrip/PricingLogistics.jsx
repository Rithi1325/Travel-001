import React, { useState, useEffect, useCallback } from "react";
import PropTypes from 'prop-types';

export default function PricingLogistics({ tripData, updateTripData, addArrayField }) {
  const [errors, setErrors] = useState({});

  const validateBasePrice = useCallback((value) => {
    if (isNaN(value) || value <= 0) {
      setErrors(prev => ({...prev, basePrice: 'Must be a positive number'}));
      return false;
    }
    setErrors(prev => ({...prev, basePrice: ''}));
    return true;
  }, []);

  const handleBasePriceChange = useCallback((e) => {
    const value = Number(e.target.value);
    if (validateBasePrice(value)) {
      updateTripData("basePrice", value);
    }
  }, [updateTripData, validateBasePrice]);
    const [newParticipantType, setNewParticipantType] = useState({
        type: "group",
        description: "",
        priceMultiplier: 1
    });

    const [newVisaDoc, setNewVisaDoc] = useState("");

    const handleAddParticipantType = () => {
        if (newParticipantType.type) {
            addArrayField("participantTypes", newParticipantType);
            setNewParticipantType({
                type: "group",
                description: "",
                priceMultiplier: 1
            });
        }
    };

    const handleAddVisaDoc = () => {
        if (newVisaDoc) {
            addArrayField("visaDocuments", newVisaDoc);
            setNewVisaDoc("");
        }
    };

    return (
        <div className="px-2 sm:px-4 md:px-8 lg:px-16 max-w-screen-xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Pricing & Logistics</h2>
            <p className="text-gray-600 mb-8">Set your pricing and manage the details</p>
            
            <div className="space-y-6">
                {/* Pricing Section */}
                <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold mb-4">Pricing Details</h3>
                    
                    {/* Base Price */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Base Price per Person (₹) *</label>
                        <div className="flex items-center">
                            <span className="mr-2">₹</span>
                            <input
                                type="number"
                                value={tripData.basePrice || ""}
                                onChange={handleBasePriceChange}
                                className="w-32 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                min="0"
                                required
                            />
                        </div>
                        {errors.basePrice && <p className="text-red-500 text-sm mt-1">{errors.basePrice}</p>}
                        <p className="text-sm text-gray-500 mt-1">This should cover all major expenses for the trip.</p>
                    </div>
                    
                    {/* Pricing Calculation */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Pricing Calculation *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Accommodation (₹)</label>
                                <input
                                    type="number"
                                    value={tripData.pricing?.accommodation || ""}
                                    onChange={(e) => updateTripData("pricing", {
                                        ...tripData.pricing,
                                        accommodation: Number(e.target.value)
                                    })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                    min="0"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Transport (₹)</label>
                                <input
                                    type="number"
                                    value={tripData.pricing?.transport || ""}
                                    onChange={(e) => updateTripData("pricing", {
                                        ...tripData.pricing,
                                        transport: Number(e.target.value)
                                    })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                    min="0"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Visa Fee (₹)</label>
                                <input
                                    type="number"
                                    value={tripData.pricing?.visaFee || ""}
                                    onChange={(e) => updateTripData("pricing", {
                                        ...tripData.pricing,
                                        visaFee: Number(e.target.value)
                                    })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                    min="0"
                                />
                            </div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-4 gap-2">
                            <input
                                type="checkbox"
                                id="settleToVendor"
                                checked={tripData.pricing?.settleToVendor || false}
                                onChange={(e) => updateTripData("pricing", {
                                    ...tripData.pricing,
                                    settleToVendor: e.target.checked
                                })}
                                className="mr-2"
                            />
                            <label htmlFor="settleToVendor" className="text-gray-700">
                                Settle payment directly to vendor (platform & PG charges will still apply)
                            </label>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <input
                                type="checkbox"
                                id="collectCharges"
                                checked={tripData.pricing?.collectCharges || false}
                                onChange={(e) => updateTripData("pricing", {
                                    ...tripData.pricing,
                                    collectCharges: e.target.checked
                                })}
                                className="mr-2"
                            />
                            <label htmlFor="collectCharges" className="text-gray-700">
                                Collect Platform & PG charges from customer (instead of deducting from trip amount)
                            </label>
                        </div>
                    </div>
                    
                    {/* Payment Options */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Payment Options *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            <button
                                type="button"
                                onClick={() => updateTripData("paymentOption", "full")}
                                className={`p-4 border rounded-md text-center ${
                                    tripData.paymentOption === "full"
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                }`}
                            >
                                <div className="font-medium">Full Payment</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => updateTripData("paymentOption", "partial")}
                                className={`p-4 border rounded-md text-center ${
                                    tripData.paymentOption === "partial"
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                }`}
                            >
                                <div className="font-medium">Partial Payment</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => updateTripData("paymentOption", "semi-partial")}
                                className={`p-4 border rounded-md text-center ${
                                    tripData.paymentOption === "semi-partial"
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                }`}
                            >
                                <div className="font-medium">Semi Partial</div>
                                <div className="text-xs text-gray-500">(Trip fee less than ₹1000)</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => updateTripData("paymentOption", "offline")}
                                className={`p-4 border rounded-md text-center ${
                                    tripData.paymentOption === "offline"
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                }`}
                            >
                                <div className="font-medium">Offline Collection</div>
                            </button>
                        </div>
                    </div>
                </div>
                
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
                    
                    {/* Participant Types */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Participant Types *</label>
                        <div className="space-y-2 mb-4">
                            {(Array.isArray(tripData.participantTypes) ? tripData.participantTypes : []).map((type, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded-md">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-medium capitalize">{type.type}</span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const updated = [...tripData.participantTypes];
                                                updated.splice(index, 1);
                                                updateTripData("participantTypes", updated);
                                            }}
                                            className="text-red-500"
                                        >
                                            ×
                                        </button>
                                    </div>
                                    {type.description && <p className="text-sm text-gray-600">{type.description}</p>}
                                    {type.priceMultiplier !== 1 && (
                                        <p className="text-sm text-gray-600">
                                            Price multiplier: {type.priceMultiplier}x
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                        
                        <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
                            <h4 className="font-medium mb-3">Add Participant Type</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Type *</label>
                                    <select
                                        value={newParticipantType.type}
                                        onChange={(e) => setNewParticipantType({...newParticipantType, type: e.target.value})}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                    >
                                        <option value="group">Group</option>
                                        <option value="family">Family</option>
                                        <option value="couple">Couple</option>
                                        <option value="solo">Solo</option>
                                        <option value="pets">With Pets</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Price Multiplier</label>
                                    <input
                                        type="number"
                                        value={newParticipantType.priceMultiplier}
                                        onChange={(e) => setNewParticipantType({
                                            ...newParticipantType,
                                            priceMultiplier: Number(e.target.value)
                                        })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                        min="0.1"
                                        step="0.1"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Description</label>
                                    <input
                                        type="text"
                                        value={newParticipantType.description}
                                        onChange={(e) => setNewParticipantType({
                                            ...newParticipantType,
                                            description: e.target.value
                                        })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                        placeholder="Optional description"
                                    />
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={handleAddParticipantType}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            >
                                Add Participant Type
                            </button>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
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
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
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
                    
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Trip Tags</label>
                        <input
                            type="text"
                            value={tripData.tripTags?.join(", ") || ""}
                            onChange={(e) => updateTripData("tripTags", e.target.value.split(",").map(tag => tag.trim()))}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            placeholder="nature, adventure, beach, cultural"
                        />
                        <div className="flex flex-wrap gap-2 mt-2">
                            {['adventure', 'nature', 'mountains', 'beach', 'cultural', 'photography', 'backpacking', 'luxury', 'budget-friendly', 'family-friendly'].map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => {
                                        if (!tripData.tripTags?.includes(tag)) {
                                            updateTripData("tripTags", [...(tripData.tripTags || []), tag]);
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
        </div>
    );
}

PricingLogistics.propTypes = {
  tripData: PropTypes.object.isRequired,
  updateTripData: PropTypes.func.isRequired,
  addArrayField: PropTypes.func.isRequired
};

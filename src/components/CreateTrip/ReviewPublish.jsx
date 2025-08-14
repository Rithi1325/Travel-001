import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from 'prop-types';

export default function ReviewPublish({ tripData }) {
  const [isPublishing, setIsPublishing] = useState(false);
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      // Validate required fields
      if (!tripData.tripTitle || !tripData.basePrice || !tripData.tripStartDate) {
        throw new Error('Missing required fields: Title, Price, and Start Date are required');
      }

      // Get existing trips from localStorage
      const existingTrips = JSON.parse(localStorage.getItem('publishedTrips')) || [];
      
      // Add the new trip with additional metadata
      const newTrip = {
        ...tripData,
        id: Date.now(), // Simple unique ID
        publishedDate: new Date().toISOString(),
        bookings: 0, // Initialize booking count
        savedCount: 0, // Initialize saved count
        status: 'active', // Trip status
        revenue: 0 // Initialize revenue
      };
      
      // Save the updated list
      localStorage.setItem('publishedTrips', JSON.stringify([...existingTrips, newTrip]));
      
      // Navigate to dashboard with success state
      navigate('/dashboard', { state: { tripPublished: true } });
    } catch (error) {
      alert(`Publishing failed: ${error.message}`);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-8 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Review & Publish</h2>
      <p className="text-gray-600 mb-8">Final check before your adventure goes live</p>
      
      <div className="space-y-8">
        {/* Trip Summary */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
          <div className="flex flex-col md:flex-row items-start">
            <div className="w-full md:w-1/3">
              {tripData.bannerImage ? (
                <img 
                  src={tripData.bannerImage} 
                  alt="Trip banner" 
                  className="w-full h-40 object-cover rounded" 
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 rounded flex items-center justify-center text-gray-400">
                  No banner image
                </div>
              )}
            </div>
            <div className="w-full md:w-2/3 md:pl-6 mt-4 md:mt-0">
              <h3 className="text-xl font-bold">{tripData.tripTitle || "Untitled Trip"}</h3>
              <div className="flex flex-wrap items-center mt-2 gap-2">
                <span className={`px-2 py-1 rounded text-sm ${
                  tripData.groupType === 'public' ? 'bg-green-100 text-green-800' :
                  tripData.groupType === 'private' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {tripData.groupType?.charAt(0).toUpperCase() + tripData.groupType?.slice(1)}
                </span>
                <span className="font-medium">{formatCurrency(tripData.basePrice)} per person</span>
              </div>
              <p className="mt-4 text-gray-700 line-clamp-3">
                {tripData.description || "No description provided"}
              </p>
            </div>
          </div>
        </div>
        
        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Route */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Route</h4>
            <p className="text-gray-600">
              {tripData.meetingLocation || "No pick-up location"} → {tripData.destination || "No destination"}
            </p>
          </div>
          
          {/* Dates */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Dates</h4>
            <p className="text-gray-600">
              {tripData.tripStartDate ? new Date(tripData.tripStartDate).toLocaleDateString() : "No start date"} - {tripData.tripEndDate ? new Date(tripData.tripEndDate).toLocaleDateString() : "No end date"}
            </p>
          </div>
          
          {/* Capacity */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Capacity</h4>
            <p className="text-gray-600">
              {tripData.minParticipants || 1} - {tripData.maxParticipants || 10} people
            </p>
          </div>
          
          {/* Price */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Price</h4>
            <p className="text-gray-600">
              {formatCurrency(tripData.basePrice)}/person
              {tripData.discountPrice && (
                <span className="ml-2 text-green-600">
                  (Early bird: {formatCurrency(tripData.discountPrice)})
                </span>
              )}
            </p>
          </div>
        </div>
        
        {/* Itinerary Preview */}
        <div>
          <h4 className="font-bold text-gray-700 mb-2">Itinerary</h4>
          <div className="border border-gray-200 rounded-lg p-4">
            {tripData.itineraryText ? (
              <div className="whitespace-pre-line">{tripData.itineraryText}</div>
            ) : (
              <p className="text-gray-500 italic">No itinerary provided</p>
            )}
          </div>
        </div>
        
        {/* Other Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Accommodation:</h4>
            <p className="text-gray-600">
              {tripData.accommodation?.sharedPrice ? "Shared Rooms" : ""}
              {tripData.accommodation?.sharedPrice && tripData.accommodation?.privatePrice ? " & " : ""}
              {tripData.accommodation?.privatePrice ? "Private Rooms" : ""}
              {!tripData.accommodation?.sharedPrice && !tripData.accommodation?.privatePrice ? "Not specified" : ""}
            </p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Payment:</h4>
            <p className="text-gray-600 capitalize">
              {tripData.paymentOption || "Not specified"}
            </p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Booking Deadline:</h4>
            <p className="text-gray-600">
              {tripData.bookingDeadline ? new Date(tripData.bookingDeadline).toLocaleDateString() : "Not specified"}
            </p>
          </div>
        </div>
        
        {/* Tags */}
        <div>
          <h4 className="font-bold text-gray-700 mb-2">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {tripData.tripTags?.length > 0 ? (
              tripData.tripTags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {tag}
                </span>
              ))
            ) : (
              <p className="text-gray-500 italic">No tags added</p>
            )}
          </div>
        </div>
        
        {/* Checklist */}
        <div className="mt-8">
          <h4 className="font-bold text-gray-700 mb-4">Pre-Launch Checklist</h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <input type="checkbox" className="mr-2" checked readOnly />
              <span>All information is accurate and complete</span>
            </li>
            <li className="flex items-center">
              <input 
                type="checkbox" 
                className="mr-2" 
                checked={!!tripData.bannerImage} 
                readOnly 
              />
              <span>Banner image is high quality and relevant</span>
            </li>
            <li className="flex items-center">
              <input type="checkbox" className="mr-2" checked readOnly />
              <span>Pricing reflects true trip costs</span>
            </li>
            <li className="flex items-center">
              <input 
                type="checkbox" 
                className="mr-2" 
                checked={!!tripData.itineraryText} 
                readOnly 
              />
              <span>Itinerary is detailed and realistic</span>
            </li>
            <li className="flex items-center">
              <input type="checkbox" className="mr-2" checked readOnly />
              <span>Contact information is up-to-date</span>
            </li>
            <li className="flex items-center">
              <input type="checkbox" className="mr-2" checked readOnly />
              <span>Ready to welcome fellow adventurers</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
          <button 
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300 rounded-md font-medium hover:bg-gray-50 transition"
          >
            Back to Edit
          </button>
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className={`bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition ${
              isPublishing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isPublishing ? 'Publishing...' : 'Publish Trip'}
          </button>
        </div>
      </div>
    </div>
  );
}

ReviewPublish.propTypes = {
  tripData: PropTypes.object.isRequired
};
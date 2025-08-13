import React, { useState } from "react";
import StepNavigation from "../components/CreateTrip/StepNavigation";
import BasicDetails from "../components/CreateTrip/BasicDetails";
import ItineraryDetails from "../components/CreateTrip/ItineraryDetails";
import PricingLogistics from "../components/CreateTrip/PricingLogistics";
import ReviewPublish from "../components/CreateTrip/ReviewPublish";

export default function CreateTrip() {
  const steps = [
    "Basic Details",
    "Itinerary & Details",
    "Pricing & Logistics",
    "Review & Publish"
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [tripData, setTripData] = useState({
    // Basic Details
    tripTitle: "",
    bannerImage: "",
    tripCategory: "",
    groupType: "public",
    bookingProcess: "instant",
    tripStartDate: "",
    tripEndDate: "",
    meetingLocation: "",
    destination: "",
    description: "",
    
    // Itinerary
    itineraryType: "freeText",
    itineraryText: "",
    stops: [],
    accommodation: "",
    mealPlans: [],
    inclusions: [],
    exclusions: [],
    faqs: [],
    
    // Pricing & Logistics
    basePrice: 0,
    minParticipants: 1,
    maxParticipants: 10,
    genderPreferences: {},
    bookingDeadline: "",
    paymentOption: "full",
    socialGroupLinks: [],
    registrationFormLink: "",
    tripTags: [],
    
    // Additional
    visaProcess: {},
    participantTypes: {},
    bookingTimeline: {},
    additionalFields: []
  });

  const updateTripData = (field, value) => {
    setTripData(prev => ({ ...prev, [field]: value }));
  };

  const addArrayField = (field, value) => {
    setTripData(prev => ({
      ...prev,
      [field]: [...prev[field], value]
    }));
  };

  const StepComponents = [
    <BasicDetails tripData={tripData} updateTripData={updateTripData} />,
    <ItineraryDetails 
      tripData={tripData} 
      updateTripData={updateTripData} 
      addArrayField={addArrayField} 
    />,
    <PricingLogistics 
      tripData={tripData} 
      updateTripData={updateTripData} 
      addArrayField={addArrayField} 
    />,
    <ReviewPublish tripData={tripData} />
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-cormorant">
      {/* Hero Section */}
      <div
        className="relative h-64 md:h-80 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 font-oleo">
            Create Your Dream Trip
          </h1>
          <p className="text-gray-200 text-xl max-w-xl">
            Fill in the details step-by-step to plan the perfect adventure for your group.
          </p>
        </div>
      </div>

      {/* Main Form */}
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-lg -mt-16 relative z-10 border border-gray-100">
        {/* Step Navigation */}
        <StepNavigation steps={steps} currentStep={currentStep} />

        {/* Step Content */}
        <div className="mt-8 px-4">{StepComponents[currentStep]}</div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-10">
          <button
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(prev => prev - 1)}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition disabled:opacity-50 text-lg font-semibold"
          >
            ← Back
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(prev => prev + 1)}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-lg font-semibold"
            >
              Next Step →
            </button>
          ) : (
            <button
              onClick={() => console.log("Trip Published:", tripData)}
              className="px-6 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition text-lg font-oleo"
            >
              Publish Adventure
            </button>
          )}
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="text-center mt-12 mb-8">
        <p className="text-gray-500 italic text-xl">
          "The journey of a thousand miles begins with a single step." 
          <span className="block mt-1">- Lao Tzu</span>
        </p>
      </div>
    </div>
  );
}
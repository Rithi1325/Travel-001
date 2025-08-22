import React, { useState } from "react";
import StepNavigation from "../components/CreateTrip/StepNavigation";
import BasicDetails from "../components/CreateTrip/BasicDetails";
import ItineraryDetails from "../components/CreateTrip/ItineraryDetails";
import PricingSection from "../components/CreateTrip/PricingSection";
import LogisticsSection from "../components/CreateTrip/LogisticsSection";
import ReviewPublish from "../components/CreateTrip/ReviewPublish";

export default function CreateTrip() {
  const steps = [
    "Basic Details",
    "Itinerary & Details",
    "Pricing",
    "Logistics",
    "Review & Publish"
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [tripData, setTripData] = useState({
    // Basic Details
    tripTitle: "",             // string → empty string
    bannerImage: "",           // string → empty string
    tripCategory: "",
    groupType: "public",       // default
    bookingProcess: "instant", // default
    tripStartDate: "",
    tripEndDate: "",
    meetingLocation: "",
    destination: "",
    description: "",

    // Itinerary
    itineraryType: "freeText",
    itineraryText: "",
    stops: [],           // array
    accommodation: "",
    mealPlans: [],       // array
    inclusions: [],
    exclusions: [],
    faqs: [],

    // Pricing
    basePrice: 0,        // number
    minParticipants: 1,
    maxParticipants: 10,
    paymentOption: "full",
    pricing: {},
    vendorFees: [],
    participantTypes: [],

    // Logistics
    genderPreferences: {},
    bookingDeadline: "",
    socialGroupLinks: [],
    registrationFormLink: "",
    tripTags: [],
    visaProcess: {},
    bookingTimeline: {},
    transportOptions: [],
    visaDocuments: [],

    // Additional
    additionalFields: []
  });

  // ✅ ensures controlled input handling
  const updateTripData = (field, value) => {
    setTripData((prev) => ({
      ...prev,
      [field]: value !== undefined && value !== null ? value : ""
    }));
  };

  // ✅ ensures unique array items
  const addArrayField = (field, value) => {
    setTripData((prev) => {
      const newArray = Array.isArray(prev[field]) ? [...prev[field]] : [];
      // prevent accidental duplicates by generating unique keys
      const safeValue =
        typeof value === "object" && value !== null
          ? { ...value, _id: Date.now() + Math.random() } // attach unique id
          : value;
      return {
        ...prev,
        [field]: [...newArray, safeValue]
      };
    });
  };

  const StepComponents = [
    <BasicDetails
      key="basic"
      tripData={tripData}
      updateTripData={updateTripData}
    />,
    <ItineraryDetails
      key="itinerary"
      tripData={tripData}
      updateTripData={updateTripData}
      addArrayField={addArrayField}
    />,
    <PricingSection
      key="pricing"
      tripData={tripData}
      updateTripData={updateTripData}
      addArrayField={addArrayField}
    />,
    <LogisticsSection
      key="logistics"
      tripData={tripData}
      updateTripData={updateTripData}
      addArrayField={addArrayField}
    />,
    <ReviewPublish key="review" tripData={tripData} />
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-cormorant">
      {/* Hero Section */}
      <div
        className="relative h-48 sm:h-56 md:h-64 lg:h-80 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-2 sm:px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 font-oleo">
            Create Your Dream Trip
          </h1>
          <p className="text-gray-200 text-base sm:text-lg md:text-xl max-w-xl">
            Fill in the details step-by-step to plan the perfect adventure for
            your group.
          </p>
        </div>
      </div>

      {/* Main Form */}
      <div className="max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto p-2 sm:p-4 md:p-6 bg-white shadow-xl rounded-lg -mt-10 sm:-mt-12 md:-mt-16 relative z-10 border border-gray-100">
        {/* Step Navigation */}
        <StepNavigation steps={steps} currentStep={currentStep} />

        {/* Step Content */}
        <div className="mt-6 sm:mt-8 px-2 sm:px-4">
          {StepComponents[currentStep]}
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between mt-8 sm:mt-10 gap-3">
          <button
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((prev) => prev - 1)}
            className="px-4 sm:px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition disabled:opacity-50 text-base sm:text-lg font-semibold"
          >
            ← Back
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-base sm:text-lg font-semibold"
            >
              Next Step →
            </button>
          ) : (
            <button
              onClick={() => console.log("Trip Published:", tripData)}
              className="px-4 sm:px-6 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition text-base sm:text-lg font-oleo"
            >
              Publish Adventure
            </button>
          )}
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="text-center mt-8 sm:mt-12 mb-6 sm:mb-8 px-2">
        <p className="text-gray-500 italic text-base sm:text-xl">
          "The journey of a thousand miles begins with a single step."
          <span className="block mt-1">- Lao Tzu</span>
        </p>
      </div>
    </div>
  );
}
